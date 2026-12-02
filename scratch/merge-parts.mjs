// parts/SS-TT.json → data*.js（阶段分片）。data 文件是派生产物，禁止手改。
// 用法: node scratch/merge-parts.mjs
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const plan = JSON.parse(readFileSync(join(root, 'plan', 'topics.json'), 'utf8'))
const partsDir = join(root, 'parts')
if (!existsSync(partsDir)) { console.error('parts/ 不存在，先让 agent 产出内容'); process.exit(2) }

// 收集 parts
const content = {}
for (const f of readdirSync(partsDir).filter(x => x.endsWith('.json'))) {
  const p = JSON.parse(readFileSync(join(partsDir, f), 'utf8'))
  Object.assign(content, p.leaves || {})
}

// JSON → JS 字面量：把 < 转义，避免正文里的 </script> 提前闭合内联脚本
const js = v => JSON.stringify(v, null, 2).replace(/</g, '\\u003c')

// 阶段 → 分片文件
const SHARD = { '01': 'data.js', '02': 'data.js', '03': 'data2.js', '04': 'data2.js', '05': 'data3.js', '06': 'data3.js', '07': 'data4.js', '08': 'data4.js' }

let totalLeaf = 0, filled = 0, objN = 0, subN = 0
const shards = {}
for (const st of plan.stages) {
  const file = SHARD[st.id]
  if (!file) { console.error(`阶段 ${st.id} 没有对应分片`); process.exit(1) }
  ;(shards[file] ||= []).push(st)
  for (const tp of st.topics) for (const lf of tp.leaves) {
    totalLeaf++
    const c = content[lf.id]
    if (c) { filled++; objN += (c.objective || []).length; subN += (c.subjective || []).length }
  }
}

const HEAD = `/* 自动生成，请勿手改。真源：parts/*.json（由 scratch/merge-parts.mjs 合成）
   契约：tree{stages→topics→leaves} + content{<leafId>:{concept,principle,objective,subjective}} */\n`

for (const [file, stages] of Object.entries(shards)) {
  // 只把本分片确实有内容的知识点写进去，避免空壳膨胀
  const sub = {}
  for (const st of stages) for (const tp of st.topics) for (const lf of tp.leaves) {
    if (content[lf.id]) sub[lf.id] = content[lf.id]
  }
  let out = HEAD
  out += 'window.LANGTREE_STAGES = window.LANGTREE_STAGES || [];\n'
  out += 'window.LANGTREE_CONTENT = window.LANGTREE_CONTENT || {};\n\n'
  for (const st of stages) out += `LANGTREE_STAGES.push(${js(st)});\n\n`
  out += `Object.assign(LANGTREE_CONTENT, ${js(sub)});\n`
  if (file === 'data4.js') {
    out += `
window.LANGTREE_META = {
  builtAt: '${new Date().toISOString().slice(0, 10)}',
  lang: 'python',
  note: '${plan.stats.stages} 阶段 / ${plan.stats.topics} 主题 / ${totalLeaf} 知识点，每点含原理正文、5 道客观题与 1 道动手题'
};
`
  }
  writeFileSync(join(root, file), out, 'utf8')
  console.log(`wrote ${file}  ${(out.length / 1024).toFixed(1)} KB  stages=${stages.length} content=${Object.keys(sub).length}`)
}

console.log(`\n叶子 ${totalLeaf}，已填充 ${filled}（${(filled / totalLeaf * 100).toFixed(1)}%），客观题 ${objN}，主观题 ${subN}`)
if (filled < totalLeaf) console.log(`缺内容的知识点：${totalLeaf - filled} 个（页面显示「待填充」）`)
