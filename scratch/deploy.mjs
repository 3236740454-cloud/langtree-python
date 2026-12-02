// 部署到 GitHub Pages 并返回公网地址。
// 凭据取自 git credential manager（本机已存 PAT），脚本不写盘、不回显 token。
// 用法: node scratch/deploy.mjs [--no-push]
import { execFileSync, execSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const OWNER = '3236740454-cloud'
const REPO = 'langtree-python'
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const NO_PUSH = process.argv.includes('--no-push')

function token() {
  const out = execSync('git credential fill', {
    input: 'protocol=https\nhost=github.com\n\n',
    encoding: 'utf8'
  })
  const line = out.split('\n').find(l => l.startsWith('password='))
  if (!line || line.length < 12) throw new Error('git credential 里没有可用的 GitHub 凭据')
  return line.slice('password='.length).trim()
}

const TOK = token()
const HDR = {
  Authorization: `Bearer ${TOK}`,
  'User-Agent': 'dsh-agent',
  Accept: 'application/vnd.github+json',
  'Content-Type': 'application/json; charset=utf-8'
}
const API = 'https://api.github.com'

async function gh(method, path, body) {
  const res = await fetch(API + path, { method, headers: HDR, body: body ? JSON.stringify(body) : undefined })
  const text = await res.text()
  let json = null
  try { json = JSON.parse(text) } catch { /* 非 JSON 响应 */ }
  return { status: res.status, json, text }
}

// 1) 建仓（已存在则跳过）
{
  const r = await gh('GET', `/repos/${OWNER}/${REPO}`)
  if (r.status === 200) console.log(`repo exists: ${OWNER}/${REPO}`)
  else {
    const c = await gh('POST', '/user/repos', {
      name: REPO, private: false, has_issues: false, has_wiki: false,
      description: 'Python 学习知识树 · 8 阶段 / 32 主题 / 192 知识点，每点含原理正文、5 道客观题与 1 道动手题'
    })
    if (c.status >= 300) throw new Error(`建仓失败 ${c.status}: ${c.text}`)
    console.log(`repo created: ${c.json.full_name}`)
  }
}

// 2) 推送
if (!NO_PUSH) {
  const git = (args, opts = {}) => execFileSync('git', args, { cwd: ROOT, encoding: 'utf8', ...opts })
  try { git(['remote', 'remove', 'origin']) } catch { /* 首次没有 origin */ }
  git(['remote', 'add', 'origin', `https://github.com/${OWNER}/${REPO}.git`])
  git(['add', '-A'])
  const pending = git(['status', '--porcelain']).trim()
  if (pending) git(['commit', '-m', 'feat: 扩容到 8 阶段 32 主题 192 知识点，每点 5 客观 + 1 主观'])
  git(['branch', '-M', 'main'])
  console.log('pushing...')
  execFileSync('git', ['push', '-u', 'origin', 'main', '--force'], { cwd: ROOT, stdio: 'inherit' })
  console.log('pushed to main')
}

// 3) 启用 Pages
{
  const body = { source: { branch: 'main', path: '/' } }
  let r = await gh('POST', `/repos/${OWNER}/${REPO}/pages`, body)
  if (r.status === 409) r = await gh('PUT', `/repos/${OWNER}/${REPO}/pages`, body)
  if (r.status >= 300) console.log(`pages 配置返回 ${r.status}: ${r.text.slice(0, 200)}`)
  else console.log('pages enabled (branch=main, path=/)')
}

// 4) 等构建并实测公网地址
const URL_ = `https://${OWNER}.github.io/${REPO}/`
let ok = false
for (let i = 1; i <= 30; i++) {
  await new Promise(r => setTimeout(r, 10000))
  let build = 'n/a'
  const b = await gh('GET', `/repos/${OWNER}/${REPO}/pages/builds/latest`)
  if (b.status === 200 && b.json) build = b.json.status
  let code = 0
  try {
    const res = await fetch(URL_, { redirect: 'follow' })
    code = res.status
  } catch { /* 还没起来 */ }
  console.log(`[${String(i).padStart(2)}] build=${build} http=${code}`)
  if (code === 200) { ok = true; break }
}
console.log(ok ? `PUBLIC_URL=${URL_}` : `PENDING_URL=${URL_} （构建未完成，稍后再访问）`)
