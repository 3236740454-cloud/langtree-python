// 读 data*.js 并打印树结构 + 内容统计（不依赖浏览器）
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import vm from 'node:vm'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const files = ['data.js', 'data2.js', 'data3.js', 'data4.js']

// window 必须就是全局对象本身：data*.js 里先写 window.X 再裸用 X，浏览器靠 window===globalThis 成立
const sandbox = {}
sandbox.window = sandbox
sandbox.globalThis = sandbox
vm.createContext(sandbox)
for (const f of files) {
  const code = readFileSync(join(root, f), 'utf8')
  vm.runInContext(code, sandbox, { filename: f })
}

const stages = sandbox.window.LANGTREE_STAGES || []
const content = sandbox.window.LANGTREE_CONTENT || {}

let leafN = 0, objN = 0, subN = 0, withBody = 0
const lines = []
for (const st of stages) {
  lines.push(`STAGE ${st.id} ${st.title}`)
  for (const tp of st.topics) {
    lines.push(`  TOPIC ${tp.id} ${tp.title} (${tp.leaves.length}叶)`)
    for (const lf of tp.leaves) {
      leafN++
      const c = content[lf.id]
      if (c) { withBody++; objN += (c.objective || []).length; subN += (c.subjective || []).length }
      lines.push(`    ${lf.id} L${lf.l || 1} ${lf.t} | ${lf.n}`)
    }
  }
}
lines.push('')
lines.push(`stages=${stages.length} topics=${stages.reduce((a, s) => a + s.topics.length, 0)} leaves=${leafN} filled=${withBody} objective=${objN} subjective=${subN}`)
console.log(lines.join('\n'))
