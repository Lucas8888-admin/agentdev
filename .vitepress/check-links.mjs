// 校验构建产物里所有站内链接：页面是否存在、锚点是否命中。
//
// 为什么需要：VitePress 的 ignoreDeadLinks 只检查「被链接的 .md 页面是否存在」，
// 不检查锚点，也不检查指向仓库里非站点文件的链接。两类问题它都放过：
//   1. 手写目录 `[一、许可证机制类](#一许可证机制类)` 与站点 slug 规则不一致 → 点击静默无反应；
//   2. `[license-policy.yml](license-policy.yml)` 指向 docs 下的 .yml → VitePress 不复制，
//      线上 404。
// 构建、CI、死链检查都发现不了这两类，只有爬产物才能发现。
//
// 用法：npm run docs:build && npm run docs:check:links

import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join, resolve } from 'node:path'

const DIST = resolve(import.meta.dirname, 'dist')

/** 站点 base：优先取 DOCS_BASE，否则从产物里的 assets 路径反推（镜像站是子路径部署）。 */
function detectBase() {
  if (process.env.DOCS_BASE) return process.env.DOCS_BASE.replace(/\/+$/, '')
  const html = readFileSync(join(DIST, 'index.html'), 'utf8')
  const m = html.match(/(?:href|src)="([^"]*?)assets\/[^"]*\.(?:js|css)"/)
  return m ? m[1].replace(/\/+$/, '') : ''
}

const BASE = detectBase()

function walk(dir, out = []) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name)
    if (entry.isDirectory()) walk(p, out)
    else if (entry.name.endsWith('.html')) out.push(p)
  }
  return out
}

const idCache = new Map()
function idsOf(file) {
  let set = idCache.get(file)
  if (set) return set
  set = new Set()
  for (const m of readFileSync(file, 'utf8').matchAll(/\sid="([^"]*)"/g)) set.add(m[1])
  idCache.set(file, set)
  return set
}

/** 把 URL 路径映射到 dist 里的候选文件。 */
function candidates(urlPath) {
  const clean = decodeURIComponent(urlPath.split('?')[0].split('#')[0])
  const abs = join(DIST, clean)
  if (clean.endsWith('/')) return [`${abs}/index.html`]
  // 不能按「有没有扩展名」判断：cleanUrls 下页面路径本身就带点（foo.en、agpl-3.0）。
  return [abs, `${abs}.html`, join(abs, 'index.html')]
}

const pages = walk(DIST)
const broken = []

for (const page of pages) {
  const pageUrl = '/' + page.slice(DIST.length + 1).split('\\').join('/')
  const html = readFileSync(page, 'utf8')

  for (const m of html.matchAll(/\s(?:href|src)="([^"]*)"/g)) {
    const raw = m[1].replace(/&amp;/g, '&')
    if (!raw) continue
    if (/^([a-z][a-z0-9+.-]*:|\/\/)/i.test(raw)) continue // http:, mailto:, data:, javascript:, //host

    const hashAt = raw.indexOf('#')
    const target = hashAt === -1 ? raw : raw.slice(0, hashAt)
    const frag = hashAt === -1 ? '' : decodeURIComponent(raw.slice(hashAt + 1))

    let urlPath
    if (!target) {
      urlPath = pageUrl
    } else if (target.startsWith('/')) {
      urlPath = BASE && target.startsWith(BASE + '/') ? target.slice(BASE.length) : target
    } else {
      urlPath = new URL(target, 'https://x' + pageUrl).pathname
    }

    const hit = candidates(urlPath).find((f) => existsSync(f))
    if (!hit) {
      broken.push([pageUrl, raw, 'missing page'])
    } else if (frag && !idsOf(hit).has(frag)) {
      broken.push([pageUrl, raw, 'missing anchor'])
    }
  }
}

if (broken.length) {
  for (const [page, href, why] of broken) console.error(`✗ ${page}  ${href}  (${why})`)
  console.error(`\n站内链接问题：${broken.length} 处 / 页面 ${pages.length} 个`)
  process.exit(1)
}
console.log(`OK：${pages.length} 个页面的站内链接与锚点全部可达`)
