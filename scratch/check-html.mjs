// 静态检查 index.html：内联脚本语法 + getElementById 引用的 id 是否真实存在
// 覆盖 HANDOFF 里 K1「白屏」那类事故：el('side') 拼错名字，页面直接不渲染
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import vm from 'node:vm'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const html = readFileSync(join(root, 'index.html'), 'utf8')

// 1) 提取所有非外链 script 并编译
const scripts = [...html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g)].map(m => m[1])
let bad = 0
scripts.forEach((code, i) => {
  try { new vm.Script(code, { filename: `inline-${i}.js` }); console.log(`SYNTAX OK inline script #${i} (${code.length} chars)`) }
  catch (e) { bad++; console.log(`SYNTAX FAIL inline script #${i}: ${e.message}`) }
})

// 2) 收集 id：静态 HTML + 代码里 innerHTML 模板写出的 id
const staticIds = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]))
const dynIds = new Set([...html.matchAll(/id="([^"$]+)"/g)].map(m => m[1]))
const allIds = new Set([...staticIds, ...dynIds])

// 3) 收集 el('xxx') 调用
const calls = [...html.matchAll(/\bel\('([^']+)'\)/g)].map(m => m[1])
const missing = [...new Set(calls)].filter(id => !allIds.has(id))
if (missing.length) { bad++; console.log(`ID FAIL 引用了不存在的 id: ${missing.join(', ')}`) }
else console.log(`ID OK ${new Set(calls).size} 个 el() 引用全部能在 DOM 或模板里找到`)

// 4) 契约提示：数据文件数量与脚本标签必须一一对应
const srcTags = [...html.matchAll(/<script src="([^"]+)"><\/script>/g)].map(m => m[1])
console.log(`外链数据脚本: ${srcTags.join(', ') || '(none, 已是单文件)'}`)

process.exitCode = bad ? 1 : 0
