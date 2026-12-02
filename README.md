# langtree · Python 知识树导学

一份可离线打开的 Python 学习地图：**8 阶段 / 32 主题 / 192 个知识点**（960 道客观题 + 192 道动手题）。
每个知识点不是一句话概念，而是**概念拆解 + 原理正文（400–700 字）+ 常见坑 + 5 道客观题 + 1 道动手题**。

线上版：<https://3236740454-cloud.github.io/langtree-python/>

界面沿用 [langtree-java](https://3236740454-cloud.github.io/langtree-java/) 的三栏导学形态：左边是树，中间是正文，顶栏是进度、正确率与错题。

## 能做什么

- **浏览**：阶段 → 主题 → 知识点，三级折叠，难度分三档（基础 / 进阶 / 深入）
- **检索**：`/` 聚焦搜索框，实时过滤并自动展开命中路径
- **读原理**：每点一段原理正文，讲机制、设计动因、失效边界与可验证判据，而不是形容词
- **自测**：每点 5 道四选一，按「概念辨析 / 机制理解 / 陷阱识别 / 代码行为 / 选型取舍」分工，逐题判分并给出解析
- **动手**：每点 1 道编码题，含起始骨架、渐进提示、完整参考实现与自评清单
- **进度**：勾选「标记已掌握」，左侧阶段进度与顶部统计同步
- **正确率**：记录每道题的对错，顶栏显示 `答对/已答 · 百分比`
- **错题本**：答错自动记录，按知识点聚合（显示「几题错、共错几次」），点击跳回原知识点
- **持久化**：进度、答题记录、错题都存在浏览器 localStorage，刷新和重开都不丢

## 快速开始

直接用浏览器打开 `index.html` 即可，不需要任何依赖或构建。

```bash
# 想用本地服务打开（避免个别浏览器对 file:// 的限制）
python -m http.server 8000
# 然后访问 http://127.0.0.1:8000/
```

单文件版在 `dist/python-knowledge-tree.html`，一个文件包含全部数据与逻辑，方便发给别人。

## 目录结构

```
index.html            渲染器：布局、搜索、5 题组、主观题、错题本、进度
data.js               阶段 01-02（自动生成）
data2.js              阶段 03-04（自动生成）
data3.js              阶段 05-06（自动生成）
data4.js              阶段 07-08 + 元信息（自动生成）
build.mjs             把四个 data 内联进 index.html，产出 dist 单文件

plan/plan.mjs         内容规划真源：新增主题与补充叶子
plan/topics.json      gen-plan.mjs 生成的 192 叶完整清单
plan/WRITING-SPEC.md  写作规范（内容产出的验收标准）
parts/SS-TT.json      一主题一片的内容产出

scratch/gen-plan.mjs     规划 → topics.json，并断言每主题 6 叶
scratch/verify-part.mjs  单主题结构闸门（缺叶/短正文/题数不对都会 FAIL）
scratch/merge-parts.mjs  parts → data*.js
scratch/verify-all.mjs   合并后的全量校验
scratch/check-html.mjs   渲染器语法与 id 引用检查（防白屏）
scratch/dump-tree.mjs    不开浏览器打印树结构与填充统计
scratch/deploy.mjs       建仓 / 推送 / 开 Pages / 实测公网地址
```

## 八个阶段

| # | 阶段 | 四个主题 |
|---|------|------|
| 01 | 环境与语言地基 | 解释器与工具链 / 语法骨架 / 数值与文本 / 模块、导入与运行时 |
| 02 | 容器、推导式与迭代 | 内置容器 / 推导式与惰性求值 / 迭代协议 / 对象模型与内存 |
| 03 | 函数、闭包与装饰器 | 函数对象与参数 / 闭包与装饰器 / 生成器与协程雏形 / 高阶函数与函数式工具 |
| 04 | 面向对象与类型系统 | 类与实例 / 魔术方法与协议 / 继承、抽象与类型注解 / 元类与对象模型 |
| 05 | 异常、IO 与并发 | 异常与资源 / 文件与序列化 / 并发与异步 / 网络、序列化与协议 |
| 06 | 工程化与测试 | 项目与依赖 / 测试 / 质量与可观测 / 文档、类型与协作 |
| 07 | 数据、Web 与服务 | 数据库 / Web 服务 / 缓存、任务与可观测 / 数据处理与科学计算 |
| 08 | 性能、架构与发布 | 性能 / 架构与扩展 / 发布与运维 / 安全与可靠性 |

## 数据契约

页面读取一个全局对象，分成三段：

```js
LANGTREE = {
  tree: {
    lang, label, source,
    stages: [{ id, title, sub, topics: [{ id, title, leaves: [{ id, t, n, l, k }] }] }]
  },
  content: {
    "<leafId>": {
      concept:    { oneLine, points: [], terms: [{ name, def }] },
      principle:  { body, source, pitfalls: [] },
      objective:  [{ id, q, options: [], answer, explain, tag }],   // 恰好 5 条
      subjective: [{ id, task, scaffold, solution, checks: [], hints: [] }]  // 恰好 1 条
    }
  },
  meta: { builtAt, lang, note }
}
```

- `l` 难度：1 基础 / 2 进阶 / 3 深入
- `k` 一句话坑点，可为空
- `answer` 是正确选项的**下标**（0 起），不是字母
- `source` 一律为 `null`：本机没有 CPython 源码可核对，写文件路径就是编造
- `leafId` 形如 `03-02-01`，**必须稳定**——进度、答题记录与错题都靠它对齐
- 题目 id 约定 `<leafId>-o1` … `-o5`，主观题 `<leafId>-s1`；错题本靠 `replace(/-o\d+$/,'')` 反推所属知识点

## 加一个知识点

`data*.js` 是派生产物，**不要手改**。正确流程：

1. 在 `plan/plan.mjs` 里加叶（新主题加进 `NEW_TOPICS`，既有主题补叶加进 `EXTRA_LEAVES`）
2. `node scratch/gen-plan.mjs` —— 生成 `plan/topics.json`，并断言每主题恰好 6 叶
3. 产出该主题的 `parts/SS-TT.json`（人写或 agent 写，规范见 `plan/WRITING-SPEC.md`）
4. `node scratch/verify-part.mjs --all` —— 必须全 PASS
5. `node scratch/merge-parts.mjs` —— 合成 `data*.js`
6. `node build.mjs` —— 重建单文件

漏写 content 不会报错，页面显示「这个知识点还没有填充正文」，可以先把骨架铺完再逐条补。

## 构建

```bash
node scratch/verify-all.mjs    # 结构与内容契约全量校验
node build.mjs                 # 内联成 dist 单文件，并断言残留外链为 0
```

## 部署

```bash
node scratch/deploy.mjs
```

建仓、推送、启用 Pages 并轮询公网地址，成功时打印 `PUBLIC_URL=...`。
凭据取自 git credential manager，脚本不写盘、不回显 token。

## 许可

MIT
