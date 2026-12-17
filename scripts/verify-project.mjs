import { readFile } from 'node:fs/promises'
import { spawnSync } from 'node:child_process'
import { dirname, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const required = [
  'package.json',
  'cordis.patch.yml',
  'src/core/trace-reducer.mjs',
  'src/core/source-snapshot.mjs',
  'src/storage/receipt-store.mjs',
  'src/storage/preference-store.mjs',
  'src/storage/skill-lineage-store.mjs',
  'src/core/skill-lineage.mjs',
  'src/core/skill-diff.mjs',
  'src/core/skill-profiles.mjs',
  'src/core/skill-validation.mjs',
  'src/core/skill-modification.mjs',
  'src/storage/modification-snapshot-store.mjs',
  'src/core/skill-instance-test.mjs',
  'src/dsh/host/index.js',
  'src/dsh/client/client.js',
]

for (const file of required) await readFile(resolve(root, file), 'utf8')

const packageJson = JSON.parse(await readFile(resolve(root, 'package.json'), 'utf8'))
if (packageJson.name !== 'dsh-skill-trace') throw new Error('package name mismatch')
if (!packageJson.dsh?.client?.inject?.includes('@deepseek-ai/dsh-client-ui-conversation')) throw new Error('conversation client injection missing')
if (!packageJson.dsh?.client?.inject?.includes('@deepseek-ai/dsh-client-locale')) throw new Error('locale client injection missing')

for (const file of ['src/core/trace-reducer.mjs', 'src/core/source-snapshot.mjs', 'src/core/installed-view.mjs', 'src/core/skill-translation.mjs', 'src/core/skill-lineage.mjs', 'src/core/skill-diff.mjs', 'src/core/skill-profiles.mjs', 'src/core/skill-validation.mjs', 'src/core/skill-modification.mjs', 'src/core/skill-instance-test.mjs', 'src/storage/receipt-store.mjs', 'src/storage/preference-store.mjs', 'src/storage/skill-lineage-store.mjs', 'src/storage/skill-clone-writer.mjs', 'src/storage/modification-snapshot-store.mjs', 'src/dsh/host/index.js', 'src/dsh/client/client.js']) {
  const result = spawnSync(process.execPath, ['--check', resolve(root, file)], { encoding: 'utf8' })
  if (result.status !== 0) throw new Error(`${file} syntax check failed:\n${result.stderr}`)
}

const client = await readFile(resolve(root, 'src/dsh/client/client.js'), 'utf8')
// v0.6 的客户端契约。这张清单只保留**今天仍然存在**的东西：语言、主题生命周期、
// 两个一级页面和唯一二级页、偏好落盘、以及定义/仓库/翻译这三组事实的措辞。
//
// 删掉的那些（`model.events`、`st-map-stage`、`api('/receipts'`、`const DRAFT_KEY` …）不是
// 被放宽了，而是它们的宿主页面已经不在 v0.6 里了（§4）。一条守卫如果断言一个不存在的
// 页面，它唯一的作用就是拦住删除 —— 所以在删页面的同一次改动里删掉它们。
//
// 而且断言必须在**字典之外**成立。`EN` 里的条目说的是「界面可能会说这句话」，
// 不是「界面在说这句话」—— 一段死文案只要还留在字典里，`client.includes()` 就照样为真。
// 这个路径真的发生过：删掉 22 个组件之后仍有 45 条断言在通过，其中一条
// （`正在读取当前目录…`）的界面文案其实早就换成了「正在读取当前环境…」，
// 只是字典里还留着旧键。所以下面比的是去掉 EN 块之后的源码。
const dictStart = client.indexOf('  const EN = {')
const dictEnd = client.indexOf('\n  }', dictStart) + 4
if (dictStart < 0 || dictEnd < 4) throw new Error('cannot locate the EN dictionary')
const clientCode = client.slice(0, dictStart) + client.slice(dictEnd)
for (const requiredText of [
  // 双语与主题生命周期。`t()` 会查字典，所以字典就是界面的英文。
  'ctx.locale.register(NS',
  'React.useSyncExternalStore',
  "active || 'en') !== 'zh'",
  'ctx.effect(() => installStyles()',
  'if (previous) previous.replaceWith(style)',
  'if (document.getElementById(STYLE_ID) === style) style.remove()',
  // 界面自己也要兜一次底：插件上下文被拆掉（宿主重启、HMR 重连）时，屏幕上那一屏还会留着，
  // 样式表不能跟着上下文一起没 —— 否则就是一屏「有 DOM、没样式」。
  'if (!document.getElementById(STYLE_ID)) installStyles()',
  'ensureStylesheet()',
  // §6/§7：两个一级页面各自的空态、读不到、与副标题，必须说自己的那件事。
  '当前对话暂未加载任何 Skill。',
  '正在读取当前对话的 Skill 使用情况…',
  '本次 Skill 使用记录',
  '本次 Skill',
  '正在读取当前环境…',
  '工作区未连接',
  // §8：返回的措辞由调用方给，所以页面里必须有「返回 Skill 列表」这个地方。
  '返回 Skill 列表',
  // 偏好：本地记住 + 写回宿主；两处都在，缺一处只会在下次启动时才显形。
  'localStorage.setItem(VIEW_KEY',
  "api('/preferences'",
  // §10/§11：指纹三态与仓库未解析时必须说人话，不能显示裸代码，也不能沉默。
  '指令指纹比对',
  '一致',
  '无法比对',
  '定义可用',
  '注册表不可用',
  '没有找到 git work tree，无法确定仓库来源。',
  '这份 Skill 的定义当前读不到，所以无法抽取声明流程。',
  // §9/§12：只读、原文来源、中文阅读版存在本机 —— 三句话必须在界面上真的出现。
  '只读展示',
  '原文逐字来自 Skill 定义文件',
  '中文阅读版只用于当前页面阅读',
  '翻译没有完成',
  // v0.7 §6：保存态必须来自一次真的写入，而不是"我发起了写入"。
  '中文阅读版已保存',
  '中文阅读版没有保存到本机',
  // 新界面的样式钩子：卡片、已安装网格、文档面板、状态块。
  'st-skill-card',
  'st-installed-grid',
  // v0.9.2：列表头那句「按什么排的」。它是样式钩子，也是那句话真的渲染出来的证据。
  'st-installed-order',
  'st-detail-doc',
  'st-trace-state',
]) {
  if (!clientCode.includes(requiredText)) throw new Error(`client contract missing (outside the dictionary): ${requiredText}`)
}
if (client.includes('Promise.all([buildReceipt') || client.includes('generateImage')) throw new Error('dual view must not generate duplicate analyses')
if (client.includes('window.confirm(')) throw new Error('destructive actions must use inline confirmation')
if (client.includes('if (document.getElementById(STYLE_ID)) return () => {}')) throw new Error('stylesheet lifecycle must not leave a newer client instance without ownership')
// The receipt's own evidence lists must never be silently shortened: a capped list
// reads as "this is all of it". Sample-style truncation elsewhere is fine as long as
// it is labelled with the true count, which the runtime inspector does.
for (const list of ['methods', 'events', 'learningCards', 'traceEvents', 'validationResults', 'outputs']) {
  if (new RegExp(`\\.${list}\\.slice\\(0,\\s*\\d+\\)`).test(client)) {
    throw new Error(`trace views must not silently cap ${list}`)
  }
}
if (client.includes('人工反馈') || client.includes("api('/assessment'")) throw new Error('feedback UI must remain absent until a real receiving loop exists')
for (const supersededText of ['Skill 方法追踪', '方法收据', '方法地图', '方法加载结果', '方法延续卡', '本次运行概要']) {
  if (client.includes(supersededText)) throw new Error(`superseded UI terminology remains: ${supersededText}`)
}

const host = await readFile(resolve(root, 'src/dsh/host/index.js'), 'utf8')
// v0.6 的宿主按「会话」组织：偏好、收据落盘、观测面、以及七个查询路由。
//
// 删掉的路由（`/backups*`、`/outputs`、`/continuity`、`/learning-note`、
// `/validation-result`、`/receipts`、`/runtime`、`/inspect`、`/catalog`）不是被放宽了：
// 它们服务的页面在 v0.6 里不存在（§4），所以这条断言必须和页面一起消失。
for (const requiredText of [
  'preferenceStore.read()',
  "'/skill-trace/preferences'",
  'preferenceStore.write',
  // 收据仍然落盘 —— §4.4 只删它的**页面身份**，不删「这次加载发生过」这条证据。
  'shouldPersistReceipt',
  'syncReceipt',
  'store.prune',
  'store.read(',
  'store.write(',
  'store.delete(',
  'createSessionMutationQueue',
  'runMaintenance',
  // 观测面：注册表与实时 agent 的来路。
  'agentPresets?.serviceFor',
  'scope: liveAgent',
  'sessionEventLog(session)',
  'session.snapshotEvents()',
  // v0.6 的七个查询/写入端点。少一个都会让某个页面在运行时 404。
  "'/skill-trace/context'",
  "'/skill-trace/skills'",
  "'/skill-trace/skill'",
  // v0.8 新增的唯一一条路由。新路由不进这张表就等于没有守卫：删掉它没人会失败。
  "'/skill-trace/diff'",
  // v0.9.1 的第二条非只读路由。它**不写文件**：只把改前记进内存，再用当前会话的 Agent
  // 代发一条带协议的修改任务。用户点「交给 Agent」这个动作本身就是授权。
  "'/skill-trace/modify'",
  "'/skill-trace/catalog'",
  "'/skill-trace/definition'",
  "'/skill-trace/translate'",
  'buildInstalledView',
  'buildChunkMessages',
  'runSegmentedTranslation',
]) {
  if (!host.includes(requiredText)) throw new Error(`host contract missing: ${requiredText}`)
}
// 删掉的东西不得以别的方式回来。
for (const forbidden of ["'/skill-trace/runtime'", "'/skill-trace/inspect'", "'/skill-trace/backups'", "'/skill-trace/learning-note'", "'/skill-trace/validation-result'", "'/skill-trace/receipts'", 'buildRuntimeGraph', 'computeRuntimeLayout', 'buildCatalogView']) {
  if (host.includes(forbidden)) throw new Error(`a deleted v0.5 surface is still wired into the host: ${forbidden}`)
}
if (host.includes('rebuildReceipt(sessionId, session.events')) throw new Error('host must rebuild from the live session log, not the removed session.events field')
if (host.includes("'/skill-trace/assessment'")) throw new Error('assessment route must remain absent until a real receiving loop exists')
// Phase 0 observation surface. `user/message` carries the user-explicit `/name`
// load and the published catalog; `turn/start` advances the log-order cursor that
// attributes it, because a `user/message` records no turn/step of its own.
for (const requiredText of ["'user/message'", "'turn/start'", 'carriesSkillEvidence(event)', 'runtimeEventOverflow']) {
  if (!host.includes(requiredText)) throw new Error(`observation surface missing from host: ${requiredText}`)
}
// Skill evidence stays immediately durable; derived runtime evidence is written at
// the turn boundary instead of on every tool event.
if (!host.includes('skillEvidenceSignature') || !host.includes("event.type === 'turn/end' || skillEvidenceGained")) {
  throw new Error('host must keep Skill evidence immediate and defer runtime evidence to the turn boundary')
}
if (host.includes("event.type === 'tool/call'\n          || event.type === 'tool/result'")) {
  throw new Error('host must not rewrite the receipt on every tool event')
}

const reducer = await readFile(resolve(root, 'src/core/trace-reducer.mjs'), 'utf8')
for (const requiredText of ['methodCount:', 'eventCount:', 'methods,', 'events,', 'turnDetails,', 'summary,', ": 'mixed'", 'learningCards', 'learningNotes', 'validationResults', 'setValidationResult', 'buildLearningCards']) {
  if (!reducer.includes(requiredText)) throw new Error(`projection contract missing: ${requiredText}`)
}
// Session format V4 retired the `tool-result` wrapper and lifted a tool result into a
// first-class `tool` message. A reader that matches only the V3 wrapper returns no
// content while still reporting `loaded`, which silently drops the instruction
// fingerprint, the candidate steps, and version-drift detection.
if (!reducer.includes("block?.type === 'tool-result'") || !reducer.includes('?? message')) {
  throw new Error('tool result reader must accept both the retired V3 tool-result wrapper and the first-class V4 tool message')
}
for (const requiredText of ['export function carriesSkillEvidence', "'skill-invocation'", "'skill-catalog'", 'catalogPublished', 'runtimeEvents', 'invocationType', 'RUNTIME_EVENT_LIMIT', "export { classifyCapability }"]) {
  if (!reducer.includes(requiredText)) throw new Error(`phase 0/1 observation contract missing: ${requiredText}`)
}
{
  // Runtime evidence is a metadata-only projection. Tool arguments and result
  // content must never reach it, so the call reducer may not read either field.
  const start = reducer.indexOf('function reduceRuntimeCall')
  const end = reducer.indexOf('function reduceRuntimeResult')
  if (start < 0 || end <= start) throw new Error('runtime event reducer missing')
  const callBody = reducer.slice(start, end)
  for (const forbidden of ['arguments', 'content']) {
    if (callBody.includes(forbidden)) throw new Error(`runtime events must not read tool ${forbidden}`)
  }
  if (!reducer.includes('runtimeEventOverflow: receipt.runtimeEventOverflow + dropped')) {
    throw new Error('runtime event truncation must be counted, never silently dropped')
  }
}

// Phase 1 normalized model. The two properties that must survive any later edit:
// a derived event is never written over a `dsh` one, and pairing is by
// `invocationId` rather than by adjacency.
const runtimeModel = await readFile(resolve(root, 'src/core/runtime-events.mjs'), 'utf8')
for (const requiredText of [
  'export function classifyCapability',
  'export function aggregateInvocations',
  'export function deriveRetryEvent',
  'export const RETRY_RULE',
  "export const RUNTIME_EVENT_SOURCES = ['dsh', 'derived']",
  "'unresolved-request'",
  "'orphan-result'",
]) {
  if (!runtimeModel.includes(requiredText)) throw new Error(`phase 1 runtime model contract missing: ${requiredText}`)
}
if (!runtimeModel.includes('byId.get(event.invocationId)')) throw new Error('invocations must be paired by invocationId')
if (!runtimeModel.includes('candidate.turn !== turn')) throw new Error('the retry rule must stay bounded to one turn')
if (runtimeModel.includes('getTime()') || runtimeModel.includes('Date.now() -')) throw new Error('runtime correlation must not use wall-clock adjacency')
if (!reducer.includes("from './runtime-events.mjs'")) throw new Error('the reducer must consume the shared runtime model')

// Phase 2 correlation and provenance. The graph may be incomplete; it may never
// assert a relationship the runtime did not report.
const graphModel = await readFile(resolve(root, 'src/core/runtime-graph.mjs'), 'utf8')
for (const requiredText of [
  'export function buildRuntimeGraph',
  'export const FOLLOWS_RULE',
  'export const SPAWN_ATTRIBUTION_RULE',
  'export const EDGE_TYPES',
  "'contains', 'spawns', 'retries', 'follows'",
  'unlinked',
  'droppedEdgeCount',
  'Graph completeness < Graph truthfulness',
]) {
  if (!graphModel.includes(requiredText)) throw new Error(`phase 2 graph contract missing: ${requiredText}`)
}
// The edge vocabulary is closed on purpose: there is no causal edge type, because
// the runtime never reported causation. Pinned as an exact literal so adding one
// has to be a deliberate, visible change.
{
  const edgeTypesLine = graphModel.split('\n').find((line) => line.startsWith('export const EDGE_TYPES'))
  if (edgeTypesLine !== "export const EDGE_TYPES = ['contains', 'spawns', 'retries', 'follows']") {
    throw new Error('the edge vocabulary must stay closed and non-causal')
  }
  const nodeTypesLine = graphModel.split('\n').find((line) => line.startsWith('export const NODE_TYPES'))
  if (nodeTypesLine !== "export const NODE_TYPES = ['session', 'turn', 'skill', 'tool', 'cli', 'mcp', 'subagent']") {
    throw new Error('the node vocabulary must stay closed')
  }
}
{
  // Layout is a view concern: the graph model must carry no coordinates, and the
  // same receipt must yield the same graph at any window size.
  const code = graphModel.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '')
  if (/\bviewport\b|\bzoom\b|\bposition\s*:|[xy]\s*:\s*-?\d/.test(code)) {
    throw new Error('the graph model must carry no layout state')
  }
}
for (const requiredText of ["'subagent/catalog'", 'withLineage', 'setRuntimeLineage']) {
  if (!host.includes(requiredText)) throw new Error(`phase 2 correlation input missing from host: ${requiredText}`)
}
if (!runtimeModel.includes("'subagent.spawn'")) throw new Error('the runtime model must carry the durable spawn event')
// The catalog label is caller text and must never be read.
if (/data\.label|\.label\b/.test(runtimeModel.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, ''))) {
  throw new Error('the subagent catalog label is caller text and must not be read')
}

// Phase 3 Declaration <-> Runtime Alignment. Two promises are pinned here: the
// alignment cannot express "the Agent skipped this", and it cannot produce a score.
const alignmentModel = await readFile(resolve(root, 'src/core/runtime-alignment.mjs'), 'utf8')
for (const requiredText of [
  'export function buildAlignment',
  'export function extractDeclarationSteps',
  "export const ALIGNMENT_RELATIONSHIPS = ['runtime-supported', 'intent-supported', 'partial', 'insufficient', 'unknown']",
  "export const STEP_EXTRACTION_CHANNELS = ['heading', 'ordered-list']",
  'scored: false',
  '证据不足不等于 Agent 没有执行该步骤',
]) {
  if (!alignmentModel.includes(requiredText)) throw new Error(`phase 3 alignment contract missing: ${requiredText}`)
}
{
  const statusLine = alignmentModel.split('\n').find((line) => line.startsWith('export const ALIGNMENT_RELATIONSHIPS'))
  for (const forbidden of ['not-observed', 'not_observed', 'skipped', 'not-done']) {
    if (statusLine.includes(forbidden)) throw new Error(`the alignment must not claim a step was skipped: ${forbidden}`)
  }
  const code = alignmentModel.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '')
  for (const forbidden of ['complianceRate', 'compliance_rate', 'percent', 'ranking', 'followedRate']) {
    if (code.includes(forbidden)) throw new Error(`the alignment must not score a Skill: ${forbidden}`)
  }
  // Headings must outrank stray numbered lists, or real constraint lists get
  // relabelled as a declared process. The rule now lives in the shared scanner:
  // `runtime-alignment.mjs` and `skill-flow.mjs` were split so the receipt path and the
  // definition path cannot drift into two different notions of "declared step".
  const skillFlow = await readFile(resolve(root, 'src/core/skill-flow.mjs'), 'utf8')
  if (!skillFlow.includes("headingCount ? 'heading'")) {
    throw new Error('the heading channel must outrank the ordered-list fallback')
  }
  if (!alignmentModel.includes('scanDeclaredSteps')) {
    throw new Error('the receipt path must share the declared-step scanner instead of owning a copy')
  }
}
if (!reducer.includes("from './runtime-alignment.mjs'")) throw new Error('the reducer must consume the alignment model')
// The client payload must stay bounded. The invocation list is one object per tool
// call, nothing renders it, and projecting it cost roughly 300 KB per large session
// before being sent twice (the receipt and map projections share one block).
if (/invocations:\s*aggregateInvocations/.test(reducer)) {
  throw new Error('the client view model must not carry the unbounded invocation list')
}

// P0: recovering a past conversation's evidence from its durable log.
//
// The defect this pins was measured: without it the Runtime Graph answered
// "1 node / 0 edges" for a run whose log held 1095 nodes.
const sessionLog = await readFile(resolve(root, 'src/core/session-log.mjs'), 'utf8')
for (const requiredText of [
  'export function readSessionEvents',
  'export function findSessionLogFile',
  'export function decompressZstdFrames',
  'export function findZstdFrameStarts',
  'SESSION_LOG_MAX_BYTES',
  'ZSTD_MAGIC',
]) {
  if (!sessionLog.includes(requiredText)) throw new Error(`session log contract missing: ${requiredText}`)
}
// DSH appends one Zstandard frame per write batch and Node stops after the first,
// so multi-frame handling is the load-bearing part of this module.
if (!sessionLog.includes('const end = starts[index + 1] ?? buffer.length')) {
  throw new Error('the session log reader must decode every Zstandard frame, not only the first')
}
// A session id becomes a path segment; it must never climb out of the root.
if (!sessionLog.includes("sessionId.includes('/')")) {
  throw new Error('a session id must be refused when it could traverse the filesystem')
}
if (!sessionLog.includes('SESSION_LOG_MAX_BYTES')) throw new Error('the session log reader needs a size gate')
if (!host.includes('readSessionEvents(sessionId)')) {
  throw new Error('the host must read a stored session log when the session is not live')
}
if ((host.match(/receiptForRuntime\(sessionId\)/g) ?? []).length < 2) {
  throw new Error('both runtime routes must read the receipt refreshed from the durable log')
}

// The client ships as a built bundle, because the shell reads the client entry
// verbatim and resolves only platform seed words at run time. Three things must
// hold, and each of them fails silently in a browser otherwise.
const builder = await import(new URL('./build-client.mjs', import.meta.url))
for (const spec of ['react', 'react/jsx-runtime', 'react-dom', 'react-dom/client']) {
  if (!builder.CLIENT_SEED_MODULES.includes(spec)) throw new Error(`the platform seed table must include ${spec}`)
}
const manifest = JSON.parse(await readFile(resolve(root, 'package.json'), 'utf8'))
if (manifest.exports?.['./client'] !== './dist/client.js') {
  throw new Error('exports["./client"] must point at the built bundle; the shell does not bundle source')
}
if (!(manifest.files ?? []).includes('dist')) throw new Error('the built bundle must be published')
if (!manifest.scripts?.build) throw new Error('the client bundle needs a build script')
if (!manifest.scripts?.pretest) throw new Error('tests must run against a freshly built client bundle')
if (!builder.shippedBundleIsFresh()) {
  throw new Error('dist/client.js is stale or missing — run `npm run build:client` and commit the result')
}
{
  const bundle = await readFile(resolve(root, builder.CLIENT_OUTPUT), 'utf8')
  if (!bundle.includes('__ModuleLoader__.load({')) throw new Error('the bundle must register through the module loader')
  if (!bundle.includes(`id: ${JSON.stringify(builder.CLIENT_ID)}`)) throw new Error('the bundle must register under this package id')
  // A require outside the seed table throws "externals drift" at run time, in the
  // browser, after a restart — so it must never reach the artifact.
  const unresolved = builder.externalRequiresOf(bundle).filter((spec) => !builder.CLIENT_SEED_MODULES.includes(spec))
  if (unresolved.length > 0) throw new Error(`the bundle requires modules the shell cannot resolve: ${unresolved.join(', ')}`)
}

// Visual tokens (§25/§26/§27). These are the rules that a stylesheet drifts away from
// one page at a time, and that no functional test can see.
{
  const styleStart = client.indexOf('function installStyles')
  const styleEnd = client.indexOf('\n  }', styleStart)
  const css = client.slice(styleStart, styleEnd)
  // §25.2 prohibited outright.
  for (const [pattern, label] of [
    [/backdrop-filter/, 'glassmorphism'],
    [/text-shadow/, 'glow'],
    [/border-radius:\s*(1[4-9]|[2-9][0-9])px/, 'large-radius cards'],
    [/\[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\]/u, 'emoji as icons'],
  ]) {
    if (pattern.test(css)) throw new Error(`§25.2 forbids ${label}`)
  }
  // v1.5（Surface Refresh）：从这一版起，样式表末尾追加了一层**覆盖规则**（installStyles
  // 结尾的「v1.5 Surface Refresh：覆盖层」），先把面、行、字号、圆角换成新尺度；旧规则要到
  // PR-5 才整块删除。因此下面几条「§26 字号带 / §27 行数 / 内边距」断言当前匹配的是**旧规则**，
  // 它们仍然成立，但不再等于界面上的有效值。删旧规则的那一个 PR 必须同步把它们重定到新取值，
  // 并把字号收成六档白名单（10.5 / 11.5 / 12.5 / 13 / 14 / 17）。
  // §26: every type size sits in a governed band, and nothing is smaller than the
  // auxiliary floor or larger than a page title.
  const sizes = [...new Set([...css.matchAll(/font-size:([\d.]+)px/g)].map((m) => Number(m[1])))]
  for (const size of sizes) {
    if (size > 18) throw new Error(`§26 caps a page title at 18px; found ${size}px`)
    if (size < 10.5) throw new Error(`§26 floors auxiliary text at 10.5px; found ${size}px`)
  }
  // §26's structural sizes.
  // v0.6 §22 的顶栏曾经是 68px（`height:68px`），`design.md` §6.1 只规定 58px 下限。
  // 这里更早还钉过 72px —— 一个两份文档都没有的数字，谁也说不清它是从哪抄来的。
  //
  // 2026-10-02（用户：「（两个一级页面入口那块）这个背景占用太多高度，去掉这个背景后，
  // 下方数据上移」）：顶栏收到 48px 并去掉底色。48px 是贴着内容的下限 —— 分段控件本身
  // 36px，上下各留 6px；68px 里有 32px 是纯空白。省下的高度直接给下方列表。
  if (!/\.st-topbar\{[^}]*min-height:48px/.test(css)) throw new Error('§22: the top bar is 48px')
  // 同一件事的另一半，而且是用户真正指出来的那一半：顶栏不许再自己画底色。它现在是
  // 和页面同色的一行。这条守卫是反向的 —— 它守的是「那块底板不许回来」。
  if (/\.st-topbar\{[^}]*background:/.test(css)) throw new Error('§22: the top bar must not paint its own background')
  // 2026-10-02 同一次改动（用户：「本次 Skill 跟已安装 Skill 下方那条横线，我觉得也不需要了」）：
  // 顶栏连分隔线也不画了。它上面是宿主的标签条、下面是页面自己的内容，两边本来就有边界，
  // 再补一条线只是在给「这里是一块独立的板子」这件事续命。留一条反向守卫，防止它回来。
  if (/\.st-topbar\{[^}]*border-bottom/.test(css)) throw new Error('§22: the top bar must not draw its own separator')
  // v1.5（Surface Refresh）：列表从「卡片网格」改成「行」。
  //
  // 2026-10-02 那版是「两张卡片的描述都截到 4 行、元信息钉在卡片左下角」——因为网格会把同一行
  // 的卡片拉到等高，描述只跟内容走就会在卡片底部留一块空白。v1.5 的每一行都是内容高度，
  // 没有「可以留空的高度」了：描述改成**单行省略**（悬停可看全，详情页有完整描述），
  // 元信息紧随其后、不再用 auto 外边距去撑。
  //
  // 这条仍然守**两个**类：同一份描述在两个页面里必须是同一种截断，否则又是两种长度。
  for (const cls of ['st-installed-card-desc', 'st-skill-card-desc']) {
    const rule = new RegExp(`\\.${cls}\\{[^}]*\\}`).exec(css)
    if (!rule) throw new Error(`§27: missing the ${cls} rule`)
    if (!/white-space:nowrap/.test(rule[0])) {
      throw new Error(`§27: ${cls} must stay on one line in the row layout`)
    }
    if (!/text-overflow:ellipsis/.test(rule[0]) || !/overflow:hidden/.test(rule[0])) {
      throw new Error(`§27: ${cls} truncates but does not ellipsize/clip`)
    }
  }
  // 行布局里元信息是流内元素：它跟描述之间只有一个小外边距，不许再出现「钉到底部」的 auto。
  for (const cls of ['st-installed-card-meta', 'st-skill-card-meta']) {
    const rule = new RegExp(`\\.${cls}\\{[^}]*\\}`).exec(css)
    if (!rule) throw new Error(`§27: missing the ${cls} rule`)
    if (/margin-top:auto/.test(rule[0])) {
      throw new Error(`§27: ${cls} still pins itself to the bottom; rows have no spare height`)
    }
  }
  // 顶栏不画分隔线之后，列表的顶部内边距就是它与顶栏之间唯一的距离。v1.5 从 10px 收到 6px，
  // 两个一级页面必须同为 6 / 26 / 32，否则「列表离顶栏多远」会随页面变。
  if (!/\.st-page\{[^}]*padding:6px 26px 32px/.test(css)) {
    throw new Error('§22: the session page padding drifted from the v1.5 rhythm')
  }
  if (!/\.st-installed\{[^}]*padding:6px 26px 32px/.test(css)) {
    throw new Error('§22: the installed page padding drifted from the v1.5 rhythm')
  }
  // 2026-10-02（用户：「本次 Skill 列表跟已安装 Skill 列表应该是平行的」）：两个一级列表
  // 共用一条顶栏，读者来回点时第一张卡片应当原地不动。两页的内边距必须**逐字相同**——
  // 一个 20/22、一个 10/24，切换页面时内容会横竖各跳一下。这条同时守住两个值。
  if (!/\.st-page\{[^}]*padding:6px 26px 32px/.test(css)) {
    throw new Error('§22: both first-level lists must start at the same place — .st-page padding must match .st-installed')
  }
  // 2026-10-01：页面标题这一层被删了两次 —— 先是顶栏那块（用户指出它与正文段头重复），
  // 再是正文段头本身（用户：「本次加载的 Skill 就可以删除了」）。页面名现在由顶栏导航的
  // `aria-pressed` 说着，正文里最大的字是 SKILL.md 文档里的 H2。
  //
  // 所以这条断言不再问「有没有一个 16px 的页面标题」—— 那个说法已经没有主语了，留着它
  // 只会逼着一个被删掉的元素复活。它改问**字阶的顶端还在不在**：文档标题占住 v0.6 设计
  // §5.1 的 "Section title: 14–16px"。上面那段数值扫描仍然守着 10.5–18px 的硬性边界。
  if (!/\.st-audit-doc h2\.st-audit-doc-heading\{font-size:(1[4-6])px\}/.test(css)) throw new Error('§26: the section title sits at 14-16px')
  // v0.6 §8.2/§9.3 replaced the three-column workbench with one detail page: a 280px
  // fact column, and a 170px outline strip inside the SKILL.md panel. The old
  // assertions described a page that no longer exists, so they moved with it.
  if (!/\.st-detail-card h3\{[^}]*font-size:(1[3-5](?:\.\d+)?)px/.test(css)) throw new Error('§26: a card title is 13-15px')
  if (!/grid-template-columns:280px minmax\(0,1fr\)/.test(css)) throw new Error('§8.2: the detail fact column is 280px')
  if (!/grid-template-columns:170px minmax\(0,1fr\)/.test(css)) throw new Error('§9.3: the document outline is a 170px navigation strip')
  // §27: cards are the exception, not the default — most structure is a divider.
  //
  // 这里原本断言「border-radius 声明数 ≤ 70」。那是一条**把比例写成了数量**的检查：
  // 加 §11 的 Definition Viewer 之前，整份样式的圆角声明正好是 70 条——上限被用满了，
  // 于是任何新页面都会失败，哪怕它比整份样式的平均水平**更少**用圆角（新页面的圆角/分隔线
  // 比值是 9/5 = 1.8，而其余部分是 70/14 = 5.0）。§27 说的是「圆角是例外，结构主要靠
  // 分隔线」，那是比值，不是绝对数。所以改成比值：每一条分隔线最多配 5.5 个圆角。
  const radii = (css.match(/border-radius:/g) ?? []).length
  const dividers = (css.match(/border-bottom:1px solid/g) ?? []).length
  // 同样的道理：`dividers >= 8` 也是把 v0.5 那份样式表的规模写成了门槛。v0.6 删掉
  // 收据工作台后样式表从 529 行降到 227 行，分隔线自然跟着少——但 §27 要说的是**比例**，
  // 所以这里只要求「分隔线还在用」，把判断留给下面的比值。
  if (dividers < 3) throw new Error(`§27: structure should lean on dividers (${dividers})`)
  const cardRatio = radii / dividers
  if (cardRatio > 5.5) {
    throw new Error(`§27: too many rounded cards relative to dividers (${radii} radii / ${dividers} dividers = ${cardRatio.toFixed(1)}, cap 5.5)`)
  }
  // §11.9 / §16 E: every colour the UI paints comes from a token, so the same markup stays
  // legible on either theme.
  //
  // 颜色字面量只允许出现在 `:root` 的 token 定义里——那是 token 该有字面值的地方，也是唯一
  // 一处「字面值」与「主题」解耦的位置。其它任何地方写死一个颜色，就是一个**跟不动主题**的
  // 值：§11 的文档高亮一开始照抄 demo 的 `#fff8d8`，于是不得不补一条
  // `body[data-ds-dark-theme]` 覆盖来救它——那条覆盖本身就是这个 bug 的证据。改成
  // `color-mix(…,var(--st-layer))` 之后，覆盖消失了，浅色/深色各自算各自的底色。
  //
  // `var(--token,#fallback)` 不算违规：fallback 只在宿主一个 token 都没给时才生效，而宿主
  // 总会给。纯白豁免（`#fff` / `white`）：它只画在 brand 填充之上，而 brand 蓝在两种主题下
  // 都是蓝的，白字两种主题下都对。
  const withoutTokens = css.replace(/--st-[a-z0-9-]+\s*:[^;}]*/g, '')
  let bare = ''
  for (let i = 0; i < withoutTokens.length; i += 1) {
    if (withoutTokens.startsWith('var(', i)) {
      let depth = 0
      let j = i + 3
      for (; j < withoutTokens.length; j += 1) {
        if (withoutTokens[j] === '(') depth += 1
        else if (withoutTokens[j] === ')') {
          depth -= 1
          if (depth === 0) break
        }
      }
      i = j
      continue
    }
    bare += withoutTokens[i]
  }
  for (const [, value] of bare.matchAll(/(?:^|[{;])\s*(?:[a-z-]*color|background|fill|stroke)\s*:\s*([^;}]+)/g)) {
    const literal = value.match(/#[0-9a-fA-F]{3,8}\b|\brgba?\(|\bhsla?\(/)
    if (!literal) continue
    if (/^#(?:fff|ffffff)$/i.test(literal[0])) continue
    throw new Error(`§11.9: colour literal ${literal[0]} in "${value.trim()}" cannot follow the theme — use a --st-* token`)
  }
}

// `/skill-trace/skills` 的信封必须在两端一致：宿主把列表套在 `list` 里返回，客户端必须显式
// 解包。这两条断言成对存在，是因为只改一端不会让任何单元测试变红——列表会静默变成空数组，
// 第一屏只是「看起来这个会话没有 Skill」。渲染台截图抓到过这个 bug。
if (!host.includes('list: buildSessionSkillList(')) throw new Error('the skills endpoint must nest its payload under `list`')
// 断言的是**解包这个动作**，不是某个 state setter 的名字 —— 组件改名（`setList` →
// `setFetchedList`）不该让这条守卫失效，而「客户端不再解 `list`」必须让它失效。
if (!client.includes('body?.list ?? null')) throw new Error('the client must unwrap the skills payload from `list`')

// DSH 主题 alias 白名单 -------------------------------------------------------------------
// `--dsw-alias-*` 由宿主注入。名字拼错不会有任何报错：CSS 自定义属性未定义时静默失效，
// `var(--x, fallback)` 会永远走 fallback，于是插件在渲染台（不加载宿主 CSS，所有 alias 都
// 落到 fallback）里看起来完全正常，只在真实 DSH 里跟不动主题。
// 已经踩过三次：`--dsw-alias-border-strong` 与 `--dsw-alias-warning` 根本不存在；
// 而 `--dsw-alias-brand-primary` 存在但语义不同 —— 它是 #0f1115 的「主按钮对比色」，
// 不是蓝色强调色，暗色下变近白，配 `color:white` 就是白底白字。
//
// 下面的白名单是 2026-10-01 从 `@deepseek-ai/dsh-client-ui-theme/lib/client.js` 的
// `body{...}` 与 `body[data-ds-dark-theme]{...}` 两块里逐字核对过的名字（该文件共 111 个
// `--dsw-alias-*`）。新增引用前必须先确认它在宿主里真实存在，再登记到这里。
{
  const allowed = new Set([
    '--dsw-alias-bg-base',
    '--dsw-alias-bg-layer-1',
    '--dsw-alias-bg-layer-2',
    '--dsw-alias-bg-layer-3',
    '--dsw-alias-border-l1',
    '--dsw-alias-border-l2',
    '--dsw-alias-border-l3',
    '--dsw-alias-interactive-bg-hover',
    '--dsw-alias-interactive-bg-hover-accent',
    '--dsw-alias-label-primary',
    '--dsw-alias-label-secondary',
    '--dsw-alias-label-tertiary',
    '--dsw-alias-link',
    '--dsw-alias-markdown-code-block',
    '--dsw-alias-state-business-primary',
    '--dsw-alias-state-error-primary',
    '--dsw-alias-state-success-primary',
    '--dsw-alias-state-warn-primary'
  ])
  const used = [...client.matchAll(/var\(\s*(--dsw-alias-[a-z0-9-]+)/g)].map((match) => match[1])
  if (!used.length) {
    throw new Error('the client must read DSH theme aliases instead of literal colours')
  }
  for (const name of new Set(used)) {
    if (!allowed.has(name)) {
      throw new Error(`unknown DSH theme alias \`${name}\`: it does not exist in @deepseek-ai/dsh-client-ui-theme, so \`var(${name})\` would silently fall back forever`)
    }
  }
}

// --- 文案必须有人读：字典里的每个键都要在字典之外被真用上 --------------------------
// 这是同一种失败的第三种形态。第 5 步之后 `EN` 字典里留着五个界面早就不再渲染的词
// （`我的 Skill`、`Skill 收据`、`高级`、`运行图谱`、`删除`），而它们之所以看起来还活着，
// 只是因为**注释里提到了它们** —— 注释不是消费者。第 5 步删掉 `正在读取当前目录…` 那句时
// 已经踩过一次：那条断言之所以一直通过，全靠死键还留在字典里（`client.includes()` 一样命中）。
// 一条靠死文案维持的断言，和一个没有断言的 marker，是同一种失败：输出说「检查过了」，其实没有。
const dictKeys = [...client.slice(dictStart, dictEnd).matchAll(/'((?:[^'\\]|\\.)+)':\s*'/g)].map((m) => m[1])
const clientCodeOnly = clientCode
  .replace(/\/\*[\s\S]*?\*\//g, '')
  .replace(/^[ \t]*\/\/.*$/gm, '')
  .replace(/(?<!:)\/\/[^\n'"]*$/gm, '')
const unreadCopy = dictKeys.filter((key) => !clientCodeOnly.includes(key))
if (unreadCopy.length) throw new Error(`client dictionary keys no code reads (comments are not consumers): ${unreadCopy.join(', ')}`)

// 这一行一行都是**结论**，不是清单。每个 marker 都必须有上面一段仍然存在的断言撑着：
// 一个没有断言的 marker 会在输出里说「这条契约成立」，而实际上没有人检查过它。
// 第 5 步删页面时就踩过一次——断言块随页面删掉了，marker 却留了下来，
// 于是 `CANVAS_BOUNDED_OK`、`ELK_LAYOUT_BOUNDED_OK`、`CONTEXTUAL_INSPECTOR_OK`、
// `REPLAY_READ_ONLY_OK`、`RUNTIME_FLOW_READONLY_OK`、`GRAPH_FILTERS_OK`、
// `MY_SKILL_READ_ONLY_CATALOG_OK`、`MY_SKILLS_SLIM_OK` 八个名字一直印在输出里，
// 而它们守的界面早就不存在了。**删断言块时，同一次改动里删掉它的 marker。**
console.log('PROJECT_STRUCTURE_OK')
console.log('CLIENT_CONTRACT_OK')
console.log('CLIENT_COPY_LIVE_OK')
console.log('SOURCE_PRIVACY_FIELDS_OK')
console.log('LEGACY_LEARNING_FIELDS_OK')
console.log('SESSION_FORMAT_TOOL_RESULT_CONTRACT_OK')
console.log('OBSERVATION_SURFACE_OK')
console.log('RUNTIME_MODEL_OK')
console.log('CORRELATION_PROVENANCE_OK')
console.log('ALIGNMENT_NO_SCORE_OK')
console.log('SESSION_LOG_RECOVERY_OK')
console.log('CLIENT_BUNDLE_CONTRACT_OK')
console.log('RECEIPT_SECTIONS_OK')
console.log('VISUAL_TOKENS_OK')

// --- Rules of Hooks：hook 不得写在提前 return 之后 --------------------------------
// 实测事故（0.4.0-beta.68）：`FlowCanvas` 与 `RuntimeView` 把 `const replay = React.useMemo(...)`
// 写在了 `if (loading && !data) return ...` 之后。loading 首屏提前返回、少调一个 hook，数据到达后的
// 第二次渲染多调一个 hook，React 抛 #310（Rendered more hooks than during the previous render），
// `conversation.view` slot entry 崩溃并卸载 —— 用户在真实 DSH 里看到的是「Skill 追踪标签页整片空白」。
// 渲染台与既有单元测试都只渲染"已经有数据"的那一帧，所以两层都没抓到。
//
// 这里只钉一条可机械判定的规则：同一组件内，第一个"提前 return"之后不允许再出现 React.use*。
{
  const source = await readFile(resolve(root, 'src/dsh/client/client.js'), 'utf8')
  const lines = source.split('\n')
  const indentOf = (line) => (line.match(/^ */) || [''])[0].length
  let current = null
  let firstReturn = 0
  let lastHook = 0
  const offenders = []
  const flush = () => {
    if (current && firstReturn && lastHook > firstReturn) {
      offenders.push(`${current}（提前 return 在第 ${firstReturn} 行，hook 在第 ${lastHook} 行）`)
    }
  }
  for (let index = 0; index < lines.length; index += 1) {
    const text = lines[index]
    const indent = indentOf(text)
    const body = text.trim()
    if (indent === 2 && (/^function [A-Z]/.test(body) || /^const [A-Z]/.test(body))) {
      flush()
      current = /^function/.test(body) ? body.slice(9).split('(')[0] : body.slice(6).split(' ')[0]
      firstReturn = 0
      lastHook = 0
      continue
    }
    if (!current) continue
    if (indent === 0 && body.length) { flush(); current = null; continue }
    if (indent !== 4) continue
    // 两种提前 return 写法：单行 `if (...) return ...`，以及 `if (...) {` 换行后 `return`。
    const oneLine = /^return\b/.test(body) || /^if \(.*\)\s+return\b/.test(body)
    const blockForm = /^if \(.*\)\s*\{?\s*$/.test(body)
      && lines[index + 1]
      && indentOf(lines[index + 1]) === 6
      && /^return\b/.test(lines[index + 1].trim())
    if (oneLine || blockForm) firstReturn = firstReturn || index + 1
    if (/React\.use[A-Z]/.test(body)) lastHook = index + 1
  }
  flush()
  if (offenders.length) {
    throw new Error(`a hook must never follow an early return in the same component — React #310 unmounts the whole conversation.view slot: ${offenders.join('; ')}`)
  }
  console.log('HOOK_ORDER_OK')
}

// --- 偏好文件的 IA 版本号：宿主与客户端必须一致 ------------------------------
// `src/storage/preference-store.mjs` 用它决定"读到的偏好算不算用户选择"，`src/dsh/client/client.js`
// 用它决定"要不要采用宿主给的默认视图"。两处不一致会静默地让第一屏回到旧 IA（实测就是 `map` 那一屏），
// 而且不会报错——所以钉成成对断言。
{
  const store = await readFile(resolve(root, 'src/storage/preference-store.mjs'), 'utf8')
  const client = await readFile(resolve(root, 'src/dsh/client/client.js'), 'utf8')
  const storeVersion = /const PREFERENCES_VERSION = (\d+)/.exec(store)?.[1]
  const clientVersion = /const PREFERENCE_VERSION = (\d+)/.exec(client)?.[1]
  if (!storeVersion) throw new Error('src/storage/preference-store.mjs must declare PREFERENCES_VERSION')
  if (!clientVersion) throw new Error('src/dsh/client/client.js must declare PREFERENCE_VERSION')
  if (storeVersion !== clientVersion) {
    throw new Error(`the preference version must match across the store and the client: ${storeVersion} !== ${clientVersion}`)
  }
  console.log('PREFERENCE_VERSION_OK')
}

// --- v0.7 §5：中文阅读版落盘，但键里不许有会话，记录里不许有正文以外的东西 --------
// v0.6 这条断言说的是「译文只活在内存里」。v0.7 把它改成持久化之后，那句话不再成立，
// 但当初要防的东西一个都没变：Skill 正文的中文副本不该跟着会话走（跟着走就等于
// 「退出 DSH 就没了」换个写法继续存在），也不该顺带把工具参数、对话正文写进磁盘。
// 所以这条守卫不是被删掉，而是被换成更细的几条 —— 删掉它等于把当初那起事故的
// 唯一防线一起删掉。
{
  const start = host.indexOf("url.pathname === '/skill-trace/translate'")
  if (start === -1) throw new Error('v0.7 §5: the host must expose POST /skill-trace/translate')
  const nextRoute = host.indexOf('url.pathname ===', start + 10)
  const route = host.slice(start, nextRoute === -1 ? undefined : nextRoute)
  // 翻译这件事本身仍然不许写 receipt、不许碰偏好、不许写 session log。
  for (const forbidden of ['store.write', 'syncReceipt', 'preferenceStore.write', '.append(']) {
    if (route.includes(forbidden)) {
      throw new Error(`v0.7 §5: a translation must never reach the receipt, but the route calls ${forbidden}`)
    }
  }
  // 落盘只能走 translationStore，而且响应必须带回「真的存上了」这个事实 ——
  // 否则界面只能靠"我发起了写入"来猜成功（design.md §8.5）。
  if (!route.includes('saved: await persistTranslation(')) {
    throw new Error('v0.7 §6: the translate response must carry a real `saved` fact, not an assumption')
  }
  // 翻译核心仍然不认识存储：它只做结构保护与分段。
  const core = await readFile(resolve(root, 'src/core/skill-translation.mjs'), 'utf8')
  for (const forbidden of ['receipt', 'localStorage', 'sessionStorage', 'writeFile', 'receiptStore']) {
    if (core.includes(forbidden)) {
      throw new Error(`v0.7 §5: the translation core must not know about ${forbidden}`)
    }
  }
  const store = await readFile(resolve(root, 'src/storage/translation-store.mjs'), 'utf8')
  for (const expected of ['0o700', '0o600', 'rename(', 'FORBIDDEN_RECORD_FIELDS', 'translationStoreKey']) {
    if (!store.includes(expected)) throw new Error(`v0.7 §5: the translation store must pin ${expected}`)
  }
  // 持久化键里出现 sessionId，整个功能就退回内存缓存了。
  const keyStart = store.indexOf('export function translationStoreKey')
  if (keyStart === -1) throw new Error('v0.7 §5: the translation store must expose translationStoreKey()')
  const keyBody = store.slice(keyStart, store.indexOf('\n}', keyStart))
  if (/session/i.test(keyBody)) {
    throw new Error('v0.7 §5: the persistent translation key must not contain a session id')
  }
  if (!/persistTranslation\(\{[\s\S]{0,500}?sourceSha256/.test(host)) {
    throw new Error('v0.7 §5: the persisted record must be keyed by the source hash')
  }
  const persistCall = host.slice(host.indexOf('persistTranslation({'), host.indexOf('persistTranslation({') + 600)
  if (/sessionId/.test(persistCall)) {
    throw new Error('v0.7 §5: the persisted translation record must not carry a sessionId')
  }
  console.log('TRANSLATION_PERSISTENCE_OK')

// --- 翻译必须是分段的，而且必须自己说哪几段没翻成 -------------------------------
// 0.4.0-beta.69 的翻译在真实应用里**一次都没成功过**，而 341 个测试全绿。原因不是模型，
// 是当时那条路必须连上真模型才能跑：单元测试只覆盖了 `inspectTranslation` 的正确性，
// 而它一直是正确的 —— 错的是"整篇必须完美"这个策略，那个策略当时没有任何测试能碰到。
// 所以这里钉住三件让修复成立的事：掩码真的接在策略里、宿主真的把回退段数带回界面、
// 界面真的有那句话。
{
  const core = await readFile(resolve(root, 'src/core/skill-translation.mjs'), 'utf8')
  for (const expected of ['runSegmentedTranslation', 'maskProtected', 'restoreProtected', 'checkChunk', 'reanchorChunk', 'PLACEHOLDER_OPEN']) {
    if (!core.includes(expected)) throw new Error(`the translation core must export ${expected}`)
  }
  // 定义存在不等于用上了：掩码必须真的在策略入口处被调用。
  if (!/runSegmentedTranslation[\s\S]{0,600}maskProtected\(definitionText\)/.test(core)) {
    throw new Error('runSegmentedTranslation must mask the definition before it asks the model anything')
  }
  // 2026-10-01 的第二次真实故障在**接头**上：模型 trim 掉段尾空行之后，上一段的正文与
  // 下一段的 `## 标题` 粘成一行，28 个标题变 21 个，整篇校验报 `heading`。段级校验看不见它，
  // 因为每一段单看都是对的。所以这里要求拼接时按原文还原首尾空白。
  if (!/reanchorChunk\(\{ source, translation: verdict\.translation \}\)/.test(core)) {
    throw new Error('a segment must be re-anchored to its own blank lines before it is joined, or the headings stick together')
  }
  const route = host.slice(host.indexOf("url.pathname === '/skill-trace/translate'"))
  for (const expected of ['result.fallbackChunks', 'chunkCount']) {
    if (!route.includes(expected)) throw new Error(`the translation route must report ${expected}`)
  }
  if (!clientCode.includes('fallbackChunks')) {
    throw new Error('the client must say how many segments fell back to the original')
  }
  // 只说「有几段没成功」而不说为什么，等于把诊断成本推给用户：上一次真实故障里，
  // 界面上那句话与真正的原因（接头吞掉了空行）之间隔着一整轮探针。
  for (const expected of ['result.fallbackReasons', 'fallbackReasons']) {
    if (!route.includes(expected)) throw new Error(`the translation route must report ${expected}`)
  }
  if (!clientCode.includes('fallbackReasonSuffix') || !/TRANSLATION_RULE_TEXT\s*=\s*\{/.test(clientCode)) {
    throw new Error('the client must translate a fallback rule into a reason the user can read')
  }
  // 2026-10-01 的第三次真实故障最贵：模型把 3302 字符**原样返回英文**，而当时的 `checkChunk`
  // 只查结构 —— "结构完好"被判成"翻译成功"，界面于是说「其余已翻译」，用户看到满屏英文。
  // 用户的原话是「宏观你那是提示成功，但是我没有看到」。一个不看语言的判定，配上"一段不过
  // 就整段退回"，就是这句话的全部成因。所以钉三件：判定要看语言、层级能修就修、修不了就拆小。
  for (const expected of ['looksUntranslated', 'alignHeadingLevels', 'splitChunkSource']) {
    if (!core.includes(expected)) throw new Error(`the translation core must handle ${expected}`)
  }
  // 「含这个词」不等于「真的用了它」—— 把调用改成 `if (false && looksUntranslated(...))`
  // 这种写法仍然能骗过按词匹配的守卫，所以这里连**它必须导致的失败**一起钉住。
  if (!/if \(looksUntranslated\(original\.trim\(\), translated\.trim\(\), targetLanguage\)\) \{\s*return \{ ok: false, rule: 'untranslated'/.test(core)) {
    throw new Error('checkChunk must notice when the model handed the source back untranslated')
  }
  if (!/const halves = splitChunkSource\(source\)/.test(core)) {
    throw new Error('a segment that keeps failing must be split, not thrown away whole')
  }
  if (!clientCode.includes('untranslated')) {
    throw new Error('the client must be able to say that the model returned the source unchanged')
  }
  // 译文要活得比"一次页面访问"久（切到别的 Skill 再回来还在），但**不能**比插件久。
  // 前半句靠核心那个 Map，后半句靠"它只在这个模块里" —— 插件卸载，模块一起消失。
  const cacheModule = await readFile(resolve(root, 'src/core/translation-cache.mjs'), 'utf8')
  for (const expected of ['translationCacheKey', 'readCachedTranslation', 'writeCachedTranslation']) {
    if (!cacheModule.includes(`export function ${expected}`)) {
      throw new Error(`the translation cache must export ${expected}`)
    }
  }
  // 查的是**调用**，不是词：注释里解释"没有 localStorage"是这个模块该说的话，
  // 一个按词匹配的守卫会逼着注释不许提到它 —— 那是让文档迁就工具。
  for (const forbidden of ['localStorage.', 'sessionStorage.', 'writeFile(', 'node:fs', 'receipt']) {
    if (cacheModule.includes(forbidden)) {
      throw new Error(`a translation must not outlive the plugin, but the cache knows about ${forbidden}`)
    }
  }
  if (!clientCode.includes('translation-cache.mjs')) {
    throw new Error('the client must read through the shared translation cache')
  }
  // 定义存在不等于用上了：详情页必须**真的**先读缓存、成功后再写缓存。
  if (!/readCachedTranslation\(translationCacheKey\(/.test(clientCode)) {
    throw new Error('the detail page must look in the cache before it translates again')
  }
  if (!/writeCachedTranslation\(translationCacheKey\(/.test(clientCode)) {
    throw new Error('a finished translation must be cached, or switching Skills starts over')
  }
  console.log('TRANSLATION_SEGMENTED_OK')
}

// v0.6 §6 / §8 / §9 Skill-first 的信息架构 ----------------------------------------------
// 这一段的断言全部关于**形状**，不是措辞：卡片列表、唯一的二级页、以及「译文只在内存里」。
{
  for (const required of ['function SkillCard(', 'function CurrentSkillPage(', 'function SkillDetailPage(']) {
    if (!client.includes(required)) throw new Error(`v0.6 §6/§8: the client must define ${required}`)
  }
  // 旧的三栏工作台整个退役。它一旦回来，第一屏就不再是「这次加载了哪些 Skill」。
  if (client.includes('function SkillWorkbench(')) throw new Error('v0.6 §4.4: the old three-column workbench must stay deleted')
  if (client.includes('st-skill-item')) throw new Error('v0.6 §6.2: Skill cards replaced the old workbench rows')

  // §12.4 的另一半在客户端：译文只活在组件 state 里，既不落盘也不进会话。
  const detailStart = client.indexOf('function SkillDetailPage(')
  const detailEnd = client.indexOf('\n  function ', detailStart + 10)
  const component = client.slice(detailStart, detailEnd === -1 ? undefined : detailEnd)
  for (const forbidden of ['localStorage', 'sessionStorage', 'indexedDB', 'navigator.sendBeacon']) {
    if (component.includes(forbidden)) {
      throw new Error(`v0.6 §12.4: Skill Detail must keep a translation in memory only, but it touches ${forbidden}`)
    }
  }
  if (!component.includes('setTranslation(')) {
    throw new Error('v0.6 §12: Skill Detail must hold the translation in component state')
  }
  // §8.4：返回的目标由调用方给进来，页面里不能写死任何一个列表页。
  if (/backLabel\s*:\s*'/.test(component) || /onBack:\s*\(\)\s*=>\s*setView/.test(component)) {
    throw new Error('v0.6 §8.4: the detail page must not hard-code which list it returns to')
  }
  // v1.1：详情页多了一层**详情内导航**（第二层导航）。
  //
  // 一级导航没有变，仍然是「本次 Skill / 已安装 Skill」两个入口 —— 它回答「我要看哪个
  // Skill」；详情内的这一层回答「我想从哪个维度理解这个 Skill」。所以这里既不查新路由，
  // 也不查新的一级入口，只查一件事：**右列是不是只渲染当前那一个模块**。
  //
  // V1.0 是六个模块纵向堆成一条长页面，靠滚动找模块；如果这个重构没做，左列仍然会是
  // Definition / Repository / 血缘三张事实卡，而主列仍然是那串 component 列表。
  const moduleIds = ['framework', 'evidence-model', 'validation', 'evaluation', 'evidence', 'runtime', 'modification', 'definition', 'document']
  const modulesStart = client.indexOf('const DETAIL_MODULES = [')
  const navStart = client.indexOf('function DetailNav(')
  if (modulesStart < 0 || navStart < modulesStart) {
    throw new Error('v1.1 §二：详情页必须声明自己的详情级模块清单与导航组件')
  }
  // 模块 id 里允许连字符（V1.2 的 `evidence-model`）：`[a-z]+` 会在 `evidence-model` 上
  // 整个匹配失败 —— 而匹配失败的后果是**清单少一项**，看起来和「守卫通过了」一样。
  const listedModules = [...client.slice(modulesStart, navStart).matchAll(/\['([a-z-]+)',/g)].map((m) => m[1])
  if (listedModules.join(',') !== moduleIds.join(',')) {
    throw new Error(`v1.1 §二：详情级导航的模块是 ${moduleIds.join(' / ')}，实际是 ${listedModules.join(' / ')}`)
  }
  // 默认进入 **Skill 框架**：它是理解一个 Skill 的第一入口。默认值不是限制 ——
  // 点「Skill 验收」必须立刻切到验收，中间不许有过渡页，也不许要求用户往下滚。
  //
  // `initialModule` 是给渲染烟测用的注入缝（同 `skill` / `modification` / `instanceTest` /
  // `evaluation`）：桩里的 `useState` 不会重渲染，所以「点了别的维度之后那一屏」只能靠指定
  // 初值渲染。这里钉的是**默认值**，也就是真实用户不传任何东西时看到的那一屏。
  if (!component.includes("React.useState(initialModule ?? 'framework')")) {
    throw new Error('v1.1 §三：进入详情页时默认打开的是 Skill 框架')
  }
  if (!component.includes('h(DetailNav, { active: detailModule, onSelect: setDetailModule, modules: availableModules })')) {
    throw new Error('v1.1 §三：左侧导航必须直接切换右列内容 —— 它的唯一作用就是切这一列')
  }
  if (!component.includes("'data-role': `detail-module-${activeModule}`")) {
    throw new Error('v1.1 §三：右列必须标出当前是哪一模块，否则「点哪个显示哪个」无法被验证')
  }
  // 模块换了要报给根组件（用户 m03831）：二级页面的记忆只能由根组件持有 —— 存储 API 进不了
  // 这一层（上面那条禁令就在同一段切片上跑）。
  if (!component.includes('report(detailModule)')) {
    throw new Error('用户 m03831：详情页必须把当前模块报回根组件，否则「上次停在哪一页」记不住')
  }
  // 「上次停在哪一页」（用户 m03831）：二级页面记在**会话级**存储里，键里带 sessionId ——
  // 宿主没关就还在同一个浏览会话，回来时还在刚才那一页；换了会话就不再适用（停在上一个会话的
  // SKILL.md 上，比回到列表更糟）。一级页面的默认页走的是另一条路（localStorage + 宿主偏好），
  // 两者回答的不是同一个问题，所以这个键**不许**落到 localStorage 上。
  for (const needle of [
    "const PAGE_KEY = 'dsh-skill-trace.last-page'",
    'sessionStorage.getItem(PAGE_KEY)',
    'sessionStorage.setItem(PAGE_KEY',
    'sessionStorage.removeItem(PAGE_KEY)',
  ]) {
    if (!client.includes(needle)) throw new Error(`用户 m03831：上次停在哪一页必须记在会话级存储里，缺少「${needle}」`)
  }
  if (client.includes('localStorage.setItem(PAGE_KEY')) {
    throw new Error('用户 m03831：二级页面不许写进 localStorage —— 那会变成「默认页」，而不是「刚才读到哪儿」')
  }
  // 记忆必须**真的接进**详情页：根组件把上次那一页灌回去，并把返回与模块变更都接上。
  for (const needle of ['initialModule: detailModule', 'onModuleChange: rememberModule', 'onBack: closeDetail']) {
    if (!client.includes(needle)) throw new Error(`用户 m03831：恢复上次页面缺少接线「${needle}」`)
  }
  // 恢复动作不许被「默认页」偏好顶掉：那条记录里已经带了返回目标。
  if (!client.includes('if (!queryView && !restoredPage.current)')) {
    throw new Error('用户 m03831：从会话记录回到详情页时，宿主偏好不许把这一屏换掉')
  }
  // 左列让给导航，不再纵向堆三张事实卡。那三张卡没有删：它们进了 Definition 模块。
  if (/sidePanel = h\('aside', \{ className: 'st-detail-side' \}, sideIdentity, sideEvolution/.test(component)) {
    throw new Error('v1.1 §三：左列是详情导航，不再是纵向堆起来的 Definition / Repository / 血缘')
  }
  for (const wiring of [
    'definition: [sideDefinition, sideRepository, sideEvolution]',
    'document: [docPanel]',
  ]) {
    if (!component.includes(wiring)) {
      throw new Error(`v1.1：模块内容接错了，缺少 ${wiring} —— 这是「模块提取」不是「功能删除」`)
    }
  }
  // 详情级导航是**第二层**。多出一级导航（新的顶层入口）就不是这次重构要的东西了。
  for (const forbidden of ['function SkillDashboard(', 'function SkillAnalytics(']) {
    if (client.includes(forbidden)) throw new Error(`v1.1 §十三：不该新增 ${forbidden}`)
  }
  console.log('SKILL_FIRST_DETAIL_OK')
}

// v0.5 Skill Detail 增强：声明流程 + GFM 表格 ------------------------------------------
//
// 这两件事有一个共同的失败模式：**看起来做完了，其实什么都没变**。流程图可以从运行证据里
// 现编一张（那就把这次重构拿掉的"运行优先"又装回去了），表格可以解析成功但渲染成一行竖线
// （那就是没做）。所以这里钉的是关系，不是函数名是否存在。
{
  const flowEvidence = await readFile(resolve(root, 'src/core/flow-evidence.mjs'), 'utf8')
  const markdownTable = await readFile(resolve(root, 'src/core/markdown-table.mjs'), 'utf8')

  // 1. 状态词表：五档、逐句、以及**禁用词**。
  for (const expected of ['FLOW_EVIDENCE_STATES', 'FLOW_EVIDENCE_FORBIDDEN', 'FLOW_DECLARATION_NOTE', 'flowEvidenceLabel', 'flowKindLabel']) {
    if (!flowEvidence.includes(expected)) throw new Error(`the flow vocabulary must carry ${expected}`)
  }
  // 状态说的是"观察到了什么"，不是"Agent 做了什么"。`未执行` 是这一层最危险的词：
  // 它把"没看到证据"写成"没做过"，而前者推不出后者。
  //
  // 查的是**解析出来的标签**，不是源码里的字面量。二者的区别是一次真实漏检：把
  // `zh: '暂无足够证据'` 改成 `zh: '未执行'` 时，按字面量搜的守卫一声不响 —— 因为
  // `FLOW_EVIDENCE_FORBIDDEN` 这行自己就含那个词，搜到了它，于是放行。词表的用途
  // 正是被禁止的词，所以只能在**取值处**验。
  const { FLOW_EVIDENCE_STATES, FLOW_EVIDENCE_FORBIDDEN } = await import(
    pathToFileURL(resolve(root, 'src/core/flow-evidence.mjs')).href
  )
  for (const [relationship, state] of Object.entries(FLOW_EVIDENCE_STATES)) {
    for (const forbidden of FLOW_EVIDENCE_FORBIDDEN) {
      if (state.zh.includes(forbidden) || state.en.includes(forbidden)) {
        throw new Error(`Skill Framework 不能把「${forbidden}」当作 ${relationship} 的说法：我们只观察到证据，没观察到执行`)
      }
    }
  }
  for (const forbidden of FLOW_EVIDENCE_FORBIDDEN) {
    if (client.includes(`'${forbidden}'`)) {
      throw new Error(`Skill Framework 不能把「${forbidden}」写在界面里：我们只观察到证据，没观察到执行`)
    }
  }
  if (!client.includes('FLOW_DECLARATION_NOTE')) {
    throw new Error('the framework must render the shared disclaimer, not its own paraphrase of one')
  }
  // `intent-supported` 必须有自己的说法：模型 description 与步骤对得上，那是意图不是运行事实。
  // 与 `partial` 合并会让用户把"模型说它要做"读成"运行动过"。
  if (FLOW_EVIDENCE_STATES['intent-supported'].zh === FLOW_EVIDENCE_STATES.partial.zh) {
    throw new Error('an intent statement must not be filed under partial evidence')
  }

  // 2. 步骤只来自定义。`SkillFramework` 的整个函数体里不许出现运行时数据源 ——
  //    这条断言的意义在于：一旦有人为了"多显示点东西"把 runs 接进来，步骤数就会随运行变化，
  //    而声明流程的条数是**定义**的性质。
  const frameworkStart = client.indexOf('function SkillFramework(')
  if (frameworkStart === -1) throw new Error('the client must define SkillFramework')
  const frameworkEnd = client.indexOf('\n  function ', frameworkStart + 10)
  const framework = client.slice(frameworkStart, frameworkEnd === -1 ? undefined : frameworkEnd)
  if (!framework.includes('flow?.steps')) throw new Error('the framework must read its steps from the declared flow')
  for (const forbidden of ['runs', 'invocations', 'observedNodeIds', 'evidenceIds', 'runtimeEvidence']) {
    if (framework.includes(forbidden)) {
      throw new Error(`the declared flow may only be annotated by evidence, never built from ${forbidden}`)
    }
  }
  // 点击 = 定位，不是跳转：复用文档已有的 flashAnchor，不新开页面、不打开运行图。
  if (!/onStepClick: flashAnchor/.test(client)) {
    throw new Error('clicking a declared step must reuse the document anchor mechanism')
  }
  for (const forbidden of ['ReactFlow', 'window.open', 'location.href']) {
    if (framework.includes(forbidden)) throw new Error(`a step click must stay inside this page, but the framework touches ${forbidden}`)
  }
  // 2b. 框架的**结构**本身分成三块（V1.2）：蓝图 = 阅读路径、结构地图 = 有哪些结构、
  //     细节预览 = 选中的那一块里最该读什么。三块的关系是「选一个 → 看一个」，不是把全部
  //     小节铺开。铺开正是这一版要改掉的东西，所以这里反向钉住它：旧的角色网格不许回来。
  if (client.includes("className: 'st-fw-module'")) {
    throw new Error('V1.2：框架不再把全部角色铺成一屏网格 —— 结构地图 + 细节预览才是这一版的组织方式')
  }
  // 蓝图的五站是一条**阅读路径**：顺序与 kicker 都是手写的，必须逐字钉住。否则以后有人
  // 顺手按字母序重排，一条阅读路径就悄悄变成了一张分类表 —— 而"先读哪个"正是它的全部价值。
  const blueprint = client.slice(
    client.indexOf('const BLUEPRINT_STOPS = ['),
    client.indexOf('function frameworkEntries(framework)'))
  const stopIds = [...blueprint.matchAll(/\{ id: '([a-z]+)'/g)].map((match) => match[1])
  if (stopIds.join(',') !== 'identity,trigger,rules,resources,output') {
    throw new Error(`V1.2：Skill Blueprint 的五站必须是 WHY → WHEN → HOW → WITH → RESULT，实际是 ${stopIds.join(',') || '（空）'}`)
  }
  for (const kicker of ['WHY', 'WHEN', 'HOW', 'WITH', 'RESULT']) {
    if (!blueprint.includes(`kicker: '${kicker}'`)) throw new Error(`V1.2：蓝图缺少 ${kicker} 这一站`)
  }
  // 五站**永远全部出现**，缺的那一站写成「未声明」。一个没有 verification 的 Skill 与一个
  // 界面忘了画 verification 的 Skill 必须长得不一样。
  if (!client.includes("return localized('未声明', 'not declared')")) {
    throw new Error('V1.2：蓝图上缺席的角色必须写成「未声明」，不能从阅读路径里消失')
  }
  // 结构地图的每一格来自核心层的角色表：界面不自己维护第二份角色清单 —— 核心层多一个角色、
  // 界面少一格，缺席就会被读成「不存在」。
  if (!client.includes('FRAMEWORK_ROLES.map((role) => {')) {
    throw new Error('V1.2：结构地图必须按核心层 FRAMEWORK_ROLES 生成，界面不另立一份角色清单')
  }
  if (!client.includes('FRAMEWORK_ROLES, FRAMEWORK_ROLE_LABELS, FRAMEWORK_ROLE_HINTS')) {
    throw new Error('V1.2：角色表必须来自 ../../core/skill-framework.mjs')
  }
  // 选中是**组件内的状态**，不是路由、也不是新页面：点一格只换右边那一段。
  if (!client.includes("const [structure, setStructure] = React.useState(typeof initialStructure === 'string' ? initialStructure : '')")) {
    throw new Error('V1.2：结构地图的选中态必须是组件内的一个 state，默认落在第一格')
  }
  if (!client.includes("'data-role': 'framework-detail'")) {
    throw new Error('V1.2：细节预览必须挂上 framework-detail —— 测试与守卫都靠它定位这一块')
  }
  // 一个没有任何小节的角色说「没有独立结构块」，而不是编一段解释。这跟「缺席直说」是同一条。
  if (!client.includes('当前没有独立结构块。') || !client.includes('因此不制造额外解释。')) {
    throw new Error('V1.2：没有小节的角色必须直说没有，不许补一段解释')
  }
  // 声明流程的空态：说清"这里不制造运行流程图"，并给出一枚「不构造」的标记。这两句是运行
  // 图谱被删掉之后最容易悄悄长回来的地方，所以它必须逐字在源码里。
  if (!client.includes('因此这里不制造一条运行流程图。没有声明流程，本身就是结构事实。')) {
    throw new Error('V1.2：没有声明流程的空态必须说清这里不制造运行流程图')
  }
  if (!client.includes("'data-role': 'workflow'") || !client.includes("'data-role': 'disclosure'")) {
    throw new Error('V1.2：声明流程与渐进披露各自要有稳定的 data-role，模块化之后仍然定位得到')
  }
  // 资源列表默认只列 6 条，其余靠一次显式点击展开：把 23 条路径一次铺满，是这一版要改掉的
  // 另一处「信息很多」。分层的标题只能取自 `tiers`（正文自己声明的那一层），不能自己再分一次。
  if (!client.includes("'data-role': 'resource-toggle'") || !client.includes('rows.slice(0, 6)')) {
    throw new Error('V1.2：声明引用必须默认收起到 6 条，展开是一次显式点击')
  }
  if (!client.includes('tiers.flatMap((tier) =>')) {
    throw new Error('V1.2：资源分层必须读核心层的 tiers，而不是自己从 declared 里再分一次')
  }
  // 「声明」与「读取」两个数必须并排摆出来：它们最容易被读成同一件事。
  if (!client.includes('st-fw-readstat') || !client.includes('有读取证据 / 声明引用')) {
    throw new Error('V1.2：渐进披露必须把「有几条读取证据 / 声明了几条引用」摆在一起')
  }
  // 2c. 信息**表达形式**（m02346 §三/§九/§十）：统计用数字、流程用管线、认不出角色的章节用轻行。
  //     只报站名不报"这一步做什么"，读者看到的是一串术语 —— 所以六站各带一句说明，且在客户端
  //     按核心层的 id 兜底（核心层的 chain 没有说明字段，界面不许自己编一版）。
  if (!client.includes('const DISCLOSURE_STAGE_HINTS = {') || !client.includes('st-fw-chain-hint')) {
    throw new Error('V1.2：渐进披露的每一站必须说清"这一步做什么"，而不是只列六个术语')
  }
  if (!client.includes("'data-role': 'other-sections'") || !client.includes("entries.filter((entry) => entry.id !== 'other')")) {
    throw new Error('V1.2：认不出角色的章节要从结构地图里拿出去、改成框架末尾的轻行 —— 它不是一个框架角色')
  }
  // 细节预览默认只铺前三节，剩下的用「还有 N 个章节」写在屏幕上。铺开十节，就是把
  // 「信息很多、层级不清」原样搬回来；而一个不说数量的"更多"，读者还得自己数。
  if (!client.includes('const DETAIL_SECTION_LIMIT = 3') || !client.includes("'data-role': 'detail-toggle'")) {
    throw new Error('V1.2：细节预览必须默认只铺前几节，并把剩下的节数写在按钮上')
  }
  // 同一屏上两处口径必须一致：蓝图说「39 个声明引用」、结构地图却写「未声明」，读者只会更糊涂。
  // 资源格的数字是**声明引用数**，不是"它占了几节" —— 读这一格的人想知道依赖多少资源。
  if (!client.includes("'data-declared': declaredOf(entry.id) ? 'true' : 'false'")) {
    throw new Error('V1.2：结构地图的「已声明/未声明」必须与蓝图用同一把尺子（declaredOf）')
  }
  if (!client.includes("localized(`${declaredCount} 个引用`, `${declaredCount} refs`)")) {
    throw new Error('V1.2：资源格的数字必须是声明引用数，不能把"小节数 · 引用数"两个量纲并排')
  }
  // 蓝图每一站配一句"它回答什么"，否则 WHY/WHEN/HOW 只是三个英文前缀。
  if (!client.includes('st-fw-stop-hint')) {
    throw new Error('V1.2：蓝图的每一站要配一句它回答什么，不能只报站名')
  }
  // 2d. 信息**层级**：五个区域各自独立成卡，和 Definition 等模块同一套读法（一排同宽的卡、
  //     块与块之间留缝）。早先它们共用一个边框、只靠一条分隔线分层 —— 读者分不清"这是上一段
  //     的继续"还是"这是另一件事"。所以这里既正向钉新结构，也反向钉住那个合并写法不许回来。
  if (!client.includes("className: 'st-fw-region'") || !client.includes("className: 'st-fw-region st-fw-other'")) {
    throw new Error('V1.2：框架的每个区域必须各自成卡（.st-fw-region），不能再挤在同一个边框里')
  }
  if (!client.includes("className: 'st-fw-pair'") || !client.includes('st-fw-region-head')) {
    throw new Error('V1.2：结构地图与细节预览必须各自成卡、并排成对，且每张卡带自己的标题')
  }
  if (client.includes('.st-fw-sub{') || client.includes("className: 'st-fw-block'")) {
    throw new Error('V1.2：不许把声明流程 / 渐进披露 / 其它章节塞回框架内部当"子块"')
  }
  //     并排的两列还要**等高**：右列跟着自己的内容伸缩时，左边铺满八格、右边只写了三行，
  //     底下那块空白会被读成"这里还没画完"。所以钉住并排容器不带 align-items:start、
  //     细节卡自己撑满、内容区可伸缩（末句留在卡底）。
  // v1.5：两列之间的 12px gap 换成了 1px 分隔线（R-3「同面分节」），等高关系不变。
  if (!/\.st-fw-pair\{display:grid;grid-template-columns:minmax\(0,1fr\) minmax\(0,1\.05fr\)/.test(client)
    || !client.includes('.st-fw-detail{display:flex;flex-direction:column;')
    || !client.includes('.st-fw-detail-rows{flex:1;min-height:0;margin-top:6px}')) {
    throw new Error('V1.2：结构地图与细节预览必须等高 —— 细节卡不跟着内容伸缩，多余高度留在卡内、末句落在卡底')
  }
  // 顺序：v1.0 这几个模块是**纵向堆叠**的，所以那时的「顺序」是一条真正的读序 ——
  // 验收 → 本次修改对比 → 评测 → 框架 → 运行逻辑 → 步骤证据 → SKILL.md：声明层（验收/框架）
  // 永远在观测层（评测/运行逻辑）之前，把运行逻辑排到框架前面就等于把「声明」读成「观察到」。
  //
  // v1.1 把这七块拆成**并列的详情维度**，先后关系不存在了（用户点哪个看哪个），
  // 所以这里要钉的不再是「谁在谁前面」，而是两件更硬的事：
  //   1. **每一维度都还在**，且接到的是它自己的内容 —— 接错或丢掉一个就是功能删除；
  //   2. **默认那一维度是框架**，且 `framework` 只读声明流程（下面第 2 条另外钉死）。
  // V1.2 多出来的这一维（`evidence-model`）不是「又一个视图」，而是**同一批事实的另一种读法**：
  // 它必须由 `buildSkillEvidence` 单一来源合成，所以这里钉的是「接上了证据模块的合成结果」，
  // 而不是「又多了一张卡」。把 id 写成 `evidence-model` 而不是 `evidence`，是因为
  // `evidence` 已经被「步骤证据」占用 —— 两个模块同名会让导航与守卫同时说不清谁是谁。
  const moduleMap = {
    framework: '[framework]',
    'evidence-model': '[skillEvidence]',
    validation: '[h(SkillValidationPanel, { validation, validationFieldMissing })]',
    // V1.4：`evaluation` 这一维多了「触发边界」模式，但它**不是**新模块、也**不许**把原来的
    // 任务效果那一半挤掉 —— 两个模式接在同一个模块上：模式条 + 二选一。
    evaluation: "[evaluationModeBar, evaluationMode === 'trigger' ? triggerBoundary : skillEvaluation]",
    evidence: '[stepEvidence]',
    runtime: '[runtimeLogic]',
    modification: 'hasModification ? [skillModification] : []',
    definition: '[sideDefinition, sideRepository, sideEvolution]',
    document: '[docPanel]',
  }
  for (const [id, body] of Object.entries(moduleMap)) {
    // 带连字符的 id 在对象字面量里必须加引号（`'evidence-model': [skillEvidence]`），所以这里
    // 两种写法都得认 —— 只认裸写的那个，会让一个**真的接上线了**的模块报成「没接上」。
    if (!client.includes(`${id}: ${body}`) && !client.includes(`'${id}': ${body}`)) {
      throw new Error(`v1.1 §三：详情模块 ${id} 必须接上它自己的内容（${body}）—— 模块提取不是功能删除`)
    }
  }
  // V1.4 §Phase 4：两个模式都必须真的接上。只钉住上面那一行字面还不够 —— 把模式条删掉、
  // 或者把 `triggerBoundary` 换成 `null`，字面一样能写出来。所以这里分别钉住三样东西：
  // 模式条、触发边界那一屏、以及**默认停在「任务效果」**（多一个模式不该改变默认视野）。
  for (const requiredText of [
    "const evaluationModeBar = h('div'",
    'const triggerBoundary = h(SkillTriggerBoundary',
    "const [evaluationMode, setEvaluationMode] = React.useState('effect')",
  ]) {
    if (!client.includes(requiredText)) {
      throw new Error(`v1.4：Skill 评测的两个模式必须都接上（缺 ${requiredText}）`)
    }
  }
  // 没有修改事务时「本次修改对比」整块不存在（§9.2 老规矩：常驻的空卡会被读成一种状态）。
  // v1.1 之后它多了一层含义：既然那一屏没有内容，**导航里也不该留那一格** —— 点进去看空，
  // 比看不到这一格更像坏掉。判定只许有一个来源：导航与内容共用同一个 `availableModules`。
  if (!client.includes("const hasModification = Boolean(modifyState) && modifyState.phase !== 'idle'")) {
    throw new Error('v1.1：没有修改事务的判据必须直接沿用 SkillModificationPanel 自己的分支（phase === idle）')
  }
  if (!client.includes("const availableModules = DETAIL_MODULES.filter(([id]) => id !== 'modification' || hasModification)")) {
    throw new Error('v1.1：导航必须按 availableModules 收窄，不能把缺席的维度也列出来')
  }
  if (!client.includes('h(DetailNav, { active: detailModule, onSelect: setDetailModule, modules: availableModules })')) {
    throw new Error('v1.1：DetailNav 必须收到 availableModules，否则导航与内容会各说各话')
  }
  if (!client.includes('const activeModule = availableModules.some(([id]) => id === detailModule) ? detailModule : \'framework\'')) {
    throw new Error('v1.1：当前维度必须在 availableModules 里校验，缺席的维度要落回 Skill 框架')
  }
  if (client.includes('modificationEmpty')) {
    throw new Error('v1.1：不要为「没有修改事务」造一个常驻空卡（§9.2）—— 整块不出现，导航也不留那一格')
  }

  // 3. 表格：一个解析器，两个读者。渲染器和翻译校验共用它，否则"画得出来"与"校验得过"
  //    会在"什么算一张表"上分家。
  for (const expected of ['parseTableAt', 'tableSignature']) {
    if (!markdownTable.includes(`export function ${expected}`)) throw new Error(`the table parser must export ${expected}`)
  }
  if (!client.includes('markdown-table.mjs') || !client.includes('st-audit-table')) {
    throw new Error('the client must render tables with the shared parser')
  }
  if (!/import \{ tableSignature \} from '\.\/markdown-table\.mjs'/.test(core)) {
    throw new Error('the translation check must read the same table definition the renderer draws')
  }
  if (!/return \{ ok: false, rule: 'table', missing: \[\] \}/.test(core)) {
    throw new Error('a translation that changes a table\'s shape must fail, not be reported as done')
  }
  if (!client.includes('table:')) {
    throw new Error('the client must be able to say that a table structure changed')
  }

  // 4. 原文与中文预览共用**同一个**渲染器调用点。两个调用点意味着两套行为，
  //    而两套行为里必有一套没人测。
  const rendererCalls = client
    .split('\n')
    .filter((line) => line.includes('renderSkillMarkdown(')
      && !/function renderSkillMarkdown\(/.test(line)
      && !/__pure/.test(line))
  if (rendererCalls.length !== 1) {
    throw new Error(`the original and the Chinese preview must share one renderer call site, found ${rendererCalls.length}`)
  }

  // 5. 没有为这两件事引入任何重依赖。流程图与表格都是几十行纯函数，装一个库就意味着
  //    往客户端 bundle 里塞进一个我们控制不了、也测不到的解析器。
  const pkg = JSON.parse(await readFile(resolve(root, 'package.json'), 'utf8'))
  const deps = { ...(pkg.dependencies ?? {}), ...(pkg.devDependencies ?? {}) }
  for (const heavy of ['mermaid', 'marked', 'markdown-it', 'remark', 'rehype', 'reactflow', '@xyflow/react', 'elkjs', 'd3']) {
    if (deps[heavy]) throw new Error(`the framework and the table renderer must stay hand-written, but ${heavy} is a dependency`)
  }
  console.log('SKILL_FRAMEWORK_OK')
}
}

// --- 发布资产的版本一致性 ---------------------------------------------------
// README 是**发布资产**，不是随手笔记：它的"当前版本"与安装示例会直接被人复制。
// 实测漂移过一次——`package.json` 已到 0.4.0-beta.52，README 还写着"当前公开预发布版为
// 0.4.0-beta.3"、安装示例是 v0.4.0-beta.4，**落后 49 个版本**。
//
// 这里只钉"会被人照抄的两处"：当前版本声明与安装示例。逐版历史由 CHANGELOG 负责，
// 不要求 README 同步——否则每次发版都要改 README，规则会被绕过。
//
// `0.5.0` 起这个项目有了不带 `-beta` 的正式版，措辞从「当前公开预发布版为」改成「当前公开版为」。
// 正则同时接受两种写法：措辞不该为了迁就守卫而定，守卫也不该为了措辞再改一次。
{
  const pkgVersion = JSON.parse(await readFile(resolve(root, 'package.json'), 'utf8')).version
  const readme = await readFile(resolve(root, 'README.md'), 'utf8')

  const declared = /当前公开(?:预发布)?版为\s*`([^`]+)`/.exec(readme)
  if (!declared) throw new Error('README must state the current published version')
  const published = declared[1]

  // `1.2.0` 起允许「已定版、尚未发布」的工作版本：package.json 先写死号，而 tag 与 npm 都还没有它。
  // 这时 README 必须**显式写着「未发布」**（否则与「当前公开版为」自相矛盾），且 package.json 必须等于
  // 工作版本；**安装示例一律只锚已发布版本** —— 那两行是给人照抄的，指向不存在的 tag 比不写更糟。
  const working = /工作版本为\s*`([^`]+)`\s*（([^）]*)）/.exec(readme)
  if (working) {
    if (!/未发布/.test(working[2])) {
      throw new Error('README declares a working version without saying it is unreleased — write 「尚未发布」 or drop the line')
    }
    if (working[1] !== pkgVersion) {
      throw new Error(`README says the working version is ${working[1]} but package.json says ${pkgVersion} — README is a release asset`)
    }
    if (working[1] === published) {
      throw new Error(`README declares ${published} as both the published and the working version — drop one of them`)
    }
  } else if (published !== pkgVersion) {
    throw new Error(`README says the current version is ${published} but package.json says ${pkgVersion} — README is a release asset`)
  }

  const install = /dsh plugin --profile [a-z0-9-]+ add "github:[^"#]+#v([^"&]+)/.exec(readme)
  if (!install) throw new Error('README must show an install command pinned to a tag')
  if (install[1] !== published) {
    throw new Error(`README's install example pins v${install[1]} but the published version is ${published} — people copy this line`)
  }

  const npmInstall = /dsh-skill-trace@(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?)/.exec(readme)
  if (npmInstall && npmInstall[1] !== published) {
    throw new Error(`README's npm install example pins @${npmInstall[1]} but the published version is ${published} — people copy this line`)
  }

  console.log('RELEASE_ASSETS_IN_SYNC_OK')
}

// --- 指纹预留结构（§31 预留位置，§32 不许界面自推） --------------------------------
// 这一段也曾经**只是一句 `console.log`**：`FINGERPRINT_RESERVED_OK` 印在输出里，而它之前
// 没有任何断言。与 `FIVE_LAYER_MODEL_OK` 不同的是，它守的模块今天还在，所以这里补断言，
// 而不是把 marker 删掉。
//
// 要钉的是**克制**本身。§31 只要求"预留位置"，§32 禁止界面自己推导关系，所以断言必须在
// **给了一个有内容的图之后**仍然成立 —— 否则这条守卫只是在重复"这个模块存在"。
{
  const {
    buildFingerprintReservation,
    FINGERPRINT_PATTERNS,
    FINGERPRINT_PATTERN_LABELS,
    FINGERPRINT_SOURCES,
  } = await import(pathToFileURL(resolve(root, 'src/core/runtime-fingerprint.mjs')).href)

  const expected = ['runtime', 'tool', 'mcp', 'cli', 'failure', 'recovery']
  if (JSON.stringify(FINGERPRINT_PATTERNS) !== JSON.stringify(expected)) {
    throw new Error(`§31 点名的六个 Pattern 必须逐字、按序，实际是 ${FINGERPRINT_PATTERNS.join(', ')}`)
  }
  for (const [name, table] of [['FINGERPRINT_PATTERN_LABELS', FINGERPRINT_PATTERN_LABELS], ['FINGERPRINT_SOURCES', FINGERPRINT_SOURCES]]) {
    const keys = Object.keys(table).sort()
    if (JSON.stringify(keys) !== JSON.stringify([...expected].sort())) {
      throw new Error(`${name} 必须与六个 Pattern 一一对应，实际是 ${Object.keys(table).join(', ')}`)
    }
  }

  // 一个"看起来能派生点什么"的图。哪天有人把推导接上，这里就会红 —— 这才是这条守卫的意义。
  const graph = {
    nodes: [
      { id: 'session:s', type: 'session' },
      { id: 'turn:1', type: 'turn' },
      { id: 'call:1', role: 'invocation', capabilityId: 'tool' },
      { id: 'call:2', role: 'invocation', capabilityId: 'tool' },
    ],
    edges: [{ id: 'edge:contains:turn:1->call:1', from: 'turn:1', to: 'call:1' }],
  }
  const reservation = buildFingerprintReservation(graph)
  if (reservation.derived !== false || reservation.status !== 'reserved') {
    throw new Error('§31 只预留结构：`derived` 必须是 false、`status` 必须是 reserved')
  }
  for (const pattern of Object.values(reservation.patterns)) {
    if (pattern.value !== null) {
      throw new Error(`§32：指纹是"这次运行怎么工作"的判断，界面不得自推（${pattern.key} 被填了值）`)
    }
    if (pattern.status !== 'not-yet-derived') {
      throw new Error(`${pattern.key} 未派生时只能写 not-yet-derived，不能写别的`)
    }
    if (!Array.isArray(pattern.sources) || !pattern.sources.length) {
      throw new Error(`${pattern.key} 必须写明它由哪些能力喂，否则预留结构不可读`)
    }
  }
  // 它读图是为了**报数**，不是为了判断。"空"与"没有模式"是两句话，所以这句必须在。
  if (typeof reservation.note !== 'string' || !reservation.note.includes('尚未派生')) {
    throw new Error('预留结构必须自己说明"空不代表没有模式"，否则读者会把 null 读成"没有模式"')
  }
  const available = reservation.evidenceAvailable ?? {}
  if (available.nodeCount !== 4 || available.edgeCount !== 1) {
    throw new Error('预留结构只报证据量，不解释证据')
  }
  if (available.invocationCount?.tool !== 2) {
    throw new Error('预留结构应如实数出每个能力的调用次数')
  }

  console.log('FINGERPRINT_RESERVED_OK')
}

// --- 24. Skill 复刻血缘（v0.8 §17）------------------------------------------------
// 血缘是「关系本身也是一种需要证据支持的事实」这句话的落点，所以这条守卫守四件事：
// 记录里能出现的字段是闭集、落盘只有一处且权限与原子写齐全、写血缘的时机必须在回读
// 成功之后、以及**复刻血缘绝不许漏进收据**（收据里那个 `lineage` 是会话父子血统）。
{
  const lineageModel = await readFile(resolve(root, 'src/core/skill-lineage.mjs'), 'utf8')
  const lineageStore = await readFile(resolve(root, 'src/storage/skill-lineage-store.mjs'), 'utf8')

  // 顺序断言必须在**去注释后的代码**上做。
  //
  // 实测事故：这条守卫的第一版直接在原文里 `indexOf('readBackClone(')`，而 `writeLineage`
  // 的文档注释里恰好写着一句「只在 `readBackClone(` 成功之后才会被调用」—— 注释比真正的
  // 调用点早，于是把写血缘挪到回读之前，守卫照样绿。注释不是代码，顺序断言必须看不见它。
  const stripComments = (source) => source.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '')
  const modelCode = stripComments(lineageModel)
  const storeCode = stripComments(lineageStore)
  const hostCode = stripComments(host)

  // 字段是闭集。正文、会话标识、绝对路径都是隐私边界，不是命名风格 —— 缺一个，
  // 将来有人往记录里塞内容时就不会失败，而是悄悄落盘。
  for (const field of ['content', 'body', 'sessionId', 'absolutePath', 'skillMd', 'toolResult']) {
    if (!modelCode.includes(`'${field}'`)) {
      throw new Error(`血缘记录的拒绝字段清单里必须有 ${field}`)
    }
  }
  for (const requiredText of ['FORBIDDEN_LINEAGE_FIELDS', 'inspectLineageRecord', 'lineageIdFor', 'lineageFileName', 'buildLineageRecord']) {
    if (!modelCode.includes(requiredText)) throw new Error(`血缘模型缺少 ${requiredText}`)
  }

  // 落盘面：目录 0700、文件 0600、临时文件 + rename 的原子写、文件键由目标名派生。
  for (const requiredText of ['0o700', '0o600', 'rename(', 'lineageFileName(', 'forbiddenFields']) {
    if (!storeCode.includes(requiredText)) throw new Error(`血缘落盘面缺少 ${requiredText}`)
  }

  // 血缘不是收据的一部分，也不许借浏览器存储绕道 —— 它是宿主侧的本地资产关系。
  // 注释里写一句「与 receipt-store 同一套原子写约定」是正当的文档；要钉住的是代码。
  for (const [name, code] of [['skill-lineage.mjs', modelCode], ['skill-lineage-store.mjs', storeCode]]) {
    for (const forbidden of ['receipt', 'localStorage', 'sessionStorage']) {
      if (code.includes(forbidden)) {
        throw new Error(`${name} 不得出现 ${forbidden}：复刻血缘与收据里的会话血统是两个对象`)
      }
    }
  }

  // 同名不同物：收据里那个 `lineage` 必须是会话父子血统，且复刻血缘的字段一个都不许进去。
  // 两者一旦被合并，收据就会开始记录 Skill 的资产关系 —— 那不是会话日志该有的东西。
  const receiptStart = hostCode.indexOf('function publicReceipt(')
  if (receiptStart < 0) throw new Error('收据投影函数不见了')
  const receiptBody = hostCode.slice(receiptStart, hostCode.indexOf('\n}', receiptStart))
  if (!receiptBody.includes('parentSessionId')) {
    throw new Error('收据里的 lineage 必须是会话父子血统（parentSessionId）')
  }
  for (const field of ['sourceSkillName', 'sourceSourceSha256', 'targetSkillName', 'cloneMode']) {
    if (receiptBody.includes(field)) throw new Error(`复刻血缘的字段 ${field} 不得进收据`)
  }

  // 时机是源码事实，不是注释：副本必须已经写盘并**回读通过**，才允许记录血缘。
  // 这里查的是调用点（`await writeLineage(`）—— 函数定义按语言就必须排在前面，
  // 拿定义去比顺序会得到一个永远为真的断言。
  const readBackAt = hostCode.indexOf('readBackClone(')
  const writeLineageAt = hostCode.indexOf('await writeLineage(')
  if (readBackAt < 0) throw new Error('复刻链路里找不到回读')
  if (writeLineageAt < 0) throw new Error('复刻链路里没有写血缘这一步')
  if (writeLineageAt < readBackAt) {
    throw new Error('写血缘必须排在回读成功之后：回读没通过的副本不该留下血缘')
  }

  // 界面要知道「血缘没记上」，也要拿到观察结果 —— 观察不到 catalog 不是失败，
  // 但必须如实写成 pending，而不是假装观察到了。
  if (!hostCode.includes("'lineage-not-recorded'")) throw new Error('写血缘失败必须留下 lineage-not-recorded')
  if (!hostCode.includes("discovered ? 'observed' : 'pending'")) {
    throw new Error('catalog 观察结果必须如实写进血缘（observed / pending）')
  }
  if (!hostCode.includes('lineageStore.read(skillName)')) {
    throw new Error('/skill-trace/skill 必须把血缘随详情一起返回，不另开路由')
  }

  console.log('SKILL_LINEAGE_OK')
}

// --- 25. 差异只说事实（v0.8 §17.5 / §17.6）----------------------------------------
// 差异是这一版里最容易被写成"评审"的地方：一旦有一行代码开始说哪个版本更好，产品就从
// 「把事实摆出来」滑到「替用户下结论」。所以这条守卫守的是**词汇边界**，不是功能。
//
// 这条守卫分两半，而且**两半都必须真的对着存在的源码**：
//   · 模型与宿主那一半（词表闭集、判断词不得出现、路由里不许有 409）随 Phase 2 落地；
//   · 界面那一半（`查看差异`、三句来源状态、读不到来源那句完整的话、错误态 `role="alert"`）
//     Phase 2 时还没写出来，当时刻意**留空**而不是写一条永远为真的假守卫（§8.10）。
//     Phase 3 的组件落盘后，这一半在下面补齐。
{
  const diffModel = await readFile(resolve(root, 'src/core/skill-diff.mjs'), 'utf8')
  const diffCode = diffModel.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '')
  const hostCode = host.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '')

  // 词表是闭集，而且是导出的：界面拿它当权威，就不会自己造词。
  for (const requiredText of ['DIFF_WORDS', 'DIFF_SOURCE_WORDS', 'DIFF_UNAVAILABLE_MESSAGE', 'DIFF_CHANGE_KINDS', 'DIFF_SHAPE_FIELDS']) {
    if (!diffCode.includes(requiredText)) throw new Error(`差异模型缺少 ${requiredText}`)
  }
  for (const word of ['新增', '删除', '修改', '保持不变', '无法比较']) {
    if (!diffCode.includes(`'${word}'`)) throw new Error(`差异层的词表里必须有「${word}」`)
  }
  if (!diffCode.includes("'来源内容已发生变化'")) {
    throw new Error('来源动了必须说「来源内容已发生变化」—— 不是「过期」，那已经带判断了')
  }
  if (!diffCode.includes("'当前无法读取来源 Skill，无法完成差异比较。'")) {
    throw new Error('读不到来源时必须逐字给出那句完整的话')
  }

  // 判断词一个都不许出现在模型里。这是"只说事实"的机械边界：写不出「更优秀」，
  // 就不可能报出「更优秀」。
  for (const forbidden of ['更优秀', '更完整', '更合理', '质量提升', '质量下降', '优化成功', '改进成功', '推荐保留', '建议删除', '建议采用', '最佳', '落后']) {
    if (diffCode.includes(forbidden)) throw new Error(`差异模型里不得出现判断词「${forbidden}」`)
  }

  // 新路由必须真的被注册，且校验挂在同一条路上。
  if (!hostCode.includes("'/skill-trace/diff'")) throw new Error('宿主里没有注册 /skill-trace/diff')
  if (!hostCode.includes('buildSkillDiff(')) throw new Error('宿主必须调用 buildSkillDiff 而不是自己实现一套差异')
  if (!hostCode.includes('DIFF_ERROR.NO_LINEAGE')) {
    throw new Error('没有血缘就没有来源可比 —— 这条失败路径必须有名字')
  }

  // 来源变了不是错误：差异路由里不许有 409。复刻要拒绝，因为它会写下一个混合体；
  // 差异什么都不写，来源动过恰好是它要说出来的那件事。
  const diffHandlerAt = hostCode.indexOf('async function handleDiff(')
  if (diffHandlerAt < 0) throw new Error('差异路由的处理函数不见了')
  const diffHandler = hostCode.slice(diffHandlerAt, hostCode.indexOf('\n    }', diffHandlerAt))
  if (/fail\(409|409,/.test(diffHandler)) {
    throw new Error('差异比较不得用 409 回答「来源已变化」：那是复刻的规矩，差异是只读的')
  }
  if (!diffHandler.includes('sourceOriginalSha256')) {
    throw new Error('差异必须把「复刻当初那一版」的指纹传下去，否则「来源内容已发生变化」无从判断')
  }

  // --- 界面那一半 --------------------------------------------------------------
  // 词表再干净，界面自己拼一句「已优化」也照样是判断。所以这几条跑在**去掉英文字典之后**
  // 的客户端源码上（§6.3 的第 1 条纪律）：一句只活在 `EN` 里的文案不算存在，界面上的才算。
  for (const sentence of ['查看差异', "'来源内容已发生变化'", "'来源内容未发生变化'", "'无法读取来源'"]) {
    if (!clientCode.includes(sentence)) throw new Error(`差异界面少了「${sentence}」`)
  }
  if (!clientCode.includes("'当前无法读取来源 Skill，无法完成差异比较。'")) {
    throw new Error('读不到来源时界面必须逐字说出那句完整的话，而不是画一张空表')
  }
  // 两个错误态都要 `role="alert"`，而且要**各自**检查：只查一次的话，删掉其中一个
  // 另一处还留着，断言照样为真（这条守卫第一次写出来就是这样空转的）。
  for (const state of ['diff-unavailable', 'diff-error']) {
    const roleAt = clientCode.indexOf(`'data-role': '${state}'`)
    if (roleAt < 0) throw new Error(`差异面板缺少 ${state} 这一态`)
    if (!clientCode.slice(Math.max(0, roleAt - 200), roleAt).includes("role: 'alert'")) {
      throw new Error(`${state} 必须 role="alert"：「读不到来源」是要被辅助技术说出来的，不是画一行灰字`)
    }
  }
  if (!clientCode.includes('/diff?sessionId=')) throw new Error('界面没有调用差异路由')
  if (!clientCode.includes('if (!lineage) { setDiffState(')) {
    throw new Error('没有血缘的 Skill 不该去问差异路由：它没有可比的对象，问了只会换回一句「没有来源」')
  }
  // 「读不到」与「没有」是两句话（§6.11）。宿主把插件读进内存之后不会自动换代码，所以
  // 「客户端已是 v0.8、宿主还是 v0.7」是升级的正常路径（§6.2 / 附录 B），那时详情响应里
  // **没有** `lineage` 这个键 —— 与「`lineage: null`（本插件确实没复刻过）」不是一件事。
  if (!clientCode.includes("hasOwnProperty.call(detail, 'lineage')")) {
    throw new Error('详情响应里没有 lineage 键必须与 `lineage: null` 分开说：前者是老宿主，后者才是没复刻过')
  }
  if (!clientCode.includes("'这次详情响应里没有血缘字段。宿主可能还没换到这一版的代码，重启 DSH 后再试。'")) {
    throw new Error('老宿主必须说人话：界面得逐字告诉用户重启 DSH，而不是说这个 Skill 不是复刻来的')
  }
  // §6.11 的同一条规则的第四次出现：**「还没问」不是「读不到」**。
  // 详情页要先读 `/skill` 拿到血缘、再拿 `lineageId` 去问 `/diff`，中间那一段
  // `comparison.source` 根本不存在 —— 那时说的话不能是「无法读取来源」，因为没有人检查过。
  // 这一格漏掉的话，**每一次**打开副本详情页都会先蹦出一句关于来源的假话再自己改口。
  if (!clientCode.includes("if (diffPhase !== 'ready')")) {
    throw new Error('「还没听到回音」必须与「读了但读不到」分开：前者是客户端的状态，后者是宿主的观测')
  }
  // 断言要落在**调用点**上，不能只落在函数名上：`evolutionSourceState(source, diffPhase)`
  // 这个串在函数签名里就有一份，所以只查它的话，卡片绕过这个函数直接调 `diffSourceState`
  // 照样为真 —— 而两者的区别正是「这一格有没有在用户面前生效」。这条守卫第一版就是这么
  // 空转的（连同前面三条：§8.10 的「这条断言失败过吗？」要一条一条问）。
  if (!clientCode.includes('const sourceState = evolutionSourceState(source, diffPhase)')) {
    throw new Error('演进卡必须真的调 evolutionSourceState：函数写对了却没接上，等于没修')
  }
  if (!clientCode.includes("'正在读取来源…'")) {
    throw new Error('来源还没问回来时必须说「正在读取来源…」，不许替宿主宣布「读不到」')
  }
  if (!clientCode.includes("'读取来源失败'")) {
    throw new Error('请求失败要说是「读取失败」；说成「无法读取来源」听起来像宿主已经检查过了')
  }
  if (!clientCode.includes('diffPhase: diffState.phase')) {
    throw new Error('演进卡必须拿到差异请求的相位：`source` 为 null 有「还没问」与「问到了但读不到」两种成因')
  }

  // 界面自己的词表也必须是**那五个事实词**的闭集。这里比的是键名不是文案：
  // 文案可以改，词汇边界不能改。
  const wordTable = /const DIFF_WORD_TEXT = Object\.freeze\(\{([\s\S]*?)\n  \}\)/.exec(clientCode)
  if (!wordTable) throw new Error('界面必须有一张差异词表，而不是在渲染时现拼「新增」两个字')
  const clientWords = [...wordTable[1].matchAll(/([A-Za-z]+): \[/g)].map((match) => match[1]).sort().join(',')
  if (clientWords !== 'added,modified,removed,unavailable,unchanged') {
    throw new Error(`界面词表必须正好是那五个事实词（现在是 ${clientWords}）`)
  }

  // 判断词在**差异界面这一片**里一个都不许有。整份客户端里早就有别的中文用词（框架说明里
  // 就出现过「更合理」），所以这里量的是 v0.8 新加的那一段，不是整份源码。
  // 切片从 `DIFF_TABS` 起 —— 那是这一版界面的第一行；从 `SkillEvolution` 起会漏掉定义在
  // 它前面的词表与 `diffSourceState`，而那两处正是最该盯的地方。
  // 注释和上面两处一样先去掉：说得出「不许写更合理」的注释本身不该算违规，
  // 会被用户读到的是**字符串**。
  const panelAt = clientCode.indexOf('const DIFF_TABS = Object.freeze(')
  const panelEnd = clientCode.indexOf('\n  function SkillDetailPage(', panelAt)
  if (panelAt < 0 || panelEnd < 0) throw new Error('找不到 v0.8 的差异界面组件')
  const panelCode = clientCode.slice(panelAt, panelEnd)
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/^\s*\/\/.*$/gm, '')
  if (!panelCode.includes('function SkillDiffPanel(')) throw new Error('差异面板与演进卡必须挨在一起，这条切片才有意义')
  if (!panelCode.includes('function diffSourceState(')) throw new Error('三态的来源状态判定必须在这一片里，否则判断词可以藏在它前面')
  for (const forbidden of ['更优秀', '更完整', '更合理', '质量提升', '质量下降', '优化成功', '改进成功', '推荐保留', '建议删除', '建议采用', '最佳', '落后', '来源版本过期', '版本落后', '最新版本', '旧版本']) {
    if (panelCode.includes(forbidden)) throw new Error(`差异界面里不得出现判断词「${forbidden}」`)
  }

  console.log('SKILL_DIFF_NO_JUDGEMENT_OK')
}

// --- v0.9.0「Skill 验收」：规范事实，不是评分 ---------------------------------------
// 这一组守的是这个能力的产品底线，每一条都对应一次真实的设计决定：
//
//   1. **结论只有三态，严重度只有三档。** 验收不是评分系统：没有分数、没有排名、没有质量
//      等级。界面上只有「通过 / 需要修正 / 无法判断」。
//   2. **同一件规范事实在不同平台可以有不同的严重度。** Microsoft 原文写 "Must match the
//      parent directory name"（error），OpenAI 对同一件事只是「文件夹要跟 Skill 同名」的
//      建议（warning）—— 把两者抹平成一套「统一标准」，就是规划 §十六 明令禁止的事。
//   3. **DSH 不看目录名。** `dsh-skill-filesystem` 里没有任何 basename 比对，所以 DSH
//      Profile 里不许出现目录名规则：那别的平台的事实，不是 DSH 的。
//   4. **行数永远只是 warning。** 四家的装载阻断清单里都没有行数。
//   5. **验收器是纯函数。** 只 import 规则表一支，不注册 Skill、不调模型、不读 IO。
//   6. **宿主把结果并进既有响应，没有为验收新增路由。** 路由清单在别处按字面钉住
//      （v0.9.0 走的是既有两条，v0.9.1 才加了 `POST /skill-trace/modify`）。
{
  const profilesSrc = await readFile(resolve(root, 'src/core/skill-profiles.mjs'), 'utf8')
  const validationSrc = await readFile(resolve(root, 'src/core/skill-validation.mjs'), 'utf8')
  const hostSrc = await readFile(resolve(root, 'src/dsh/host/index.js'), 'utf8')
  const viewModelSrc = await readFile(resolve(root, 'src/core/skill-view-model.mjs'), 'utf8')
  const strip = (source) => source
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/^\s*\/\/.*$/gm, '')
  const profilesCode = strip(profilesSrc)
  const validationCode = strip(validationSrc)
  const hostCode = strip(hostSrc)

  // 1. 三态与三档。多一个取值就是把「无法判断」挤成「需要修正」，或者把警告升成失败。
  if (!profilesCode.includes("SKILL_RULE_SEVERITIES = Object.freeze(['error', 'warning', 'info'])")) {
    throw new Error('严重度必须恰好是 error / warning / info 三档，不许再加一档')
  }
  if (!validationCode.includes("SKILL_VALIDATION_STATUSES = Object.freeze(['pass', 'needs-fix', 'unknown'])")) {
    throw new Error('验收结论必须恰好是 pass / needs-fix / unknown 三态')
  }
  for (const zh of ['通过', '需要修正', '无法判断']) {
    if (!validationSrc.includes(`zh: '${zh}'`)) {
      throw new Error(`验收状态的界面文案必须逐字给出「${zh}」，且必须是这一句话而不是拼出来的`)
    }
  }
  // 三态各有自己的分支：落回默认就是把「需要修正」渲染成「无法判断」，两者含义正相反。
  // （这一条要等 `clientCode` 切出来之后再查，见本段末尾。）

  // 2. 评分禁令：核心模块里不许出现分数、排名、质量等级的词汇。注释不算（注释里写着
  //    「不是评分系统」是必要的说明），但**代码里的键名与文案**一个字都不许有。
  const scored = ['score', 'rank', 'quality', 'percent', 'rating', 'grade', 'weight', '评分', '分数', '等级', '优秀', '最佳', '推荐度']
  for (const word of scored) {
    for (const [file, code] of [['src/core/skill-profiles.mjs', profilesCode], ['src/core/skill-validation.mjs', validationCode]]) {
      if (code.toLowerCase().includes(word.toLowerCase())) {
        throw new Error(`${file} 里出现了「${word}」：验收只给三态结论，不给分数与等级`)
      }
    }
  }

  // 3. 平台差异不许被抹平。同一件事实两条规则、两种严重度，正是「Profile 独立」的落点。
  if (!/id: 'MS-DIR-001',\s*\n\s*profile: 'microsoft',\s*\n\s*severity: 'error'/.test(profilesCode)) {
    throw new Error('Microsoft 的「name 必须与父目录同名」原文是 Must，必须是 error')
  }
  if (!/id: 'OA-DIR-001',\s*\n\s*profile: 'openai',\s*\n\s*severity: 'warning'/.test(profilesCode)) {
    throw new Error('OpenAI 对同名的写法只是建议，必须是 warning（抹平平台差异就是另一种产品）')
  }
  if (!/id: 'CORE-BODY-001',\s*\n\s*profile: 'common',\s*\n\s*severity: 'warning'/.test(profilesCode)) {
    throw new Error('SKILL.md 行数四家都只是建议（装载阻断清单里没有它），只能是 warning')
  }
  const dshBlockStart = profilesCode.indexOf('dsh: Object.freeze([')
  const dshBlockEnd = profilesCode.indexOf('microsoft: Object.freeze([')
  if (dshBlockStart < 0 || dshBlockEnd < dshBlockStart) {
    throw new Error('找不到 DSH Profile 的规则清单，这条断言就变成了空循环')
  }
  const dshBlock = profilesCode.slice(dshBlockStart, dshBlockEnd)
  for (const forbidden of ['DIR-001', 'directory-name', 'MS-', 'OA-', 'AN-']) {
    if (dshBlock.includes(forbidden)) {
      throw new Error(`DSH Profile 里不许出现 ${forbidden}：DSH 认 frontmatter 的 name，不比对目录名`)
    }
  }

  // 4. 验收器是纯函数：只允许一支具名 import，且必须是规则表。
  const importBlock = validationCode.match(/^import\b[\s\S]*?from\s+'[^']+'/m)
  if (!importBlock || importBlock[0].includes('./skill-profiles.mjs') === false) {
    throw new Error('验收器必须从规则表具名 import，规则与判定不许各写一份')
  }
  if ((validationCode.match(/^import\b/gm) ?? []).length !== 1) {
    throw new Error('验收器只允许 import 一支（规则表）：多一支依赖就多一处它管不到的事实')
  }
  for (const forbidden of ['skills.register', 'registerProvider', 'fetch(', 'process.env', 'readFile', 'writeFile', 'React.']) {
    if (validationCode.includes(forbidden)) {
      throw new Error(`验收器不许碰 ${forbidden}：它是纯函数，事实由宿主读好再传进来`)
    }
  }
  if (validationCode.includes('SKILL_VALIDATION_UNIMPLEMENTED_RULES') === false) {
    throw new Error('必须保留 SKILL_VALIDATION_UNIMPLEMENTED_RULES：规则表加了新规则而没有判定函数时，要能被发现')
  }

  // 5. 宿主：并进既有响应，不注册 Skill。
  if (!hostSrc.includes("import { buildSkillValidation } from '../../core/skill-validation.mjs'")) {
    throw new Error('宿主必须从 core 的验收器取结果，不要自己写一套判定')
  }
  if (!hostCode.includes('buildSkillValidation({')) throw new Error('详情路由必须真的调用验收器')
  if (!hostCode.includes('buildSkillDetail({ receipt, view: definition, skillName, listEntry, lineage, validation })')) {
    throw new Error('详情响应必须带 validation 同级字段，并按 profiles 参数解析验收目标')
  }
  // v1.3：组装链抽成了 `buildSkillDetailForSession`（路由与 `skill_review` 工具共用），
  // 所以这里钉的是那段组装本身，而不是路由里那行调用。
  if (!hostCode.includes("searchParams?.get('profiles')") || !hostCode.includes('Array.isArray(profiles)')) {
    throw new Error('宿主必须按 profiles 参数解析验收目标：查询参数与工具显式给的数组走同一个入口')
  }
  // 5.1 验收要判的事实一多半在 frontmatter 里，而 registry 的 `content`（与 `readSkillBody`）
  //     刻意只给正文 —— 真机上 `definition.content.text` 的第一行就是 `# UI Craft`。宿主若拿它
  //     去验收，每一份真实 Skill 都会被判「缺少 frontmatter」。这一条钉住那半条缝。
  if (!hostCode.includes('readSkillFile({ skillFile })')) {
    throw new Error('验收必须读整份 SKILL.md：registry 的 content 只有正文，拿它判会得出「缺少 frontmatter」的假指控')
  }
  if (!hostCode.includes('typeof facts.text === \'string\'')) {
    throw new Error('读不到 SKILL.md 时必须降级成「无法判断」，不许拿没有 frontmatter 的正文照常判定')
  }
  // 读了整份文件却把 registry 的正文交给验收器，是和上面同一类事故：这条钉住**交出去的是哪一份**。
  if (!hostCode.includes("content: readable ? facts.text : ''")) {
    throw new Error('交给验收器的必须是刚读到的整份 SKILL.md，不是 registry 投影出来的正文')
  }
  // 5.2 另一半缝：详情页读的是 `GET /skill-trace/skill` 的 `body.skill`。验收结果必须长在
  //     `buildSkillDetail()` 的返回里，只在 `/definition` 上挂同级字段的话界面永远拿不到它。
  if (!hostCode.includes('buildSkillDetail({ receipt, view: definition, skillName, listEntry, lineage, validation })')) {
    throw new Error('验收结果必须随详情一起回：详情页读的是 skill 里的字段，不是 definition 路由的同级字段')
  }
  if (!viewModelSrc.includes('validation: options.validation ?? null')) {
    throw new Error('buildSkillDetail 必须原样透传 validation（键永远存在，没有时是 null）')
  }
  if (hostCode.includes('skills.register') || hostCode.includes('registerProvider')) {
    throw new Error('本插件是只读观察者：验收不注册 Skill（V0.9 明确不做第二套 Skill Registry）')
  }

  // 6. 界面：验收卡上的每一句话都要能追到一条规则；三态与三档各有自己的落点。
  const clientCode = strip(client)
  // 三态各有自己的分支（见上面第 1 条）：落回默认就是把「需要修正」渲染成「无法判断」。
  // 断言写成**整行字面**而不是 `status === 'x'` 片段：`if (false && status === 'x')` 也含那个
  // 片段，却让「需要修正」永远走兜底 —— 那种短路必须被判红（本组的变异测试抓到过这一条）。
  for (const [status, zh] of [['pass', '通过'], ['needs-fix', '需要修正']]) {
    if (!clientCode.includes(`if (status === '${status}') return localized('${zh}'`)) {
      throw new Error(`界面必须把 ${status} 逐字渲染成「${zh}」，并且不许用短路分支绕过这一支`)
    }
  }
  if (!clientCode.includes("return localized('无法判断'")) {
    throw new Error('三态的兜底必须逐字是「无法判断」')
  }
  const panelAt = clientCode.indexOf('function SkillValidationPanel(')
  const diffAt = clientCode.indexOf('function SkillDiffPanel(')
  if (panelAt < 0 || diffAt < panelAt) {
    throw new Error('验收卡必须实现为独立组件，并且排在差异面板之前（既有四层不许重排）')
  }
  const panelCode = clientCode.slice(panelAt, diffAt)
  for (const expected of [
    "'data-role': 'skill-validation'",
    "'data-role': 'validation-status'",
    "'data-status'",
    "'data-role': 'validation-summary'",
    "'data-role': 'validation-findings'",
    "'data-severity'",
    "'data-role': 'validation-skipped'",
    "'data-role': 'validation-limitations'",
    "role: 'status'",
    "role: 'alert'",
    'validationSkipText',
    'st-validation-limits',
  ]) {
    if (!panelCode.includes(expected)) throw new Error(`验收卡缺少 ${expected}`)
  }
  // 「这次没查」不许渲染成「通过」：skip 的理由必须有独立文案。
  for (const reason of ['no-directory-listing', 'body-truncated', 'definition-unavailable']) {
    if (!clientCode.includes(reason)) throw new Error(`没有判定理由 ${reason} 的界面文案，会让「没查」看起来像「通过」`)
  }
  // 消费者那一半：详情页读的是 `/skill` 响应的 `body.skill`。这条与上面 5.2 是一对 ——
  // 宿主把字段挂错路由、客户端读错字段，两个单边测试都会绿。
  if (!clientCode.includes("api(`/skill?sessionId=${encodeURIComponent(sessionId)}&skillName=")) {
    throw new Error('详情页必须从 /skill-trace/skill 取详情（验收结果长在那条响应的 skill 里）')
  }
  if (!clientCode.includes('setFetched(body?.skill ?? null)')) {
    throw new Error('详情页读的必须是 body.skill：换成 body.definition 会让验收卡永远显示「没有验收结果」')
  }
  if (!clientCode.includes("hasOwnProperty.call(detail, 'validation')")) {
    throw new Error('界面必须把「宿主没给 validation 字段」与「这份 Skill 读不到」说成两句不同的话（§6.11）')
  }
  // prop 接线：参数名与调用处传的名字必须是同一个。曾经写成
  // `function SkillValidationPanel({ validation, fieldMissing })` 而调用处传 `validationFieldMissing`，
  // 于是 `fieldMissing` 恒为 undefined —— 面板一辈子说「读不到这个 SKILL.md」，
  // 「宿主还没换到这一版」那句话永远不会出现。两条分支渲染的是**同一个** data-role，
  // 所以只有断言文字/接线才抓得住，数节点抓不住。
  if (!panelCode.includes('function SkillValidationPanel({ validation, validationFieldMissing })')) {
    throw new Error('验收卡必须解构 validationFieldMissing：参数名与调用处不一致时，缺字段那句提示会静默失效')
  }
  if (!clientCode.includes('h(SkillValidationPanel, { validation, validationFieldMissing })')) {
    throw new Error('详情页必须把 validationFieldMissing 真的传给验收卡')
  }
  // 不许把对象当 children：`profiles[].label` 是 `{zh, en}` 双语对象，`raw()` 只打标记不做字符串化，
  // 对象 children 会让 React 抛 #31，而 `conversation.view` 没有错误边界 —— 整页白屏（§6.11）。
  if (panelCode.includes('raw(profile.label ?? profile.id)')) {
    throw new Error('验收卡的 Profile 标签是双语对象，必须显式选一种语言再渲染（对象当 children 会整页白屏）')
  }
  if (!panelCode.includes('profile.label?.zh')) {
    throw new Error('验收卡必须显式取 profile.label.zh 并回退到 id')
  }
  // 每条结论都要能追到规则：发现行与未判定行都得给出规则标题，不能只有 id（规划 §四十九）。
  if (!panelCode.includes('st-validation-finding-title')) {
    throw new Error('验收卡的每条发现都要显示规则标题，不能只有 rule id')
  }
  // 界面词表（§6.7）：验收块里不许出现那些声称「已经发生」的词。
  for (const forbidden of ['已执行', '未执行', '已完成', '未完成', '执行成功', '执行失败', '已运行', '未运行', '已加载', '已读取', '已注入', '已生效', '评分', '分数', '等级', '优秀', '最佳']) {
    if (panelCode.includes(forbidden)) throw new Error(`验收卡里不得出现「${forbidden}」`)
  }

  // V1.3：一个区域 = 一张卡（与 Skill 框架同一套读法）。结论 / 这次没有判定 / 查了什么没查什么
  // 三块原来连在一张卡里，只靠字号与留白分层，读起来属于同一层；现在各自成卡。
  for (const needle of [
    "const mainCard = h('section', { className: 'st-detail-card st-validation'",
    "const uncheckedCard = (skipped.length > 0 || notes.length > 0)",
    "const limitsCard = limitations.length > 0",
    'return [mainCard, uncheckedCard, limitsCard].filter(Boolean)',
  ]) {
    if (!panelCode.includes(needle)) throw new Error(`验收卡的每个区域都必须各自成卡：「${needle}」`)
  }
  if (panelCode.includes('.st-validation-limits{margin-top:2px}')) {
    throw new Error('「查了什么、没查什么」又折回 details 了：它现在自己一张卡')
  }

  console.log('SKILL_VALIDATION_OK')
}

// --- v1.1「Agent Skills Open Standard」与平台 Profile 的语义隔离 ------------------------
// 这一组守的是 V1.1 的第二部分（§五 / §六 / §七）。它防的不是「少写了一条规则」，
// 而是两种写出来毫无破绽、读起来也像对的东西：
//
//   1. **把平台约束说成开放标准。** 「OpenAI 只读 name/description」「Anthropic 允许
//      compatibility」是**那一家**的口味。把它说成「标准要求」等于替标准立了一条它没立的规矩，
//      用户照着改反而会更不像标准。
//   2. **把 DSH 能加载当作标准通过。** 目录名与 name 不一致的 Skill，DSH 照样装得进来；
//      标准上它就是不符。这两句话必须能分开说，否则「能跑」会一路冒充「合规」。
//
// 分工：`common` / `standard` 是标准层（Standard compliance），
// `dsh` / `microsoft` / `openai` / `anthropic` 是平台层（Platform compatibility）。
{
  const profileSrc = await readFile(resolve(root, 'src/core/skill-profiles.mjs'), 'utf8')
  const validationSrc = await readFile(resolve(root, 'src/core/skill-validation.mjs'), 'utf8')
  const clientSrc = await readFile(resolve(root, 'src/dsh/client/client.js'), 'utf8')
  const profiles = await import(pathToFileURL(resolve(root, 'src/core/skill-profiles.mjs')).href)
  const skills = await import(pathToFileURL(resolve(root, 'src/core/skill-validation.mjs')).href)

  // 两层必须真的分开：交集为空，并集正好是全部 Profile。
  const standardIds = profiles.SKILL_STANDARD_PROFILE_IDS
  const platformIds = profiles.SKILL_PLATFORM_PROFILE_IDS
  const overlap = standardIds.filter((id) => platformIds.includes(id))
  if (overlap.length > 0) {
    throw new Error(`标准层与平台层不许重叠：${overlap.join(', ')} —— 一个 Profile 不能既是「标准」又是「某一家」`)
  }
  if ([...standardIds, ...platformIds].sort().join(',') !== [...profiles.SKILL_PROFILE_IDS].sort().join(',')) {
    throw new Error('标准层与平台的并集必须正好是全部 Profile —— 多一层或漏一层，界面上就会少说或多说一层结论')
  }
  if (!standardIds.includes('standard') || platformIds.includes('standard')) {
    throw new Error('v1.1 §五：Agent Skills Open Standard 必须是一个独立的标准层 Profile，不能挤在平台层里')
  }
  for (const id of profiles.SKILL_PROFILE_IDS) {
    const kind = profiles.skillProfileKind(id)
    const expected = standardIds.includes(id) ? 'standard' : 'platform'
    if (kind !== expected) throw new Error(`${id} 的层次判定错了：得到 ${kind}，应当是 ${expected}`)
  }
  const kindLabels = profiles.SKILL_PROFILE_KIND_LABELS
  if (kindLabels.standard.zh !== '标准合规' || kindLabels.platform.zh !== '平台兼容') {
    throw new Error('「标准合规」与「平台兼容」这两个词不能说成别的（§五）—— 它们是两条不同的结论')
  }

  // CORE-DIR-001：`name` 必须与父目录同名。它属于**标准层**，而且是 error。
  const dirRule = profiles.skillRuleById('CORE-DIR-001')
  if (!dirRule) throw new Error('v1.1 §六：缺少 CORE-DIR-001（Skill name 必须与父目录名称一致）')
  if (dirRule.profile !== 'standard' || dirRule.severity !== 'error') {
    throw new Error('CORE-DIR-001 必须挂在标准层且是 error —— 它不是某一家平台的偏好（§六）')
  }
  if (!profiles.SKILL_PROFILE_RULES.standard.includes('CORE-DIR-001')) {
    throw new Error('CORE-DIR-001 必须出现在 standard 层的规则清单里，否则它算不出来')
  }
  if (!/DSH/.test(dirRule.note)) {
    throw new Error('CORE-DIR-001 的说明必须点明「DSH 能加载是平台宽容，不改标准结论」（§六）')
  }
  // 同一个事实在平台层仍然由 Microsoft 那条表达。并进标准层之后把平台那条删掉，用户就再也
  // 看不到「这一家是怎么要求的」——两层说的是两件事，两条规则都要在。
  const msRule = profiles.skillRuleById('MS-DIR-001')
  if (!msRule || msRule.profile !== 'microsoft' || msRule.source !== 'microsoft') {
    throw new Error('目录名一致性在平台层仍是 Microsoft 的要求：不能并进标准层就把平台那条删掉')
  }

  // §七 Rule Provenance：每条规则都要能追到「Rule ID / 结论 / 来源 / 说明」。
  // 来源是**静态 metadata**，运行时不联网读取标准文档（§七）。
  const sources = Object.values(profiles.SKILL_RULE_SOURCES)
  for (const rule of profiles.SKILL_RULES) {
    const view = profiles.skillRuleSourceView(rule.source)
    if (!view.label || !view.reference) {
      throw new Error(`规则 ${rule.id} 的来源「${rule.source}」没有静态 provenance（§七）`)
    }
    if (!profiles.SKILL_PROFILE_KINDS.includes(view.kind)) {
      throw new Error(`规则 ${rule.id} 的来源层次不在「标准 / 平台」两值里：${view.kind}`)
    }
    if (!rule.note) {
      throw new Error(`规则 ${rule.id} 缺少说明（§七要求 Rule ID / 结论 / 来源 / 说明四件都在）`)
    }
  }
  const openStandard = profiles.SKILL_RULE_SOURCES.agentskills
  if (!openStandard || openStandard.kind !== 'standard'
    || openStandard.label.zh !== 'Agent Skills Open Standard'
    || openStandard.label.en !== 'Agent Skills Open Standard') {
    throw new Error('开放标准的来源标签必须是 Agent Skills Open Standard（中英一致），且属于标准层')
  }
  if (!openStandard.reference) {
    throw new Error('开放标准的来源必须有出处（§七：来源要能追，不是一句「标准规定」）')
  }
  // 四家平台各自成条，来源能分开 —— 不允许把它们合成一个「平台们」的来源。
  const platformSources = sources.filter((source) => source.kind === 'platform')
  if (platformSources.length !== 4) {
    throw new Error(`平台层的来源必须有四条（DSH / OpenAI / Anthropic / Microsoft），实际 ${platformSources.length} 条`)
  }
  // 「四个平台都要求」这种笼统说法没有证据：规则只按**实际写过它的那一家**标注来源。
  for (const rule of profiles.SKILL_RULES) {
    if (['all', '*', 'every', 'platforms'].includes(rule.source)) {
      throw new Error(`规则 ${rule.id} 用了笼统来源「${rule.source}」：没有证据就不许写成「各家都要求」（§七）`)
    }
  }

  // 语义隔离的**行为**证明：一份「DSH 装得进来但标准上不符」的 Skill。
  // `available: true` 代表宿主确实读到了它，dirBad 仍然必须是 needs-fix —— 这正是要分开的两句话。
  const body = '# pdf-tools\n\nUse when the user asks to fill a PDF form.\n'
  const withDir = (directoryName) => skills.buildSkillValidation({
    skillName: 'pdf-tools',
    available: true,
    content: `---\nname: pdf-tools\ndescription: Use when the user asks to fill a PDF form.\n---\n\n${body}`,
    directoryName,
  })
  const dirSame = withDir('pdf-tools')
  const dirOther = withDir('pdf-tools-v2')
  const dirUnknown = withDir(null)

  const findingOf = (report) => report.findings.find((finding) => finding.id === 'CORE-DIR-001')
  if (findingOf(dirSame)) {
    throw new Error('目录名与 name 一致时 CORE-DIR-001 必须通过（§六）')
  }
  const mismatch = findingOf(dirOther)
  if (!mismatch) throw new Error('目录名与 name 不一致时 CORE-DIR-001 必须报错（§六）')
  if (dirOther.status !== 'needs-fix') {
    throw new Error('目录名与 name 不一致必须是 needs-fix —— 「DSH 能加载」不能把标准上的不符洗成通过（§六）')
  }
  // 标准层的结论不许写成某一家平台的要求。
  for (const platformLabel of ['OpenAI', 'Anthropic', 'Microsoft']) {
    if (mismatch.detail.includes(platformLabel)) {
      throw new Error(`标准层的结论不许写成「${platformLabel} 要求」：那是平台约束，不是开放标准（§五）`)
    }
  }
  // provenance 必须**跟着发现走**，而不是只挂在规则表上：用户看到的这一条要能自己说明出处。
  if (mismatch.sourceKind !== 'standard' || mismatch.sourceLabel !== 'Agent Skills Open Standard') {
    throw new Error('CORE-DIR-001 的发现必须带着标准层的 provenance（§七）')
  }
  if (!mismatch.note) throw new Error('CORE-DIR-001 的发现必须带说明（§七）')
  // 取不到目录时是 unavailable / unknown，**不是** mismatch、更不是 pass（§六）。
  const unknownDir = dirUnknown.rules.find((rule) => rule.id === 'CORE-DIR-001')
  if (!unknownDir || unknownDir.state !== 'skipped') {
    throw new Error('取不到父目录时 CORE-DIR-001 必须进「未判定」：读不到不等于不符合，也不等于通过（§六）')
  }
  if (dirUnknown.skipped.find((entry) => entry.id === 'CORE-DIR-001')?.reason !== 'no-directory-name') {
    throw new Error('取不到父目录时的理由码必须是 no-directory-name')
  }

  // §六 Common Standard 补充：`license` / `metadata` / `allowed-tools` 三个可选字段。
  // 关键是 allowed-tools —— 它是 experimental 且 optional，**没有不算错**。
  const optional = (extra) => skills.buildSkillValidation({
    skillName: 'pdf-tools',
    available: true,
    content: `---\nname: pdf-tools\ndescription: Use when the user asks to fill a PDF form.\n${extra}---\n\n${body}`,
    directoryName: 'pdf-tools',
  })
  const bare = optional('')
  for (const id of ['CORE-LIC-001', 'CORE-META-001', 'CORE-TOOLS-001']) {
    if (bare.findings.some((finding) => finding.id === id)) {
      throw new Error(`${id} 判的是可选字段的**形状**：字段没写不是问题（§六）`)
    }
    const rule = bare.rules.find((entry) => entry.id === id)
    if (!rule || rule.state !== 'skipped') {
      throw new Error(`${id} 在字段缺失时应当进「未判定」，而不是被算成通过或发现问题（§六）`)
    }
  }
  if (bare.skipped.find((entry) => entry.id === 'CORE-TOOLS-001')?.reason !== 'optional-field-absent') {
    throw new Error('没有 allowed-tools 时的理由码必须是 optional-field-absent')
  }
  // 写成映射 / 列表值就不是这三个字段该有的形状了 —— 这是这三条规则真正要报的东西。
  // （`allowed-tools` 写成列表本来**就是对的**：它要的就是一张工具名列表。）
  const shaped = optional('license:\n  name: MIT\nmetadata:\n  tags: [a, b]\nallowed-tools:\n  - Read\n')
  for (const id of ['CORE-LIC-001', 'CORE-META-001']) {
    if (!shaped.findings.some((finding) => finding.id === id)) {
      throw new Error(`${id} 必须报出把标量写成映射这种形状问题（§六）`)
    }
  }
  // allowed-tools 写成列表是**对**的（它本来就是工具名列表）。
  if (shaped.findings.some((finding) => finding.id === 'CORE-TOOLS-001')) {
    throw new Error('allowed-tools 写成列表本来就是它该有的形状，不许报错（§六）')
  }
  // 这三种判定都只能由标准层给出：平台 Profile 里不许再各抄一份。
  for (const id of ['CORE-DIR-001', 'CORE-LIC-001', 'CORE-META-001', 'CORE-TOOLS-001']) {
    const rule = profiles.skillRuleById(id)
    if (rule.profile !== 'standard') throw new Error(`${id} 只属于标准层，不该挂在 ${rule.profile}`)
  }

  // Profile 汇总也要带上层次，并且默认那份（common + standard + dsh）正好是「两层各若干」。
  const rollupKinds = Object.fromEntries(bare.profiles.map((profile) => [profile.id, profile.kind]))
  if (rollupKinds.standard !== 'standard' || rollupKinds.common !== 'standard' || rollupKinds.dsh !== 'platform') {
    throw new Error(`Profile 汇总必须标出自己属于标准层还是平台层，实际是 ${JSON.stringify(rollupKinds)}`)
  }
  // 客户端不能 import 核心模块（§6.6），所以这两层在界面上是**各写一份**的 ——
  // 正因为如此，这里必须两边对账，而不是各信一份。
  const kindsStart = clientSrc.indexOf('const VALIDATION_PROFILE_KINDS = [')
  const kindsEnd = clientSrc.indexOf('const DETAIL_MODULES = [')
  if (kindsStart < 0 || kindsEnd < kindsStart) {
    throw new Error('客户端必须声明「标准合规 / 平台兼容」两层，用于分开渲染 Profile 汇总（§五）')
  }
  const clientKinds = [...clientSrc.slice(kindsStart, kindsEnd)
    .matchAll(/\['([a-z]+)',\s*'([^']+)',\s*'([^']+)'\]/g)]
    .map((match) => [match[1], match[2], match[3]])
  if (clientKinds.map(([id]) => id).join(',') !== profiles.SKILL_PROFILE_KINDS.join(',')) {
    throw new Error(`界面上的层次与核心模块不一致：${clientKinds.map(([id]) => id).join(',')} vs ${profiles.SKILL_PROFILE_KINDS.join(',')}`)
  }
  for (const [id, zh, en] of clientKinds) {
    const label = profiles.SKILL_PROFILE_KIND_LABELS[id]
    if (!label || label.zh !== zh || label.en !== en) {
      throw new Error(`界面上「${id}」的层次标签与核心模块不一致`)
    }
  }
  if (!clientSrc.includes("'data-role': `validation-kind-${kind}`")) {
    throw new Error('验收卡必须把「标准合规」与「平台兼容」分成两组画出来（§五）')
  }
  if (!clientSrc.includes("'data-source-kind': finding.sourceKind ?? 'platform'")) {
    throw new Error('每条结论都要在 DOM 上标出它来自标准层还是平台层（§七）')
  }
  if (!clientSrc.includes("'data-role': 'validation-provenance'")) {
    throw new Error('每条结论都要显示来源（§七）：只看规则 id 看不出这条是谁说的')
  }
  if (!clientSrc.includes("'data-role': 'validation-rule-note'")) {
    throw new Error('每条结论都要显示说明（§七）')
  }
  // 验收的限制说明里必须写清这两件事是两件事 —— 否则「DSH 能加载」又会被读成「标准通过」。
  if (!skills.SKILL_VALIDATION_LIMITATIONS.some((line) => line.includes('标准合规') && line.includes('平台兼容'))) {
    throw new Error('验收限制里必须写清「标准合规」与「平台兼容」是两件事（§五）')
  }
  // 语义隔离不能只写在注释里：核心模块的取值处必须真的分层次。
  if (!profileSrc.includes('SKILL_PLATFORM_PROFILE_IDS') || !validationSrc.includes('skillProfileKind')) {
    throw new Error('「标准 / 平台」的分层必须在核心模块的取值处真的发生，而不是只写在界面上')
  }
  // 运行时不联网读取标准文档（§七 / §十三）：这里不许出现任何取标准文档的调用。
  for (const forbidden of ['fetch(', 'https://agentskills', 'XMLHttpRequest']) {
    if (profileSrc.includes(forbidden)) {
      throw new Error(`标准来源必须是静态 metadata，不许在运行时读标准文档：核心模块出现了 ${forbidden}（§七）`)
    }
  }

  console.log('SKILL_STANDARD_ALIGNMENT_OK')
}

// --- v0.9.1「Skill 修改」：用户点的发送键，插件不碰文件 -------------------------------
// 这一组守的是 V0.9.1 的边界，每一条都对应一次真实的设计决定：
//
//   1. **代发的那条消息必须可识别。** `source.kind` 用 `skill-intelligence-modify`，
//      运行记录里一眼能看出这条消息来自 Skill 洞察，而不是用户手打的。
//   2. **修改协议十二条逐字在模块里。** 第 12 条是「不得自动改会话标题」——
//      DSH 没有 `/name` 这个命令，只有 `/rename`。
//   3. **改前快照只在内存。** 快照库不许出现任何文件系统调用；丢了就说
//      「本次修改前状态不可用」，不许拿旧内容冒充「刚刚的修改前」。
//   4. **来源保护只说事实。** 指纹不同只能说「来源 Skill 在本次修改期间发生变化」，
//      不许写「Agent 修改了来源」——那是没有直接证据的指控。
//   5. **坏输入不抛错。** 这两支都会接外部参数（一次 HTTP 请求、一个会话 id），
//      坏输入要变成一句可读的话，不是一次 500。
{
  const modificationSrc = await readFile(resolve(root, 'src/core/skill-modification.mjs'), 'utf8')
  const snapshotSrc = await readFile(resolve(root, 'src/storage/modification-snapshot-store.mjs'), 'utf8')
  const strip = (text) => text.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '')
  const modificationCode = strip(modificationSrc)
  const snapshotCode = strip(snapshotSrc)
  const modification = await import(pathToFileURL(resolve(root, 'src/core/skill-modification.mjs')).href)
  const snapshot = await import(pathToFileURL(resolve(root, 'src/storage/modification-snapshot-store.mjs')).href)

  if (modification.MODIFICATION_SOURCE_KIND !== 'skill-intelligence-modify') {
    throw new Error('代发的消息必须带自己的 source kind：运行记录里要能认出它来自 Skill 洞察')
  }
  if (!modificationCode.includes("MODIFICATION_SOURCE_KIND = 'skill-intelligence-modify'")) {
    throw new Error('source kind 必须是字面常量，不能拼出来')
  }
  if (modification.MODIFICATION_CONTRACT_RULES.length !== 12) {
    throw new Error(`修改协议必须是十二条，现在是 ${modification.MODIFICATION_CONTRACT_RULES.length} 条`)
  }
  const contractText = modification.MODIFICATION_CONTRACT_RULES.join('\n')
  if (contractText.includes('/name')) {
    throw new Error('修改协议里不许写 /name：DSH 没有这个命令，只有 /rename（会话标题）')
  }
  if (!contractText.includes('不得自动改会话标题')) {
    throw new Error('修改协议第 12 条要说清「不得自动改会话标题」')
  }
  if (!contractText.includes('read-back')) {
    throw new Error('修改协议必须包含 read-back 这一条：写了不等于改对了')
  }
  // 「提出方案 → 用户确认 → 动手」（FR-MOD-003）留在原生对话里，所以消息里必须**要求**它发生。
  // 不提就等于 Agent 直接动手 —— 那正是这条链最该避免的失败方式。
  const dispatched = modification.buildModificationMessageText({ skillName: 'ui-craft', intent: '把规则改严格一点', scopeIds: ['skill-md-rules'], profileIds: ['common', 'dsh'] })
  const beforeWriteAt = dispatched.indexOf('动手之前：先说明你打算怎么改')
  const afterWriteAt = dispatched.indexOf('做完之后')
  if (beforeWriteAt === -1) {
    throw new Error('代发的消息里必须有一句「动手之前」：插件只提这个要求，但不能不提（FR-MOD-003）')
  }
  if (!dispatched.includes('用提问工具问用户')) {
    throw new Error('「动手之前」那句必须说清有拿不准的就问用户：走 DSH 自己的提问机制，插件不代办')
  }
  if (!(dispatched.indexOf('12. 不得自动改会话标题。') < beforeWriteAt && beforeWriteAt < afterWriteAt)) {
    throw new Error('消息顺序必须是 12 条协议 → 动手之前 → 做完之后：顺序错了读者会看漏前面那半句')
  }
  if (modification.MODIFICATION_LOCKED_SCOPE_IDS.join(',') !== 'scripts,assets') {
    throw new Error('第一版锁死的就是 scripts 与 assets 两项，不能悄悄放开')
  }
  if (modification.MODIFICATION_DIFF_STATUSES.join(',') !== 'unchanged,changed,unavailable') {
    throw new Error('本次修改对比只有三态：没变 / 变了 / 无法比较')
  }
  const gone = modification.diffSkillModification(null)
  if (gone.available !== false || gone.reason !== 'snapshot-missing' || gone.status !== 'unavailable') {
    throw new Error('没有快照时必须给出 available:false + snapshot-missing + unavailable，既不许抛错也不许空口比较')
  }
  if (!gone.message.includes('本次修改前状态不可用')) {
    throw new Error('快照丢了要说那句固定的实话，不许编造')
  }
  if (!modification.MODIFICATION_SOURCE_CHANGED_MESSAGE.includes('来源 Skill 在本次修改期间发生变化')) {
    throw new Error('来源指纹不同时的说法必须是「来源 Skill 在本次修改期间发生变化」')
  }
  for (const accusation of ['Agent 修改了来源', 'Agent 改了来源', '被 Agent 修改', '篡改']) {
    if (modificationCode.includes(accusation)) {
      throw new Error(`来源保护不许指控「${accusation}」：没有直接证据就不能指名道姓`)
    }
  }
  for (const verboten of ['node:fs', 'fs/promises', 'writeFile', 'readFile', 'createWriteStream', 'writeFileSync', 'mkdir']) {
    if (snapshotCode.includes(verboten)) {
      throw new Error(`改前快照只在内存：快照库里不许出现 ${verboten}`)
    }
  }
  if (snapshot.MODIFICATION_SNAPSHOT_TTL_MS !== 30 * 60 * 1000) {
    throw new Error('改前快照默认只活 30 分钟：过期就说不知道，不拿旧内容顶替')
  }
  if (snapshot.createModificationSnapshotStore().begin(null) !== null) {
    throw new Error('快照库遇到坏输入要返回 null，不许抛错')
  }
  // 对外文案的词表：§6.7 禁用词与一切评分词都不许出现在这两个模块的字符串里。
  const strings = []
  const walk = (value) => {
    if (typeof value === 'string') strings.push(value)
    else if (Array.isArray(value)) value.forEach(walk)
    else if (value && typeof value === 'object') Object.values(value).forEach(walk)
  }
  walk(modification)
  walk(snapshot)
  const exportedText = strings.join('\n')
  for (const forbidden of ['已执行', '未执行', '已完成', '未完成', '执行成功', '执行失败', '已运行', '未运行', '已加载', '已读取', '已注入', '已生效', '评分', '分数', '等级', '优秀', '最佳', '推荐度', '得分']) {
    if (exportedText.includes(forbidden)) {
      throw new Error(`Skill 修改的对外文案里不得出现「${forbidden}」`)
    }
  }

  // 6. **落地检查：路由、代发、界面。** 纯模块再对也没有用 —— 用户点的是界面上的按钮，
  //    走的是宿主那条路由。这一半以前只有「模块级」守卫，而 v0.7 的 `sessionId` 事故正是
  //    发生在「模块都对、接线错了」这条缝上（§8.10）。
  if (!host.includes("url.pathname === '/skill-trace/modify'")) {
    throw new Error('宿主必须注册 POST /skill-trace/modify：没有它，「交给 Agent」就没有发送键')
  }
  if (!host.includes('source: { kind: MODIFICATION_SOURCE_KIND }')) {
    throw new Error('代发的消息必须带 MODIFICATION_SOURCE_KIND，否则运行记录里认不出它来自 Skill 洞察')
  }
  if (!host.includes('liveAgent.followup(message)')) {
    throw new Error('必须用当前会话的 Agent 代发（followup）：不许另起一个 Agent，也不许开第二套会话')
  }
  const followupAt = host.indexOf('liveAgent.followup(message)')
  if (host.indexOf('modificationStore.release({ sessionId, skillName })', followupAt) < 0) {
    throw new Error('代发失败时必须把刚存下的改前快照释放掉：留着它，界面会以为任务已经发出去了')
  }

  const sliceClientList = (name) => {
    const start = clientCode.indexOf(`const ${name} = [`)
    if (start < 0) throw new Error(`客户端缺少 ${name}`)
    const end = clientCode.indexOf('\n  ]', start)
    if (end < 0) throw new Error(`${name} 没有收尾，守卫切不出来`)
    return clientCode.slice(start, end)
  }
  const listIds = (text) => [...text.matchAll(/\['([a-z0-9-]+)'/g)].map((match) => match[1])
  // 界面上画出来的范围必须就是核心模块那一份：少一项、把锁死的放开、或者自己造一个新范围，
  // 都会在这里红。**两边对账，而不是各抄一遍。**
  const clientUnlocked = listIds(sliceClientList('MODIFY_SCOPES'))
  const clientLocked = listIds(sliceClientList('MODIFY_LOCKED_SCOPES'))
  if ([...clientUnlocked, ...clientLocked].join(',') !== modification.MODIFICATION_SCOPE_IDS.join(',')) {
    throw new Error(`界面画出来的修改范围与核心模块不一致：${[...clientUnlocked, ...clientLocked].join(',')} vs ${modification.MODIFICATION_SCOPE_IDS.join(',')}`)
  }
  if (clientLocked.join(',') !== modification.MODIFICATION_LOCKED_SCOPE_IDS.join(',')) {
    throw new Error('界面上锁死的两项必须就是核心模块锁死的那两项')
  }
  const profileTable = await import(pathToFileURL(resolve(root, 'src/core/skill-profiles.mjs')).href)
  const clientProfiles = ['common', ...listIds(sliceClientList('MODIFY_PROFILES'))]
  if (clientProfiles.join(',') !== profileTable.SKILL_PROFILE_IDS.join(',')) {
    throw new Error(`验收目标的可选项与 Profile 表不一致：${clientProfiles.join(',')} vs ${profileTable.SKILL_PROFILE_IDS.join(',')}`)
  }

  const evolutionStart = clientCode.indexOf('function SkillEvolution(')
  const dialogStart = clientCode.indexOf('function SkillModifyDialog(')
  const panelStart = clientCode.indexOf('function SkillModificationPanel(')
  const diffStart = clientCode.indexOf('function SkillDiffPanel(')
  if (evolutionStart < 0 || dialogStart < 0 || panelStart < 0 || diffStart < 0) {
    throw new Error('客户端必须同时有演进卡、「修改 Skill」对话框、本次修改对比块与差异面板')
  }
  if (!(evolutionStart < dialogStart && dialogStart < panelStart && panelStart < diffStart)) {
    throw new Error('v0.9.1 的四个组件顺序变了：演进卡 → 修改对话框 → 本次修改对比 → 差异面板')
  }
  // 从**演进卡**开始切：入口按钮长在那里，只切对话框会漏掉「有没有出口」这一半。
  const modifyUi = clientCode.slice(evolutionStart, diffStart)
  const modifyComponents = clientCode.slice(dialogStart, diffStart)
  // 界面上的每一处「这段话对应一条事实」，都是靠 data-role 才能被这条守卫点到名。
  // 这里做的是**集合对账**，不是「清单里有的必须在」——后者删掉清单里的一项就少盯一处，
  // 而且照样全绿。两个方向都要查：少盯一处（missing）与新画一处没人盯的（unguarded）。
  const guardedRoles = [
    'modify-dialog', 'modify-subject', 'modify-intent', 'modify-scope', 'modify-locked',
    'modify-profile', 'modify-submit', 'modify-error', 'modify-cancel',
    'skill-modification', 'mod-waiting', 'mod-compare', 'mod-again', 'mod-error',
    'mod-status', 'mod-lines', 'mod-scopes', 'mod-scope', 'mod-sections',
    'mod-resources', 'mod-resource', 'mod-out-of-scope', 'mod-out-of-scope-item',
    'mod-source', 'mod-identity', 'mod-notes', 'mod-unavailable', 'mod-released', 'mod-limitations',
    'mod-instance', 'mod-instance-hint', 'mod-instance-scope', 'mod-instance-prompt',
    'mod-instance-copy', 'mod-instance-generate', 'mod-instance-run-hint',
    'mod-instance-observations', 'mod-instance-observation', 'mod-instance-regression',
    'mod-instance-regression-unavailable', 'mod-instance-limitations', 'mod-instance-unavailable',
    'mod-instance-trace',
  ].sort()
  // 一个 `data-role` 可以写成三元（`locked ? 'modify-locked' : 'modify-scope'`），所以按**行**取：
  // 凡是带 `data-role` 的行，行内所有像角色名的字符串都算这一处事实。
  const renderedRoles = [...new Set(
    modifyComponents
      .split('\n')
      .filter((line) => line.includes("'data-role'"))
      .flatMap((line) => [...line.matchAll(/'((?:modify-|mod-|skill-modification)[a-z0-9-]*)'/g)].map((m) => m[1])),
  )].sort()
  const unguardedRoles = renderedRoles.filter((role) => !guardedRoles.includes(role))
  const missingRoles = guardedRoles.filter((role) => !renderedRoles.includes(role))
  if (missingRoles.length > 0) {
    throw new Error(`v0.9.1 的界面缺少这些 data-role：${missingRoles.join(', ')} —— 删掉它，用户就看不到这一段事实`)
  }
  if (unguardedRoles.length > 0) {
    throw new Error(`界面上新画了没人盯着的 data-role：${unguardedRoles.join(', ')} —— 要么补进守卫，要么别画`)
  }
  for (const literal of ['function SkillModifyDialog(', 'function SkillModificationPanel(', "'modify-open'"]) {
    if (!modifyUi.includes(literal)) {
      throw new Error(`v0.9.1 的界面缺少 ${literal}：删掉它，用户就看不到这一段事实`)
    }
  }
  // 入口按钮必须真的接上，且**两个分支都有**：没有血缘的 Skill（手写的、手动拷进来的）
  // 同样可以被修改 —— 血缘只决定「有没有来源可比」。只挂在一个分支上，另一类 Skill 就永远改不了。
  // 按钮是定义一次、两处复用（`const modifyButton`）：出现次数正好是 3（一处定义 + 两处使用）。
  if (!modifyUi.includes("h('div', { className: 'st-evo-actions' }, modifyButton)")) {
    throw new Error('没有血缘的分支里也要有「修改 Skill」：手写的 Skill 同样可以被改')
  }
  if ((modifyUi.match(/modifyButton/g) ?? []).length !== 3) {
    throw new Error('「修改 Skill」按钮应当是定义一次、两个分支各用一次 —— 少一处就有一类 Skill 改不了')
  }
  for (const wiring of ['onOpenModify: () => setModifyOpen(true)', 'modifyOpenRef', 'h(SkillModifyDialog, {']) {
    if (!clientCode.includes(wiring)) throw new Error(`「修改 Skill」入口没有接上：缺少 ${wiring}`)
  }
  // 锁死的芯片必须真的不可点（`disabled`），而不是画成灰的还能按下去。
  if (!modifyUi.includes('disabled: locked === true')) {
    throw new Error('锁死的修改范围必须真的按不动：画出来但不可点，比看不见它更诚实')
  }
  if (!modifyUi.includes("if (phase === 'idle') return null")) {
    throw new Error('没有修改事务时，这一块必须整块不出现 —— 常驻的一张空卡会被读成一种状态')
  }
  if (!clientCode.includes("api('/modify'")) {
    throw new Error('「交给 Agent」与「对比本次修改」都必须真的打 /skill-trace/modify')
  }
  if (!clientCode.includes("action: 'begin'") || !clientCode.includes("action: 'compare'")) {
    throw new Error('一次修改事务有两种动作：begin 发任务、compare 读结果，缺一边都走不通')
  }
  // v1.1：「本次修改对比」也成了一个详情维度，所以 V1.0 那句「主列顺序」的断言换成了
  // 一条更贴题的。第一版曾经给它做了一个「这一维是空的」卡片，那是错的 —— §9.2 的老规矩
  // 是**整块不出现**，常驻的空卡会被读成一种状态。现在改为：这一维不存在时，
  // 内容与导航同时收窄（见 SKILL_FRAMEWORK_OK 段的 availableModules 断言）。
  if (!clientCode.includes("if (phase === 'idle') return null")) {
    throw new Error('v1.1：没有修改事务时这一块必须整块不出现（phase === idle 返回 null），不许改画空卡')
  }
  if (clientCode.includes('modification-empty')) {
    throw new Error('v1.1：不要为「没有修改事务」造一个常驻空卡 —— 导航与内容一起收窄')
  }
  // 界面词表（§6.7）：这一段与验收卡同一条纪律 —— 不许出现声称「已经发生」的词与评分词。
  // 扫的是**去掉注释之后**的代码：注释不是消费者（同 §6.3 第 1 条，英文字典那次的教训）。
  // 这一段里就有一句注释写着「没有分数、没有优秀」—— 它在解释这条纪律，不是在说给人听。
  const modifyUiCode = modifyUi.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^[ \t]*\/\/.*$/gm, '')
  for (const forbidden of ['已执行', '未执行', '已完成', '未完成', '执行成功', '执行失败', '已运行', '未运行', '已加载', '已读取', '已注入', '已生效', '评分', '分数', '等级', '优秀', '最佳', '推荐度', '得分']) {
    if (modifyUiCode.includes(forbidden)) {
      throw new Error(`修改对话框 / 本次修改对比块里不得出现「${forbidden}」`)
    }
  }
  // 理由码不许直接显示：它们是给代码看的，人要看人话。
  //
  // 只查 v0.9.1 自己那两个组件（对话框 + 对比块）。上面那段切出来的范围里还含着验收卡——
  // 它**拿理由码做比较**是完全正确的写法（`if (reason === 'no-directory-listing') return 人话`），
  // 而且它有自己的守卫（三个理由码必须都有人话）。这里要防的是另一种写法：把码本身渲染出去。
  const modifyComponentsCode = modifyUiCode.slice(
    modifyUiCode.indexOf('function SkillModifyDialog('),
    modifyUiCode.indexOf('function SkillDiffPanel('),
  )
  for (const code of ['snapshot-missing', 'skill-unreadable', 'no-directory-listing']) {
    if (new RegExp(`['"\`]${code}['"\`]`).test(modifyComponentsCode)) {
      throw new Error(`界面不许把理由码「${code}」直接摆出来：那是一条读不懂的字符串`)
    }
  }

  // V1.3：一个区域 = 一张卡。改了多少 → 资源文件 → 超出范围 → 对比状态与边界 → 实例验收，
  // 每张卡自己说自己是什么，不再靠 padding-top + border-top 假装分层。
  for (const needle of [
    "const headCard = h('section', { key: 'summary', className: 'st-detail-card st-mod'",
    "const resourcesCard = h('section', { key: 'resources', className: 'st-detail-card'",
    'const outCard = outOfScope.length',
    "const statusCard = h('section', { key: 'status', className: 'st-detail-card'",
    'return [headCard, resourcesCard, outCard, statusCard, instanceBlock].filter(Boolean)',
  ]) {
    if (!clientCode.includes(needle)) {
      throw new Error(`本次修改对比的每个区域都必须各自成卡：「${needle}」`)
    }
  }
  for (const banned of [
    '.st-mod-resources{padding-top', '.st-mod-out{padding-top',
    '.st-mod-state{margin:0;padding-top', '.st-mod-instance{display:flex;flex-direction:column;gap:6px;padding-top',
  ]) {
    if (clientCode.includes(banned)) {
      throw new Error(`本次修改对比的区域又并回一张卡了：「${banned}」——分层要靠卡，不靠分隔线`)
    }
  }

  console.log('SKILL_MODIFICATION_OK')
}

// --- v0.10.0「Skill 实例验收」：生成一段真能验证这次修改的任务 ---------------------------
// 规格把这一版写成一句终验判据：「V0.10 最终必须能证明『生成出来的 Prompt 真的是针对这次
// 修改的』，而不是做了一个漂亮的通用测试 Prompt 生成器」。这一组就守这句话，外加三条不许
// 破的边界：
//   1. Prompt 与观察项**物理分离** —— 观察项一个字都不进 Prompt（进了就等于我们在 Prompt 里
//      重新教 Agent 该怎么做，测试被我们自己污染了）；
//   2. 生成器零依赖、不调模型、不读时间、不掷骰子：同一份输入**永远**得到同一份 Prompt；
//   3. 不运行、不判定、不打分 —— 生成出来的东西里不许出现任何结论性词汇。
{
  const instancePath = resolve(root, 'src/core/skill-instance-test.mjs')
  const instanceSource = await readFile(instancePath, 'utf8')
  // 纯函数这条边界只能在**代码**上验：注释里当然可以出现「import / Date」这些词。
  const instanceCode = instanceSource
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .split('\n')
    .map((line) => line.replace(/\/\/.*$/, ''))
    .join('\n')
  for (const forbidden of ['import ', 'require(', 'Math.random', 'Date.now', 'new Date', 'navigator', 'fetch(', 'setTimeout']) {
    if (instanceCode.includes(forbidden)) {
      throw new Error(`实例验收生成器必须是零依赖纯函数，代码里不许出现「${forbidden}」`)
    }
  }

  const {
    INSTANCE_TEST_PROMPT_BLOCKS, INSTANCE_TEST_PROMPT_FORBIDDEN_WORDS, buildSkillInstanceTest,
  } = await import(pathToFileURL(instancePath).href)

  const comparison = {
    available: true,
    status: 'changed',
    skillName: 'demo-skill',
    scopeIds: ['skill-md-workflow', 'references'],
    scopes: [
      { id: 'skill-md-workflow', label: '运行逻辑', target: 'workflow', section: '## 运行逻辑', state: 'changed', changed: true, reason: '' },
      { id: 'references', label: '资料文件', target: 'references', section: 'references/', state: 'unchanged', changed: false, reason: '' },
    ],
    sections: { added: ['步骤 4'], removed: [], truncated: false },
    resources: { available: true, added: [], removed: [], modified: [] },
    outOfScope: [],
    identity: { state: 'unchanged' },
    source: { state: 'fresh', message: '' },
    summary: { scopesChanged: 1, scopesUnchanged: 1, scopesUnknown: 0, outOfScopeCount: 0, addedLines: 3, removedLines: 1 },
    contentChanged: true,
    limitations: [],
    notes: [],
    lines: { added: 3, removed: 1, exact: true },
    before: null,
    after: null,
  }
  const definitionText = [
    '---',
    'name: demo-skill',
    'description: 当用户需要整理会议纪要时使用。',
    '---',
    '',
    '# demo-skill',
    '',
    '## 运行逻辑',
    '',
    '1. 先读 references/format.md，再按格式整理。',
    '',
    '## 输出',
    '',
    '一份会议纪要。',
  ].join('\n')
  const input = {
    skillName: 'demo-skill',
    comparison,
    definitionText,
    description: '当用户需要整理会议纪要时使用。',
    validation: null,
  }
  const built = buildSkillInstanceTest(input)
  if (built.available !== true) throw new Error(`这次改动落在可测范围里，实例验收应当生成得出来，实际 reason=${built.reason}`)
  if (typeof built.prompt?.text !== 'string' || built.prompt.text.length === 0) throw new Error('实例验收必须给出 Prompt 正文')

  // 1. 四块结构，顺序固定（规格 §八 的逐字结构）。
  let cursor = -1
  for (const block of INSTANCE_TEST_PROMPT_BLOCKS) {
    const at = built.prompt.text.indexOf(`【${block}】`)
    if (at < 0) throw new Error(`Prompt 里缺少【${block}】这一段`)
    if (at < cursor) throw new Error(`Prompt 的四块顺序应当固定为 ${INSTANCE_TEST_PROMPT_BLOCKS.join(' → ')}`)
    cursor = at
  }
  if (!built.prompt.text.includes('请直接完成任务，不需要解释你为什么选择某个 Skill。')) {
    throw new Error('Prompt 的【注意】段必须逐字带上规格里那句固定句式')
  }

  // 2. Prompt 里不许出现「这是哪一次修改」的元信息，也不许出现禁用词表里的词。
  for (const word of ['本次修改', '这次修改', '刚才的修改', ...INSTANCE_TEST_PROMPT_FORBIDDEN_WORDS]) {
    if (built.prompt.text.includes(word)) {
      throw new Error(`Prompt 里不许出现「${word}」：那是说给用户听的话，不是交给 Agent 的任务`)
    }
  }
  for (const id of ['skill-md-workflow', 'skill-md-rules', 'skill-md-description', 'references/', 'assets/', 'scripts/']) {
    if (built.prompt.text.includes(id)) {
      throw new Error(`Prompt 里不许点名修改范围「${id}」：那等于让 Agent 照着改动清单干活`)
    }
  }

  // 3. 观察项与 Prompt 物理分离：每一个观察项都不许出现在 Prompt 里，且必须是疑问句。
  if (built.observations.length < 3) throw new Error('观察项至少要覆盖「用没用上 / 流程 / 这次改动」三类')
  for (const entry of built.observations) {
    if (!entry.text.endsWith('？')) throw new Error(`观察项必须是疑问句：「${entry.text}」`)
    if (built.prompt.text.includes(entry.text)) throw new Error(`观察项「${entry.text}」不许进 Prompt`)
  }

  // 4. 确定性：同一份输入两次调用逐字节一致。
  if (JSON.stringify(buildSkillInstanceTest(input)) !== JSON.stringify(built)) {
    throw new Error('实例验收生成器必须对同一份输入给出同一份结果')
  }

  // 5. 不判定、不打分：整份结果里不许出现结论性词汇。
  const judgement = ['成功率', '通过率', '评分', '得分', '优秀', '合格', '有效', '无效', '成功', '失败', '已执行', '未执行', '已通过']
  const flat = JSON.stringify(built)
  for (const word of judgement) {
    if (flat.includes(word)) throw new Error(`实例验收的输出里不许出现结论性词汇「${word}」`)
  }

  // 6. 拿不到东西时如实说生成不了，而不是退回去编一个通用任务。
  const bare = buildSkillInstanceTest({ skillName: 'demo-skill', comparison: null, definitionText, description: '' })
  if (bare.available !== false || bare.reason !== 'no-comparison') throw new Error('没有本次修改时，实例验收必须如实说生成不了')
  const noScope = buildSkillInstanceTest({
    ...input,
    comparison: { ...comparison, scopes: [{ id: 'skill-md-workflow', changed: false, state: 'unchanged' }] },
  })
  if (noScope.available !== false || noScope.reason !== 'no-changed-scope') throw new Error('这次改动没落在可测范围时，实例验收必须如实说生成不了')
  const noDefinition = buildSkillInstanceTest({ ...input, definitionText: '', description: '' })
  if (noDefinition.available !== false || noDefinition.reason !== 'no-definition') throw new Error('读不到 Skill 正文时，实例验收必须如实说生成不了')

  // 6b. 规格 §18.1 的六个来源：意图用来对齐主范围、框架用来挤掉被碰过的能力、在场情况如实记录 ——
  // 而意图原文与 diff 的小节标题一个字都不进结果（它们说的就是「改了什么」）。
  const hinted = buildSkillInstanceTest({
    ...input,
    intent: '把 references 的使用要求写清楚',
    // 意图能左右主范围的前提是：它点名的那个范围**这次真的改过**（改没改由 diff 说了算）。
    comparison: {
      ...comparison,
      scopes: [
        comparison.scopes[0],
        { ...comparison.scopes[1], state: 'changed', changed: true },
      ],
    },
    framework: {
      sections: [
        { id: 'a', title: '运行逻辑', role: 'workflow', opening: '先读 references/format.md，再按格式整理。' },
        { id: 'b', title: '输出', role: 'output', opening: '一份会议纪要。' },
      ],
    },
  })
  if (hinted.trace.hintedScopeId !== 'references') {
    throw new Error('意图点名了某个确实改过的范围时，主范围应当跟着用户说的话走')
  }
  const regressionText = hinted.regression.constraints.join('\n')
  if (regressionText.includes('运行逻辑')) throw new Error('被这次改动碰过的能力不许出现在回归约束里')
  if (!regressionText.includes('输出')) throw new Error('没被碰过的声明能力应当成为回归约束')
  if (hinted.regression.source !== 'framework') throw new Error('有框架时回归约束应当来自框架，而不是重新解析正文')
  if (JSON.stringify(hinted).includes('把 references 的使用要求写清楚')) {
    throw new Error('用户修改意图的原文不许出现在结果里：它只用来对齐任务形状')
  }
  const expectedSources = 'intent scopeIds comparison description framework'
  if (hinted.trace.sources.join(' ') !== expectedSources) {
    throw new Error(`六个来源的在场情况要如实记录，期望「${expectedSources}」，实际「${hinted.trace.sources.join(' ')}」`)
  }
  if (built.prompt.text.includes('步骤 4')) throw new Error('diff 里的变更小节标题不许进 Prompt')
  if (!instanceCode.includes('export const buildInstanceTest = buildSkillInstanceTest')) {
    throw new Error('模块要同时导出规格 §15 建议的名字 buildInstanceTest')
  }

  // 7. 客户端：它是第 8 支 require，而且界面把 Prompt 与观察项画成两块。
  const needed = [
    "require('../../core/skill-instance-test.mjs')",
    "'data-role': 'mod-instance-generate'",
    "'data-role': 'mod-instance-copy'",
    "'data-role': 'mod-instance-prompt'",
    "'data-role': 'mod-instance-observation'",
    "'data-role': 'mod-instance-regression'",
    "'data-role': 'mod-instance-unavailable'",
    '建议在新的 DSH 会话中运行，以避免当前修改对话中的上下文影响测试结果。',
    // §19 的两处抬头（规格把它们列成卡面结构的一部分）与 §21 那条最核心的「可追溯」：
    // 界面上必须有「验证目标 / 测试 Prompt」两块，以及那几行说明这个任务用了哪些输入。
    'INSTANCE_TEST_GOAL_TITLE',
    'INSTANCE_TEST_PROMPT_TITLE',
    "'data-role': 'mod-instance-trace'",
    // §18.1 的六个输入里，意图与框架这两样必须真的从页面流到生成器（以前只传了四样）。
    'intent: lastIntent || null',
    'framework: detail?.framework ?? null',
  ]
  for (const needle of needed) {
    if (!client.includes(needle)) throw new Error(`客户端缺少实例验收的「${needle}」`)
  }
  // V1.2：证据模块（`src/core/skill-evidence.mjs`）是第十支。这个数字是**白名单**，不是计数
  // 游戏：每多一支都要在这里显式加一次，否则「客户端悄悄多 require 了一支」与「一切正常」
  // 长得一模一样。它同样是零依赖纯函数层，且必须与服务端同一个文件。
  // V1.4：触发评测（`src/core/skill-trigger-evaluation.mjs`）是第十一支，理由同上 ——
  // 三态词表、对照四态与限制文案都只能有**一个**来源，界面不许自己现写一套。
  const coreRequires = client.match(/require\('\.\.\/\.\.\/core\/[^']+'\)/g) ?? []
  if (coreRequires.length !== 11) {
    throw new Error(`客户端只允许 require 十一支核心模块，实际 ${coreRequires.length} 支：${coreRequires.join(' ')}`)
  }
  if (!coreRequires.some((entry) => entry.includes('skill-evidence.mjs'))) {
    throw new Error('V1.2：客户端必须从 src/core/skill-evidence.mjs 取证据模型，不能在组件里另算一套')
  }
  if (!coreRequires.some((entry) => entry.includes('skill-trigger-evaluation.mjs'))) {
    throw new Error('V1.4：客户端必须从 src/core/skill-trigger-evaluation.mjs 取三态与词表，不能在组件里另算一套')
  }

  // 8. 本版的名字是「实例验收」：界面与模块里不许留下被禁用的产品名。
  for (const banned of ['Skill Run', 'Skill Execute', 'Skill Benchmark', '测试中心']) {
    if (client.includes(banned) || instanceCode.includes(banned)) {
      throw new Error(`V0.10.0 不许出现被禁用的名字「${banned}」`)
    }
  }

  console.log('SKILL_INSTANCE_TEST_OK')
}

// --- v1.0「Skill 评测」：界面只摆事实，判定由人给，插件不产出任何汇总口径 -------------------
// 这一组守三件事，每一件都对应一次真实的选择：
//   1. 模块里那几面固定墙不许被改松 —— 四段证据、三条不等式、条件表恰好四项、三值判定、三值来源；
//   2. 界面上那张卡必须真的把这四段摆出来，而且**卡的源码里不许出现任何聚合口径**（分数、通过率、
//      方差、标准差、排名、趋势图、平均分）：聚合一旦进了界面，这一页就从「摆事实」变成「下结论」；
//   3. 落盘路径写在隐私文档里，POST 路由与处理器都在宿主里注册着 —— 界面上的按钮必须真有一条路。
{
  const evaluationCode = await readFile(resolve(root, 'src/core/skill-evaluation.mjs'), 'utf8')
  const hostCode = await readFile(resolve(root, 'src/dsh/host/index.js'), 'utf8')
  const privacyText = await readFile(resolve(root, 'docs/PRIVACY.md'), 'utf8')
  const evaluation = await import(pathToFileURL(resolve(root, 'src/core/skill-evaluation.mjs')).href)

  // ① 模块的固定面：改松任何一条，界面上的那句话就会变成假话。
  if (evaluation.EVALUATION_CASE_GENERATOR_VERSION !== '1.0.0') {
    throw new Error(`评测 Case 的生成器版本是「${evaluation.EVALUATION_CASE_GENERATOR_VERSION}」，期望 1.0.0`)
  }
  const stages = evaluation.EVALUATION_EVIDENCE_STAGE_IDS.join(' ')
  if (stages !== 'trigger load use outcome') {
    throw new Error(`证据必须恰好是四段（触发 / 加载 / 使用 / 结果），实际「${stages}」`)
  }
  const inequalities = evaluation.EVALUATION_INEQUALITIES.join(' | ')
  const expectedInequalities = '加载 ≠ 使用 | 使用 ≠ 结果 | 结果 ≠ 这个 Skill 造成的'
  if (inequalities !== expectedInequalities) {
    throw new Error(`三条不等式是这一页的底线，期望「${expectedInequalities}」，实际「${inequalities}」`)
  }
  const conditionFields = evaluation.EVALUATION_CONDITION_FIELDS.map((field) => field.key).join(' ')
  if (conditionFields !== 'model provider reasoningEffort contextWindow') {
    throw new Error(`条件表必须恰好四项（模型 / Provider / 推理档位 / 上下文窗口），实际「${conditionFields}」`)
  }
  if (evaluation.EVALUATION_VERDICT_IDS.join(' ') !== 'pass fail unknown') {
    throw new Error(`判定只有三个值（通过 / 未通过 / 无法判断），实际「${evaluation.EVALUATION_VERDICT_IDS.join(' ')}」`)
  }
  if (evaluation.EVALUATION_SOURCE_IDS.join(' ') !== 'protocol user agent') {
    throw new Error(`来源只有三级（协议事实 / 用户判定 / Agent 自报），实际「${evaluation.EVALUATION_SOURCE_IDS.join(' ')}」`)
  }

  // ② 客户端：它是第 9 支 require，卡上七段与三句固定话都要在。
  const cardStart = client.indexOf('V1.0「Skill 评测」卡')
  const cardEnd = client.indexOf('function SkillDiffPanel(')
  if (cardStart < 0 || cardEnd < cardStart) {
    throw new Error('找不到评测卡这一段：它必须与 SkillDiffPanel 之前的注入缝在同一处')
  }
  const card = client.slice(cardStart, cardEnd)
  if (!client.includes("require('../../core/skill-evaluation.mjs')")) {
    throw new Error('客户端没有 require 评测核心模块')
  }
  // 生成 Case 的那个处理器在主列上（卡片只负责画），所以它按整个客户端文件找；
  // 其余都是从卡里找 —— 卡片自己收起来的东西，界面就没有这一块。
  for (const outside of ['buildEvaluationCase', 'onGenerate: generateEvaluationCase', 'onCapture: captureEvaluationRun']) {
    if (!client.includes(outside)) throw new Error(`客户端缺少评测卡与页面的接线「${outside}」`)
  }
  const needed = [
    "compareEvaluationRuns",
    "buildRuntimeEvidence",
    "buildEvaluationAssertions",
    "'data-role': 'eval-card'",
    "'data-role': 'eval-generate'",
    "'data-role': 'eval-save'",
    "'data-role': 'eval-run'",
    "'data-role': 'eval-identity'",
    "'data-role': 'eval-fingerprint'",
    "'data-role': 'eval-prompt'",
    "'data-role': 'eval-observation'",
    "'data-role': 'eval-regression'",
    "'data-role': 'eval-judgement'",
    "'data-role': 'eval-outcome'",
    "'data-role': 'eval-conditions'",
    "'data-role': 'eval-condition'",
    "'data-role': 'eval-evidence'",
    "'data-role': 'eval-stage'",
    "'data-role': 'eval-inequalities'",
    "'data-role': 'eval-assertions'",
    "'data-role': 'eval-assertion'",
    // 对照那一行是**同一个位置上的两种结果**：能对照就是 eval-comparison，不能就是
    // eval-comparison-unavailable（两个名字都在同一个三目里，所以按裸串找）。
    "eval-comparison",
    "'data-role': 'eval-comparison-unavailable'",
    "'data-role': 'eval-forbidden'",
    "'data-role': 'eval-case'",
    "'data-role': 'eval-scope'",
    "'data-role': 'eval-observations'",
    "'data-role': 'eval-hint'",
    "'data-role': 'eval-unavailable'",
    "'data-role': 'eval-error'",
    // 这三块是卡片自己收起来的：④ 两次运行的条件旁边的运行清单（`eval-runs`）、
    // 「这一条算哪一版」（`eval-run-role`）与 ② 那一段（`eval-capture`）。少一个，
    // 界面上就少一整块，而源码文本层看不出来。
    "'data-role': 'eval-capture'",
    "'data-role': 'eval-runs'",
    "'data-role': 'eval-run-role'",
    // 三条不等式与那句「刻意不出现」：界面上的三句固定说明句从模块里念出来（同一个来源，
    // 不另抄一份），所以这里钉的是「界面真的念了它」，而不是把字面量再抄一遍。
    '.inequalities',
    '.inequalitiesNote',
    '这一版刻意不出现的东西',
  ]
  for (const needle of needed) {
    if (!card.includes(needle)) throw new Error(`评测卡里缺少「${needle}」`)
  }
  // 卡里不许出现任何聚合口径：这不是文案口味，是 `FR-EVAL-012` / `014` 的永久禁令。
  for (const banned of evaluation.EVALUATION_FORBIDDEN_OUTPUTS) {
    if (card.includes(banned)) {
      throw new Error(`评测卡里不许出现聚合口径「${banned}」：这一页只摆事实，不下结论`)
    }
  }

  // ③ 宿主与隐私：界面上的按钮背后必须真有路，落盘路径必须写在文档里。
  if (!hostCode.includes("'/skill-trace/evaluation'")) {
    throw new Error('宿主没有注册 POST /skill-trace/evaluation')
  }
  if (!hostCode.includes('function handleEvaluation')) {
    throw new Error('宿主缺少 handleEvaluation')
  }
  for (const action of ["'case-save'", "'case-read'", "'run-capture'"]) {
    if (!hostCode.includes(action)) throw new Error(`宿主缺少评测动作 ${action}`)
  }
  for (const stored of ['evaluation/cases', 'evaluation/runs']) {
    if (!privacyText.includes(stored)) {
      throw new Error(`docs/PRIVACY.md 里没有写评测的落盘路径「${stored}」`)
    }
  }
  if (!evaluationCode.includes('EVALUATION_CASE_HASH_DOMAIN')) {
    throw new Error('评测 Case 的哈希必须有自己的域分隔前缀，不能和别的哈希共用一个域')
  }

  // V1.3：一个区域 = 一张卡。①–⑦ 原来靠 `.st-eval-section` 的 border-top 连成一张长卡，
  // 现在各自成卡；抬头与提示留在第一张。
  for (const needle of [
    "h('section', { key: 'eval-head', className: 'st-detail-card st-eval'",
    "h('section', { key: 'eval-case', className: 'st-detail-card'",
    "h('section', { key: 'eval-capture', className: 'st-detail-card'",
    "h('section', { key: 'eval-runs', className: 'st-detail-card'",
    "h('section', { key: 'eval-conditions', className: 'st-detail-card'",
    "h('section', { key: 'eval-evidence', className: 'st-detail-card'",
    "h('section', { key: 'eval-assertions', className: 'st-detail-card'",
    "h('section', { key: 'eval-forbidden', className: 'st-detail-card st-eval-forbidden'",
  ]) {
    if (!card.includes(needle)) throw new Error(`评测卡的每个区域都必须各自成卡：「${needle}」`)
  }
  if (client.includes('.st-eval-section{padding')) {
    throw new Error('评测卡的区域又并回一张卡了：`.st-eval-section` 的 padding / border-top 不许回来')
  }

  console.log('SKILL_EVALUATION_OK')
}

// --- V1.2「Skill 证据」：把「我现在看到的结论是什么性质的事实」摆出来，绝不顺手归因 --------
// V1.0 管的是「不下结论」，V1.2 管得更细：**连这条事实是什么性质都要写清楚** —— 谁声明的、
// 绑的是哪一份指纹、哪一次观察能证明什么、不能证明什么。这一版最危险的失败不是白屏，而是
// 把「没看到」写成「没发生」、把「加载过 + 同一 Turn 里有工具调用」顺成「Skill 起作用了」：
// 这两句话在源码层面与正确实现长得一模一样（同一个 unavailable 分支、同一份计数）。
// 七组 marker 各守一件事：
//   1. 固定面（三态 / 四段链 / 三条不等式 / 漂移三态 / 边界三态 / 五类对象 / 限制词表）；
//   2. 证据 id 与规范输入串是**确定性的**，且与 V1.0 的四段评测证据各有各的 id；
//   3. 客户端第十支 require 与那张卡真的接上了（导航第 2 项、内容映射、导出控件）；
//   4. 「结果 ≠ 这个 Skill 造成的」在模块与界面里都只能是「不声明」；
//   5. 导出：无 session / 无绝对路径 / 无聚合口径，且两次导出逐字节相同；
//   6. 取不到就写 unavailable：空输入不抛，也不把缺席写成否定；
//   7. 隐私边界：不读工具参数与结果、不联网、不落盘。
{
  const evidenceCode = await readFile(resolve(root, 'src/core/skill-evidence.mjs'), 'utf8')
  const evaluationCode = await readFile(resolve(root, 'src/core/skill-evaluation.mjs'), 'utf8')
  const evidence = await import(pathToFileURL(resolve(root, 'src/core/skill-evidence.mjs')).href)
  // 三条不等式与聚合禁令都要和 V1.0 评测**逐字比**：两处各写一份，改一处就会分叉。
  const evaluation = await import(pathToFileURL(resolve(root, 'src/core/skill-evaluation.mjs')).href)

  // ① 固定面。三态只有三个，**没有**第四种「推断」；四段链的 id 与 V1.0 的四段评测证据不同名
  //（同名会让人把「定义」读成「触发」，两张卡的图例会互相解释错）。
  if (evidence.EVIDENCE_STATUS_IDS.join(' ') !== 'declared observed unavailable') {
    throw new Error(`证据只有三态（声明 / 观察 / 取不到），实际「${evidence.EVIDENCE_STATUS_IDS.join(' ')}」`)
  }
  const statusLabels = evidence.EVIDENCE_STATUS_IDS.map((id) => evidence.EVIDENCE_STATUS_LABELS[id]?.zh).join(' / ')
  if (statusLabels !== 'Skill 声明 / 已观察 / 无法取得') {
    throw new Error(`三态在界面上必须写成字（只有颜色的话截图与读屏都看不见），实际「${statusLabels}」`)
  }
  if (evidence.EVIDENCE_CHAIN_STAGE_IDS.join(' ') !== 'definition load use outcome') {
    throw new Error(`证据链必须恰好四段（定义 / 加载 / 使用 / 结果），实际「${evidence.EVIDENCE_CHAIN_STAGE_IDS.join(' ')}」`)
  }
  if (evidence.EVIDENCE_CHAIN_STAGE_IDS.join(' ') === evaluation.EVALUATION_EVIDENCE_STAGE_IDS.join(' ')) {
    throw new Error('V1.2：四段证据链与 V1.0 的四段评测证据必须各有各的 id，共用一套会让人把「定义」读成「触发」')
  }
  const inequalities = evidence.EVIDENCE_INEQUALITIES.join(' | ')
  if (inequalities !== evaluation.EVALUATION_INEQUALITIES.join(' | ')) {
    throw new Error(`三条不等式这一版必须逐字沿用 V1.0（同一套底线，不许出现第二种说法），实际「${inequalities}」`)
  }
  if (evidence.EVIDENCE_DRIFT_IDS.join(' ') !== 'current historical no-matching-evidence') {
    throw new Error(`漂移只有三态（当前 / 历史 / 没有对应证据），实际「${evidence.EVIDENCE_DRIFT_IDS.join(' ')}」`)
  }
  if (evidence.EVIDENCE_BOUNDARY_IDS.join(' ') !== 'load-evidence use-evidence causal-claim') {
    throw new Error(`边界必须恰好三条（加载 / 使用 / 因果），实际「${evidence.EVIDENCE_BOUNDARY_IDS.join(' ')}」`)
  }
  if (evidence.EVIDENCE_SUBJECT_IDS.join(' ') !== 'skill-name skill-load skill-use dsh-version skill-caused-outcome') {
    throw new Error(`状态表必须恰好覆盖五类对象，实际「${evidence.EVIDENCE_SUBJECT_IDS.join(' ')}」`)
  }
  if (evidence.EVIDENCE_TABLE_COLUMNS.length !== 5) {
    throw new Error(`状态表必须恰好五列，实际 ${evidence.EVIDENCE_TABLE_COLUMNS.length} 列`)
  }
  for (const code of evidence.EVIDENCE_LIMITATION_CODES) {
    if (!evidence.EVIDENCE_LIMITATION_LABELS[code]?.zh) {
      throw new Error(`限制词表里的「${code}」没有文案：界面按 id 取文案，缺一条就会在表里留下空格`)
    }
  }
  // 因果那一条**固定**读「不声明」：它不是「暂时取不到」，而是这一版永远不做的事。
  // 所以两边都要钉 —— 模块里它恒为 unavailable 且必须挂着那条限制；界面上那一格写死的
  // 就是「不声明」两个字（这两个字在 core 里搜不到，不钉住就可能被顺手改成「已确认」）。
  const causalBoundary = evidence.buildSkillEvidence({}).boundaries.find((entry) => entry.id === 'causal-claim')
  if (!causalBoundary || causalBoundary.status !== 'unavailable') {
    throw new Error('因果边界必须恒为「取不到」这一态：把结果归因给 Skill 是这一版明确不做的事')
  }
  if (causalBoundary.limitation?.code !== 'outcome-is-not-causal-attribution') {
    throw new Error('因果边界必须挂上「结果发生不等于结果由 Skill 单独造成」这条限制')
  }
  if (!client.includes("entry.id === 'causal-claim'") || !client.includes("localized('不声明', 'Not claimed')")) {
    throw new Error('证据卡里「因果结论」那一格必须写成「不声明」，不能跟着另外两条读成「已确认」')
  }

  // ② 纯函数层：零 import、不读时钟、不随机、不联网、不落盘、不读环境变量。
  // 注释先剥掉再验 —— 文件头注释里就写着「不排名、不聚合、不读网络」，拿原文去搜会搜到注释。
  const stripped = evidenceCode
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .split('\n')
    .filter((line) => !line.trim().startsWith('//') && !line.trim().startsWith('*'))
    .join('\n')
  if (/^\s*import\s/m.test(stripped)) {
    throw new Error('证据模块必须零 import 的纯函数层：它要同时在宿主与浏览器包里跑，多一支依赖就会两边分叉')
  }
  for (const banned of ['Date.now', 'Math.random', 'randomUUID', 'fetch(', 'writeFile', 'process.env', 'readFile']) {
    if (stripped.includes(banned)) {
      throw new Error(`证据模块里不许出现「${banned}」：同一份事实必须永远算出同一个 id 与同一段文案`)
    }
  }

  // ③ id 与规范输入串的确定性：同一份事实两次调用必须得到同一个 id；绑定值优先取既有 sha256。
  const record = {
    subjectId: 'skill-load',
    status: 'observed',
    skillName: 'code-review',
    skillFingerprint: `sha256:${'1a'.repeat(32)}`,
    instructionFingerprint: `sha256:${'2b'.repeat(32)}`,
    caseId: null,
    runId: null,
    sourceType: 'receipt',
    reference: 'receipt:turn4.step2',
    ordinal: 0,
  }
  const idA = evidence.evidenceIdOf(record)
  const idB = evidence.evidenceIdOf({ ...record })
  if (idA !== idB) throw new Error(`同一份事实算出了两个 id：「${idA}」与「${idB}」`)
  if (!/^evidence:[a-z-]+@sha256:[0-9a-f]{64}$/.test(idA)) {
    throw new Error(`证据 id 的形状必须是 evidence:<对象>@<既有指纹>，实际「${idA}」`)
  }
  if (evidence.evidenceIdOf({ ...record, instructionFingerprint: null }) === idA) {
    throw new Error('绑定值必须随记录里的指纹变化：换了指纹还是同一个 id，就等于两条证据共用了一个身份')
  }
  const hashInput = evidence.evidenceHashInput(record)
  if (!hashInput.startsWith(`${evidence.EVIDENCE_HASH_DOMAIN}\n`)) {
    throw new Error(`规范输入串必须以自己的域分隔前缀开头，实际「${hashInput.split('\n')[0]}」`)
  }
  if (hashInput !== evidence.evidenceHashInput({ ...record })) {
    throw new Error('规范输入串必须逐字节稳定：它是宿主要拿去算 sha256 的那一份输入')
  }
  if (!/\nsubject skill-load\n/.test(hashInput) || !/\nstatus observed\n/.test(hashInput)) {
    throw new Error('规范输入串的每一行都必须是「字段名 值」——拼接顺序本身就是身份的一部分')
  }

  // ④ 客户端：第十支 require、导航第 2 项、内容映射、取走快照的控件，以及这一屏的措辞底线。
  if (!client.includes("require('../../core/skill-evidence.mjs')")) {
    throw new Error('客户端没有 require 证据核心模块')
  }
  const frameworkAt = client.indexOf("['framework'")
  const evidenceAt = client.indexOf("['evidence-model'")
  const validationAt = client.indexOf("['validation'")
  if (frameworkAt < 0 || evidenceAt < 0 || validationAt < 0) {
    throw new Error('V1.2：详情导航里必须同时有 framework / evidence-model / validation 三项')
  }
  if (!(frameworkAt < evidenceAt && evidenceAt < validationAt)) {
    throw new Error('V1.2：证据维度排在「Skill 框架」之后、「Skill 验收」之前 —— 声明看完了才谈观察')
  }
  if (!/'evidence-model': \[skillEvidence\]/.test(client)) {
    throw new Error('V1.2：导航多了一格，内容映射却没接上（点进去会是空白）')
  }
  const cardStart = client.indexOf('V1.2「Skill 证据」卡（')
  const cardEnd = client.indexOf('function SkillDetailPage(')
  if (cardStart < 0 || cardEnd < cardStart) {
    throw new Error('找不到证据卡这一段：它必须与 SkillDetailPage 之前的注入缝在同一处')
  }
  const evidenceCard = client.slice(cardStart, cardEnd)
  for (const needle of [
    'buildSkillEvidence(',
    'buildEvidenceExport(',
    'evidenceRows(',
    "'data-role': 'skill-evidence'",
    "'data-role': 'evidence-open-evaluation'",
    "'data-role': 'evidence-identity'",
    "'data-role': 'evidence-chain'",
    "'data-role': 'evidence-limits'",
    "'data-role': 'evidence-table'",
    "'data-role': 'evidence-drift'",
    "'data-role': 'evidence-evaluation'",
  ]) {
    if (!evidenceCard.includes(needle)) throw new Error(`证据卡里缺少「${needle}」`)
  }
  // 卡的取数只有一个来源：核心层的合成结果。卡里自己算一套，同一份证据就会长出两套说法。
  if (!/const model = buildSkillEvidence\(/.test(evidenceCard)) {
    throw new Error('证据卡必须直接画 buildSkillEvidence() 的结果，不许在组件里另算一套')
  }
  // 取走快照只有一条路：**剪贴板**。
  //
  // 这里曾经有过一条「导出 Evidence JSON」：先请宿主写文件、再退浏览器里的 a[download]、
  // 再退剪贴板，还带着第 14 条路由与一份 storage 写入器。2026-10-06 整条撤掉（用户 m04639：
  // 这份 JSON 的读者是 Agent 与排障，不是用户本人 —— 证据链已经摆在屏幕上，不值得为它
  // 新增路由与落盘，见 §6.12）。**撤掉的东西不许悄悄回来**：下面这条禁用清单就是那个决定的
  // 合同 —— 只要有人再把下载、写文件或「已保存到…」的说法引进来，这一组立刻红。
  for (const needle of ["'data-role': 'evidence-copy'", 'buildEvidenceExport(model)', 'globalThis?.navigator?.clipboard']) {
    if (!evidenceCard.includes(needle)) throw new Error(`证据快照缺少「${needle}」：剪贴板是唯一的取走路径`)
  }
  for (const banned of ['createObjectURL', 'revokeObjectURL', 'anchor.download', 'EXPORT_ROUTE', 'EXPORT_RELEASE_DELAY', 'inDesktopApp', '__TAURI_INTERNALS__', 'downloadViaBrowser', '已请浏览器保存', '已保存到「', 'evidence-export']) {
    if (evidenceCard.includes(banned)) {
      throw new Error(`证据快照不许再出现「${banned}」：写文件那条路已经撤了（桌面端没有下载接收端，宿主也不必为它多一条路由）`)
    }
  }
  // 区域各自成卡（V1.3）：五个区域各有自己的 key 与 h3，那条把它们连成一整张长卡的 border-top
  // 不许回来；drift 的历史证据变色改挂在区域自己的 data-role 上（否则会静默失效）。
  for (const needle of [
    "h('section', { key: 'evidence-head', className: 'st-detail-card st-evidence'",
    "h('section', { key: 'evidence-identity', className: 'st-detail-card'",
    "h('section', { key: 'evidence-chain', className: 'st-detail-card'",
    "h('section', { key: 'evidence-table', className: 'st-detail-card'",
    "key: 'evidence-drift',",
    "h('section', { key: 'evidence-evaluation', className: 'st-detail-card'",
    'identityBlock, chain, table, drift, evaluationBlock,',
  ]) {
    if (!evidenceCard.includes(needle)) throw new Error(`证据卡的每个区域都必须各自成卡：「${needle}」`)
  }
  for (const banned of ['.st-evidence-block{', '.st-evidence-block h4']) {
    if (client.includes(banned)) {
      throw new Error(`证据卡的区域又并回一张卡了：「${banned}」——分层要靠卡，不靠分隔线`)
    }
  }
  if (!client.includes('[data-role="evidence-drift"][data-state="historical"] .st-evidence-drift-claim')) {
    throw new Error('drift 的历史证据变色必须挂在区域自己的 data-role 上（它不再依赖已退休的 .st-evidence-block）')
  }

  // ⑤ 归因禁令：模块与界面都不许把结果说成 Skill 造成的，也不许出现任何聚合口径。
  for (const banned of ['导致', '因此可以确认', '确认由', '证明是它', 'caused by this skill']) {
    if (evidenceCode.includes(banned) || evidenceCard.includes(banned)) {
      throw new Error(`V1.2 不许出现归因措辞「${banned}」：结果发生不等于结果由 Skill 单独造成`)
    }
  }
  for (const banned of evaluation.EVALUATION_FORBIDDEN_OUTPUTS) {
    if (evidenceCard.includes(banned)) {
      throw new Error(`证据卡里不许出现聚合口径「${banned}」：这一页只摆性质，不下结论`)
    }
  }
  if (/\d+\s*%|得分|排名|评分/.test(evidenceCard.replace(/不评分|不排名/g, ''))) {
    throw new Error('证据卡里出现了分数 / 百分比 / 排名：这一类界面一旦给出数字，就会被读成一个结论')
  }

  // ⑥ 导出与空输入：空输入不抛、不编事实，且导出逐字节稳定。
  const empty = evidence.buildSkillEvidence({})
  if (empty.statusCounts.observed !== 0 || empty.statusCounts.total !== 12) {
    throw new Error(`空输入的计数必须是「一处也没观察到」，实际 ${JSON.stringify(empty.statusCounts)}`)
  }
  if (empty.chain.length !== 4 || evidence.evidenceRows(empty).length !== 5) {
    throw new Error('空输入也必须给全四段链与五行表：少一段，界面读起来就像那一类事实不存在')
  }
  if (empty.boundaries.some((boundary) => boundary.id === 'causal-claim' && boundary.status !== 'unavailable')) {
    throw new Error('因果边界在任何输入下都只能是「不声明」')
  }
  // 导出的是**对象**（宿主与界面各自决定怎么序列化），所以这里比的是同一份输入的序列化结果。
  const exportA = JSON.stringify(evidence.buildEvidenceExport(empty))
  const exportB = JSON.stringify(evidence.buildEvidenceExport(evidence.buildSkillEvidence({})))
  if (exportA !== exportB) throw new Error('同一个输入两次导出必须逐字节相同（否则 diff 里全是噪声）')
  if (!exportA.includes('"schemaVersion"')) throw new Error('导出的 JSON 必须带自己的 schemaVersion')
  for (const key of evidence.EVIDENCE_EXPORT_FORBIDDEN_KEYS) {
    if (new RegExp(`"${key}"\\s*:`).test(exportA)) {
      throw new Error(`导出的 JSON 里出现了禁止键「${key}」：导出件会被贴进 issue，隐私口径在这里断`)
    }
  }
  if (exportA.includes(root) || /"\/[^"]*\/Users\//.test(exportA)) {
    throw new Error('导出的 JSON 里不许出现绝对路径')
  }
  if (!evidence.EVIDENCE_EXPORT_FORBIDDEN_KEYS.includes('sessionId')) {
    throw new Error('禁止键清单里必须有 sessionId：这一条是导出件的底线')
  }

  // ⑦ 隐私边界：证据只读元数据。工具参数与结果、隐藏推理、网络、落盘都不进来。
  // 先把「禁止键清单」那段摘掉 —— 它**逐字列出了**这些字段名，正是为了把它们挡在导出件之外；
  // 不摘就会把这张黑名单本身当成违规。
  const privacyScan = evidenceCode.replace(/export const EVIDENCE_EXPORT_FORBIDDEN_KEYS = \[[\s\S]*?\n\]/, '')
  for (const banned of ['toolInput', 'toolArguments', 'toolResult', 'chainOfThought', 'hiddenReasoning', "require('node:", "import('node:"]) {
    if (privacyScan.includes(banned)) {
      throw new Error(`证据模块里不许出现「${banned}」：它只读元数据，不读参数、结果与隐藏推理`)
    }
  }
  if (!evidenceCode.includes('不读取工具参数、工具结果或隐藏推理')) {
    throw new Error('这条隐私边界必须写在模块里（限制词表的那句文案就是它的落点）')
  }
  for (const banned of ['sessionId', 'runKey', 'eventId']) {
    if (evidenceCard.includes(banned)) {
      throw new Error(`证据卡里不许出现「${banned}」：这些值形如 <sessionId>:<callId>，进界面就等于泄露会话`)
    }
  }
  if (!evaluationCode.includes('EVALUATION_FORBIDDEN_OUTPUTS')) {
    throw new Error('证据卡复用了评测的聚合禁令，评测模块必须仍然导出这份清单')
  }

  console.log('SKILL_EVIDENCE_MODEL_OK')
  console.log('SKILL_EVIDENCE_BINDING_OK')
  console.log('SKILL_EVIDENCE_CARD_OK')
  console.log('SKILL_EVIDENCE_NO_CAUSATION_OK')
  console.log('SKILL_EVIDENCE_EXPORT_OK')
  console.log('SKILL_EVIDENCE_UNAVAILABLE_OK')
  console.log('SKILL_EVIDENCE_PRIVACY_OK')
}

// --- v0.9.2「已安装列表的顺序」：刚复刻出来的必须第一眼就看到 -------------------------
// 用户的原话（2026-10-03）：「带 custom 的都是我用复刻 Skill 复刻出来的，现在排序又在后面，
// 我得翻好几页看名称看得到」。这一组守的是这条需求的三条底线，每一条都对应一次真实的选择：
//   1. 顺序键是 **Skill 目录的 birthtime**，不是 mtime，也不是文件级时间；
//   2. 读不到就是读不到 —— 排在最后、并在界面上说出来，不许编一个日期；
//   3. 顺序**只由宿主算一次**，客户端只念出来（否则界面和宿主会各说各话）。
{
  const installedCore = await readFile(resolve(root, 'src/core/installed-view.mjs'), 'utf8')
  const cloneWriter = await readFile(resolve(root, 'src/storage/skill-clone-writer.mjs'), 'utf8')
  const hostCode = await readFile(resolve(root, 'src/dsh/host/index.js'), 'utf8')

  // ① 排序键是目录 birthtime。「加入本机」与「最后修改」是两个事实：文件被改写一次
  // mtime 就变了，而「它什么时候来到这台机器」不该跟着变。
  if (!cloneWriter.includes('const info = await stat(join(root, name))')) {
    throw new Error('加入时间只能从 Skill 目录上读：文件级的 birthtime 会被一次编辑改掉')
  }
  if (!cloneWriter.includes('info.isDirectory() && Number.isFinite(info.birthtimeMs) && info.birthtimeMs > 0')) {
    throw new Error('加入时间必须是 birthtime 且要挡住 0：不报 birthtime 的文件系统会给 0，那不是 1970 年')
  }
  const addedAtBlock = cloneWriter.slice(cloneWriter.indexOf('export async function skillAddedAtByName'))
  if (/mtimeMs|ctimeMs/.test(addedAtBlock)) {
    throw new Error('不许拿 mtime/ctime 冒充「加入本机」的时间：那是另一个事实，说出去就是假话')
  }
  // 名字来自 registry，但拼进路径之前必须再筛一次 —— `..` 会跑出根目录。
  if (!cloneWriter.includes('if (!isSkillName(name) || seen.has(name)) continue')) {
    throw new Error('拼路径之前必须用 isSkillName 筛名字：目录快照不是可信输入')
  }
  // 与复刻写入同一份候选根（rank 顺序一致），否则同一个名字在两个根里各有一份时顺序不定。
  for (const fragment of ["join(projectRoot, '.dsh', 'skills')", "join(projectRoot, '.agents', 'skills')", "join(dshHome, 'skills')", "join(agentsHome, 'skills')"]) {
    if (!cloneWriter.includes(fragment)) throw new Error(`候选根清单与复刻写入不一致：缺少 ${fragment}`)
  }

  // ② 规则只有一条、而且它有名字。客户端照着这个名字说话，不从看到的第一行倒推。
  if (!installedCore.includes("export const INSTALLED_ORDERING_RULE = 'added-desc-then-name'")) {
    throw new Error('排序规则必须有名字并导出：客户端与文档都要抄同一句，不能各写各的')
  }
  if (!installedCore.includes('function compareInstalledSkills(')) {
    throw new Error('排序必须只有一处：宿主排完客户端再排一次，两边迟早不一致')
  }
  for (const branch of ['if (leftAt !== null && rightAt === null) return -1', 'if (leftAt === null && rightAt !== null) return 1']) {
    if (!installedCore.includes(branch)) {
      throw new Error('有时间的必须排在读不到时间的前面 —— 这一条不许靠 A–Z 顺带满足')
    }
  }
  // 计数说的是整个目录，不是这次搜索结果：换一个搜索词不该改变「这台机器上有几个说得出来」。
  if (!installedCore.includes('const addedAtKnown = skills.filter(')) {
    throw new Error('「有几个读得到加入时间」必须按整个目录数，不能按搜索结果数')
  }
  if (installedCore.includes('addedAtKnown = matched')) {
    throw new Error('加入时间的计数不许跟着搜索词变：那是两个不同的数量')
  }
  for (const code of ["'added-at-unavailable'", "'added-at-partial'", "'lineage-unavailable'"]) {
    if (!installedCore.includes(code)) throw new Error(`缺少限制码 ${code}：读不到就要说出来`)
  }
  // 这个模块**不许**依赖 node 内建：客户端为了 `matchesInstalledQuery` 直接 require 它，
  // 一个 `node:crypto` 就会让整个浏览器包炸掉（§6.6 的核心白名单）。
  if (/^import\s/m.test(installedCore)) {
    throw new Error('installed-view.mjs 必须零依赖：客户端会 require 它')
  }

  // ③ 宿主接线：两处读盘都不抛错，读不到就交给 core 记成 limitations。
  if (!hostCode.includes('roots: await skillRootCandidates({ cwd })')) {
    throw new Error('/catalog 必须真的去读目录 birthtime：不接线的话排序永远是空的')
  }
  if (!hostCode.includes('lineageByName: await lineageByTargetName(),')) {
    throw new Error('/catalog 必须把血缘一起给出去：卡片上「复刻自 X」没有第二个来源')
  }
  if (!hostCode.includes("console.error('[dsh-skill-trace] lineage read failed', error)")) {
    throw new Error('血缘读不到要留痕并如实上报，不许静静当成「没复刻过」')
  }
  if (!hostCode.includes('{ sourceSkillName: source, createdAt: record.createdAt }')) {
    throw new Error('血缘投影只放行来源名与时间：整条记录（含指纹）不进已安装列表')
  }

  // ④ 客户端：只念不排、缺时间不编日期、没有 ordering 就不宣称顺序。
  const installedAt = clientCode.indexOf('function formatAddedAt(')
  const installedEnd = clientCode.indexOf('\n  function Workbench(', installedAt)
  if (installedAt < 0 || installedEnd < 0) throw new Error('找不到 v0.9.2 的已安装列表界面')
  const installedUi = clientCode.slice(installedAt, installedEnd)
  if (!installedUi.includes("'data-role': 'installed-order'")) {
    throw new Error('列表必须说出它按什么排的：顺序变了而界面不说，读者只会以为列表坏了')
  }
  if (!installedUi.includes("if (!ordering || typeof ordering !== 'object') return null")) {
    throw new Error('宿主给不出 ordering 时不许替它宣称顺序')
  }
  if (installedUi.includes('.sort(')) {
    throw new Error('客户端不许重排：排序只有一处（core 的 compareInstalledSkills）')
  }
  if (clientCode.includes('added-desc-then-name')) {
    throw new Error('排序规则的名字不许在客户端里写死：它跟着宿主下发的 ordering 走')
  }
  if (!installedUi.includes("formatAddedAt(skill.addedAt) ? h('span'")) {
    throw new Error('没有加入时间的卡片不许显示时间：编一个日期比不显示更坏')
  }
  if (!installedUi.includes('`复刻自 ${skill.lineage.sourceSkillName}`')) {
    throw new Error('有血缘的卡片必须说出它复刻自谁 —— 这是「我刚复刻的那个」最好认的特征')
  }
  // 2026-10-03（用户：「模型可调用、可用 /name 调用，这两个是不是重复？」）：不是重复 ——
  // DSH 的两个开关彼此独立，四种组合都合法 —— 但在这份目录上一个都不区分（实测 69 个全是
  // true/true），于是每张卡都重复同一句恒为真的话。改成**只在例外时说**：说例外，不说默认。
  if (!installedUi.includes('skill.invocation?.modelInvocable === false')) {
    throw new Error('调用方式只在例外时说：恒为真的标签在 69 张卡上重复 69 遍，不是信息')
  }
  if (!installedUi.includes('skill.invocation?.userInvocable === false')) {
    throw new Error('「不能用 /name 调用」也只在例外时说，理由同上')
  }
  if (installedUi.includes("localized('模型可调用'") || installedUi.includes("localized('可用 /name 调用'")) {
    throw new Error('默认成立的那两个标签不许再出现：那就是 69 张卡上 69 遍的同一句话')
  }
  if (!installedUi.includes("skill.provider && skill.provider !== 'filesystem'")) {
    throw new Error('provider 只在不是默认的 filesystem 时说：内部词重复 68 遍同样不是信息')
  }
  // 时间戳**只到日**（2026-10-03 用户：「我交互体验将来只需要有月日就行」），跨年才带年份。
  // 「今天 / 刚刚」是相对此刻的说法，同一份载荷在不同时刻会读出不同的字，渲染测试也就没法
  // 逐字断言。时:分同理不进界面：谁更新由**列表顺序**回答，卡片上的时:分只给出一闪而过的
  // 精确感，读不出任何可操作的东西。
  if (installedUi.includes('getHours') || installedUi.includes('getMinutes')) {
    throw new Error('加入时间只到日：时:分不进界面，代码里也不该再有时钟读数')
  }
  for (const relative of ['今天', '昨天', '刚刚', '几分钟前']) {
    if (installedUi.includes(relative)) {
      throw new Error(`加入时间不许写成「${relative}」：那是相对此刻的说法，载荷不同时刻读出不同的话`)
    }
  }

  console.log('INSTALLED_ORDERING_OK')
}

// --- v1.6「已安装列表的跨会话加载读数」-----------------------------------------------
// 用户原话（2026-12-17）：「skill 洞察能否记录到 这个 skill 使用次数与上次使用时间等数据吗？
// 因为有些 skill 我也很长时间不使用了！」这一组钉住四件事：
//   1. 读数是**本机收据**里 status === 'loaded' 的事件聚合 —— 与「本次 Skill」同一把尺子；
//   2. 客户端只念不现算，没有记录时说的是「本机无加载记录」；
//   3. 排序的默认仍是「按加入本机」，另给一个「按最近加载」的开关（排序，不是排行）；
//   4. 宿主接线的缓存会随收据写入而作废，不给旧答案。
{
  const core = await readFile(resolve(root, 'src/core/installed-view.mjs'), 'utf8')
  const hostCode = await readFile(resolve(root, 'src/dsh/host/index.js'), 'utf8')
  const clientCode = await readFile(resolve(root, 'src/dsh/client/client.js'), 'utf8')

  if (!core.includes('export function buildInstalledUsageIndex(receipts)')) {
    throw new Error('v1.6: installed-view must export buildInstalledUsageIndex')
  }
  if (!core.includes("trace?.status !== 'loaded'")) {
    throw new Error('v1.6: usage must count loaded events only — requested/unresolved are not loads')
  }
  if (!core.includes('trace?.resolvedAt ?? trace?.requestedAt')) {
    throw new Error('v1.6: last-loaded time must use the same timestamp rule as runCount')
  }
  const usageBlock = core.slice(
    core.indexOf('export function buildInstalledUsageIndex'),
    core.indexOf('export function projectInstalledSkill'),
  )
  if (usageBlock.includes('sessionId')) {
    throw new Error('v1.6: the usage index must not carry session ids into the projection')
  }
  if (!core.includes("INSTALLED_RECENT_ORDERING_RULE = 'recent-load-desc-then-added'")) {
    throw new Error('v1.6: recent-load ordering needs its own rule name')
  }
  if (!core.includes('function compareRecentlyLoadedSkills(')) {
    throw new Error('v1.6: recent-load order must be computed in core, not in the client')
  }
  if (!hostCode.includes('buildInstalledUsageIndex(listed.receipts).byName')) {
    throw new Error('v1.6: /catalog must aggregate the local receipt store into usage')
  }
  if (!hostCode.includes("url.searchParams.get('sort') === 'recent'")) {
    throw new Error('v1.6: /catalog must accept ?sort=recent')
  }
  if (!hostCode.includes('installedUsageCache = null')) {
    throw new Error('v1.6: the usage cache must be invalidated when a receipt is written')
  }
  if (!clientCode.includes('st-installed-card-usage') || !clientCode.includes('installedUsageText')) {
    throw new Error('v1.6: the installed card must render the host-provided usage reading')
  }
  if (!clientCode.includes('本机无加载记录')) {
    throw new Error('v1.6: a zero record must be worded 本机无加载记录, not as never used')
  }
  if (!clientCode.includes("'data-role': 'installed-sort-recent'")) {
    throw new Error('v1.6: the recent-load sort switch must exist')
  }
  if (!clientCode.includes('initialSort === \'recent\'')) {
    throw new Error('v1.6: the sort state must default to added (default behavior unchanged)')
  }
  console.log('INSTALLED_USAGE_OK')
}

// --- v1.3「Agent-native Skill Review」：把「只读审计」做成模型能正式调用的工具 -------------
// 用户的原话（2026-10-07）：「Agent 偶然用 bash + curl 打 localhost」不该是能力的样子。
// 这一组守四条底线，每条都对应一个具体的坏结局：
//   1. **只读**：不加载正文、不执行 scripts/、不改文件、也不新开路由（工具直接读核心层）；
//   2. **不静默截断**：渲染超预算就降级并如实报数 —— 内核的
//      `dsh-compaction-tool-result-pruner` 默认在 8192 字符处把中间换成
//      `[... tool result middle pruned ...]` 再写回会话，那才是真正的静默；
//   3. **隐私**：Packet 的禁止键从证据导出那份清单派生，且是**递归结构级**断言；
//   4. **指引与可见性同生共死**：description 与注册写在同一个定义里，模型看不到工具就看不到指引。
{
  const reviewCode = await readFile(resolve(root, 'src/core/skill-review.mjs'), 'utf8')
  const hostCode = await readFile(resolve(root, 'src/dsh/host/index.js'), 'utf8')
  const review = await import(pathToFileURL(resolve(root, 'src/core/skill-review.mjs')).href)

  // ① 只读：没有文件系统、没有网络、没有时钟与随机数（Packet 必须可重放）。
  for (const banned of ["require('node:", "import('node:", "'node:fs'", 'writeFile', 'readFileSync', 'fetch(', 'process.cwd', 'Math.random', 'Date.now', 'randomUUID']) {
    if (reviewCode.includes(banned)) {
      throw new Error(`审计模块里不许出现「${banned}」：它只投影既有事实，不读盘、不出网、不掷骰子`)
    }
  }
  if (hostCode.includes('/skill-trace/skill-review')) {
    throw new Error('这个能力不加路由：工具直接读核心层，宿主的路由数必须仍是 13 条')
  }

  // ② 预算：上限留在内核裁剪器（8192 字符）下面，降级是**说出来**的。
  if (review.SKILL_REVIEW_RENDER_LIMIT !== 6000) {
    throw new Error('渲染预算是 6000 码点：再高就会撞上内核那条静默裁剪器')
  }
  if (review.SKILL_REVIEW_RENDER_LIMIT >= 8192) {
    throw new Error('渲染预算必须留在内核裁剪阈值（8192 字符）以下，否则中途会被换成省略号')
  }
  const minimal = review.buildSkillReviewPacket({ skillName: 'probe' })
  const rendered = review.renderSkillReviewPacket(minimal)
  const renderedLength = Array.from(rendered.text).length
  if (renderedLength > review.SKILL_REVIEW_RENDER_LIMIT) {
    throw new Error(`渲染文字必须放得进预算（现在 ${renderedLength} 码点）`)
  }
  if (rendered.length !== renderedLength) {
    throw new Error('render.length 必须是这段文字的码点数，不是 UTF-16 长度')
  }
  const tight = review.renderSkillReviewPacket(minimal, { limit: 400 })
  if (Array.from(tight.text).length > 400) {
    throw new Error('降级是为了让它放得下：预算内的文字不许超预算')
  }
  if (!tight.text.includes('已去掉')) {
    throw new Error('裁掉了多少必须说出来 —— 静默截断正是这一条要挡的事')
  }
  if (!tight.text.includes('仍然完整地留在 Packet 里')) {
    throw new Error('要说清「文字省了、Packet 里的条目一条没少」，否则模型会以为事实也没了')
  }

  // ③ 隐私：禁止键**递归**断言（只查顶层会漏掉嵌套数组里的同一个字段）+ 无绝对路径。
  if (!reviewCode.includes('...EVIDENCE_EXPORT_FORBIDDEN_KEYS')) {
    throw new Error('禁止键必须从证据导出的那份清单派生：各写一份就会各漏一个字段')
  }
  for (const key of ['sessionId', 'eventId', 'args', 'result', 'chainOfThought']) {
    if (!review.SKILL_REVIEW_FORBIDDEN_KEYS.includes(key)) {
      throw new Error(`禁止键清单里必须有「${key}」：Packet 会进模型上下文`)
    }
  }
  const hits = []
  const walk = (value, path) => {
    if (Array.isArray(value)) {
      value.forEach((item, index) => walk(item, `${path}[${index}]`))
      return
    }
    if (value && typeof value === 'object') {
      for (const [key, child] of Object.entries(value)) {
        if (review.SKILL_REVIEW_FORBIDDEN_KEYS.includes(key)) hits.push(`${path}.${key}`)
        walk(child, `${path}.${key}`)
      }
      return
    }
    if (typeof value === 'string' && /\/(?:Users|home|tmp|var|private)\//.test(value)) hits.push(`${path} 是绝对路径`)
  }
  const packets = [minimal, review.buildSkillReviewPacket({ ok: false, skillName: 'probe', reason: 'unknown-skill' })]
  packets.forEach((packet, index) => walk(packet, `packet[${index}]`))
  if (hits.length) throw new Error(`Packet 里不许有禁止键或绝对路径：${hits.join('、')}`)

  // ④ 指引与注册同生共死：模型看不到工具就不会看到指引，两处必须一起在、一起走。
  for (const needle of [
    "ctx.inject(['tools']",
    'toolCtx.tools.register(skillReviewTool)',
    'name: SKILL_REVIEW_TOOL_NAME',
    'description: SKILL_REVIEW_GUIDANCE',
    'schema: SKILL_REVIEW_PACKET_SCHEMA',
    "kind: 'read'",
  ]) {
    if (!hostCode.includes(needle)) {
      throw new Error(`skill_review 工具的注册缺了「${needle}」：指引与工具必须同生共死`)
    }
  }
  for (const needle of [
    'Read-only audit',
    'does not load, run or modify the skill',
    'no rating, no ranking, no benchmark',
    'wait for the user to confirm',
  ]) {
    if (!review.SKILL_REVIEW_GUIDANCE.includes(needle)) {
      throw new Error(`工具指引必须写清「${needle}」：模型对这次调用的理解全在这段话里`)
    }
  }
  // 因果词只挡**断言式**写法（`导致` / `proves` / `causes`）。`证明` / `一定` / `有效`
  // 出现在沿用的封闭词表里，而且都在否定句中（「不能单独证明」「不一定」），不是断言。
  for (const banned of ['导致', 'proves', 'causes']) {
    if (reviewCode.includes(banned)) throw new Error(`审计模块里不许出现因果断言「${banned}」`)
    if (rendered.text.includes(banned)) throw new Error(`渲染文字里不许出现因果断言「${banned}」`)
    if (review.SKILL_REVIEW_SECTION.includes(banned)) {
      throw new Error(`指引节里不许出现因果断言「${banned}」`)
    }
  }
  if (!rendered.text.includes('加载 ≠ 使用')) {
    throw new Error('渲染必须把「加载 ≠ 使用」这条不等式原样说出来')
  }

  // ⑤ 第二引导通道（任务书 §8 的备选）：真机上「建完 / 改完 Skill 的新会话」三次都没有主动提议
  //    审查，所以除了 tool description 还挂了一节 systemPrompt 提醒。那一节**只在工具可见时
  //    渲染** —— 否则 `ctx.tools.restrict` / 子 agent `toolFilter` 把工具挡掉之后，模型还会继续
  //    被提醒去用一个它没有的工具，指引与能力就分家了。
  for (const needle of [
    'SKILL_REVIEW_SECTION',
    "name: 'context:skill-review'",
    "getSectionOrder('TOOL_SESSION_QUERY')",
    'agent.ctx.tools.get(SKILL_REVIEW_TOOL_NAME, agent) === undefined',
    "webCtx.on('agent/created'",
    "webCtx.on('agent/disposed'",
  ]) {
    if (!hostCode.includes(needle)) {
      throw new Error(`skill_review 的第二引导通道缺了「${needle}」：指引节必须与工具可见性同生共死`)
    }
  }
  for (const needle of [
    'offer the user',
    'wait for their confirmation',
    'read-only',
    'not the `skill` tool',
  ]) {
    if (!review.SKILL_REVIEW_SECTION.includes(needle)) {
      throw new Error(`指引节必须写清「${needle}」：这一段是主动提议审查的主要来源`)
    }
  }
  if (Array.from(review.SKILL_REVIEW_SECTION).length > 600) {
    throw new Error('指引节太长：它常驻每个会话的 system prompt，只能是一条极短的提醒')
  }

  console.log('SKILL_REVIEW_TOOL_OK')
}

// --- V1.4「Skill 触发评测」：只观察，不跑、不判、不聚合 -------------------------------
//
// 这一版最容易出的错不是「少画了一张卡」，而是**越权**：替用户跑测试、替模型判定
// 「应该触发」、或者把「没读到」说成「没触发」。所以下面钉的每一条都是**边界**，
// 其中两条是反向的：宿主不许接收浏览器提交的观察结论，客户端也不许提交它。
{
  const triggerCore = await readFile(resolve(root, 'src/core/skill-trigger-evaluation.mjs'), 'utf8')
  const triggerStore = await readFile(resolve(root, 'src/storage/trigger-evaluation-store.mjs'), 'utf8')
  // 注释不是代码：反向断言（「宿主不许读 payload.observation」）必须看不见注释里的举例，
  // 否则一句解释性的注释就能让它红，而真正读字段的那行照样绿。
  const stripComments = (source) => source.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '')
  const hostCode = stripComments(host)

  // 1. 纯函数层必须真的是纯的：零 import（客户端要 require 它），且不自己哈希、不读时间、不掷骰子。
  for (const forbidden of ["from '", 'require(', 'createHash', 'Date.now', 'Math.random', 'randomUUID', 'readFile']) {
    if (triggerCore.includes(forbidden)) {
      throw new Error(`触发评测的纯函数层不许出现「${forbidden}」：哈希与 I/O 都归宿主层`)
    }
  }

  // 2. 身份：独立的域，且**不含** Skill 指纹 —— 否则改完 description 就再也复测不了同一组用例。
  if (!triggerCore.includes("export const TRIGGER_CASE_HASH_DOMAIN = 'dsh-skill-trigger-case'")) {
    throw new Error('触发用例的身份必须有自己的哈希域（dsh-skill-trigger-case）')
  }
  const hashInputBody = triggerCore.slice(
    triggerCore.indexOf('export function triggerCaseHashInput'),
    triggerCore.indexOf('export function buildTriggerCase'),
  )
  if (/Fingerprint|fingerprint/.test(hashInputBody)) {
    throw new Error('触发用例的哈希输入里不许出现指纹：改完 description 必须还能复测同一组用例')
  }
  if (!hashInputBody.includes('expected:') || !hashInputBody.includes('prompt:')) {
    throw new Error('触发用例的身份必须由期望行为与提示词共同决定')
  }

  // 3. 三态与词表：封闭、且不许把「没读到」说成「没触发」。
  for (const needle of [
    "export const TRIGGER_OBSERVATION_IDS = ['loaded', 'not-observed', 'unknown']",
    "export const TRIGGER_OUTCOME_IDS = [",
    'export const TRIGGER_LIMITATION_LABELS = {',
    'export const TRIGGER_FIXED_SENTENCES = [',
    'export const TRIGGER_FORBIDDEN_WORDS = [',
    'export function triggerObservationOf',
    'export function triggerCoverageOf',
    'export function triggerOutcomeOf',
    'export function normalizeTriggerRun',
    'export function triggerEvidenceHashInput',
    'export function compareTriggerRuns',
  ]) {
    if (!triggerCore.includes(needle)) throw new Error(`V1.4 纯函数层缺少「${needle}」`)
  }
  // 显式调用永远不算自然触发（`FR-TRIG-012` 的第①条）。
  if (!triggerCore.includes("if (invocationType === 'user-explicit') return 'inconclusive'")) {
    throw new Error('显式 /name 调用必须降级成 inconclusive：它测的不是自动触发边界')
  }
  // 覆盖判定必须看得到读取层的每一个读数 —— 少看一个，「读不全」就会被当成「读全了」。
  const coverageFn = triggerCore.slice(triggerCore.indexOf('export function triggerCoverageOf'), triggerCore.indexOf('export function triggerOutcomeOf'))
  for (const needle of ['unreadable', 'oversized', 'frameLimitHit', 'framesSkipped', 'linesSkipped', 'tornTail', 'bytes']) {
    if (!coverageFn.includes(needle)) throw new Error(`覆盖判定必须读「${needle}」：否则读不全会被当成读全了`)
  }
  // 不聚合：这一层不许产出任何汇总口径的字段名。
  for (const banned of ['passRate', 'ranking', 'trend', 'variance']) {
    if (triggerCore.includes(`${banned}:`)) throw new Error(`触发评测不许产出聚合口径「${banned}」`)
  }

  // 4. 读取层必须如实报读数（V1.4 新增，改之前这些是全静默跳过的）。
  for (const needle of ['framesSkipped', 'frameLimitHit', 'linesSkipped', 'tornTail', 'oversized', 'unreadable', 'read:']) {
    if (!sessionLog.includes(needle)) throw new Error(`会话日志读取层必须报告「${needle}」：缺了它，读不全与没写过就分不开`)
  }

  // 5. 落盘：与 V1.0 的两套目录分开；禁字段清单**沿用同一份**；认不出的词表值拒收。
  if (!triggerStore.includes("'trigger-suites'") || !triggerStore.includes("'trigger-runs'")) {
    throw new Error('触发用例与观察必须落在 trigger-suites / trigger-runs 两个独立目录里')
  }
  if (!triggerStore.includes('EVALUATION_FORBIDDEN_FIELDS')) {
    throw new Error('禁字段清单必须沿用 evaluation-store 那一份：抄一份迟早会有一边过期')
  }
  for (const needle of ['unknown-limitation:', 'invalid-observation', 'invalid-invocation-type', 'invalid-coverage', 'invalid-fresh-session', '0o700', '0o600']) {
    if (!triggerStore.includes(needle)) throw new Error(`触发落盘层缺少「${needle}」`)
  }

  // 6. 宿主：五个动作都挂在**同一条**既有路由上，且事实只从收据与日志来。
  for (const action of ['trigger-case-save', 'trigger-case-list', 'trigger-case-read', 'trigger-case-delete', 'trigger-run-capture']) {
    if (!hostCode.includes(`'${action}'`)) throw new Error(`宿主的评测路由缺少动作「${action}」`)
  }
  for (const needle of ['triggerObservationOf(', 'triggerCoverageOf(sessionRead)', 'readSessionEvents(targetSessionId)', 'triggerEvidenceHashInput(']) {
    if (!hostCode.includes(needle)) throw new Error(`宿主的触发捕获没有从会话事实里取数：缺「${needle}」`)
  }
  // 反向：宿主**不许**读浏览器提交的观察结论。请求体里写 `observation: 'loaded'` 必须毫无作用。
  if (hostCode.includes('payload.observation') || hostCode.includes('payload.invocationType') || hostCode.includes('payload.coverage')) {
    throw new Error('宿主不许接收浏览器提交的观察结论：观察状态只能由收据与日志推出来')
  }

  // 7. 客户端：两个模式接在同一个模块上；文案取自纯函数层；且**不许**提交它推不出的结论。
  for (const needle of ['function SkillTriggerBoundary', 'TRIGGER_OBSERVATION_LABELS', 'TRIGGER_FIXED_SENTENCES', 'TRIGGER_LIMITATION_LABELS', 'compareTriggerRuns(']) {
    if (!client.includes(needle)) throw new Error(`客户端触发边界缺少「${needle}」`)
  }
  const captureAt = client.indexOf("evalPost('trigger-run-capture'")
  if (captureAt < 0) throw new Error('客户端必须提交 trigger-run-capture')
  const captureBody = client.slice(captureAt, captureAt + 420)
  for (const forbidden of ['observation:', 'invocationType:', 'coverage:', 'outcome:']) {
    if (captureBody.includes(forbidden)) {
      throw new Error(`客户端不许提交「${forbidden}」——那是宿主从收据里推出来的，浏览器说了不算（§8.10）`)
    }
  }
  if (!captureBody.includes('freshSession')) {
    throw new Error('客户端必须显式提交「这是新会话」这句用户声明')
  }
  // 四句固定说明句只许有一个来源：纯函数层。客户端自己再抄一遍就是两个来源。
  for (const sentence of (await import(new URL('../src/core/skill-trigger-evaluation.mjs', import.meta.url))).TRIGGER_FIXED_SENTENCES) {
    if (client.includes(`'${sentence}'`) || client.includes(`"${sentence}"`)) {
      throw new Error(`固定说明句「${sentence}」必须从纯函数层取，不许在客户端再写一份`)
    }
  }
  // 这一版不许新增页面 / 模块：触发边界只能挂在既有的 `evaluation` 那一维里。
  if (!client.includes("evaluationMode === 'trigger' ? triggerBoundary : skillEvaluation")) {
    throw new Error('触发边界必须挂在既有的 Skill 评测模块里，不许另起一个详情模块')
  }

  console.log('SKILL_TRIGGER_EVALUATION_OK')
}

// --- 有断言的 marker 才算数 --------------------------------------------------------
// 这条守卫守的是**上面每一条 marker 自己**。
//
// 实测事故（`FIVE_LAYER_MODEL_OK`，v0.7 知识库治理时才发现）：它和
// `FINGERPRINT_RESERVED_OK` 两句一直印在输出里，而它们之前没有任何断言 —— 输出说
// "这条契约成立"，其实没有人检查过。前者的模块（`src/core/runtime-layout.mjs`、
// `src/dsh/client/runtime-flow.js`、`test/phase8-five-layer-model.test.mjs`）在 v0.6 删掉
// 运行图谱画布时一起删了，marker 却留了下来 —— 正是本文件上面自己写下的那个反模式。
// 所以这次不是补断言，而是**删掉 marker**：它守的界面已经不存在了。
//
// 规则：每个 marker 所在的那一段里必须出现过抛错。段的边界是**顶格的 `}`**，
// 因此连续印出的那十四个 marker 共用一段，只要该段有过断言就全部算数。
{
  const lines = (await readFile(resolve(root, 'scripts/verify-project.mjs'), 'utf8')).split('\n')
  const backed = []
  const bare = []
  let threwSinceBoundary = false

  for (const line of lines) {
    const trimmed = line.trim()
    if (trimmed.startsWith('//') || trimmed.startsWith('*') || trimmed.startsWith('/*')) continue
    if (line === '}') threwSinceBoundary = false
    else if (trimmed.includes('throw new Error')) threwSinceBoundary = true
    const marker = /^console\.log\('([A-Z_]+_OK)'\)$/.exec(trimmed)
    if (!marker) continue
    if (threwSinceBoundary) backed.push(marker[1])
    else bare.push(marker[1])
  }

  if (bare.length) {
    throw new Error(
      `这些 marker 前面没有任何断言，输出会声称契约成立而其实没人检查过：${bare.join(', ')}`
      + ' —— 补上断言，或者在同一次改动里删掉 marker。',
    )
  }
  // 反方向也要成立：如果这条守卫自己不再扫到任何 marker，它就变成了一个永远为真的空循环。
  if (backed.length < 15) {
    throw new Error(`只扫到 ${backed.length} 条带断言的 marker，怀疑本守卫已经扫不到东西了`)
  }

  console.log('GUARD_MARKERS_ARE_BACKED_OK')
}
