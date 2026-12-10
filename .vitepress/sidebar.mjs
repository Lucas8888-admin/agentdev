import fs from 'node:fs'
import path from 'node:path'

const REPO = path.resolve(import.meta.dirname, '..')
const SKIP = new Set(['site', '.github', 'node_modules', '.git'])

function title(file) {
  try {
    const head = fs.readFileSync(file, 'utf8').split('\n').slice(0, 12)
    const line = head.find((l) => /^#\s+\S/.test(l))
    return line ? line.replace(/^#\s+/, '').trim() : path.basename(file, '.md')
  } catch {
    return path.basename(file, '.md')
  }
}

function link(rel) {
  if (rel === 'README.md') return '/'          // rewrites 到 index.md
  return '/' + rel.replace(/\.md$/, '')
}

// 分组定义：顺序即侧边栏顺序，未列出的文件进「其他」
const GROUPS = [
  ['开始', ['README.md', 'docs/onboarding.md', 'docs/decision-tree.md', 'docs/quick-reference.md', 'docs/checklist-index.md', 'docs/glossary.md', 'docs/glossary-extended.md']],
  ['授权与法律', [
    'docs/agpl-text.md', 'docs/LICENSE.zh-CN.md', 'docs/agpl-guide.md', 'docs/agpl-annotated.md',
    'docs/agpl-vs-others.md', 'docs/licensing-matrix.md', 'docs/enforcement.md',
    'docs/china-law.md', 'docs/case-law.md', 'docs/history-of-copyleft.md',
    'docs/fsf-faq-summary.md', 'docs/model-licenses.md', 'docs/faq.md', 'docs/faq-extended.md'
  ]],
  ['技术判断', ['docs/architecture-patterns.md', 'docs/industry-cases.md', 'docs/scenarios.md', 'docs/dependency-policy.md']],
  ['落地执行', [
    'docs/implementation-roadmap.md', 'docs/compliance-playbook.md', 'docs/release-process.md',
    'docs/sbom-guide.md', 'docs/sbom-policy.md', 'docs/audit-checklist.md', 'docs/metrics.md',
    'docs/training-outline.md'
  ]],
  ['安全与隐私', [
    'docs/security-privacy-overview.md',
    'docs/agpl-source-and-secrecy.md', 'docs/audit-vs-privacy.md',
    'docs/source-release-hardening.md', 'docs/secret-leak-response.md',
    'docs/vulnerability-disclosure.md', 'docs/cve-response-playbook.md',
    'docs/supply-chain-security.md', 'docs/sbom-operations.md',
    'docs/security-research-boundaries.md',
    'docs/privacy-by-design-agpl.md', 'docs/gdpr-agpl-intersection.md',
    'docs/pipl-china-privacy.md', 'docs/dpa-clause-guide.md',
    'docs/saas-threat-model.md', 'docs/incident-notification.md',
    'docs/security-compliance.md', 'docs/security-privacy-checklist.md'
  ]],
  ['组织与外部', ['docs/vendor-management.md', 'docs/merger-due-diligence.md']],
  ['商业与品牌', ['COMMERCIAL.md', 'docs/sales-playbook.md', 'TRADEMARK.md']],
  ['参与项目', [
    'CONTRIBUTING.md', 'docs/contributor-handbook.md', 'docs/maintainer-guide.md',
    'CLA.md', 'CODE_OF_CONDUCT.md', 'SECURITY.md', 'CHANGELOG.md'
  ]],
  ['迁移与参考', ['docs/migration-guide.md', 'docs/reading-list.md']],
]

const EN_ORDER = [
  'README.en', 'onboarding.en', 'decision-tree.en', 'checklist-index.en',
  'agpl-guide.en', 'agpl-vs-others.en', 'licensing-matrix.en', 'enforcement.en',
  'china-law.en', 'case-law.en', 'history-of-copyleft.en', 'model-licenses.en',
  'faq.en', 'faq-extended.en', 'scenarios.en', 'architecture-patterns.en',
  'industry-cases.en', 'dependency-policy.en', 'implementation-roadmap.en',
  'compliance-playbook.en', 'release-process.en', 'sbom-guide.en', 'sbom-policy.en',
  'audit-checklist.en', 'metrics.en', 'security-compliance.en', 'training-outline.en',
  'security-privacy-overview.en', 'agpl-source-and-secrecy.en', 'audit-vs-privacy.en',
  'source-release-hardening.en', 'secret-leak-response.en', 'vulnerability-disclosure.en',
  'cve-response-playbook.en', 'supply-chain-security.en', 'sbom-operations.en',
  'security-research-boundaries.en', 'privacy-by-design-agpl.en', 'gdpr-agpl-intersection.en',
  'pipl-china-privacy.en', 'dpa-clause-guide.en', 'saas-threat-model.en',
  'incident-notification.en', 'security-privacy-checklist.en',
  'vendor-management.en', 'merger-due-diligence.en', 'sales-playbook.en',
  'contributor-handbook.en', 'maintainer-guide.en', 'migration-guide.en',
  'reading-list.en', 'glossary.en', 'glossary-extended.en'
]

const item = (rel) => ({ text: title(path.join(REPO, rel)), link: link(rel) })
const exists = (rel) => fs.existsSync(path.join(REPO, rel))

const sidebar = GROUPS.map(([text, files]) => ({
  text,
  collapsed: false,
  items: files.filter(exists).map(item)
})).filter((g) => g.items.length)

const enItems = EN_ORDER.map((n) => `docs/en/${n}.md`).filter(exists).map(item)
if (enItems.length) sidebar.push({ text: 'English', collapsed: true, items: enItems })

const tplDir = path.join(REPO, 'docs/templates')
if (fs.existsSync(tplDir)) {
  const tpl = fs.readdirSync(tplDir).filter((f) => f.endsWith('.md')).sort()
    .map((f) => item(`docs/templates/${f}`))
  if (tpl.length) sidebar.push({ text: '中文模板', collapsed: true, items: tpl })
}

const enTplDir = path.join(REPO, 'docs/en/templates')
if (fs.existsSync(enTplDir)) {
  const tpl = fs.readdirSync(enTplDir).filter((f) => f.endsWith('.md')).sort()
    .map((f) => item(`docs/en/templates/${f}`))
  if (tpl.length) sidebar.push({ text: 'English templates', collapsed: true, items: tpl })
}

export default sidebar
