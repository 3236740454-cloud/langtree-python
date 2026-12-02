// 合并「既有树」与「扩容规划」，输出 agent 消费用的完整主题清单
// 用法: node scratch/gen-plan.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import vm from 'node:vm'
import { NEW_TOPICS, EXTRA_LEAVES } from '../plan/plan.mjs'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const sandbox = {}
sandbox.window = sandbox
sandbox.globalThis = sandbox
vm.createContext(sandbox)
for (const f of ['data.js', 'data2.js', 'data3.js', 'data4.js']) {
  vm.runInContext(readFileSync(join(root, f), 'utf8'), sandbox, { filename: f })
}

const base = sandbox.window.LANGTREE_STAGES || []

// 既有叶 + 计划新增叶
for (const st of base) {
  for (const tp of st.topics) {
    const extra = EXTRA_LEAVES[tp.id] || []
    const seen = new Set(tp.leaves.map(l => l.id))
    for (const lf of extra) {
      if (seen.has(lf.id)) throw new Error(`重复叶 id: ${lf.id}`)
      tp.leaves.push({ ...lf, isNew: true })
    }
    tp.leaves.sort((a, b) => a.id.localeCompare(b.id))
  }
  // 追加该阶段的新主题
  for (const nt of NEW_TOPICS.filter(t => t.stage === st.id)) {
    if (st.topics.some(t => t.id === nt.id)) throw new Error(`重复主题 id: ${nt.id}`)
    st.topics.push({ id: nt.id, title: nt.title, leaves: nt.leaves.map(l => ({ ...l, isNew: true })) })
  }
}

// 校验：每主题 6 叶、id 唯一、叶 id 与主题前缀一致
const allLeaf = new Set()
let leafCount = 0
for (const st of base) {
  for (const tp of st.topics) {
    if (tp.leaves.length !== 6) throw new Error(`${tp.id} 叶数为 ${tp.leaves.length}，应为 6`)
    for (const lf of tp.leaves) {
      if (!lf.id.startsWith(tp.id + '-')) throw new Error(`${lf.id} 不属于主题 ${tp.id}`)
      if (allLeaf.has(lf.id)) throw new Error(`叶 id 全局重复: ${lf.id}`)
      allLeaf.add(lf.id)
      leafCount++
    }
  }
}

const out = { stages: base, stats: { stages: base.length, topics: base.reduce((a, s) => a + s.topics.length, 0), leaves: leafCount } }
mkdirSync(join(root, 'plan'), { recursive: true })
writeFileSync(join(root, 'plan', 'topics.json'), JSON.stringify(out, null, 2), 'utf8')
console.log(`plan/topics.json  stages=${out.stats.stages} topics=${out.stats.topics} leaves=${out.stats.leaves}`)
