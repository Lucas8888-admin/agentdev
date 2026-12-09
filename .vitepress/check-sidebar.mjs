// 质量门禁：确认每个 markdown 页面都出现在侧边栏里（否则只能靠搜索找到）
import fs from 'node:fs'
import path from 'node:path'
import sidebar from './sidebar.mjs'

const SKIP = new Set(['node_modules', '.git', '.vitepress', '.github'])
const files = []
;(function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (SKIP.has(e.name)) continue
    const p = path.join(dir, e.name)
    if (e.isDirectory()) walk(p)
    else if (e.name.endsWith('.md')) files.push(path.relative('.', p).split(path.sep).join('/'))
  }
})('.')

const links = new Set()
for (const g of sidebar) for (const i of g.items) links.add(i.link)

const toLink = (f) => (f === 'README.md' ? '/' : '/' + f.replace(/\.md$/, ''))
const missing = files.filter((f) => !links.has(toLink(f)))
const stale = [...links].filter((l) => !files.some((f) => toLink(f) === l))

console.log(`markdown 页面: ${files.length} | 侧边栏条目: ${links.size}`)
if (missing.length) {
  console.error('未进入侧边栏的页面：')
  for (const m of missing) console.error('  - ' + m)
}
if (stale.length) {
  console.error('侧边栏中指向不存在页面的条目：')
  for (const s of stale) console.error('  - ' + s)
}
if (missing.length || stale.length) process.exit(1)
console.log('OK：侧边栏覆盖全部页面')
