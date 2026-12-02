// 单主题 parts 文件结构闸门。用法:
//   node scratch/verify-part.mjs parts/01-01.json
//   node scratch/verify-part.mjs --all
import { readFileSync, existsSync } from 'node:fs'
import { dirname, join, basename } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const plan = JSON.parse(readFileSync(join(root, 'plan', 'topics.json'), 'utf8'))
const planByTopic = new Map()
for (const st of plan.stages) for (const tp of st.topics) planByTopic.set(tp.id, tp)

const TAGS = new Set(['concept', 'principle', 'practice', 'pitfall', 'tradeoff', 'boundary'])
// 禁止出现的凑数词（正文与题干）
const BANNED = ['大约', '某个文件', '大概是', '诸多因素', '待补充', 'TODO', '略过', '等等等', '某种程度上', '众所周知']
const letters = s => [...new Set(String(s).match(/[ABCD]/g) || [])]
const cn = s => String(s || '').length

function fail(errs, id, msg) { errs.push(`${id} :: ${msg}`) }

function checkPart(file) {
  const errs = []
  const topicId = basename(file, '.json')
  const tp = planByTopic.get(topicId)
  if (!tp) return [`${topicId} :: 不是 plan 里的主题 id`]

  let part
  try { part = JSON.parse(readFileSync(file, 'utf8')) } catch (e) { return [`${topicId} :: JSON 解析失败 ${e.message}`] }

  if (part.topicId !== topicId) fail(errs, topicId, `topicId 字段 ${part.topicId} 与文件名不一致`)
  const got = Object.keys(part.leaves || {})
  const want = tp.leaves.map(l => l.id)
  for (const id of want) if (!got.includes(id)) fail(errs, topicId, `缺少叶子 ${id}`)
  for (const id of got) if (!want.includes(id)) fail(errs, topicId, `多余叶子 ${id}（不属于本主题）`)

  const seenQ = new Set(), seenOne = new Set()
  for (const id of want) {
    const c = part.leaves?.[id]
    if (!c) continue
    // C3 概念
    if (cn(c.concept?.oneLine) < 10) fail(errs, id, 'concept.oneLine 过短(<10)')
    if (seenOne.has(c.concept?.oneLine)) fail(errs, id, 'concept.oneLine 与同主题其它叶重复')
    seenOne.add(c.concept?.oneLine)
    const pts = c.concept?.points
    if (!Array.isArray(pts) || pts.length < 3) fail(errs, id, 'concept.points 少于 3 条')
    else pts.forEach((p, i) => { if (cn(p) < 15) fail(errs, id, `concept.points[${i}] 过短(<15)`) })
    const terms = c.concept?.terms
    if (!Array.isArray(terms) || terms.length < 2) fail(errs, id, 'concept.terms 少于 2 条')
    else terms.forEach((t, i) => {
      if (!t?.name || !t?.def) fail(errs, id, `concept.terms[${i}] 缺 name/def`)
      else if (cn(t.def) < 10) fail(errs, id, `concept.terms[${i}].def 过短(<10)`)
    })
    // C6 原理
    if (cn(c.principle?.body) < 300) fail(errs, id, `principle.body 过短(${cn(c.principle?.body)}<300)`)
    const pit = c.principle?.pitfalls
    if (!Array.isArray(pit) || pit.length < 2) fail(errs, id, 'principle.pitfalls 少于 2 条')
    else pit.forEach((p, i) => { if (cn(p) < 20) fail(errs, id, `principle.pitfalls[${i}] 过短(<20)`) })
    // C8 source 必须为 null：本机无 CPython 源码可核，禁编造路径
    if (!('source' in (c.principle || {}))) fail(errs, id, 'principle.source 字段缺失（无锚点也必须显式写 null）')
    else if (c.principle.source !== null) fail(errs, id, `principle.source 必须为 null，收到 ${JSON.stringify(c.principle.source)}`)

    // C9-C14 客观题
    const obj = c.objective
    if (!Array.isArray(obj) || obj.length !== 5) fail(errs, id, `objective 必须 5 题，实际 ${Array.isArray(obj) ? obj.length : 'N/A'}`)
    else obj.forEach((q, i) => {
      const qid = `${id}-o${i + 1}`
      if (q.id !== qid) fail(errs, id, `objective[${i}].id 应为 ${qid}，实际 ${q.id}`)
      if (cn(q.q) < 15) fail(errs, id, `${qid}.q 过短(<15)`)
      if (seenQ.has(q.q)) fail(errs, id, `${qid}.q 与其它题重复`)
      seenQ.add(q.q)
      if (!Array.isArray(q.options) || q.options.length !== 4) fail(errs, id, `${qid}.options 必须 4 项`)
      else {
        q.options.forEach((o, k) => { if (cn(o) < 2) fail(errs, id, `${qid}.options[${k}] 过短`) })
        if (new Set(q.options).size !== 4) fail(errs, id, `${qid}.options 有重复项`)
      }
      if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer > 3) fail(errs, id, `${qid}.answer 必须是 0..3 整数`)
      if (cn(q.explain) < 40) fail(errs, id, `${qid}.explain 过短(<40)`)
      if (letters(q.explain).length < 2) fail(errs, id, `${qid}.explain 必须点名至少 2 个选项字母（说明各错在哪）`)
      if (!TAGS.has(q.tag)) fail(errs, id, `${qid}.tag 非法: ${q.tag}`)
    })
    // C15 主观题
    const sub = c.subjective
    if (!Array.isArray(sub) || sub.length !== 1) fail(errs, id, 'subjective 必须恰好 1 题')
    else {
      const s = sub[0]
      if (s.id !== `${id}-s1`) fail(errs, id, `subjective[0].id 应为 ${id}-s1`)
      if (cn(s.task) < 20) fail(errs, id, 'subjective.task 过短(<20)')
      if (cn(s.solution) < 40) fail(errs, id, 'subjective.solution 过短(<40)')
      if (!Array.isArray(s.checks) || s.checks.length < 3) fail(errs, id, 'subjective.checks 少于 3 条')
      if (!Array.isArray(s.hints) || s.hints.length < 2) fail(errs, id, 'subjective.hints 少于 2 条')
      if (!s.scaffold) fail(errs, id, 'subjective.scaffold 缺失')
    }
    // C16 凑数词
    const blob = JSON.stringify(c)
    for (const w of BANNED) if (blob.includes(w)) fail(errs, id, `出现凑数词「${w}」`)
  }
  return errs
}

const args = process.argv.slice(2)
let files = []
if (args[0] === '--all') {
  files = [...planByTopic.keys()].map(t => join(root, 'parts', t + '.json')).filter(existsSync)
} else if (args.length) {
  files = args.map(a => (a.includes('\\') || a.includes('/')) ? a : join(root, 'parts', a))
} else {
  console.error('用法: node scratch/verify-part.mjs parts/01-01.json | --all')
  process.exit(2)
}

let bad = 0
for (const f of files) {
  if (!existsSync(f)) { console.log(`FAIL ${basename(f)} :: 文件不存在`); bad++; continue }
  const errs = checkPart(f)
  if (errs.length) { bad++; console.log(`FAIL ${basename(f)} (${errs.length})`); errs.slice(0, 40).forEach(e => console.log('  - ' + e)) }
  else console.log(`PASS ${basename(f)}`)
}
console.log(`\n合计 ${files.length} 片，通过 ${files.length - bad}，失败 ${bad}`)
process.exitCode = bad ? 1 : 0
