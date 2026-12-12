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
