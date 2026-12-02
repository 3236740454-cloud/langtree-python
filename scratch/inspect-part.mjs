// 抽样检查一片内容的质量分布（不看结构，只看"写得实不实"）
// 用法: node scratch/inspect-part.mjs parts/02-03.json [leafIndex]
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const arg = process.argv[2]
if (!arg) { console.error('用法: node scratch/inspect-part.mjs parts/SS-TT.json [leafIndex]'); process.exit(2) }
const file = arg.includes('/') || arg.includes('\\') ? arg : join(root, 'parts', arg)
const part = JSON.parse(readFileSync(file, 'utf8'))
const ids = Object.keys(part.leaves)

console.log(`topicId=${part.topicId}  leaves=${ids.length}\n`)
console.log('leafId       body   points terms pit  q  subjSol  checks')
for (const id of ids) {
  const c = part.leaves[id]
  const p = c.principle || {}, s = (c.subjective || [])[0] || {}
  console.log([
    id.padEnd(12),
    String((p.body || '').length).padStart(5),
    String((c.concept?.points || []).length).padStart(6),
    String((c.concept?.terms || []).length).padStart(5),
    String((p.pitfalls || []).length).padStart(4),
    String((c.objective || []).length).padStart(2),
    String((s.solution || '').length).padStart(7),
    String((s.checks || []).length).padStart(6)
  ].join(' '))
}

const idx = Number(process.argv[3] || 0)
const sample = part.leaves[ids[idx]]
if (sample) {
  console.log(`\n===== 样本 ${ids[idx]} =====`)
  console.log('【概念】' + sample.concept.oneLine)
  console.log('【要点】\n  - ' + sample.concept.points.join('\n  - '))
  console.log('【原理】\n' + sample.principle.body)
  console.log('【坑】\n  - ' + sample.principle.pitfalls.join('\n  - '))
  console.log('【题目】')
  sample.objective.forEach((q, i) => console.log(`  o${i + 1} [${q.tag}] ${q.q}\n      A ${q.options[0]}\n      B ${q.options[1]}\n      C ${q.options[2]}\n      D ${q.options[3]}\n      答案=${'ABCD'[q.answer]}  解析=${q.explain}`))
  const s = sample.subjective[0]
  console.log(`【主观题】${s.task}\n  骨架 ${s.scaffold.length} 字 / 参考解 ${s.solution.length} 字 / 自评 ${s.checks.length} 条`)
}
