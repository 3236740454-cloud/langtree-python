// 合并后的全量校验：data*.js 是否与 plan 完全一致，内容是否满足 5+1 契约
// 用法: node scratch/verify-all.mjs
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import vm from 'node:vm'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const plan = JSON.parse(readFileSync(join(root, 'plan', 'topics.json'), 'utf8'))

const sandbox = {}
sandbox.window = sandbox
sandbox.globalThis = sandbox
vm.createContext(sandbox)
for (const f of ['data.js', 'data2.js', 'data3.js', 'data4.js']) {
  vm.runInContext(readFileSync(join(root, f), 'utf8'), sandbox, { filename: f })
}
const stages = sandbox.LANGTREE_STAGES || []
const content = sandbox.LANGTREE_CONTENT || {}
const meta = sandbox.LANGTREE_META || {}

const errs = []
const fail = (id, m) => errs.push(`${id} :: ${m}`)

// 1) 树结构与 plan 对齐
if (stages.length !== plan.stages.length) fail('tree', `阶段数 ${stages.length} ≠ ${plan.stages.length}`)
plan.stages.forEach((ps, si) => {
  const s = stages[si]
  if (!s || s.id !== ps.id) { fail(ps.id, '阶段缺失或顺序错'); return }
  if (s.topics.length !== ps.topics.length) fail(ps.id, `主题数 ${s.topics.length} ≠ ${ps.topics.length}`)
  ps.topics.forEach((pt, ti) => {
    const t = s.topics[ti]
    if (!t || t.id !== pt.id) { fail(pt.id, '主题缺失或顺序错'); return }
    if (t.leaves.length !== pt.leaves.length) fail(pt.id, `叶数 ${t.leaves.length} ≠ ${pt.leaves.length}`)
    pt.leaves.forEach((pl, li) => {
      const l = t.leaves[li]
      if (!l || l.id !== pl.id) fail(pl.id, '叶子缺失或顺序错')
      else if (l.t !== pl.t) fail(pl.id, `标题被改动：${l.t} ≠ ${pl.t}`)
    })
  })
})

// 2) 内容完整性
let leafN = 0, filled = 0, objN = 0, subN = 0
const qids = new Set()
const ansDist = [0, 0, 0, 0]
for (const st of stages) for (const tp of st.topics) for (const lf of tp.leaves) {
  leafN++
  const c = content[lf.id]
  if (!c) { fail(lf.id, '无内容'); continue }
  filled++
  if (!c.concept?.oneLine) fail(lf.id, 'oneLine 缺失')
  if (!c.principle?.body) fail(lf.id, 'principle.body 缺失')
  if (c.principle.source !== null) fail(lf.id, 'principle.source 必须为 null')
  const obj = c.objective || []
  objN += obj.length
  if (obj.length !== 5) fail(lf.id, `客观题 ${obj.length} ≠ 5`)
  obj.forEach((q, i) => {
    if (q.id !== `${lf.id}-o${i + 1}`) fail(lf.id, `题目 id 顺序错：${q.id}`)
    if (qids.has(q.id)) fail(lf.id, `题目 id 重复：${q.id}`)
    qids.add(q.id)
    if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer > 3) fail(lf.id, `${q.id} answer 非法`)
    else ansDist[q.answer]++
  })
  const sub = c.subjective || []
  subN += sub.length
  if (sub.length !== 1) fail(lf.id, `主观题 ${sub.length} ≠ 1`)
}

// 3) 主题内答案分布不应全挤在一个字母
for (const st of stages) for (const tp of st.topics) {
  const pool = []
  for (const lf of tp.leaves) for (const q of (content[lf.id]?.objective || [])) pool.push(q.answer)
  const uniq = new Set(pool)
  if (pool.length === 30 && uniq.size < 4) fail(tp.id, `30 道题只用了 ${uniq.size} 个选项位，分布失衡`)
}

console.log(`阶段 ${stages.length} / 主题 ${stages.reduce((a, s) => a + s.topics.length, 0)} / 叶子 ${leafN}`)
console.log(`内容填充 ${filled}/${leafN}，客观题 ${objN}，主观题 ${subN}`)
console.log(`答案分布 A=${ansDist[0]} B=${ansDist[1]} C=${ansDist[2]} D=${ansDist[3]}`)
console.log(`meta: ${JSON.stringify(meta)}`)
if (errs.length) {
  console.log(`\nFAIL ${errs.length} 项：`)
  errs.slice(0, 60).forEach(e => console.log('  - ' + e))
  process.exitCode = 1
} else {
  console.log('\nPASS 全量校验通过')
}
