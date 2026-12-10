import { defineConfig } from 'vitepress'
import sidebar from './sidebar.mjs'

const REPO = process.env.DOCS_REPO || 'agentdev'
const BASE = process.env.DOCS_BASE || '/'
const ORIGIN = process.env.DOCS_ORIGIN || 'https://qa.moespark.dev'

const CJK = /[\u3400-\u9fff\uf900-\ufaff]/

/**
 * 中日韩文本没有空格，默认分词器会把整段当作一个词。
 * 这里对汉字串输出「单字 + 二元组」，兼顾召回与精度。
 */
function tokenizeCJK(text: string): string[] {
  const out: string[] = []
  const re = /[\u3400-\u9fff\uf900-\ufaff]+|[a-zA-Z0-9_][a-zA-Z0-9_.+#-]*/g
  const lower = String(text).toLowerCase()
  let m: RegExpExecArray | null
  while ((m = re.exec(lower))) {
    const t = m[0]
    if (CJK.test(t)) {
      for (let i = 0; i < t.length; i++) {
        out.push(t[i])
        if (i + 1 < t.length) out.push(t.slice(i, i + 2))
      }
    } else {
      out.push(t)
    }
  }
  return out
}

/**
 * GitHub 兼容的标题 slug。
 *
 * VitePress 默认只把 ASCII 标点换成 `-`，中文标点（、（）「」）原样保留，
 * 并且给数字开头的标题加 `_` 前缀；GitHub 的规则相反：标点整体删除、不加前缀。
 * 仓库里的手写目录锚点全部按 GitHub 规则书写，两边不一致会导致站内点目录没反应。
 * 这里统一到 GitHub 规则，使同一份 Markdown 在站内与 GitHub 上锚点都能命中。
 */
function ghSlugify(str: string): string {
  return str
    .normalize('NFKD')
    .replace(/[\u0300-\u036F]/g, '')
    .toLowerCase()
    .trim()
    .replace(/[^\p{L}\p{N}\p{M}\-_ ]/gu, '')
    .replace(/ /g, '-')
}

export default defineConfig({
  lang: 'zh-CN',
  title: 'agentdev',
  titleTemplate: ':title · 授权与合规',
  description: 'AGPL-3.0 授权条款、合规判定、中国判例、模板与工具的中文文档集',
  base: BASE,

  srcExclude: ['.github/**', 'node_modules/**', '.vitepress/**', '**/dist/**'],
  rewrites: { 'README.md': 'index.md' },
  cleanUrls: true,
  ignoreDeadLinks: false,
  lastUpdated: true,
  metaChunk: true,

  sitemap: { hostname: `${ORIGIN}${BASE}` },

  markdown: {
    anchor: { level: [1, 2, 3], slugify: ghSlugify },
    headers: { slugify: ghSlugify },
    image: { lazyLoading: true },
  },

  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: `${BASE}favicon.svg` }],
    ['link', { rel: 'alternate icon', type: 'image/x-icon', href: `${BASE}favicon.ico` }],
    ['link', { rel: 'apple-touch-icon', href: `${BASE}favicon.ico` }],
    ['meta', { name: 'theme-color', content: '#3f6f5f' }],
    ['meta', { name: 'author', content: 'Lucas8888-admin' }],
    ['meta', { property: 'og:type', content: 'website' }],
  ],

  themeConfig: {
    logo: false,

    nav: [
      { text: '开始', link: '/docs/onboarding' },
      { text: '快速判断', link: '/docs/decision-tree' },
      { text: '条款解读', link: '/docs/agpl-guide' },
      { text: '场景', link: '/docs/scenarios' },
      { text: '模板', link: '/docs/templates/source-offer-page' },
      { text: 'English', link: '/docs/en/README.en' },
    ],

    sidebar,

    outline: { level: [2, 3], label: '本页目录' },

    search: {
      provider: 'local',
      options: {
        detailedView: true,
        miniSearch: {
          options: {
            tokenize: tokenizeCJK,
            searchOptions: {
              boost: { title: 5, headings: 3, text: 1 },
              fuzzy: 0.2,
              prefix: true,
            },
          },
        },
        translations: {
          button: { buttonText: '搜索文档', buttonAriaLabel: '搜索文档' },
          modal: {
            noResultsText: '没有找到结果',
            resetButtonTitle: '清除查询',
            displayDetails: '显示详情',
            backButtonTitle: '返回',
            footer: {
              selectText: '选择',
              navigateText: '切换',
              closeText: '关闭',
            },
          },
        },
      },
    },

    docFooter: { prev: '上一篇', next: '下一篇' },
    darkModeSwitchLabel: '主题',
    lightModeSwitchTitle: '切换到浅色',
    darkModeSwitchTitle: '切换到深色',
    sidebarMenuLabel: '菜单',
    returnToTopLabel: '回到顶部',
    externalLinkIcon: true,

    lastUpdated: {
      text: '最后更新',
      formatOptions: { dateStyle: 'short', timeStyle: 'short' },
    },

    editLink: {
      pattern: `https://github.com/Lucas8888-admin/${REPO}/edit/main/:path`,
      text: '在 GitHub 上编辑此页',
    },

    footer: {
      message:
        '本仓库文档为工程实践说明，不构成法律意见。唯一权威文本是英文原文 LICENSE。',
      copyright: 'Copyright (C) 2026 Lucas8888-admin · AGPL-3.0',
    },

    socialLinks: [
      { icon: 'github', link: `https://github.com/Lucas8888-admin/${REPO}` },
    ],
  },
})
