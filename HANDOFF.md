# Python 知识树 · 交接文档

> 上一版交接（2026-12-02 早）是 8 阶段 / 24 主题 / 96 知识点、每点一道三选一。
> 本次交接对应一次大改：**8 阶段 / 32 主题 / 192 知识点，每点 5 道客观题 + 1 道动手题**。

## 一、交付状态

| 事项 | 状态 | 证据 |
|------|------|------|
| 渲染器升级（5 客观 + 1 主观） | 完成 | `index.html`，浏览器实测 5 张题卡、主观题四段折叠、正确率统计 |
| 树扩容 96 → 192 叶 | 完成 | `plan/topics.json`，`verify-all.mjs` 断言 8/32/192 |
| 内容填充 | 完成 | `parts/` 32 片全 PASS，960 客观题 + 192 主观题 |
| 单文件产物 | 完成 | `dist/python-knowledge-tree.html`，零外链 |
| 内容流水线 | 完成 | `gen-plan → verify-part → merge-parts → verify-all → build` |
| 移动端 | 完成 | 390×844 实测顶栏不换行、单列可读 |
| GitHub Pages | 完成 | `https://3236740454-cloud.github.io/langtree-python/` |

## 二、产物清单

```
F:\Workspace\Projects\python-knowledge-tree\
  index.html            渲染器（约 24 KB）
  data.js               阶段 01-02（自动生成，勿手改）
  data2.js              阶段 03-04（自动生成）
  data3.js              阶段 05-06（自动生成）
  data4.js              阶段 07-08 + LANGTREE_META（自动生成）
  build.mjs             内联打包 → dist/，断言残留外链为 0

  plan/plan.mjs         扩容规划真源（新增主题 + 补叶）
  plan/topics.json      192 叶完整清单（gen-plan 生成，agent 的输入）
  plan/WRITING-SPEC.md  写作规范（闸门的文字版）
  parts/SS-TT.json      32 片内容产出

  scratch/gen-plan.mjs     规划 → topics.json，断言每主题 6 叶
  scratch/verify-part.mjs  单主题结构闸门
  scratch/merge-parts.mjs  parts → data*.js
  scratch/verify-all.mjs   合并后全量校验
  scratch/check-html.mjs   渲染器语法 + el() 的 id 引用（防白屏）
  scratch/dump-tree.mjs    不开浏览器打印树与填充统计
  scratch/inspect-part.mjs 抽样看内容深度
  scratch/deploy.mjs       建仓 / 推送 / Pages / 实测公网地址
```

## 三、数据契约与三条不变量

页面只读一个全局对象：

```js
LANGTREE.tree    = { lang, label, source, stages: [{ id, title, sub, topics: [{ id, title, leaves: [{ id, t, n, l, k }] }] }] }
LANGTREE.content = { "<leafId>": {
  concept:    { oneLine, points[], terms[{ name, def }] },
  principle:  { body, source, pitfalls[] },
  objective:  [ { id, q, options[4], answer, explain, tag } ],          // 恰好 5 条
  subjective: [ { id, task, scaffold, solution, checks[], hints[] } ]   // 恰好 1 条
} }
LANGTREE.meta    = { builtAt, lang, note }
```

三条不变量，破坏任一条都会丢用户数据或判分错乱：

1. **`leafId` 必须稳定**，形如 `03-02-01`。进度 `py.tree.done.v1`、错题 `py.tree.wrong.v2`、
   答题记录 `py.tree.answered.v2` 都以它为键或前缀。扩容只许新增，不许改既有 id。
2. **`answer` 是下标**（0 起），不是字母。改选项顺序必须同步改 `answer`。
3. **题目 id 约定 `<leafId>-o1` … `-o5`，主观题 `<leafId>-s1`**。错题本靠
   `replace(/-o\d+$/, '')` 反推所属知识点。

> 为什么错题与答题记录是 v2：题目内容在本次重写过，沿用 v1 会让「旧题的对错」挂到「新题」上。
> `done` 保持 v1，因为叶子 id 没变、已掌握状态仍然有效。

## 四、日常维护

### 改一道题

`data*.js` 是派生产物，**不要手改**。真源在 `parts/<主题id>.json`：

1. 改该题 `options` / `answer` / `explain` 三处（必须一起改）
2. `node scratch/verify-part.mjs parts/SS-TT.json` 确认 PASS
3. `node scratch/merge-parts.mjs && node build.mjs`

### 加一个知识点

1. `plan/plan.mjs`：既有主题补叶写进 `EXTRA_LEAVES`，新主题写进 `NEW_TOPICS`
2. `node scratch/gen-plan.mjs` —— 断言每主题恰好 6 叶，叶 id 全局唯一
3. 产出 `parts/SS-TT.json`（人写或 agent 写）
4. `node scratch/verify-part.mjs --all` → 全 PASS
5. `node scratch/merge-parts.mjs && node build.mjs`

### 加一个阶段

`plan.mjs` 的 `NEW_TOPICS` 里 `stage` 用 `'09'`，`merge-parts.mjs` 的 `SHARD` 里把 `'09'` 指到
某个 data 文件（或新增 `data5.js` 并在 `build.mjs` 的 `dataFiles` 里登记）。

## 五、构建

```bash
node scratch/verify-all.mjs   # 结构 + 内容契约全量校验
node build.mjs                # 内联成 dist 单文件，残留外链必须为 0
```

## 六、验收清单（改完必跑）

| # | 检查项 | 期望 |
|---|--------|------|
| 1 | `document.querySelectorAll('.stage').length` | 8 |
| 2 | `document.querySelectorAll('.leaf').length` | 192 |
| 3 | 顶栏「填充」 | 192/192 |
| 4 | 搜索 `asyncio` | 命中并自动展开祖先 |
| 5 | 任选一叶 | `.qcard` 数量 = 5 |
| 6 | 答错一题 | 「答错了，正确选项是 X」+ 解析点名多个选项 + 错题 +1 |
| 7 | 顶栏「答题」 | 变成 `0/1 · 0%` 形式 |
| 8 | 点「重做本组」 | 题组归零，但正确率与错题本保留 |
| 9 | 错题本 | 按知识点聚合，显示「N 题 · 错 M 次」 |
| 10 | 主观题 | 骨架 / 提示 / 参考解 / 自评清单 四段都在 |
| 11 | 刷新 | 已学、答题、错题都还在 |
| 12 | `node build.mjs` | `残留外链=0` |
| 13 | 390px 宽 | 顶栏一行放下，按钮不竖排 |

## 七、已知问题（都是真踩过的）

| 编号 | 现象 | 根因 | 处理 |
|------|------|------|------|
| K1 | 整页空白，树不渲染 | `el()` 用 `querySelector` 却传 id | 已改 `getElementById`；`check-html.mjs` 静态拦 |
| K2 | 选项点了没反应，提交始终禁用 | 首次进详情 `state.quiz` 为 null，监听里赋值抛错 | 渲染时补初始态 |
| K3 | 构建产物大小等于源文件，外链还在 | PowerShell 版构建替换静默失败 | 改 Node 版并断言残留数 |
| **K4** | workflow 整批失败：`subagent limit reached (active child limit: 8)` | `parallel(n)` 同时启动全部，宿主并发上限 8 | **自己分批，每批 ≤8，批间顺序执行**；有别的 workflow 在跑时先减预算 |
| **K5** | 中途看 `parts/` 缺叶，或出现 `__MARKER__` | agent 增量写文件，不是失败 | 以 agent 自报 PASS 或事后 `verify-part --all` 为准，中途采样只看进度 |
| **K6** | `.ps1` 里中文全乱、解析器报「字符串缺少终止符」 | PowerShell 5.1 按本地 ANSI 读 UTF-8 无 BOM 脚本 | 脚本改用 Node（`deploy.mjs`），别在 ps1 里写中文 |
| **K7** | 改了 `data*.js` 页面还是旧内容 | `file://` 缓存了外部脚本 | 硬刷新：CDP `Page.reload{ignoreCache:true}` 或 Ctrl+Shift+R |
| **K8** | 手机顶栏按钮文字竖排、品牌被搜索框压住 | header 未做小屏收缩 | `.brand{flex:0 0 auto}` + `.btn{white-space:nowrap}` + 小屏隐藏副标题 |
| **K9** | 建仓 API 返回 `Problems parsing JSON` | PowerShell 发中文 body 按 ANSI 编码 | 用 UTF-8 字节或改用 Node 的 fetch |
| **K10** | workflow 文件都写完了却不推进下一阶段 | 子 agent 完成后收尾慢，占用并发名额 | 产物已全 PASS 时直接 kill，自己发下一批 |

**白屏快速定位**：先看 `window.LANGTREE` 是否存在且 `stages.length === 8`。
数据在、DOM 空 → 渲染脚本抛错，跑 `node scratch/check-html.mjs` 查 id 引用。
数据都没有 → data 文件路径或语法问题，`node scratch/verify-all.mjs` 查。

## 八、部署

```bash
node scratch/deploy.mjs
```

一条命令做完：建仓 → `git push main` → 启用 Pages（`Deploy from a branch`，`/` 根目录）→ 轮询公网地址。
成功时打印 `PUBLIC_URL=https://3236740454-cloud.github.io/langtree-python/`。

凭据取自 git credential manager（本机已存 `3236740454-cloud` 的 PAT，scopes 含 `repo`），
脚本不写盘、不回显 token。仓库根的 `.nojekyll` 已在库中，Pages 不走 Jekyll。

发布后自检：打开首页确认「填充 192/192」，控制台 `document.querySelectorAll('.leaf').length === 192`，
再刷新一次确认进度仍在（线上是独立 origin，与本地两套进度）。

## 九、内容口径

- **原理不是概念**：`principle.body` 必须写到 400–700 字，讲清机制、设计动因、失效边界、
  可验证结论。实测 192 叶的 `body` 中位数在 700 字左右。
- **`source` 一律 null**：本机没有 CPython 源码可核对，写文件路径就是编造。
  Java 版有 `vendor/jdk25-src` 可以真打开验证，Python 版没有，所以宁可全部放弃锚点。
- **五题分工固定**：概念辨析 / 机制理解 / 陷阱识别 / 代码行为 / 选型取舍，不许五题同质。
- **正确选项要散开**：整主题 30 题里 A/B/C/D 都要出现，`verify-all.mjs` 会查分布。

## 十、下一步

1. **接 DSH 插件**：把 `data*.js` 转成 `data/python.json`（字段不变，`leaf.id` 直接复用），
   插件进度才能与网页版对齐。
2. **可选加语言切换**：C / Python / Java 共用一套渲染器，切 `LANGTREE.tree.lang` 即可。
3. **主观题自动判分**：目前是自评清单，没有跑代码的沙箱；要自动化得引入浏览器端 Pyodide 或后端执行。
