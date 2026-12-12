# 客户端注释存档（v1.5 迁移）

> 2026-12-13：`src/dsh/client/client.js` 的表现层重构把 77 段长注释（共 601 行）从代码里迁到这里。
> 代码里每处只留一行摘要 + 指到本文件的锚点。**迁移只搬注释，没有改动任何一行代码。**
> 锚点形如 `#<owner>-<序号>`；owner 是该注释块下方最近的函数 / 常量名，`top` 表示文件级说明。
> 保留在代码里的注释：≤3 行的短注释、文件头、以及两条被守卫当作切片锚点的注释（`V1.0「Skill 评测」卡` / `V1.2「Skill 证据」卡（`）。


## React

### react-01 · 原 L63–L66

```text
// 触发边界（V1.4）：回答**另一个**问题 —— 这个 Skill 该在什么任务里被加载。它复用同一个
// 「Skill 评测」模块与同一条路由，但身份与语义是独立的：触发用例的 `caseId` **不含** Skill 指纹
// （所以改完 description 还能拿同一组用例复测）。词表、三态、对照四态与限制文案全部从这一支取 ——
// 界面自己不许现写一句结论，也不许把「没读到」说成「没触发」。
```

### react-02 · 原 L74–L78

```text
// 证据（V1.2）：把上面这些已经取好的事实收进**同一套三态语义**（Declared / Observed /
// Unavailable），再交给界面画。这样做不是因为界面需要多一个工具，而是因为「这句话是 Skill
// 自己说的，还是系统观察到的」这个问题必须在**一个**地方回答 —— 散在每个卡片里各写一套状态词，
// 迟早会出现两张卡对同一件事给出两种说法。它同样是零依赖纯函数，`evidenceId` 由规范输入串
// 决定（不用时间、不用随机数），所以同一份事实每次都得到同一个 id。
```

## VIEW_KEY

### view_key-01 · 原 L129–L132

```text
  // 二级页面（详情 + 停在哪个模块）记在**会话级**存储里：宿主没关就还在同一个浏览会话，
  // 回来时应该还在刚才那一页；窗口一关就没了 —— 正好是「没关宿主」的语义。一级页面（两个
  // 列表）走的仍是 localStorage + 宿主偏好那条路，两者不是一回事：前者是「我刚才在读哪份
  // SKILL.md」，后者是「我默认从哪个列表开始」。
```

## PAGE_KEY

### page_key-01 · 原 L134–L139

```text
  // 宿主偏好文件里的 IA 版本号，与 `src/storage/preference-store.mjs` 的 `PREFERENCES_VERSION` 成对
  // （`scripts/verify-project.mjs` 的 PREFERENCE_VERSION_OK 钉住两处一致）。
  // 为什么要看版本：旧版第一屏是「运行流程」，而它把这个缺省值当成"用户选择"写进了文件，于是升级后
  // 插件仍然开在运行地图上——正好是这次重构要换掉的那一屏。文件里没有字段能区分"选择"和"旧缺省"，
  // 所以**没有版本号的偏好一律视为"从未表达过"**，回落到 query / localStorage / 新的第一屏。
  // 这样旧宿主（还不带 version）与新宿主（带 version）都能得到正确结果，不必等宿主重启。
```

## top

### top-01 · 原 L1204–L1209

```text
  // 样式表是**整份文档级**的东西，但它的生命周期一直挂在插件上下文上：上下文被拆掉（宿主重启、
  // HMR 重连、配置热载）而这一屏还挂在屏幕上时，样式会跟着上下文一起消失，留下一屏「有 DOM、
  // 没样式」的界面 —— 2026-10-05 用户报障的那一屏正是这个形状（「已安装的 Skill」大标题可见、
  // 搜索框被挤到下一行、卡片退回普通按钮）。所以让**界面自己**也确认一次：每次渲染只看一眼，
  // 一张都没有就补一张（幂等；正常路径下这一次 getElementById 就是全部代价）。
  // 它不碰上面那套归属规则：谁最后装谁拥有、谁装谁摘，界面只负责「一张都没有」这一种情况。
```

## ensureStylesheet

### ensurestylesheet-01 · 原 L1214–L1220

```text
  /**
   * Install React Flow's own stylesheet.
   *
   * It travels inside the bundle as text (`.css` is loaded as text at build time)
   * because the client ships as a single script and cannot fetch a second file. It
   * lives under its own style id so the two stylesheets have independent lifetimes.
   */
```

## shortHash

### shorthash-01 · 原 L1232–L1238

```text
  /**
   * §31 Runtime Fingerprint — the reserved structure.
   *
   * Every pattern renders as "not yet derived", in words. Six empty boxes without that
   * sentence would read as "this run has no patterns", which is a different claim from
   * "nobody has derived them" — and this project does not let those two look alike.
   */
```

## last

### last-01 · 原 L1278–L1284

```text
  /**
   * 一个足够小、且**以转义为先**的 Markdown 渲染器。
   *
   * 它只产出 React 元素，从不使用 `dangerouslySetInnerHTML`，所以 Skill 正文里的任何标记都
   * 只是文本。标题的 `id` 取自服务端 outline 的行号映射（`anchorStepsToOutline` 用的是同一
   * 套行号），因此「点步骤 → 定位段落」不会因为前端二次 slug 规则不同而锚错。
   */
```

## blockStart

### blockstart-01 · 原 L1370–L1376

```text
  /**
   * v0.6 §6.3「调用方式」这一个字段的**唯一**措辞来源（卡片、左栏、页头都用它）。
   *
   * 它和「这次加载是怎么发起的」分开是因为两者回答的问题不同：前者问「这次加载是怎么发起的」，
   * 未知时只能说「未知来源」；这个问「这个 Skill 是怎么被调用的」，没有加载记录时正确的
   * 说法是「未使用」——把「没有记录」写成「未知」会让人以为发生过一次查不清的调用。
   */
```

## definitionStatusText

### definitionstatustext-01 · 原 L1465–L1472

```text
  /**
   * 第一屏的空态 / 错误态判定。
   *
   * 抽成纯函数是因为这里是**唯一**知道「宿主拉不到列表」和「宿主说列表是空的」是两件事的
   * 地方。前者在升级窗口里必然出现：新的客户端先落地，旧的宿主进程还在跑，`/skills` 直接
   * 404；如果它和「暂未加载」共用一句话，页头（计数来自收据）和正文就会在同一屏上互相
   * 打脸。纯函数还能直接测——组件里的 useEffect 在冒烟测试里根本不执行。
   */
```

## resolveSkillListState

### resolveskillliststate-01 · 原 L1487–L1497

```text
  /**
   * v0.6 §10.2 的锚点对齐：把译文里的标题按**顺序**对回原文 outline 的 id。
   *
   * 为什么顺序对齐是成立的：`buildTranslationMessages` 的硬规则 2/3 要求「不增加、不删除、
   * 不合并、不拆分任何段落」「不改变任何标题的层级与数量」，`inspectTranslation` 也会逐条
   * 检查标题数量与层级。所以译文第 i 个标题就是原文第 i 个标题，这是被上游保证过的对应关系，
   * 不是猜的。
   *
   * 但对应关系一旦不成立（数量或层级对不上），这里**必须返回空数组**：宁可让目录点不动，
   * 也不能把 id 错位地挂到别的段落上 —— 那会让用户点「Workflow」跳到「Examples」。
   */
```

## escapeSelector

### escapeselector-01 · 原 L1528–L1534

```text
  /**
   * v0.6 §6/§7 的 Skill Card，两个列表页共用。
   *
   * §6.3：主体只说四件事 —— 名称、描述、已加载次数、调用方式。SHA、来源、定义状态这类辅助
   * 事实进 pill；Runtime 节点、MCP、CLI 链路**不进卡片主体**（§6.3 末句）。
   * 卡片整体是一个 `<button>`：§6.4 要求点它就直接进 Skill Detail，不进入任何 Runtime 画布。
   */
```

## SkillCard

### skillcard-01 · 原 L1556–L1562

```text
  /**
   * v0.6 §6「本次 Skill」：第一屏是**这次对话真的加载过的 Skill 卡片**。
   *
   * 它不是运行视图：没有画布、没有节点/边计数，空的时候也不显示 Runtime 图谱占位（§6.5）。
   * `list` 是渲染冒烟测试的注入口（那个测试的 react stub 不跑 useEffect，fetch 永远不会发生，
   * 于是卡片、`resolveSkillListState` 的每一条分支都执行不到），平时由这里的 fetch 填。
   */
```

## title

### title-01 · 原 L1614–L1633

```text
  /**
   * v0.6 §8 Skill Detail —— 插件里**唯一的二级页面**。
   *
   * §9.1：SKILL.md 是这一页的主体，**不是**某个证据面板里的一个 Tab。所以右栏整块是文档，
   * 切换轴只有「原文 / 中文预览」一条（§12），左栏只回答「这是哪个 Skill、它的定义是什么、
   * 它从哪来」（§8.2 / §10.2）——左栏不是第二个导航系统。
   *
   * §8.4：返回的是**进入前的那个列表**，所以 `onBack` 由调用方给，这里不写死任何一个。
   *
   * §12.4：译文只活在内存里 —— 不写 localStorage、不写 sessionStorage、不进会话、不落盘。
   * 定义指纹变了就换一份（`alignOutlineToTranslation` 的注释说明为什么「结构没被破坏」是
   * 上游保证的）；指纹没变、只是切到别的 Skill 再切回来，则从模块级缓存里取回，不再重译。
   */
  /**
   * 二级页的返回键。它现在住在顶栏里 —— 顶栏原先那行「本次 Skill / DSH_Skill_Trace · …」
   * 和正文的标题说的是同一件事，删掉之后那个位置正好归返回键（用户截图指出）。
   *
   * 返回目标来自**进入时的那张列表**（§8.4），所以这里只接一个算好的标签，
   * 不写死任何目标。
   */
```

## meta

### meta-01 · 原 L1649–L1661

```text
  /**
   * 框架里的一个小节。
   *
   * 可点是因为锚点来自**同一份** `definition.outline`；没有锚点的（比如从 description 合成出来的
   * Trigger）渲染成 `div` —— 一个点了没反应的按钮，比一个不可点的元素更糟。
   */
  /**
   * 小节的显示名：原文标题，或者它真正的**来源**。
   *
   * 合成出来的小节写成「（来自 Skill 描述）」而不是「（无标题）」：前者说的是一处来源，
   * 后者听起来像原文掉了个标题 —— 而原文本来就没有这一节。框架里的小节卡与「其它章节」
   * 的行共用这一个函数，两处才不会在同一个问题上给两个说法。
   */
```

## body

### body-01 · 原 L1697–L1703

```text
  /**
   * Skill Blueprint 的五站 —— 一次**阅读路径**，不是 Agent 的执行顺序。
   *
   * WHY / WHEN / HOW / WITH / RESULT 各对应一个框架角色。五站**永远全部出现**：一个 SKILL.md
   * 没有写「验证」是一件事，把它从阅读路径里悄悄拿掉是另一件事 —— 缺席写成「未声明」，
   * 读者才知道自己看到的是「原文没有」，而不是「界面没显示」。
   */
```

## BLUEPRINT_STOPS

### blueprint_stops-01 · 原 L1712–L1718

```text
  /**
   * 渐进披露每一站的一句话说明。
   *
   * 它说的是**这一站做什么**，不是这个 Skill 的事实：`DISCLOSURE_CHAIN` 的六个 id 是核心层
   * 固定的常量，所以这里的每一句都对每个 Skill 成立。出现一个核心层新加、这里还没写说明的
   * 站，就只显示站名 —— 界面不替它编一句解释。
   */
```

## DISCLOSURE_STAGE_HINTS

### disclosure_stage_hints-01 · 原 L1728–L1733

```text
  /**
   * 结构地图的每一格 = 一个框架角色（外加兜底的「其它章节」）。
   *
   * 角色顺序来自核心层 `FRAMEWORK_ROLES`，界面不重排、不增删：正文里没有任何小节的角色照样
   * 出现，靠 `declared` 标出它是空的 —— 一张「只有命中的角色」的地图会把缺席读成不存在。
   */
```

## covered

### covered-01 · 原 L1771–L1780

```text
  /**
   * Framework / Structure —— 这个 Skill 由什么组成。
   *
   * 三块回答三个问题：Blueprint「先读哪一段」、Structure Map「一共有哪些结构」、
   * Detail Preview「选中的这一块里最值得读的是什么」。内容全部来自 SKILL.md 自己的章节
   * 结构 —— 没有一处是从运行证据反推的，所以它不是一张运行图。
   *
   * 选中只决定**右侧读哪一段**：点蓝图上的站、点地图上的格子，都在回答同一个问题，
   * 不增加任何事实。
   */
```

## map

### map-01 · 原 L1929–L1938

```text
  /**
   * Declared Workflow —— `detail.flow.steps[]`，也就是 SKILL.md **明确写出**的那段流程。
   *
   * 它从「整个 Skill 的框架」降级成框架里的一个模块，这是这次调整的要点：ui-craft 的
   * Discovery Phase 只有 4 步，而它整个 Skill 有 11 个小节。把 4 步当成框架，是把
   * 「Skill 声明了什么过程」误读成「Skill 是什么」。
   *
   * 步骤只来自定义正文。证据能做的唯一一件事，是给已经存在的步骤标一个状态；它不能新增、
   * 删除、改名或重排步骤。
   */
```

## body

### body-02 · 原 L2001–L2010

```text
  /**
   * Progressive Disclosure —— Skill 怎么按需展开自己的资源。
   *
   * 这条链是 Skill 的**加载与资源组织机制**，不是工作流：它讲的是 SKILL.md 全文先到、
   * 被引用的资源按需再读。
   *
   * 「声明资源」和「已读取资源」在这里被刻意分成两件事。收据里没有任何来源证据能证明
   * `references/tokens.md` 被读过，所以界面只说「声明」；`loaded` 永远是空的，
   * 它空着本身就是要说的事实。
   */
```

## base

### base-01 · 原 L2108–L2116

```text
  /**
   * 其它章节 —— 没有归入任何一个框架角色的小节。
   *
   * 它们不丢，但也不该和那八个角色一样重：角色回答「这个 Skill 由什么组成」，它们回答
   * 「还有哪些小节看不出角色」。所以这里是轻量的行：标题、行号、原文开头一句；认不出角色
   * 的小节照样点名，而不是从界面上安静地消失。
   *
   * 一节都没有时整块不出现 —— 一张常驻的空卡会被读成一种状态。
   */
```

## row

### row-01 · 原 L2150–L2161

```text
  /**
   * Skill 框架 = Structure（蓝图 + 结构地图 + 细节预览）+ Declared Workflow + Progressive
   * Disclosure + Other Sections。
   *
   * 五个区域**各自独立成卡**，和 Definition 等详情模块同一套读法：一排同宽的卡、块之间留缝。
   * 它们回答的是同一个问题的五个面：「这个 Skill 是什么」—— 但挤在一个边框里、只靠分隔线
   * 分层时，读者分不清「这是上一段的继续」还是「这是另一件事」，层级就拉不开。
   * 顺序是**认知顺序**：先看蓝图，再看结构地图（与细节预览并排），然后才是有没有声明流程、
   * 资源怎么按需展开，最后才是认不出角色的其它章节 —— 越靠后越轻。
   *
   * 运行过程不在这里 —— 那是下一张卡（`RuntimeLogic`），两者的边界必须一眼看得出来。
   */
```

## blocks

### blocks-01 · 原 L2192–L2197

```text
  /**
   * 本次运行逻辑 —— 这个 Skill 在**这一次会话**里走过哪几个阶段，哪些阶段观察不到。
   *
   * 它不是运行图：阶段是固定的五段生命周期，不是按时间排序的事件序列。每个阶段显示的核心
   * 是「能观察到的事实」和「这句判断为什么只能这么说」，看不到的地方就写着看不到。
   */
```

## factValue

### factvalue-01 · 原 L2258–L2264

```text
  /**
   * 步骤证据 —— `detail.flow.steps[].evidence` 摆到台面上。
   *
   * 这一段存在的理由只有一个：状态词（「暂无足够证据」）很容易被读成结论（「没做」）。
   * 所以每一行都不只给状态，还把后端已经算好的引用数、类别、命中类型一起给出来 ——
   * 让用户能自己看出「这里确实没有东西可对齐」，而不是只能相信一个词。
   */
```

## heading

### heading-01 · 原 L2322–L2332

```text
  /**
   * v0.7 §七–§二十：复刻 Skill。
   *
   * 这是详情页**唯一**的对象级动作 —— 不是编辑、不是创建、不是优化。产品目标是
   * 「从一个现有 Skill 生成一个独立副本」，所以动词只能是「复刻」。
   *
   * 三条不许破的纪律：
   *   1. 源 Skill 一个字节都不动（宿主复刻完还会重新读一遍源文件回证）。
   *   2. 目标名冲突默认拒绝 —— 没有"覆盖确认"这条捷径。
   *   3. 成功态来自宿主的回执（写入 + 回读 + 目录发现），不是"按钮点下去了"。
   */
```

## SkillCloneDialog

### skillclonedialog-01 · 原 L2334–L2339

```text
    // `clone` / `targetName` 是与 `InstalledSkillsPage` 的 `installed`、`CurrentSkillPage` 的
    // `list` 同一种注入缝：渲染烟测的 React 桩不会执行 `useEffect`、也不会更新 `useState`，
    // 所以"名字不合法"与"宿主回执之后"这两条分支只有注得进去才渲染得出来。
    //
    // `sessionId` 是**宿主必需**的字段（`handleClone` 用它解析 registry 与 cwd）。
    // 它此前没有被传进来，于是这个按钮从 v0.7 起每一次都只换回一句 `sessionId 必填`。
```

## known

### known-01 · 原 L2494–L2499

```text
  /**
   * 「来源现在变了吗」只有三句话，全部来自响应里的事实（`FR-EVO-010`）。
   *
   * 三态是这一层的全部意义：`changed === true` 是「变了」，`false` 是「没变」，
   * `null` 是「没有可比的原始指纹」—— 后者既不是变了也不是没变，说成任何一个是编造。
   */
```

## diffSourceState

### diffsourcestate-01 · 原 L2513–L2524

```text
  /**
   * 演进卡那一行只许有四种来源，而第四种最容易被漏掉：**还没听到回音**。
   *
   * 详情页要先读 `/skill` 拿到血缘，再拿血缘里的 `lineageId` 去问 `/diff` —— 中间那一段
   * `comparison.source` 还不存在。`!source` 落进 `diffSourceState` 的第一格，于是卡片会在
   * **每一次**打开副本详情页时先说一句「无法读取来源」，再自己改口。那不是装饰性闪烁：
   * 「读不到」是宿主观测到的事实，「还没问」是客户端自己的状态，把后者渲染成前者，等于
   * 替宿主宣布了一个它从没说过的话（§6.11 —— 这条规则在本文件里的第四次出现）。
   *
   * 失败也另算一格：请求失败时我们确实没读到来源，但那句人话得说成「读取失败」，
   * 而不是「无法读取来源」——后者听起来像宿主检查过了。
   */
```

## evolutionSourceState

### evolutionsourcestate-01 · 原 L2535–L2546

```text
  /**
   * v0.8 详情页左栏的「Skill 演进」块。
   *
   * 一行事实，不是时间线（`design.md` §24.4）：我是谁 / 我从谁来 / 来源现在变了吗。
   * 没有血缘就直说没有血缘 —— 手动复制与用户自建在事实上是同一件事：
   * **本插件没有执行过这次复刻**（`FR-EVO-001`）。所以这里既不猜，也不给一个禁用的按钮。
   *
   * 但「没有血缘」有两种成因，`null` 与「读不到」必须分开说（§6.11）：宿主把插件读进内存之后
   * 不会自动换代码，所以「客户端已经是新版、宿主还是 v0.7」是插件升级的正常路径（§6.2 / 附录 B）。
   * 那时详情响应里**根本没有 `lineage` 这个键**——把这种情况渲染成「不是由本插件复刻出来的」，
   * 等于对着一个真的复刻过的 Skill 说假话。
   */
```

## validationSeverityText

### validationseveritytext-01 · 原 L2610–L2616

```text
  /**
   * 「这条规则这次为什么没有判定」的人话。
   *
   * 理由码由 `src/core/skill-validation.mjs` 给出，界面只负责翻译。这一层存在的全部理由是：
   * **「这次没查」不许渲染成「通过」**。「拿不到目录清单」和「引用的文件都在」在屏幕上必须是
   * 两句不同的话，否则用户会把一次没做的检查读成一次通过的检查。
   */
```

## validationSkipText

### validationskiptext-01 · 原 L2629–L2639

```text
  /**
   * v0.9.0 详情页的「Skill 验收」块。
   *
   * 它回答的是一组**可以机械判定的事实**：有没有 name 和 description、name 符不符合目标平台的
   * 命名规则、正文引用的文件在不在、有没有观测到凭据模式。它不回答「这份 Skill 好不好」——
   * 没有分数、没有排名、没有「优秀」。
   *
   * 三态只有一个来源：`status` 由宿主的确定性验收器算好（只有违反 error 规则才是 needs-fix，
   * `warnings > 0` 不算）。界面**不重新判断**，也不把「判不了」画成「通过」：没判定的规则单独
   * 列出来并写明理由。`role="status"` 给状态，错误态给 `role="alert"`。
   */
```

## mainCard

### maincard-01 · 原 L2680–L2685

```text
        // v1.1：Profile 汇总按**两层**渲染 —— 标准合规与平台兼容。
        //
        // 这不是排版问题。`common` / `standard` 说的是「开放标准本身要求什么」；
        // `dsh` / `openai` / `anthropic` / `microsoft` 说的是「这一家能不能装载、好不好用」。
        // 把两者混在一列里，会让「OpenAI 只读两个字段」读起来像是标准违规，
        // 也会让「DSH 能加载」看起来像是标准通过了（§五、§六）。
```

### maincard-02 · 原 L2746–L2750

```text
    // V1.3：一个区域 = 一张卡。
    //
    // 下面两块原本是同一张卡的尾部段落，只靠字号和留白和上面的结论分家。读者说的「信息层级
    // 拉不开」就是这里：它们在视觉上和结论同一层。现在各自成卡 —— 卡与卡之间是**结构**差，
    // 卡里面才是阅读顺序差。data-role 一个没动，新增的卡只靠标题认，不新画 data-role。
```

## limitsCard

### limitscard-01 · 原 L2780–L2790

```text
  /**
   * v0.9.1 的修改范围与验收目标。
   *
   * 这两张表**不能**从 `src/core/skill-modification.mjs` import 进来：§6.6 只允许客户端 require
   * 七支 core 模块，而界面这一层要的本来就只是 id 与文案。风险是两边漂移，所以由守卫
   * `SKILL_MODIFICATION_OK` 拿核心模块的 `MODIFICATION_SCOPE_IDS` / `MODIFICATION_LOCKED_SCOPE_IDS`
   * / `SKILL_PROFILE_IDS` 逐字对账：界面少一项、把锁死的那两项放开，都会红。
   *
   * 锁死的两项**画出来但不可点**（`data-locked="true"`）：用户看得见「这里有 scripts/，
   * 但这一版不让我改」，比看不见它更诚实。
   */
```

## MODIFY_PROFILES

### modify_profiles-01 · 原 L2811–L2820

```text
  /**
   * 两层 Profile：标准合规 / 平台兼容。
   *
   * 这两行**必须**与 `src/core/skill-profiles.mjs` 的 `SKILL_PROFILE_KIND_LABELS` 一致，
   * 客户端不能 import 那一支（§6.6 只放行九支 core 模块），所以由守卫
   * `SKILL_STANDARD_ALIGNMENT_OK` 逐字对账 —— 少一行、把平台那行说成标准，都会红。
   *
   * 它存在的理由不是排版：`platform` 那一组里的每一条都是「某家平台说」，界面不能把
   * 「OpenAI 不读这个字段」讲成「开放标准被违反了」。
   */
```

## VALIDATION_PROFILE_KINDS

### validation_profile_kinds-01 · 原 L2826–L2835

```text
  /**
   * v1.1 详情级导航：Skill Detail 的第二层导航。
   *
   * 它承担的是「我想从哪个维度理解这个 Skill」，与一级导航（本次 Skill / 已安装 Skill，
   * 承担「我要看哪个 Skill」）不是一回事。**没有新增页面、没有新增一级导航、没有新增路由**：
   * 这八项全是 V1.0 已经渲染在同一个长页面里的块，这里只是把它们改成按需切换。
   *
   * 顺序即界面顺序。`framework` 是默认项 —— 理解一个 Skill 从「它由什么组成」开始。
   * `hint` 是按钮的 `title`，也是这一项的口径声明。
   */
```

## DETAIL_MODULES

### detail_modules-01 · 原 L2848–L2860

```text
  /**
   * v1.1 详情级导航本体。
   *
   * 它只做一件事：把「当前在看哪个维度」告诉用户，并在点击时切换右侧内容。
   * 点击后**不滚动**、不锚跳 —— 右侧直接换成那一块（§三：不应该要求用户向下滚几百像素）。
   *
   * `aria-current` 而不是只有 `data-active`：这排按钮在语义上就是当前位置，屏幕阅读器
   * 需要能读出来；只看颜色的话，高对比度模式下这个区别会消失。
   *
   * `modules` 允许调用方收窄可选维度。今天只有一维会缺席：**没有修改事务时，「本次修改对比」
   * 整块不渲染**（§9.2 —— 常驻的空卡会被读成一种状态），既然那一屏没有内容，导航里也不该
   * 留一格点进去看空。默认仍然是全部维度。
   */
```

## entry

### entry-01 · 原 L2892–L2897

```text
  /**
   * 实例验收的六个输入 → 界面上那句人话（规格 §18.1 的逐项）。
   *
   * 它存在的理由是那条最核心的验收标准：**生成的 Prompt 与这次修改之间的对应关系要能被看见**。
   * 所以这一段说的是「这个任务用了哪几样输入」，而不是「这个任务好不好」。
   */
```

## modifyScopeStateText

### modifyscopestatetext-01 · 原 L2925–L2935

```text
  /**
   * v0.9.1 的「修改 Skill」对话框（`FR-MOD-*`）。
   *
   * 它只做三件事：让用户写一句意图、勾一个修改范围、按一次「交给 Agent」。
   * 它**不**编辑 Markdown、不预览 diff、不解析 Agent 的方案、也**不碰任何文件** ——
   * 写文件是当前会话里的 Agent 用 DSH 原生工具做的事（见核心模块的十二条协议）。
   *
   * 「交给 Agent」这个点击**本身就是授权**：插件拿当前会话的 Agent 代发一条带协议的
   * 修改任务，而不是用户手打。焦点行为与差异面板一致（打开进面板、Tab 循环、Esc 关闭、
   * 关闭后焦点回到打开它的按钮）。
   */
```

## profileChip

### profilechip-01 · 原 L3068–L3074

```text
  /**
   * v0.9.1 的「本次修改对比」块（`FR-MOD-*`）。
   *
   * 它只说这一件事：**这次修改前后，文件里有什么不一样**。快照只活在宿主内存里，
   * 对比完就释放 —— 所以这一屏没有「历史版本」、没有时间线、也没有版本选择器。
   * 拿不到「改前」时它说「无法比较」，绝不显示一份看起来像「没有变化」的空结果。
   */
```

## resourceList

### resourcelist-01 · 原 L3148–L3152

```text
    // ── 实例验收（V0.10.0，`FR-INST-*`） ────────────────────────────────
    // 它只做一件事：把这次修改变成一段可以拿去真跑的真实任务。**不运行、不判定、不打分** ——
    // 规格里「没有观察到证据，不代表没有执行」那句话，就是这一屏不许多说一个字的原因。
    // 生成的 Prompt 与看结果的观察项是**两样东西**：观察项一个字都不进 Prompt（否则等于在
    // Prompt 里重新教 Agent 该做什么，测试就被我们自己污染了）。
```

## instanceBlock

### instanceblock-01 · 原 L3253–L3257

```text
    // V1.3：一个区域 = 一张卡（与 Skill 框架同一套读法）。
    //
    // 这一段原来把「改了多少行 / 改了哪些范围 / 资源变化 / 超出范围 / 对比状态 / 实例验收 / 出口」
    // 全塞在一张卡里，靠 padding-top + border-top 假装分层。现在每个区域自己一张卡：卡与卡之间是
    // 结构差，卡里面才是阅读顺序差。所有 data-role 一个没动、一个没多。
```

## statusCard

### statuscard-01 · 原 L3318–L3331

```text
  /**
   * v0.8 差异面板：标准模态（`FR-EVO-018`）。
   *
   * 它**只读**：没有编辑、没有合并、没有「采用来源的写法」。它也不评价哪一版更好 ——
   * 三个 Tab 说的是同一件事的三层：结构变了哪些小节、内容变了哪些行、资源多了少了哪些文件。
   *
   * 焦点行为不是装饰：打开后焦点进入面板、Tab 在面板内循环、Esc 关闭、关闭后焦点回到
   * 打开它的那个按钮。少任何一条，键盘用户都会被留在一个已经关闭的浮层后面。
   * 错误态用 `role="alert"`，因为「读不到来源」必须被辅助技术立刻听到。
   */
  /**
   * 评测卡的初始状态。放在组件外面：几次请求回来时都要拿它当底座，
   * 每处各写一份字面量迟早会出现两处不一样。
   */
```

## EVALUATION_INITIAL_STATE

### evaluation_initial_state-01 · 原 L3350–L3356

```text
  /**
   * V1.4 触发边界那一屏的初始状态。与评测卡同一个理由放在组件外面：
   * 几次请求回来时都要拿它当底座，每处各写一份字面量迟早会出现两处不一样。
   *
   * `draft` 是**编辑中的**用例（新建或改一份已有的）。它单独存一份，不是「编辑即生效」：
   * 提示词是用户要原样贴进会话的东西，改到一半就被存下去会让下一次复测测的不是同一件事。
   */
```

## TRIGGER_INITIAL_STATE

### trigger_initial_state-01 · 原 L3372–L3375

```text
  /**
   * Run 的字段与取值：键的**名字与顺序**跟着核心模块的 `EVALUATION_RUN_FIELD_LABELS` 走，
   * 界面这一层只把值翻译成一句人看得懂的话（不再自己起一套字段名 —— 两套名字迟早会漂开）。
   */
```

## EVALUATION_RUN_FIELDS

### evaluation_run_fields-01 · 原 L3381–L3384

```text
  /**
   * 运行时间：只把宿主给的时间戳摆出来。解析不了就照原样显示 ——
   * 不猜、更不用「现在」补一个上去（那会让两次运行看起来比实际更近）。
   */
```

## body

### body-03 · 原 L3951–L3955

```text
    // V1.3：一个区域 = 一张卡。
    //
    // 原来这七段是同一张卡里靠 `border-top` 连起来的长文，读者要一路滚到底才知道有几段。
    // 现在第一张卡只说「这一屏是什么」，①–⑦ 各自一张卡 —— 卡与卡之间是**结构**差，
    // 卡里面才是阅读顺序差。编号（①–⑦）保留：它们本来就是顺序，不是装饰。
```

## SkillDiffPanel

### skilldiffpanel-01 · 原 L3967–L3970

```text
    // `diff` 是和 `SkillCloneDialog` 的 `clone` 同一种注入缝：渲染烟测的 React 桩不跑
    // `useEffect`，所以「已经拿到差异」的那一帧只有注得进去才渲染得出来。
    // `tab` 是同一条理由的另一半：`useState` 的更新函数也是空操作，不注入就永远只看得见
    // 第一个 Tab，另外两层渲染得对不对没有任何东西盯着。
```

## factValue

### factvalue-02 · 原 L4196–L4204

```text
    // 取走快照只有一条路：**剪贴板**。
    //
    // 这里曾经还有一条「导出 Evidence JSON」：先请宿主把文件写进「下载」文件夹，宿主不行
    // 再退浏览器里的 `<a download>`，再退剪贴板。2026-10-06 撤掉了 —— 桌面端（Tauri +
    // WKWebView）**没有下载接收端**，二进制里既没有 `on_download` / `download_destination`，
    // 也没有 `fs` / `dialog` 插件，所以要让文件真的落盘，只能再给宿主加一条路由与一处
    // 本机落盘；而这份 JSON 的读者不是用户本人（证据链已经在屏幕上），是「贴给 Agent」与
    // 「当排障材料」——剪贴板已经够，不值得为它新增路由与落盘（§6.12）。
    // 于是现在只有「复制 JSON」：不需要权限、不需要宿主配合、任何环境里行为都一样。
```

## evaluationBlock

### evaluationblock-01 · 原 L4451–L4455

```text
    // V1.3：一个区域 = 一张卡。
    //
    // 第一张卡回答「这一屏是什么、现在处在什么证据状态」（抬头 + 当前状态），后面的每一个区域
    // 各自成卡。它们原来靠 `.st-evidence-block` 的 `border-top` 连成一张长卡，读起来像一篇长文；
    // 现在卡与卡之间是**结构**差，卡里面才是阅读顺序差。data-role 一个没动。
```

## SkillDetailPage

### skilldetailpage-01 · 原 L4468–L4480

```text
    // v1.1：详情级导航当前停在哪个模块。
    //
    // 默认 `'framework'`（Skill 框架）—— 它是理解一个 Skill 的第一入口。这只是默认值：
    // 点「Skill 验收」就立刻显示验收，点「SKILL.md」就立刻显示原始文档，中间没有任何过渡页。
    //
    // 这个 state 与 `tab` 是两件事：`tab` 是 SKILL.md 模块**内部**的原文/译文切换，
    // 而这里是模块之间的切换。合在一起会让「切到验收」变成「顺便改了文档显示方式」。
    //
    // 它必须排在第一个提前 return 之前：hooks 顺序是渲染合同（§6.11，HOOK_ORDER_OK）。
    //
    // `initialModule` 是第五条注入缝，与上面四个 `supplied*` 同一种用法：渲染烟测的 React 桩
    // 里 `useState` 不会重渲染，所以「用户点了某一维之后那一屏长什么样」只能靠**指定初始值**来
    // 渲染。不传就是 `'framework'`，也就是真实用户进来看到的第一屏。
```

## diffOpenRef

### diffopenref-01 · 原 L4506–L4511

```text
    // 进「触发边界」才第一次取数：停在「任务效果」的人不该为另一屏付一次请求。
    //
    // ⚠️ 它必须待在这一组 hook 里：`SkillDetailPage` 在下面有提前 `return`，把 hook 排在
    // 提前 return 之后会让第一帧与第二帧的 hook 数量不同 → React #310 → 整个会话栏白屏
    // （`test/client-hook-order.test.mjs` 钉着这一条）。回调里引用的 `loadTriggerCases`
    // 定义在下面 —— effect 的回调在渲染之后才跑，那时它已经初始化好了。
```

## flashTimer

### flashtimer-01 · 原 L4538–L4541

```text
    // 模块换了要报给根组件：只有它能把这个选择写进会话级存储（「这次会话上次停在哪一页」）。
    // 存储 API 不许出现在这个组件里（§12.4 的守卫正跑在这一段切片上），所以这里只报事实。
    // 走 ref 是为了让 effect 只依赖 `detailModule`：回调来自父组件的渲染，直接写进依赖
    // 会让每次父组件重渲染都重跑一次这个 effect。
```

## sha

### sha-01 · 原 L4582–L4586

```text
    // 只有真的复刻过的 Skill 才去问差异。没有血缘时**不发这个请求**：那个 Skill 没有
    // 可比的对象，问一次只会换回一句「没有来源」，还要让用户在页面上等它。
    //
    // 拿整份响应而不是只拿 `source`：这一句状态与面板要的是同一次计算，
    // 打两次会把「同一个问题有两个答案」变成可能（两次读盘之间来源可能被改）。
```

## runTranslation

### runtranslation-01 · 原 L4712–L4715

```text
          // 宿主在翻译期间复查过指纹；它说变了就是变了，这份译文作废（§10 / §12.4）。
          // 失败时把分段控件退回「原文」：屏幕上显示的是原文，控件就该说原文。留一个亮着的
          // 「中文预览」配一段英文正文，是同一屏上两个互相矛盾的说法 —— 错误提示已经说明
          // 发生了什么，重新点「中文预览」就会重试。
```

## sideEvolution

### sideevolution-01 · 原 L4855–L4867

```text
    // v1.1：左列 = **定位**（这是哪个 Skill、能对它做什么、要看哪个维度）；
    // 右列 = **阅读 / 分析**（当前那一个模块）。
    //
    // V1.0 的左列摆的是 Definition / Repository / 血缘三张事实卡，主列把六个模块纵向堆成一条
    // 长页面，找「Skill 评测」要往下滚过框架、运行逻辑和步骤证据。V1.1 把三张事实卡搬进
    // Definition 模块，把左列让给导航 —— 信息一条没少，少的是滚动。
    //
    // 详情级导航是**第二层**导航：一级导航（本次 Skill / 已安装 Skill）回答「我要看哪个
    // Skill」，它回答「我想从哪个维度理解这个 Skill」。没有新增路由、没有新增一级导航。
    //
    // 没有修改事务时「本次修改对比」整块不存在（§9.2：常驻的空卡会被读成一种状态），
    // 所以导航里也不留那一格。判据直接沿用 V1.0 那一版自己的分支 ——
    // `SkillModificationPanel` 在 `phase === 'idle'` 时返回 `null`。
```

## compareModification

### comparemodification-01 · 原 L5021–L5025

```text
    // 实例验收的生成入口。它是一支纯函数：喂进去的是规格 §18.1 的那六样 —— 用户这次的修改意图、
    // 修改范围、改动前后的对比、Skill 自己的正文与描述、宿主解析好的框架结构、静态验收结论。
    // 出来一段 Prompt；没有任何网络调用、没有模型、没有第二次读盘，所以「生成」永远不可能
    // 悄悄改变别的状态。（意图只用于对齐任务形状与记录来源，**一个字都不进 Prompt** ——
    // 把「你刚才改了什么」写进 Prompt，等于在 Prompt 里把 Skill 该怎么做重新教一遍。）
```

## generateInstanceTest

### generateinstancetest-01 · 原 L5041–L5044

```text
    // v1.0：评测 Case 的生成入口。和实例验收同一份输入 —— 它不重算 V0.10 已经算过的东西，
    // 只是把「这一次修改」固化成能反复用的用例。Case 绑的是**当前文件**那一版指纹：
    // `currentHash` 与 `content.sha256` 都是它，都拿不到就交给纯函数降级成 `unavailable`
    // （不许从观察到的那几版里随便挑一个，那会让这个字段看起来比实际更确定）。
```

## tagEvaluationRun

### tagevaluationrun-01 · 原 L5174–L5183

```text
    // v0.9.1：这一块只在一次修改事务里出现（`phase: 'idle'` 时它自己返回 `null`），
    // 排在验收卡后面 —— 那两句回答的是同一个问题：「这次改完，现在是什么样」。
    // 它必须写在两个处理器之后：`const` 是暂时性死区，往前挪一格就会在渲染那一帧抛
    // 「Cannot access 'compareModification' before initialization」，而那是整页白屏。
    // ── V1.4 触发边界：取数与落盘都走同一条评测路由（`FR-TRIG-019`）───────────────
    //
    // 这一段的纪律只有一句：**客户端不许自己判定「这一次算不算触发」**。它提交的三样东西是
    // `caseId`、要读哪个会话、以及「这是新会话」这句用户声明；观察状态、调用方式、事件覆盖与
    // 指纹全部由宿主从收据与会话日志里取。请求体里就算写上 `observation: 'loaded'`，也不会
    // 改变落盘记录一个字节 —— 那条缝有用例钉着。
```

## skillEvidence

### skillevidence-01 · 原 L5433–L5440

```text
    // v1.1：右列只渲染**当前**这一个模块。各维度的 element 都在上面构造好了，
    // `h(Component, props)` 只是建元素、不调用组件 —— 所以没被选中的那几个这一帧是空转，
    // 比 V1.0 一次把六个块全部渲染出来更省，而不是更贵。
    //
    // 每一项都包一层 `[data-role="detail-module-<id>"]`：测试与守卫靠它确认「点哪个显示哪个」，
    // 不靠界面文案（文案会改，合同不该跟着改）。
    // 哪些维度这一帧真的存在，已在上面算好（`availableModules`）—— 判定与导航用的是同一个值，
    // 不会出现「导航里有这一格、点进去是空的」。
```

## moduleContent

### modulecontent-01 · 原 L5495–L5516

```text
  /**
   * v0.6 §7「已安装 Skill」。
   *
   * 它回答的是「当前 DSH 环境里能发现哪些 Skill」，所以**不读收据** —— 卡片上没有学习状态、
   * 验证状态、历史理解或 review queue。那些是 v0.5 的学习工作台，按 §4 从主模型消失。
   *
   * 端点缺席时必须说成**错误**，不能写成"没有 Skill"：宿主只在启动时装载一次插件，所以
   * "客户端已经更新、宿主进程还是旧版"会让这个页面读不到数据 —— 那是两种相反的事实
   * （同类事故见 resolveSkillListState 的注释）。整页崩溃更糟：一个页面拿到坏输入就把
   * conversation.view 整个卸载，用户看到的是白屏。
   */
  /**
   * 「加入本机」的时间戳：`MM-DD`，**只有跨年**才带年份。
   *
   * 2026-10-03（用户：「我交互体验将来只需要有月日就行」）：只到**日**，不再报时:分。
   * 丢掉的不是信息 —— 「谁更新」由**列表顺序**回答（同一份载荷里同一天的三条，卡片上的字
   * 一模一样，但顺序仍然是谁新谁在前），而卡片上那串时:分除了一闪而过的精确感之外没有
   * 任何可操作价值。跨年仍然带年份：`06-13` 与 `2025-06-13` 是两个不同的断言。
   *
   * 不写「今天 / 昨天」：那是相对**此时此刻**的说法，同一份载荷在不同时刻会读出不同的字，
   * 而这个页面要能被渲染测试逐字断言。绝对日期在任何时刻都是同一句话。
   */
```

## stamp

### stamp-01 · 原 L5526–L5536

```text
  /**
   * v0.9.2 §7：已安装列表头那句「按什么排的」。
   *
   * 拆成纯 props 组件有两个理由，都不是审美：①页面组件的正文由 `useState` 决定，
   * 渲染冒烟测试的 React 桩不跑 `useEffect`；②顺序规则与「有多少个排不出来」都是**宿主
   * 算好的事实**（`installed.ordering`），客户端只负责把它念出来 —— 从看到的第一行倒推
   * 顺序、或者在客户端再排一次，都会让界面和宿主各说各话。
   *
   * 宿主给不出 `ordering`（旧宿主、或载荷被削过）时**什么都不说**：宁可少一句，也不能
   * 顺口宣称一个没人证实的顺序。
   */
```

## visible

### visible-01 · 原 L5620–L5626

```text
  /**
   * 已安装列表的搜索框。2026-10-02 之前它长在正文的第一行；用户要求把它挪到
   * 「本次 Skill / 已安装 Skill」同一行、靠近刷新按钮，于是它从页面正文搬进顶栏。
   *
   * 搬走之后**过滤仍然发生在 InstalledSkillsPage 里**（`matchesInstalledQuery` 是宿主共用的
   * 那一个谓词，不许在这里另起一套匹配规则）—— 这里只管输入，`query` 由上层持有。
   */
```

## InstalledSearchBox

### installedsearchbox-01 · 原 L5639–L5646

```text
  /**
   * v0.7 §4「已安装 Skill → Skill 详情」的卡片网格。
   *
   * 从 InstalledSkillsPage 里拆出来只有一个理由：那个组件的正文由 `useState` 决定，
   * 而渲染冒烟测试的 React 桩不跑 `useEffect`、状态永不更新，于是网格永远渲染不到。
   * 拆成纯 props 组件之后，测试可以用真实载荷直接渲染它，断言的是「界面真的写了什么」，
   * 而不是「源码里有这几个字」。两列栅格、搜索谓词与调用方式文案都沿用 v0.6 §7。
   */
```

## InstalledSkillGrid

### installedskillgrid-01 · 原 L5666–L5673

```text
      // 2026-10-03（用户：「模型可调用、可用 /name 调用，这两个是不是重复？」）：不是重复
      // —— DSH 的两个开关彼此独立，四种组合都合法 —— 但**在这一份目录上它们一个都不区分**：
      // 实测 69 个 Skill 全是 `{modelInvocable:true, userInvocable:true}`，于是每张卡都一字
      // 不差地重复同一句恒为真的话。恒为真的标签不是信息，是噪点（同一个道理见 §4 状态行：
      // 「一切正常」是唯一可以静默的情况）。所以改成**只在例外时说**：不成立才出字。
      // 比较用 `=== false` 而不是取反：这个组件是纯 props 的，载荷里少一个字段时
      // `undefined` 不许被念成「不成立」——那是编出来的断言（conversation.view 没有错误
      // 边界，所以可选链在这里既是防御也是措辞纪律，§6.11）。
```

## sessionId

### sessionid-01 · 原 L5706–L5711

```text
    // v0.6 §7：一级页面只有两个 —— 「本次 Skill」（这次对话加载过哪些）与「已安装 Skill」
    // （当前 DSH 环境能发现哪些）。运行流程、运行图谱、Skill 收据已经不是页面了（§4），
    // 所以它们不在白名单里，也不再有任何入口。
    //
    // 视图白名单只有三处：query、localStorage、host preference（第四处是 __views 的导出）。
    // 二级页面（详情 + 模块）不在这个白名单里：它不是「默认页」，只是「刚才读到哪儿」。
```

## queryView

### queryview-01 · 原 L5722–L5728

```text
    // 「上次停在哪一页」：二级页面（哪一个 Skill + 停在哪个模块）记在**会话级**存储里。
    // 宿主没关就还在同一个浏览会话，用户回到这一屏时应该还在刚才那一页 —— 而不是被踢回
    // 列表。窗口一关就没了，正好是「没关宿主」的语义；一级页面的默认页仍然走 localStorage
    // 与宿主偏好那条老路（`VIEW_KEY`），两者回答的不是同一个问题。
    //
    // 只认**当前会话**的记录（`sessionId` 一起存、一起比）：换了会话还停在上一份 SKILL.md
    // 上，比回到列表更糟 —— 那一页的内容已经不是这个会话的了。
```

## initialView

### initialview-01 · 原 L5767–L5772

```text
    // §8.4：Detail 必须记得自己是从哪个列表进来的，返回时回到那个列表。**不能固定返回
    // 某一个列表页** —— 所以来源跟着这次导航走，而不是当成一个全局状态。
    //
    // 初值来自会话级存储里那条记录（见 `readPage`）：宿主没关时，下次进入这一屏还在上次
    // 那个 Skill 上。返回列表、切一级页面都会把这条记录清掉 —— 「我现在在列表上」也是一件
    // 要被记住的事，否则用户明明点了「返回」，下次进来又会被送回详情页。
```

## rootRef

### rootref-01 · 原 L5825–L5833

```text
    // §Layout Contract: this plugin is **embedded**, so its height must come from the host's
    // content area, never from the browser viewport. Every wrapper between the host slot and
    // this root may be content-height, which collapses height:100% to auto and leaves the
    // canvas at its minimum — a thin strip at the top of the page.
    //
    // The host ancestor is therefore resolved **once**, and only it and this root are observed.
    // An earlier version observed every ancestor while also setting a height on the root, which
    // fed the observer's own writes back into its input and hung the page; the value is also
    // compared before being stored, so an unchanged measurement cannot trigger a render.
```

## hostAncestorRef

### hostancestorref-01 · 原 L5859–L5862

```text
      // Deliberately no ResizeObserver here. Observing the host while also writing a height
      // onto this root fed the observer's own output back into its input and made the page
      // take minutes to settle. Measuring on mount and on window resize covers the cases that
      // matter (host shown, host resized) at no layout cost.
```

## loadedSkillCount

### loadedskillcount-01 · 原 L5920–L5925

```text
    // v0.6 §4：Runtime 视图（运行流程 / 运行图谱 / Runtime Inspector / Runtime Replay）已经不是
    // 页面，也不再有任何入口。这里只留下「本次 Skill」这一条正文路径 —— 少掉的分支不是被藏起来，
    // 而是没有消费者的 UI（组件本身要等客户端不再引用后才删，见 §4 的清理顺序）。
    // 段头必须和正文说同一件事。此前 `!data` 一律显示"正在读取"，于是 Error 态下
    // 段头写"正在读取"、正文写"暂时无法读取"——**同一屏上两句话互相矛盾**（截图发现）。
    // 这两行从 2026-10-01 起渲染在各自页面的段头里，不再渲染在顶栏。
```

## sessionStatus

### sessionstatus-01 · 原 L5931–L5937

```text
    // 已安装列表的页头只说「这次发现是否完整」与「发现了多少个」。它不引用 receipt，
    // 也不显示学习/验证历史 —— 页头和正文必须说同一件事（见 sessionStatus 的注释）。
    //
    // 2026-10-02（用户圈出「DSH_Skill_Trace · 可发现 70 个 Skill」说「需要删除」）：
    // **一切正常时这一行不再说话**。列表本身就摆着那些卡片，再报一次数字是把列表读成统计。
    // 但下面四条一句都不能少：它们说的都是**列表说不出的事** —— 正在读、读不到、
    // 目录不全、目录无法确认。「一切正常」是唯一可以静默的情况，因为那时没有信息可加。
```

## content

### content-01 · 原 L6018–L6021

```text
        // §7：一级导航**只有两个**，而且是顶栏里最左的东西 —— 顶栏的读法固定成
        // 「导航 → 这一页的状态 →（右侧）搜索 → 刷新」。运行流程 / 运行图谱 / Skill 收据在
        // v0.6 里不是页面（§4），所以这里既没有「高级」菜单，也没有 Runtime 画布操作。
        // 搜索只属于已安装列表：它过滤的是目录，在详情页里没有东西可过滤，所以点进详情后收起。
```

### content-02 · 原 L6058–L6061

```text
    // 工作栏标签就是**插件显示名**，也是本项目唯一的「DSH 会话内短显示名」：命名调整后这里读
    // **Skill 洞察 / Skill Insight**（产品品牌 DSH Skill 智能实验室 / DSH Skill Intelligence
    // 是文档层与包描述层的事，不进这个高频入口）。`id: 'skill-trace'` 与 `locale: NS` 是技术
    // 标识，不随命名调整而改。
```

### content-03 · 原 L6065–L6071

```text
  // Test seam. The shell reads only `inject` and `apply`; exposing the views lets the
  // render smoke test execute each one against a real payload. Source assertions cannot
  // see a component that throws while rendering — a hook reading a binding declared below
  // it passes every string check and still leaves the user with a blank panel.
  // `renderSkillMarkdown` 也放进来：它是**唯一**的 Markdown 渲染入口（原文与中文预览
  // 共用同一次调用），而"表格有没有被画成表格"只有渲染出节点才验得了 —— 源码断言只能
  // 证明函数名出现过。
```

### content-04 · 原 L6091–L6094

```text
    // V1.2：证据卡也要能离线渲染一遍。它整屏都是**措辞**（三态词、四条限制、三条边界、
    // 「不声明」这一格），而这些词在源码里搜不到 —— 它们由 core 的词表拼出来，且「没看到证据」
    // 与「没有发生」在源码层面长得一样（都走同一个 unavailable 分支）。只有把这张卡渲染出来，
    // 才看得见实际落到屏幕上的那句话。
```

## CSS 注释（v1.5 迁出）

> 样式表模板字符串里的多行注释，原样迁出；CSS 行为未改。

### CSS · [data-plugin="dsh-skill-trace"]

```css
/* DSH Theme → DSH Alias → --st-* → DSH Skill Intelligence UI
       *
       * Every neutral, status and brand token resolves to a **DSH alias token** first; the
       * literal is only the fallback for the abnormal case where the host token is absent.
       * That is what makes Light/Dark work without a second stylesheet and without any
       * isDark state: DSH redefines its aliases per theme and this follows automatically.
       *
       * Capability colours (skill/tool/mcp/cli) have no DSH alias equivalent — they are
       * semantic *type* markers, not theme surfaces — so they keep their hue. Blending them
       * against --st-layer happens at the usage site, which keeps them readable on either
       * theme without changing what they mean.
       */
```

### CSS · (未知选择器)

```css
/* v0.6 semantic layer — design §5.1 的落地版。
       *
       * design 里用来兜底的 17 个 --dsw-alias-* 名字在 DSH 中全部不存在
       * （-bg / -surface / -text / -border / -accent / -success / -code-bg …），
       * 照抄会让每一个 fallback 永远生效、插件永远跟不动宿主主题。这里按真实 alias 重写。
       *
       * 两个语义陷阱：
       *   - --dsw-alias-brand-primary 是 #0f1115 的「主按钮对比色」，不是蓝色强调色。
       *     蓝色强调色是 --dsw-alias-link（deepseek-500，暗色 deepseek-400）。
       *     早先这里把它当 accent 用，暗色下 background + color:white 会白底白字。
       *   - --dsw-alias-markdown-code-block 是浅底，不是原型里的 #0e1116 深底。
       *     代码块跟随宿主 token，否则亮色模式里会突兀地出现一块黑。
       *
       * 暗色不写任何覆盖，也不写 prefers-color-scheme 媒体查询：DSH 用
       * body[data-ds-dark-theme] 重定义整套 alias，消费 alias 就自动跟随；
       * 自建媒体查询会在「系统暗色 + 用户显式选亮色」时与宿主相反。
       * 软色一律用 color-mix 从强调色与当前 surface 派生，避免再造一套固定色值。
       */
```

### CSS · (未知选择器)

```css
/* §11.9: the "jump to this section" highlight must not be a literal colour. Mixing the
       * warning hue into whatever the current surface is keeps it legible on either theme, so the
       * audit view needs no body[data-ds-dark-theme] override of its own. */
```

### CSS · (未知选择器)

```css
/* 选中态一律中性，而且不自己发明色值：直接用宿主给列表行的那层叠加色
       * （--dsw-alias-interactive-bg-hover，工作区会话列表用的就是它：亮色 #2631480f ≈ 6% 墨、
       * 暗色 #ffffff14 ≈ 8% 白，都是带透明度的叠加色，合成在当前底色上）。
       * 2026-10-06（用户：「浅色模式下这个背景，直接参考 DeepseekHarness 上工作区会话列表的背景就足够了」）：
       * 从自造的 color-mix 改成取宿主别名 —— 宿主才是「多淡算淡」的定义者。
       * 不借强调色，也不借警告色 —— 染色在暗色主题里会和「警告」抢同一片色域，选中反而看不出来；
       * 选中本来就另有边框 / 左侧竖条 / 字色与字重三处标记，填充只需给出「这一块与旁边不同」的暗示。
       * 宿主没给这个别名时（例如离线渲染台）才退回「正文色混进 surface」的等价做法。 */
```

### CSS · (未知选择器)

```css
/* v0.6 §22 顶栏：两个一级页面入口 + 这一页的状态 + 刷新。
        2026-10-02（用户：「这个背景占用太多高度，去掉后下方数据上移」）：顶栏不再是一块
        有底色的横条，高度收到贴着内容的 48px —— 分段控件本身就 36px，原来的 68px 里有
        32px 是纯空白。它现在靠一条分隔线与下面的内容分开，而不是靠一块和页面不同色的
        底板；省下的 20px 全给了下方列表。 */
```

### CSS · (未知选择器)

```css
/* 顶栏现在的读法是「导航 → 这一页的状态」：两个一级入口在最左，紧跟着一行说明
         当前这一页的数据是什么，右侧只留刷新。状态行会截断而不是把布局挤宽。 */
```

### CSS · (未知选择器)

```css
/* 段头删掉之后页面就没有标题元素了。视觉上按用户的要求去掉，语义上补一个
         只给读屏软件的 h2 —— 「这一页叫什么」不该因为排版调整而消失。 */
```

### CSS · (未知选择器)

```css
/* 2026-10-02 第三轮（用户：「选中的时候不用背景框，没必要，只要那个字体高亮就行」）：
         选中态从一块 --st-accent-soft 底板改成**纯字色 + 字重**。理由和上一轮去掉容器底板是同一条：
         这一行里已经有两层底色在互相抵消，把选中态也做成色块，三个选项看起来像三块标签而不是一句话。 */
```

### CSS · (未知选择器)

```css
/* 按下态：preview 自己没有 :active，但 objective 明确要求 hover/active/focus。
         按下时轻微下沉，读成"点到了"而不是"没反应"。 */
```

### CSS · (未知选择器)

```css
/* 过渡：objective 明确要求。preview 没有过渡，但状态切换（hover / 聚焦降权 / 回放）
         若瞬变会读成"画面闪了一下"；160ms 足以让它读成一次状态变化。 */
```

### CSS · (未知选择器)

```css
/* 插件住在对话面板里，宽度可以窄到 500px 上下：这时导航（约 214px）+ 搜索 + 刷新
         会挤不下。搜索框是这一行里唯一可以收缩的东西，所以让它在窄屏先让位，而不是
         把整行顶出去（顶出去的表现是刷新按钮被裁掉，而它恰恰是那一行最后一个动作）。 */
```

### CSS · (未知选择器)

```css
/* ── Skill Definition Viewer（§11）───────────────────────────────────────
       *
       * 三栏是 §11 的规格：286px 定义目录 / 1fr 声明流程 / 410px 定义与证据。
       * 它必须画在插件自托管容器**内部**——宿主 Layout 的 sidebar 与 rightbar 都是
       * single 槽且已被 ui-sidebar / ui-sidebar-right 占用，外壳上不存在第四条栏位。
       * 这是「一个页面内的三栏」，不是宿主外壳的三栏。
       */
```

### CSS · (未知选择器)

```css
/* §10b Skill 工作台：左栏 Skill 清单 / 中栏声明流程 / 右栏定义与证据。
       * 三栏沿用上面的 .st-audit 栅格，这里只补清单条目与 Advanced 下拉。 */
```

### CSS · (未知选择器)

```css
/* 声明流程的语义容器：布局仍由 .st-audit-canvas 承担，这里只留一个稳定的样式钩子，
         Phase 3 之后的调整不必再去猜流程到底挂在哪个复用类上。 */
```

### CSS · (未知选择器)

```css
/* v0.6 §7「已安装 Skill」：搜索 + 两列卡片。卡片上只有名称、描述、调用方式与来源 ——
       * 没有学习状态、验证状态或 review queue，那些是 v0.5 的学习工作台，按 §4 从主模型消失。 */
```

### CSS · (未知选择器)

```css
/* 2026-10-02：顶部内边距 22px → 10px。顶栏自己是 48px 高、里面放一个 30px 的控件，
         上下各留 9px —— 列表再隔 22px 才开始，顶栏与内容之间就出现了一条谁都不认领的空白带。
         改成 10px 之后两者读起来是同一块面。（左右与底部不变：那三面没有参考物。） */
```

### CSS · (未知选择器)

```css
/* 2026-10-02 第二轮（用户：「搜索框移动到本次 Skill 跟已安装 Skill 同一行，靠近刷新那个 Icon，
         那搜索框宽度可以再缩小一点」）：搜索框从正文的独立一行挪进顶栏右侧、紧挨刷新按钮。
         它因此降了一档：高度对齐同一行的两个 30px 控件，宽度从 520px 收到 220px ——
         搜索是窄输入（名称或描述的几个词），横跨半屏的输入框只会把那一行读成表单。 */
```

### CSS · (未知选择器)

```css
/* 2026-10-02（用户：「搜索框搜索 Icon 迁移到搜索框的右侧」）：图标从输入框左边挪到框内右端，
         并且 pointer-events:none —— 它只是个标记，不该抢走点击落点。 */
```

### CSS · (未知选择器)

```css
/* 刷新按钮此前**一条样式都没有** —— .st-icon-button 只在 JSX 里出现过，样式全来自宿主默认的
         button，所以它带着一块谁也说不清来历的底板。用户：「如果有必要存在，那块背景就不要了，
         只要 Icon 就行」。保留它是因为目录是缓存过的，新装 / 删掉 Skill 之后需要一次手动重取；
         但它的样子现在只有图标本身。 */
```

### CSS · (未知选择器)

```css
/* v0.9.2：列表头那句「按什么排的」。顺序变了而界面不说，读者只会以为列表坏了 ——
         所以这句话是列表的一部分，不是装饰。字色与空态同一档，不与卡片抢注意力。 */
```

### CSS · (未知选择器)

```css
/* 2026-10-02（用户：「Skill 列表描述这里，最多显示 4 行。统一，最多显示 4 行……用户
         可以点进去查看详情」）：两个列表的描述都截到 4 行。
         描述是**预览**而不是内容本身 —— 有的 Skill 描述十行八行，卡片被它撑成一个段落，
         一屏放不下几张。整张卡片就是入口，完整描述在详情页一眼可看，所以这里截断不丢信息。
         截断是**纯视觉**的：line-clamp 只影响绘制，DOM 文本一字不少，
         读屏软件仍然读得到完整描述，卡片的可访问名也不受影响。
         两个列表用同一个上限，免得同一份描述在两页里有两种长度。 */
```

### CSS · (未知选择器)

```css
/* 元信息行钉在卡片左下角。网格默认把同一行的卡片拉到等高，如果元信息行只跟着描述走，
         它会停在描述下面、离卡片底边还差一大截 —— 卡片看上去像没写完。
         margin-top:auto 吃掉的正是那段空白；卡片本身已经给了 7px 的间距，所以不靠这个 margin 撑开。 */
```

### CSS · (未知选择器)

```css
/* ── Skill-first 列表与详情（v0.6 §6 / §7 / §8 / §9）──────────────────────
       *
       * 圆角在这里刻意比原型小：原型的卡片是 18px（--radius），而本仓库的 §25.2 守卫禁止
       * 14px 以上的卡片圆角，理由是「圆角是例外，结构主要靠分隔线」。两边的取值都写进过
       * 文档，冲突时以仓库里**有牙的那条**为准（scripts/verify-project.mjs 会真的失败），
       * 并把分歧记在评审文档里，而不是偷偷选一个。
       */
```

### CSS · (未知选择器)

```css
/* 2026-10-02：两个一级列表必须从**同一个位置**开始。它们共用一条顶栏，读者在这两个
         入口之间来回点时，第一张卡片的左上角应当原地不动 —— 否则每次切换页面，内容都会
         横竖各跳一下。所以这一页的 padding 与 .st-installed 逐字相同（10px 24px 28px）。 */
```

### CSS · (未知选择器)

```css
/* 同上一条：钉在卡片左下角。这里多一个 padding-top —— 这张卡的正文列没有 gap，
         auto 外边距在「本来就没有多余空间」时会解析成 0，只用 margin 会让元信息行贴到描述上。 */
```

### CSS · (未知选择器)

```css
/* 主内容列：只承载**当前那一个**详情模块（v1.1）。
       *
       * V1.0 这一列把验收 / 修改对比 / 评测 / 框架 / 运行逻辑 / 步骤证据 / SKILL.md 纵向堆在
       * 一起，靠整列滚动去找模块 —— 找「Skill 评测」要往下滚过三块。V1.1 由左列导航决定这一列
       * 显示什么，所以它不再需要自己滚：滚动交给更里层真正会超高的那一块。
       *
       * 唯一例外是 SKILL.md：它是一份要逐字读几百行的定义，整块必须填满可用高度、由文档区
       * 自己滚（见下面的 document 模块选择器），压成一条缝就没法读了。 */
```

### CSS · (未知选择器)

```css
/* 文档模块里让文档卡吃掉整个高度：那条 min(72vh,640px) 固定高度在 V1.0 是对的
         （上面还有三块内容），现在它是这一列唯一的东西，固定高度反而会留出一块空白。 */
```

### CSS · (未知选择器)

```css
/* 这句是这一整块的免责声明，不是脚注：它必须和流程图同时进入视野，所以紧贴标题、
         用左侧竖线标出边界，而不是塞进折叠区或 tooltip。 */
```

### CSS · (未知选择器)

```css
/* ── Skill 框架（V1.2 重构）：蓝图 · 结构地图 · 细节预览 · 声明流程 · 资源链 ─────
       *
       * 五个区域**各自独立成卡**，和 Definition 等模块同一套读法：一排同宽的卡、块与块之间留缝。
       * 早先它们共用一个边框、靠一条分隔线分层 —— 那样读者分不清「这是上一段的继续」还是
       * 「这是另一件事」，信息层级就拉不开。颜色不编码状态：选中态只标「右边显示的是谁」。
       */
```

### CSS · (未知选择器)

```css
/* 标题已经把"这一段从这里开始"说清楚了，正文第一行不再自带一截上边距 —— 两截叠起来
         会变成一块洞，反而看不出这是同一张卡里的标题与内容。 */
```

### CSS · (未知选择器)

```css
/* 结构地图与细节预览是一对：左边「有哪些」，右边「选中的那块里读什么」。并排是为了点一格
         就能当场换一段；但它们是两件事，所以各自有卡、各自有标题。两列**等高**：右列不跟着自己
         的内容伸缩 —— 左边铺满八格、右边只写了三行时，底下一大块空白会被读成「这里还没画完」。
         右列内部是纵向排布，内容区吃掉多余高度，让末句留在卡底。 */
```

### CSS · (未知选择器)

```css
/* 小节是细节卡**内部**的一行，不是又一张卡：卡片已经有边框和圆角了，再套一层圆角盒子
         正是 §27 说的「卡片套卡片」。所以这里用分隔线，选中态用 inset 阴影画左边框，
         既不占位、也不需要圆角。 */
```

### CSS · (未知选择器)

```css
/* 分节：声明流程、渐进披露、其它章节各自独立成卡（.st-fw-region），不再是「框架」内部
         靠一条上分隔线接上去的子块 —— 挤在同一个边框里时，它们读起来像上一段的继续。 */
```

### CSS · (未知选择器)

```css
/* 渐进披露是一条**管线**：六站各自说出"这一步做什么"，所以每一站是一个节点，而不是
         六个只有名字的标签夹着箭头 —— 只列名字的话，读到的是一串术语。 */
```

### CSS · (未知选择器)

```css
/* 读数块把两个数并排摆：它们最容易被读成同一件事，而"声明 23 条"从来不等于"读了 23 条"。
         左边那个 0 在没有来源证据时永远是 0 —— 它空着本身就是要说的事实。 */
```

### CSS · (未知选择器)

```css
/* 其它章节比八个角色轻一档：行、不是卡。只给标题、行号与原文开头一句，不铺正文 ——
         认不出角色不等于值得占版面，但它们也不能从界面上消失。 */
```

### CSS · (未知选择器)

```css
/* 表格：Skill 定义里最常被读错的一类内容，退化成竖线串就等于没渲染。窄的时候整张表
         横滚，而不是把列压到读不出来。 */
```

### CSS · (未知选择器)

```css
/* v1.1 详情级导航（第二层导航）。
       *
       * 它替换了 V1.0 左列的 Definition / Repository / 血缘三张卡 —— 那三张卡搬进 Definition
       * 模块，一条信息都没有少，少的是「在主列里往下滚过三块才找到评测」的那几百像素。
       *
       * 一级导航仍然是「本次 Skill / 已安装 Skill」两个入口，这里只回答「我想从哪个维度理解
       * 这个 Skill」。没有为它新增路由，也没有新增一级导航。
       *
       * 选中态用背景 + 颜色 + aria-current 三处一起表达：只靠颜色的话，高对比度模式下这个
       * 区别会消失。 */
```

### CSS · (未知选择器)

```css
/* v0.9.0「Skill 验收」。整块只用 token 上色：通过 / 需要修正 / 无法判断三态各自一个色，
       * 但**颜色不承担语义** —— 状态词本身就在旁边写着（role=status 会被辅助技术读出来）。
       * 结构靠分隔线（§27），所以发现列表用 border-bottom 而不是一张张圆角卡片。 */
```

### CSS · (未知选择器)

```css
/* v1.1：Profile 汇总分成「标准合规」与「平台兼容」两层。
       * 分组标题比 profile 本身更轻 —— 它是标题不是数据，不该跟 profile 行抢注意力。 */
```

### CSS · (未知选择器)

```css
/* Rule Provenance：来源与说明各占一行，都压到最小字号 ——
       * 它是「这条结论是谁说的」，要能查到，但不该盖过结论本身。 */
```

### CSS · (未知选择器)

```css
/* V1.2「Skill 证据」。
       * 这一屏的重点是**证据关系**，不是数据量：三条状态色只做辅助，状态词一定写在旁边；
       * 结构与分隔仍然靠边框（§27），不靠色块，也不出现图表、指标墙或进度感的东西。 */
```

### CSS · (未知选择器)

```css
/* V1.3：.st-evidence-block 不再存在 —— 五个区域各自一张 .st-detail-card，
       * 于是那条把长文连起来的 border-top 和 12px 的 h4 标题都跟着退休了。 */
```

### CSS · (未知选择器)

```css
/* v0.6.1：文档面板不再用 flex:1 去抢"剩余高度"。框架层长到 1811px 之后剩余高度是负数，
       * 面板被压成 2px —— 中文预览、GFM 表格都在这个面板里，等于整层看不到。
       * 改成面板自己留高度（视口内取 72vh，封顶 640px），内部的目录与正文各自滚动。 */
```

### CSS · (未知选择器)

```css
/* v0.7 §九–§十：复刻对话框。紧凑、无大圆角、无营销标题、单一主动作。
         遮罩用 position:fixed + inset:0 —— 布局合同禁止视口高度单位，这里也不需要。 */
```

### CSS · (未知选择器)

```css
/* §12 V1.0 评测卡（st-eval-*）：颜色一律走 token，高度链每层都留 min-height:0。
       * 这一块自己不做任何汇总：没有图表、没有分数、没有进度条 —— 只有一条一条摆出来的事实。 */
```

### CSS · (未知选择器)

```css
/* V1.3：.st-eval-section 不再存在 —— ①–⑦ 各自一张 .st-detail-card，
       * 于是那条把长文连起来的 border-top 和 12.5px 的 h4 标题一起退休；
       * 卡内的 h5 仍是「小节里的小节」，规格不变，只是向上提到 .st-detail-card。 */
```

### CSS · (未知选择器)

```css
/* §11 断点：1180 收窄左右栏，980 收起证据栏（与 Demo 一致）。
       * 再窄时连定义目录一起收起，只留声明流程——总比三栏互相压成一列可读性更差要强。 */
```

### CSS · (未知选择器)

```css
/* ── v1.5 Surface Refresh：覆盖层（PR-1）──────────────────────────────
       * 这一层只改「面」与「尺度」：容器去描边、靠底色分层；行式列表；六档字号；
       * 三档圆角；悬停只改底色。旧规则暂时保留，PR-5 统一删除。
       * 注意：这里只用 --st-* token，不写任何颜色字面量。 */
```

## 一行注释（v1.5 迁出）

> 不承载不变量的解释性单行注释（≥26 字符），代码里已删；内容按原顺序存档。

```text
// DSH Skill Intelligence（中文名：DSH Skill 智能实验室）— conversation view client.
// 命名分层（2026-10-02 品牌迁移；2026-10-02 短显示名）：**产品品牌**是 DSH Skill 智能实验室 /
// DSH Skill Intelligence —— README 首屏、仓库描述、文档抬头用这一层；**DSH 会话里的短显示名**
// 是 Skill 洞察 / Skill Insight —— 侧边栏、工作栏标签这类高频入口用这一层（见文件末尾
// `conversation.view` 的 slot label）；**npm 包名**仍是 `dsh-skill-trace`（已发布，不能改）；
// **技术概念** Skill Trace（本地加载证据）保留 —— 路由 `/skill-trace/*`、命名空间
// `dsh-skill-trace`、`[data-plugin="dsh-skill-trace"]`、storage 结构都不随命名调整而改。
// This file is the *implementation*: a plain CommonJS module. It is bundled by
// `scripts/build-client.mjs` into `dist/client.js`, which wraps it in the
// `window.__ModuleLoader__.load({ id, factory })` registration the DSH web shell
// expects. The bundle inlines every dependency that is not a platform seed word,
// because the module table resolves only those (see docs/ARCHITECTURE.md).
// Never point `exports['./client']` at this file: the shell reads the client entry
// verbatim and does not bundle it.
// 译文的寿命定在核心层：它是纯数据、没有 I/O，所以能单独测 —— 而不是埋在组件里，
// 表格的解析规则只有一份：翻译校验拿它判「形状有没有被改坏」，渲染器拿它画 HTML 表格。
// 两边各扫一遍行的话，迟早会在「什么算一张表」上分家，而分家时两道防线会同时失效。
// 声明流程的状态词表来自核心层：它和 runtime-alignment 的五个关系一一对应，写在这里
// 是为了让「界面说的」和「模型算的」是同一套词。
// 框架与运行逻辑的说法同样来自核心层：它们是纯数据，能在没有浏览器的情况下断言，
// 实例验收（V0.10.0）：把「这次修改」变成一段能拿去真跑的真实任务。它零依赖、不读时间、
// 针对这次修改的」那条终验判据，只有在这种形态下才是可断言、可复核的。
// 评测（V1.0）：把 V0.10 那份一次性任务升级成**可重复的 Case**，并把「这一次运行看到了什么」
// 摆成四段证据。它同样是零依赖纯函数（只 import 实例验收那一支），客户端只负责画：
// 判定由人点出来或 Agent 自报，条件与指纹由宿主取 —— 界面自己一个字都不判定、不聚合。
// Keep display copy in the client. Receipt facts, Skill definitions and
// user-authored notes stay untouched; only our own UI wording is localized.
// 草稿缓冲随「我的 Skill」工作台一起退役：写草稿的编辑器（人工理解 / 验证结果 / 学习卡片）
// 最后一处 `sessionStorage` —— 现在整份插件只读宿主的接口，不在浏览器里留任何键。
// 「当时的目录候选」一次最多列这么多条。多的部分只报总数——这份清单是旁证，不是主视图。
// 否则 `h()` 会把文档句子当成 locale key 去查表。
// 只把 http(s) 渲染成可点。其它协议退化成文本，避免把 `javascript:` 之类的构造
// 认晚了整张表会被当作一个段落，读成一串竖线 —— 这正是补上表格渲染之前的现象。
// 列数一律以表头为准：某一行多写一格就丢掉多的那格，少写一格就空着。渲染层**不修正**
// 文档，只是不因为一行写坏而让整张表变形 —— 结构对不对由翻译校验和作者负责。
// 面板自身已有层级，正文档降一级，避免出现第二个 `<h1>`。
// 「读不到」与「没有变化」混成一句话 —— 这两件事的差别就是这一层的全部意义。
// 这几条在成功面板里**已经有一句话说过了**（目录刷新、源是否被改动），或者纯粹是
// 宿主自己的策略（不外发绝对路径）。在限制列表里再列一遍等于把同一件事说两次，
// 而且「限制：绝对路径未提供」读起来像是缺了什么 —— 它不是缺陷，是承诺。
// 复合码（`git-remote-unrecognised-remote`、`frontmatter-repository-empty-remote`）是
// 「哪条来源 + 哪种拒绝」拼出来的。逐个枚举会随来源增加而漂移，所以按结尾判断。
// `repository:<code>`：前缀只说这条限制属于哪一块，本身不含信息，去掉再查表。
// 已经是句子（有空白或非 ASCII）就照原样显示，只有裸代码才加前缀。
// 层级也要一一对应：`##` 变成 `###` 说明结构被改过，此时顺序相同也不可信。
// 「读不到」和「没有」是两种相反的事实，所以这里报的是错误，不是 0 个 Skill。
// 这一页在正文里不再有标题：2026-10-01 用户指出「本次加载的 Skill」是多余的，
// 页面名由顶栏那两个入口用 `aria-pressed` 说着，状态行也搬回了顶栏。
// 视觉上删掉，语义上补一个只给读屏软件的 h2。
// 兜底：任何没有被角色分到、也没被标成 unclassified 的小节，仍然要出现。角色列表以后
// 多一个字段、少一次赋值，都不该让一个小节从界面上安静地消失 —— 少显示一节，读者会以为
// 「其它章节」不摆进结构地图：它不是一个框架角色，放进那八格里会让人读成它和「规则」「资源」
// 平级。它由 `OtherSections` 在框架末尾单独列，视觉重量比角色轻一档。
// 换一个角色就回到收起态：上一格展开到第 10 节，不该顺延到下一格。
// 地图卡上的数字只回答"这一格有多少东西"。资源格报**声明引用数**而不是小节数：读这一格的人
// 想知道的是"依赖多少资源"，不是"这一段在 SKILL.md 里占了几节"。`1 · 39 引用` 是把两个
// 量纲并排放，读起来还得自己分辨 —— 那正是这次要消掉的东西。
// 与蓝图同一把尺子：资源格只要声明了引用就算"有"，不因为 `roles` 里没有它的条目
// 就在地图上写成「未声明」—— 同一屏上两处口径不一致，读者只会更糊涂。
// 默认只铺前三节：十节的小节一次展开，正是「信息很多、层级不清」的由来。剩下的靠一次
// 显式点击 —— 数字说的是"还有几节没显示"，不是一个需要用户自己数出来的省略号。
// 蓝图独占一行、结构与细节并排一行：三块各自成卡，但阅读顺序仍然是「先读哪一段」→
// 「一共有哪些结构」→「选中的那一块里最该读什么」。
// 每一步的四个格子：序号 · 标题 · 类型 · 观察状态。类型与状态是两件事，所以永远
// 分成两列 —— 合成一句"运行：有证据"会让"声明成运行"读成"运行过"。
// 「没有声明流程」不是一个待办，也不是一条被省略的图。说清这一点，才不会有下一个人
// 行的顺序就是 SKILL.md 自己声明的层级顺序：分组标题取自 `tiers[].title`，也就是正文里
// 那一个个小标题。没有分层信息时退回到扁平列表 —— 不替原文编一层结构出来。
// 分组标题只在它下面真有可见行时才出现 —— 一个空的分组标题比省掉它更糟。
// 每一站既有名字也有"这一步做什么"：只列六个名字，读者看到的是一串术语；补上一句
// 它做什么，这条链才在读「资源是怎么按需展开的」而不是在念六个标签。
// 读数块把这两个数摆在一起，是因为它们最容易被读成同一个：「声明 23 条」不等于
// 「读了 23 条」。左边那个 0 没有证据支撑时永远是 0，它空着本身就是要说的事实。
// 标题下面只留一句它回答什么问题：首屏要能直接看到蓝图，来历与免责句都放到末尾。
// 没有东西可展示时不再写「相关运行证据：没有可展示的证据引用」—— 那等于先立一个
// 名头再当场收回，读起来像这一行出了故障。空就是一句话。
// 「完整 Skill（42 个文件）」在一个 473 个文件的 Skill 上是一句假话 —— 用户要的是
// 差异只许说事实（FR-EVO-014）。这四加一个是**闭集**：宿主回的 `status` 一定在这几个里，
// v0.9.1：「修改 Skill」与「查看差异」并排。两个分支都要有它 —— 没有血缘的 Skill
// （自己手写的、手动拷进来的）同样可以被修改，血缘只决定「有没有来源可比」。
// `profile.label` 是核心模块给的双语对象（`{zh, en}`），不是字符串：
// 直接当 children 交给 React 会抛 #31（Objects are not valid as a React child），
// 这样「这条是开放标准说的」和「这条是某家平台说的」在 DOM 里就能分辨。
// Rule Provenance：规则 id 在上面，这里是「来源」与「说明」。
// 来源是静态 metadata（agentskills.io 规范 / DSH 装载源码 / 三家平台文档），
// 边界说明本来就是「这一屏回答了什么问题」的注脚，不是可折叠的附件：给它自己的卡，
// 标题就是它原来那句摘要（原来的 `details`/`summary` 收了，正文不必再点一下才看得见）。
// v1.1：开放标准层排在平台之前。它是「这份 SKILL.md 符不符合 Agent Skills 开放标准」，
// 与某一家平台能不能装载是两回事，所以它自己坐一格，不是四家平台的合集。
// `page` 而不是 `true`：这一项代表的就是**当前这一屏**，`page` 是它的准确说法；
// 只说 `true` 的话，读屏软件会念成「当前项」，但不会说清当前项就是这一页。
// 注入缝：渲染烟测的 React 桩不跑 `useEffect`，所以对话框的默认那一帧（空意图 +
// `common` 永远在里面：它是共同规范层，不是可选项（V0.9.0 的 `resolveSkillProfiles` 也是这么补的）。
// （Prompt 与这次修改之间的对应关系可追溯）靠的就是这一段，而不是靠一句「已针对本次修改」。
// 实例验收把这条纪律推到最前面：V0.10.0 的第一条边界就是「不自动运行」。
// 哪一条算「改前 / 改后」由人标：键是 runId，值是 'before' | 'after'。
// 空对象不是错误 —— 卡片会先按指纹事实猜一次（`mismatch` 算改前、`match` 算改后）。
// 两次 Run 只在实验条件一致时才对照（`FR-TRIG-017`）。条件不同就逐项列出差异，
// 而不是给一个「看起来像结论」的对比 —— 这一版宁可少说一句。
// 哪一条算改前、哪一条算改后：**先看事实** —— 运行时指纹与当前文件一致的那一条就是改后
// （`match === 'match'`），不一致的那一条是改前；用户在页面上标过的优先。事实也分不出来时
// **不给答案**：把两条都摆出来让人点，替用户挑一条等于让这一页看起来比实际更确定。
// ── ① Case ───────────────────────────────────────────────────────────────
// 「生成」在两个状态里都在：已经有 Case 时它是**重新生成** —— 又改了一次 Skill 之后，
// 要测的是新那一版，而旧 Case 绑的是旧指纹（`FR-EVAL-004`：旧 Case 不会被改写）。
// ── ② 运行记录：判定 + 结果 + 记一次 ───────────────────────────────────────
// 判定按钮：每一条观察点三个值，再点一次同一个按钮就是撤掉这条判定。
// 结果那一栏：文本是自由输入，来源只认 `user` / `agent`（`protocol` 由宿主从日志里读，不由人填）。
// 「这一条算哪一版」：默认值会跟着上一条记录翻面，所以它得能改。
// 运行记录要挂在有身份的 Case 上（`caseId` 是宿主算的）：没保存就点它，只会换回一句
//「本机没有这一份 Case」。`disabled` 只在这种真的不该点的时候为真。
// ── ③ 运行记录列表（也是「哪一条算改前/改后」的改口处）─────────────────────
// ── ④ 条件 Before / After ────────────────────────────────────────────────
// ── ⑤ 运行时证据：四段各看见了什么 ────────────────────────────────────────
// ── ⑥ 断言与对照：一条一条列，列完为止 ────────────────────────────────────
// ── ⑦ 这一版刻意不出现的东西 ──────────────────────────────────────────────
// 任一侧读不到时三层都是 `unavailable`，但那不是「没有变化」。所以这一屏的正事就是
// 把那句话说清楚，而不是显示一条空列表让人以为两边一样（`FR-EVO-015`）。
// 哪一条算「改前 / 改后」：与「Skill 评测」卡**同一条规则**（人标过的优先；没人标就按指纹
// 事实分：`mismatch` 算改前、`match` 算改后；分不出来就不替用户挑，两条都摆着）。
// 快照的文本只有一处来源：核心层的 `buildEvidenceExport()`。界面不自己拼一份，
// 否则「屏幕上的证据」与「复制出去的那份」迟早不是同一件事。
// ① Hero：当前证据状态 + 三态图例。没有 Success / Failure / Score 这类词 ——
// ② Evidence Identity：这一屏每个结论都绑在同一个身份上；取不到的写「无法取得」。
// ③ 证据链 Definition → Load → Use → Outcome，右侧是这三条边界。
// ④ 证据状态语义表：五类对象，逐行给出状态 / 当前事实 / 来源 / 限制。
// ⑤ 证据新鲜度 / Drift：只报「这份证据绑的是哪一份 fingerprint」，不判新鲜或过期。
// ⑥ Evaluation → Evidence：条件逐项列出，拿不到就写 unavailable；对照只在条件一致时才成立。
// v0.8：差异面板与它的数据。`status` 只要一侧 `comparison.source` 就够演进卡那一行用；
// 面板打开时复用同一份响应，不为了一句话再打一次路由。
// v0.9.1：一次「修改 Skill」事务的界面状态。`modification` 是和 `skill` / `diff` 同一种注入缝
// v0.10.0：实例验收与 `modification` 同一种注入缝（React 桩不跑 `useEffect`）。
// 要落到本机得用户点一次「保存到本机」；`runs` 是这一次页面会话里记下来的运行。
// V1.4：触发边界。与评测卡共用同一个模块与同一条路由，但**状态是分开的** —— 两套身份的
// 语义不同（触发用例的 `caseId` 不含 Skill 指纹），混成一个 state 迟早会让某一半读错身份。
// 默认停在「任务效果」：这是这一维原本的内容，不该因为多了一个模式而改变默认视野。
// 用户这次说的修改意图。它是实例验收的六样输入之一，但**只活在页面上**：宿主不回传它，
// 插件也不落盘 —— 页面一刷新就没了，那时生成器照样能跑（只少一样来源，trace 里如实少一项）。
// v0.8：血缘是宿主给出的**事实**，客户端不推断、不比对、不问相似度。`null` 就是
// 「本插件没有执行过这次复刻」——手动复制与用户自建都落在这一格（`FR-EVO-001`）。
// v0.8：老宿主（内存里还是 v0.7 那一代代码）的详情响应里**没有** `lineage` 这个键，
// v0.9.0：验收结果是宿主在同一份详情响应里给的**规范事实**（不是分数、不是判断）。
// 同一条纪律：老宿主（内存里还是 v0.8 那一代代码）根本没有 `validation` 这个键，
// 三个状态里 `unavailable` 是第一等公民：缺一半哈希就是「无法比对」，既不能写成 mismatch，
// ── v1.0 评测：三个请求，全部落在同一条路由上（宿主按 `action` 分派）。
//    `caseId` 由宿主从 `hashInput` 算；条件与指纹由宿主从会话日志与收据里取。
//    客户端只回传它才有的两样东西：人点出来的判定、人写下的结论。
// 打开页面时问一次本机有没有这个 Skill 的评测 Case：`case-list` 只给身份摘要，
// 挑出最近更新的那一份再 `case-read`（它一次把 runs 也带回来）。**没有 Case 不是错误** ——
// 宿主已经按 `updatedAt` 倒序回过（`listCases()`），这里只挑第一条**有身份**的。
// 再排一次会变成 `String(毫秒数).localeCompare(...)` —— 把数字当字符串比，不保险。
// 定义换了（重新加载、切 Skill）就换一份译文：一份对不上屏幕正文的译文比没有译文更糟。
// 依赖是 `skillName` + 指纹，不是 `detail` 对象 —— 同一个定义的两次读取不该清掉译文。
// 先看内存里有没有：翻译要跑一到三分钟，切走再切回来重跑一遍是浪费用户的等待。
// 回到一个已经翻好的 Skill，直接把中文摆出来 —— 用户切回来想看的正是它。
// 内存里没有就问本机。中文阅读版是**跨会话**资产：退出 DSH 再进来应该还在，
// 指纹对不上的旧译文宿主不会返回 —— 界面因此不可能把上一版的中文配给这一版的原文。
// 顺手放进内存缓存：同一次会话里再切回来不必再问一次宿主。
// 读不到就是没有中文：不弹错误、不阻塞渲染。对用户来说「没存过」与
// 「存过但这次读不出来」是同一件事 —— 现在没有中文，点翻译即可。
// `scrollIntoView` 要等这一轮渲染落下节点，所以放到下一帧。
// 宿主的线格式是 `{translation: string, sourceSha256: string}` —— 译文是字符串，
// 指纹在顶层，不在译文对象里。这里按实测形状读，别按想象读。
// 宿主只有在**真的写进本机存储之后**才回 `saved: true`。界面靠这个布尔值
// 竞争动作，用户就得先猜这两个按钮有什么区别，而答案往往是"没有"。
// 未解析就只留结论与理由：不放链接、不放按钮、也不放一个点不动的占位 ——「查不到」本身
// 就是这条信息，给它配一个禁用的控件只会让人以为还能点。
// 相位要一起传：`source` 为 `null` 有「还没问」和「问到了但读不到」两种成因，
// 卡片自己分不出来（`evolutionSourceState`）。
// 分段翻译后这是一次**多段**调用，比原来的单次调用慢。等待时若不说清楚，用户会
// 以为界面卡死了 —— 而"以为卡死"的下一个动作通常是刷新，那会把进度全丢掉。
// 部分成功也要说清楚，并给出段数：用户能自己数出哪几段还是英文。
// 2026-10-01 起还要说**为什么** —— 上一次真实故障只报「有几段没成功」，
// 成功态只在**宿主确认写进去了**之后出现。没存上就说没存上，而不是干脆不提 ——
// 下次进来发现中文没了，用户需要知道那次是"没保存"还是"被删了"。
// 摆在明面上的失败糟得多 —— 用户点过「中文预览」，他就得知道那一下没成。
// 四层分开摆：框架（这个 Skill 由什么组成）→ 运行逻辑（这次会话观察到什么）→ 步骤证据
// （声明步骤各自有什么）→ SKILL.md 原文。它们以前挤在一张「流程图」里，于是 ui-craft
// 那样 11 个小节的 Skill 只显示成 4 步；分层之后，一张卡只说一件事。
// 关闭后焦点回到打开它的那个按钮（`FR-EVO-018`）。浮层是**局部 UI 状态**：
// 按 Esc 不该等于后退，也不该把用户送回列表页 —— 他只是关掉一个面板。
// v0.9.1：同一条纪律 —— 关闭对话框后焦点回到「修改 Skill」。
// 「交给 Agent」成功 = 一条带协议的修改任务已经发到**当前会话**，接下来是 Agent 在
// 原生对话里读文件、提方案、问一次、再改。界面从这一刻起不轮询、不假装知道对方什么时候
// 收工，只把「对比本次修改」摆在那里，由用户决定什么时候看结果。
// 这一次响应顺带带回了最新的验收结果，直接换掉，不必再打一次 `/skill`：
// 两次读盘之间文件可能又变了，同一份事实只该有一个来源。
// 刚生成的 Case 在本机上**还没有身份**：`caseId` 要宿主从 `hashInput` 算出来，
// 身份还没落盘，之前那些运行记录属于**另一份身份**，不能顺手贴到这一份上。
// 角色标记跟着 runs 一起清：`runRoles` 的键是 runId，留着别人的标记只会张冠李戴。
// 已经保存过的那一份会把 `caseId` 一起回传：宿主拿它和按内容重算的结果对一对，
// 对不上就拒收 —— 那条 400 正是「页面上的内容已经变了」的检测器。所以重算过 Case
// 这一条算哪一版：请求发出去之前先记住，响应回来时界面上的默认值可能已经翻了面。
// 条件和指纹由宿主取（它会去读会话日志与收据）；这里只提交 `judgements` 与 `outcome`。
// 结果那栏留空时提交的 `text` 是空字符串，宿主按 `FR-EVAL-015` 记成 `unavailable` ——
// 「还没判」与「判成失败」在界面上永远不是同一句话。
// 记完一条就把默认翻到另一版：要对照就得两版各有一条，而不是同一条点两次。
// 判定按钮：`pass` / `fail` / `unknown` 由人点，插件一个都不判。再点一次同一个按钮
// 就是撤掉这条判定（回到「还没判」）—— 所以传进来的空值是**删除**，不是「判成失败」。
// 结果那一栏：文本与来源都只由人给。来源只认 `user` / `agent`（`protocol` 不由人填，
// 哪一条算改前 / 改后。`runId` 给了就改这一条的标记，没给就是改「下一条记哪一版」的默认值。
// 「这条用例测的是什么」失真，而用户以为自己测的还是原来那句话。
// 要读的是**哪一个会话**：默认就是当前这个（用户正在那个新会话里记录观察）。
// 复制只走剪贴板，**不写文件、不新增路由**：这条纪律 V1.2 已经付过一次代价（见
// 只带用例内容（提示词 / 期望 / 身份），**不带**任何一次运行的细节 ——
// v1.0：评测卡排在「本次修改对比 / 实例验收」之后 —— 那两块说的是「这次改了什么」，
// 它说的是「改完以后拿同一个 Case 跑两次看到了什么」。没有修改事务时它显示空态并说明
// Case 从哪里来，不催用户去点一个注定失败的东西。
// V1.4：同一个「Skill 评测」模块里的两个模式。**不新增模块、不新增页面** ——
// 两件事回答的是同一个问题的两面：任务效果问「做完这件事效果如何」，触发边界问
// V1.2：证据模块复用**同一个** evaluation state（不另开一次请求，也不复制一份状态）——
// 证据链里的 Case / Run / 条件应该和评测模块看到的是同一份事实。
// 「查看当前评测」只切模块，不新开 session、不新开页面。
// Definition 是**基础定义信息**，不是新的一级导航：文件、指纹、本次使用、定义来源、
// repository 与血缘这三张卡一直是详情页上的事实，V1.1 只是把它们从左边挪进模块。
// 数据模型没有重设计，渲染代码就是原来那三张卡。
// 已经在卡片那一步算好的就复用；没算好（还在读、或者上一次失败了）就由面板自己问一次 ——
// 血缘读不到时单独说一句：卡片上少了「复刻自」那一行，不能让读者以为是「没复刻过」。
// 页头也要知道「读不到」：只报 null 的话，正文说读取失败、页头还在说"正在读取"，
// 同一屏上两句话互相打脸（这就是 sessionStatus 注释里那条规矩的由来）。
// 同上：正文里没有标题了，页面名由顶栏的入口和状态行走着，这里只留语义。
// 它在**每一个**分支里都渲染 ——「这一页是什么」不该由请求成不成功决定。
// 顺序说明放在网格**外面**：过滤到零个结果时它也要在 —— 「为什么是空的」与
// v1.5：行式。图标砖 + 文字列 + 悬停才出现的箭头；整行仍然只有一个入口。
// v0.9.2：两件**不同**的事实分开写。「加入本机」是它什么时候来到这台机器（目录
// birthtime，改正文不会变），「复刻自」是它从哪来（v0.8 血缘）。合成一句含糊的
// provider 同理**只在不是默认值时**说：`filesystem` 是内部词，69 张卡里出现 68 次
// 等于没有信息；但换成插件提供时（实测有 1 个 `dsh-tauri-pet`）读者需要知道它不是
// 盘上那个目录里的文件。这也是同一个原则：说例外，不说默认。
// 都是 v0.5 的会话视图，`catalog` 是旧的「我的 Skill」工作台。老书签与老存储值都会
// 经过这里，所以「被删掉的页面」永远不会以空白的形式复活。
// 把用户送到另一个列表，而那个列表里可能根本没有这个 Skill。
// 详情页停在哪个模块由这里持有，再作为 `initialModule` 灌回详情页（那是详情页的注入缝，
// 见 `SkillDetailPage` 的说明）：切走再回来时，详情页是重新挂载的，初值就是这里记住的那一维。
// Nearest ancestor the host has given a definite height — resolved once, not per resize.
// Bounded: an embedded view never needs to claim more than the host offers, and a
// negative result means the root is outside its host, which CSS should handle instead.
// 从会话级存储里回到某个详情页时**不覆盖这一屏**：那条记录已经带了返回目标
// （`from`），而宿主偏好说的是「默认从哪个列表开始」—— 两件事不该互相顶掉。
// 只认带当前版本号的偏好：没有版本号说明它来自旧 IA，那里的 `map` 是缺省而不是选择。
// `stated` 已经被 normalizeView 限死在 PAGES 里了，所以再拿旧词汇问一遍
// （`stated === 'skills' || stated === 'map'`）只会把**两个合法页面全部丢掉**：
// 用户把「已安装 Skill」设为默认页，每次打开还是落在「本次 Skill」。
// 会话换了就重读那条记录：只有**还是同一个会话**时才回到上次那一页（`readPage`
// 页头那颗状态点只说**当前这一页**的数据可不可信：已安装列表要么目录完整、要么只是
// 已确认的部分；本次 Skill 要么读到了、要么没读到。它不再引用收据的 coverage —— 收据
// 已经不是页面，用它的状态去点亮一个页面标题会让两件事看起来是同一件。
// 页头的 `skills` 副标题只数 Skill 加载：Turn / Node / Edge 计数属于运行视图，
// 放在第一屏会把「本次用了哪些 Skill」重新变成「本次运行了多少东西」。
// 顶栏那一格读的是哪个状态行。已安装页在一切正常时为 null（整格留空），
// 本次 Skill 页仍然报它自己的工作区与计数 —— 只有被圈出来的那一句被删掉。
// 三处导航动作都顺手更新那条会话级记录：进详情页写一条、换模块改写它、返回列表清掉它。
// 与「这次会话的收据里有什么」是两个问题，前者不该等后者的四路投影（context/runtime/…）。
// 两个一级页面各自拥有自己的分栏（Skill 工作台是三栏、已安装列表是网格），所以它们
// 上次停在哪个模块由根组件记着（会话级），这里只把它作为初值灌回去。
// 模块换了一次就回写一次 —— 这样「切走再回来」回到的是刚才读的那一维，而不是框架首页。
// --st-host-composer-h keeps this panel clear of the host composer; --st-host-h is the
// custom properties, so an absent measurement simply falls back in CSS.
// 导航后面这一格说的是「你正在看的这堆数据是什么」。在两个列表页上它是状态行
// （workspace 标签、计数，以及「宿主可能仍在运行旧版本」这类警告）；进了二级页
// 它就换成返回键 —— 位置固定，内容跟着层级走。
// 状态行为 null 时整格留空（连状态点一起）—— 一个孤零零的绿点没有主语，
// 读者只会猜它在说什么。寂静只在「一切正常」时发生，见 catalogStatus 的注释。
// 搜索框只在「已安装列表真的读到了」的时候出现：目录读失败时摆一个搜不出东西的输入框，
// 框架与运行逻辑各自成组件，就能在**没有浏览器**的情况下把它们渲染一遍：措辞风险只有
// 渲染出来才看得见，而"未执行"这类词在源码里根本搜不到 —— 它是一条不存在的分支。
// v0.7：复刻对话框与它的成功态也要能在无浏览器的情况下渲染一遍 —— 「✓ 已创建」这句话
// 只该出现在宿主的回执之后，而那条分支只有把组件真的渲染出来才会被执行。
// v0.8：演进卡与差异面板同样要能离线渲染。理由与上面那条一样，而且这次更硬 ——
// 「读不到来源」那一屏是**错误态**，它一旦渲染成空列表，用户看到的就是「没有变化」。
// v0.9.1：修改对话框与「本次修改对比」块也要能离线渲染。「无法比较」那一屏尤其要 ——
// 它一旦渲染成一份空结果，用户读到的就会是「这次修改什么都没变」。
// 不渲染任何 Skill 内容 —— 「点哪一项就选中哪一维」这条接线只有把按钮真的渲染出来、
```

## CSS 注释（v1.5 合并样式时迁出的最后 20 条）

> 样式合并（同名规则合并 + 一行一条）前，样式表里还剩 20 条单行注释；为了不让注释混进选择器，统一迁到这里。
> 它们描述的是具体规则为什么这么写（键盘可达、颜色只是旁证、蓝图为什么横排……），规则本身没有改。

```text
/* v0.5 遗留名字，暂时作为别名保留，随 Runtime 视图一起删除。 */
/* 键盘可达（§13）：preview 用 outline，实现沿用同一做法。 */
/* 12 步的上限仍然可能比半屏高，所以给一个上限再滚：摘要不该长成一张画布。 */
/* 颜色只是旁证：句子本身已经说清"观察到了什么"。删掉样式表也不会让界面说谎。 */
/* 一个区域 = 一张卡：边框 / 圆角 / 内边距与 .st-detail-card 同档，标题比模块标题低半级。 */
/* 蓝图是一条**阅读路径**，所以排成横排的站：一眼看出"有先后"，而不是"可多选"。 */
/* 缺席的一站用虚线：它说的不是"暂无数据"，而是"原文没有写"。 */
/* 一句话说明与计数是两档信息：说明说这一站回答什么，计数说原文里有多少。 */
/* 结构地图的格子：八格一起给，不排序、不折叠 —— 这一屏回答的是"一共有哪些结构"。 */
/* 资源也是行不是卡：一个 tier 里可能列十几个文件，卡片会把这栏变成一摞盒子。 */
/* 空态不是"待填充"：虚线框说的是"这里本来就没有流程"，右侧那枚标签把它钉死。 */
/* ── 本次运行逻辑：五段固定的生命周期，不是时间线上的事件序列 ─────────────── */
/* 颜色只是旁证：句子本身已经说清"观察到了什么"。删掉样式表也不会让界面说谎。 */
/* ── 步骤证据：状态词后面必须跟着「凭什么这么说」 ───────────────────────── */
/* 步骤是行不是卡：左侧那条 2px 色带才是状态，一行一条分隔线比摞一排盒子更省地方。 */
/* 边界说明现在自己一张卡：标题走 .st-detail-card h3，这条 ul 是卡的身体。 */
/* drift 的「历史证据」变色挂在区域自己的 data-role 上（不再是 .st-evidence-block）。 */
/* V1.3：资源文件自己一张卡，于是不用再靠一条上分隔线证明「这是新的一段」。 */
/* V1.4 触发边界：输入框与提示词框同一档，勾选框走分隔行而不是卡片（§27：结构靠分隔线）。 */
/* 状态一律「点 + 中性文字」：胶囊只保留语义，不保留颜色底 */
```
