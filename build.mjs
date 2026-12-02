// 把 index.html + data*.js 打包成单个可分发的 HTML
// 用法：node build.mjs
import { readFileSync, writeFileSync, mkdirSync, statSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = dirname(fileURLToPath(import.meta.url))
const dataFiles = ['data.js', 'data2.js', 'data3.js', 'data4.js']

let html = readFileSync(join(root, 'index.html'), 'utf8')

for (const f of dataFiles) {
  const tag = `<script src="${f}"></script>`
  if (!html.includes(tag)) throw new Error(`index.html 里找不到 ${tag}`)
  const code = readFileSync(join(root, f), 'utf8')
  // 必须用函数形式：内容里含 $& / $' / $1 这类序列时，字符串形式的 replacement 会被当成替换模式，
  // 导致内联结果被错误展开（实测表现为内联后仍残留 <script src= 且体积异常）
  html = html.replace(tag, () => `<script>\n${code}\n</script>`)
}

const outDir = join(root, 'dist')
mkdirSync(outDir, { recursive: true })
const out = join(outDir, 'python-knowledge-tree.html')
writeFileSync(out, html, 'utf8')

const kb = (statSync(out).size / 1024).toFixed(1)
const left = (html.match(/<script\s+src=/g) || []).length
// 额外断言：单文件里不该再出现任何外部脚本引用
const external = (html.match(/<script[^>]*\bsrc\s*=/g) || []).length
console.log(`built: ${out}  ${kb} KB  残留外链=${left} 外部脚本=${external}`)
if (left !== 0 || external !== 0) {
  console.error('构建失败：单文件里仍有外部脚本引用')
  process.exitCode = 1
  process.exit(1)
}
