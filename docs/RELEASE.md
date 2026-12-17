# 发布清单

> 这份文件是**可执行的**，不是说明性文档。发布会话按顺序照做即可。
> 每条都写清了「为什么」——凡是出过事故的步骤，都有一次真实的代价在后面。

**已发布版本：`1.6.0`（V1.5「Surface Refresh」+ V1.6「已安装列表的跨会话加载读数」，2026-12-18 发布）** —— V1.5 只换表现层（`design.md` v3.0/v5.0：六档字号、三档圆角、去掉 1px 描边卡片、详情右列「一张面 + 五个节」、两个列表页行式 + 图标砖、窄栏单列 + 导航横条），V1.6 给已安装列表加跨会话加载读数（`FR-SKL-016`：`usage:{loadCount,lastLoadedAt}`、`/skill-trace/catalog?sort=recent`，默认排序不变）。**不新增路由 / 页面 / 依赖**。逐条见 `CHANGELOG.md` 的 `## 1.6.0`。

**上一版 `1.4.0`（V1.4「Skill Trigger Evaluation」，2026-10-12 发布）** —— 见 `CHANGELOG.md` 的 `## 1.4.0` 与 §6.0.1。

**`1.3.0`（V1.3「Agent-native Skill Review」）已于 2026-10-11 发布到 GitHub Release 与 npm**（结果见 §6.0.2）。**`1.2.0`（V1.2「Skill 证据模型（Skill Evidence Model）+ Skill 框架重构」）已于 2026-10-07 发布到 GitHub Release 与 npm**（结果见 §6.0.3）。它是**客户端 + 一个新 core 模块**的改动（新增 `src/core/skill-evidence.mjs` 909 行与详情页第 9 个模块「Skill 证据」，另把「Skill 框架」维与其余详情模块重组成区域卡），宿主 `src/dsh/host/index.js` 一字未改、路由仍是 13 条；但 `src/core/*` 改了，验收时按 `AGENTS.md` §6.2 重启过 DSH。**`0.10.0`（V0.10.0「Skill 实例验收」）已于 2026-10-05 发布到 GitHub Release 与 npm**（结果见 §6.0.6）。**`1.1.0`（V1.1「详情级导航 + Agent Skills 开放标准」）已于 2026-10-06 发布到 GitHub Release 与 npm**（结果见 §6.0.4）。它是**客户端半边**改动（详情页导航 + `standard` Profile 与 4 条规则），宿主 `src/dsh/host/index.js` 一字未改、路由仍是 13 条；但 `src/core/*` 改了，验收时按 `AGENTS.md` §6.2 重启过 DSH。上一版 **`1.0.0`**（V1.0「Skill Evaluation」，`spec/PRD.md` §5.13 的 `FR-EVAL-*`）已于 2026-10-05 发布（发布提交 `3cca1ae`、CI run `37335200103`）。它是宿主半边改动（第 13 条路由 + `src/core/run-conditions.mjs` + `src/storage/evaluation-store.mjs`），验收时按 `AGENTS.md` §6.2 重启过 DSH。`0.10.0` 的六处口径（`package.json`、`README.md`、`CHANGELOG.md`、`spec/PRD.md`、`spec/SDD.md` 与 `AGENTS.md` §1）描述的是**发布提交那一刻**的事实，不是今天的工作树。发布提交之后工作区必须干净——这条要求不是洁癖，见 §0；发布资产必须版本一致——`RELEASE_ASSETS_IN_SYNC_OK` 会钉住 README 的版本声明与安装示例锚点。

> **`0.10.0` 的发布扫描（2026-10-05）**：`package.json` / `README.md` / `CHANGELOG.md` / `spec/PRD.md` /
> `spec/SDD.md` / `AGENTS.md` §1 六处都已改成 `0.10.0` 口径；本文件、`docs/ARCHITECTURE.md` 与 `design.md`
> 里的实测数字（客户端 3625 行 / bundle 189256 字节 / 测试 590 项 / 守卫 29 组 / 宿主 12 条路由）与
> `wc -l`、`wc -c`、`npm test`、`npm run verify` 的实跑结果一致。
> 下面 §6.0.7 表里的 3448 行 / 170324 字节 / 561 项 / 28 组是 `0.9.2` **发布当时**的实测值，只作历史参照。

> **`1.1.0` 的发布扫描（2026-10-06）**：`package.json` / `README.md` / `CHANGELOG.md` / `spec/PRD.md` / `spec/SDD.md` / `AGENTS.md` §1 六处都已改成 `1.1.0` 发布口径；`docs/ARCHITECTURE.md` 的 `## V1.1` 段与 `design.md` 的实现入口行也去掉了「工作树」括注；实测数字（测试 643 项 / 守卫 31 组 / 客户端 4495 行 / bundle 234965 字节 / core 32 个模块 11945 行 / `src/storage/` 7 个 1411 行 / 宿主 1844 行 13 条路由一字未改）与 `wc -l`、`wc -c`、`npm test`、`npm run verify` 的实跑结果一致。

> **`1.2.0` 的发布扫描（2026-10-07）**：八处都已改成 `1.2.0` 发布口径 —— `package.json` / `README.md` / `CHANGELOG.md` / `spec/PRD.md` / `spec/SDD.md` / `AGENTS.md` §1，以及没有守卫盯着的 `docs/ARCHITECTURE.md` 版本口径段与 `design.md` 的实现入口行；实测数字（测试 662 项 / 守卫 38 组 / 客户端 5400 行 / bundle 293246 字节（source hash `9ec62e37d7dbfa2e`）/ core 33 个模块 12854 行 / `src/storage/` 7 个 1411 行 / 宿主 1844 行 13 条路由一字未改）与 `wc -l`、`wc -c`、`npm test`、`npm run verify` 的实跑结果一致；README 里那句「14 条路由」的陈旧数字也一并改成 13 条。

> **`1.3.0` 的发布扫描（2026-10-11）**：八处都已改成 `1.3.0` 发布口径 —— `package.json` / `README.md` / `CHANGELOG.md` / `spec/PRD.md` / `spec/SDD.md` / `AGENTS.md` §1，以及没有守卫盯着的 `docs/ARCHITECTURE.md` 版本口径段（`## V1.3` 标题与 Release numbers）与 `design.md` 的实现入口行；实测数字（测试 690 项 / 守卫 39 组 / 客户端 5400 行（本版一字未改）/ bundle 293246 字节（source hash `9ec62e37d7dbfa2e`）/ core 34 个模块 13973 行 / `src/storage/` 7 个 1411 行 / 宿主 2002 行 13 条路由）与 `wc -l`、`wc -c`、`npm test`、`npm run verify` 的实跑结果一致；另用发布档案（`--config`，8 个版本锚点）跑了一次版本一致性 —— **8/8 查到且一致**。

> **`1.4.0` 的发布扫描（2026-10-12）**：八处都已改成 `1.4.0` 发布口径 —— `package.json` / `README.md`（含删掉「工作版本」那段）/ `CHANGELOG.md` / `spec/PRD.md`（`（工作版 1.4.0）`→`（当前版 1.4.0）`）/ `spec/SDD.md`（`> **工作版本**`→`> **当前版本**`）/ `AGENTS.md` §1，以及没有守卫盯着的 `docs/ARCHITECTURE.md` 版本口径段（`## V1.4` 标题与开头那句）与 `design.md` 的实现入口行；实测数字（测试 740 项 / 守卫 40 组 / 客户端 5906 行 / bundle 325620 字节（source hash `c272c34814bced72`）/ core 35 个模块 14634 行 / `src/storage/` 8 个 1704 行 / 宿主 2135 行 13 条路由 / 客户端 `require` 11 支）与 `wc -l`、`wc -c`、`npm test`、`npm run verify` 的实跑结果一致；用发布档案（8 个版本锚点）跑了一次版本一致性 —— **8/8 查到且一致**。

> **`1.6.0` 的发布扫描（2026-12-18）**：八处都已改成 `1.6.0` 发布口径 —— `package.json` / `README.md`（安装示例锚 `v1.6.0`、`当前公开版为 \`1.6.0\``、版本史新增 `1.6.0`）/ `CHANGELOG.md`（`## 1.6.0 — 2026-12-18 · 界面重做（Surface Refresh）+ 已安装列表的加载读数`，补了 V1.5 的 `### A` 与 `### C` / `### D`）/ `spec/PRD.md`（`（当前版 1.6.0）`）/ `spec/SDD.md`（`> **当前版本**：dsh-skill-trace@1.6.0`＋新增 `D20`）/ `AGENTS.md` §1，以及没有守卫盯着的 `docs/ARCHITECTURE.md`（新增 `## V1.5` / `## V1.6` 与 Release numbers）与 `design.md` 的实现入口行；实测数字（测试 747 / 守卫 41 组 / 客户端 5028 行 / bundle 313823 字节 / 宿主 2164 行 / 13 条路由）与 `npm test`、`npm run verify`、`wc -l`、`wc -c` 的实跑结果一致。

**这一版为什么是 minor：** `0.9.2` 加了一条宿主路由（`POST /skill-trace/modify`，11 → 12 条）、三个 core 模块（`src/core/skill-validation.mjs` / `src/core/skill-modification.mjs` / `src/core/skill-profiles.mjs`）与一个 storage 模块（`src/storage/modification-snapshot-store.mjs`），并加了两块界面（详情页「Skill 验收」卡与「本次修改对比」），按语义是 minor。已安装列表排序（规则名 `added-desc-then-name`）只是同一条读取路径上的呈现规则，patch 级，搭同一班车。npm 包名 `dsh-skill-trace`、`/skill-trace/*` 路由、`[data-plugin="dsh-skill-trace"]` 与存储结构**一个字都没改**，因此**不需要 npm 迁移**。**验证点：客户端 2735 → 3448 行、宿主 1292 → 1625 行、bundle 142672 → 170324 字节、测试 474 → 561、守卫 25 → 28 组、宿主路由 11 → 12 条。**

---

## 本次发布的起点（`1.6.0` 发布前实测 2026-12-18）

| 项 | 值 |
|---|---|
| 分支 | `feat/v1.5-surface-refresh`（14 个提交领先 `main`，**`main` 是它的祖先**，可 fast-forward 进 `main` 再发布） |
| 本地 `HEAD` | `3055ab6 docs(agents): §1 标注未发布工作树口径（5028 行 / 747 测试 / 41 组）`；`package.json` 那时还是 `1.4.0`，**本次发布把它对齐到 `1.6.0`** |
| `origin/main` | `d4854bc docs: 回填 v1.4.0 发布实录（§6.0），§6.0.x 逐级下移并同步引用`（与 `main` 一致） |
| 远端最新 tag | `v1.4.0`（打在 `088b3b9` 上；本次要打 `v1.6.0`） |
| npm | `beta` 与 `latest` **都指向 `1.4.0`**（`npm view dsh-skill-trace dist-tags`；本次发完要变成 `1.6.0`） |
| 工作区 | 发布前的未提交改动：`package.json`（1.4.0 → 1.6.0）、`scripts/build-client.mjs`（`prepack` 进度日志改走 stderr，台账 B32）＋ 八处文档（`README.md` / `CHANGELOG.md` / `spec/PRD.md` / `spec/SDD.md` / `AGENTS.md` / `design.md` / `docs/ARCHITECTURE.md` / `docs/RELEASE.md`）；`feat/v1.5-surface-refresh` 的 14 个提交本身不含版本号改动 |
| 未跟踪 | `00_立项.md` 与 `进展.md` 是工作区的项目管理文件，**不进仓库、也不进 tarball**（`package.json` 的 `files` 只有 `src` / `cordis.patch.yml` / `README.md` / `package.json` / `dist`）——`git add` 时**不要 `-A`** |

**当前实测（2026-12-18；接手下一次发布前先读这一段）**：**V1.5「Surface Refresh」+ V1.6「已安装列表的跨会话加载读数」已交付、待发布**（开发进展见 `进展.md`，界面走查清单 `01_重构方案/v1.5-真机验收清单.md`）。V1.5 只换表现层（`design.md` v3.0/v5.0：六档字号、三档圆角、去掉 1px 描边卡片；客户端 5906 → 5028 行、CSS 891 → 670 行）；V1.6 给已安装列表加跨会话加载读数（`FR-SKL-016`：`usage:{loadCount,lastLoadedAt}`、`?sort=recent`、`INSTALLED_RECENT_ORDERING_RULE`）。**门槛实测**：`npm test` **747 项全绿** · `npm run verify` **41 组 OK**（第 41 组 `INSTALLED_USAGE_OK`）· `dist/client.js` **313823 字节**（source hash `897c885683949b96`）· 客户端 `src/dsh/client/client.js` **5028 行** / `require` 11 支 · 宿主 `src/dsh/host/index.js` **2164 行 / 13 条路由**（V1.6 给既有 `/skill-trace/catalog` 加 `?sort=recent` 与 `usage`，**路由一字未增**）· `src/core/` **35 个模块 14723 行** · `src/storage/` **8 个 1704 行**（未变）· `dependencies` 为空。**V1.6 改了宿主半边 —— 必须重启 DSH** 才能看到 `usage` 读数。

**版本号：`1.6.0` 由用户定（2026-12-18）**（`AGENTS.md` §2 的规矩；前几版的号也都是用户定的）。本次发版把八处状态文字从 `1.4.0` 改成 `1.6.0`，并把 CHANGELOG 顶部从 `## Unreleased — 2026-12-17 · …（v1.6，未发布）` 换成 `## 1.6.0 — 2026-12-18 · 界面重做（Surface Refresh）+ 已安装列表的加载读数`（补了 V1.5 的 `### A` 段与 `### C` / `### D`）。**再下一次的版本号等用户给，不要自己开。**
---

## 0. 前置检查（在仓库根目录）

```bash
cd "$(git rev-parse --show-toplevel)"   # 仓库根（本仓库根就是插件包根）
git status --porcelain          # 必须为空
node scripts/build-client.mjs   # 重建 dist（prepack 也会跑，但这里先跑一次让 diff 可见）
node --test 2>&1 | tail -8      # 必须 0 fail
node scripts/verify-project.mjs # 必须全部 OK，尤其是 RELEASE_ASSETS_IN_SYNC_OK
```

**`git status --porcelain` 为空不是洁癖。** `package.json` 的 `files` 里有 `src`，所以**本地 `npm publish`
打的是工作区现状**——任何未跟踪或被改动的 `src/**` 都会被装进 tarball。2026-10-02 实测：工作区里多出两个
未跟踪的新模块时，`npm pack --dry-run --ignore-scripts` 从 40 个文件 / 391.7 kB 变成 **42 个 / 406.2 kB**。
发布前用同一条命令对一眼 `total files` 与 `package size`（`--ignore-scripts` 是为了不触发 `prepack` 重建
`dist/`），或者干脆只从干净的 checkout 发布——CI 那条路（§5.2）看得见的只有已提交的内容。

`RELEASE_ASSETS_IN_SYNC_OK` 会钉住两处**会被人照抄**的内容：README 的「当前公开版为 `x`」（旧措辞
「当前公开预发布版为」也接受）必须等于 `package.json` 的 version，README 的 `github:` 安装示例必须
`#v<version>` 锚定。这条规则来自一次真实漂移——`package.json` 已到 `beta.52`，README 还写着 `beta.3`，
**落后 49 个版本**。注意 npm 安装示例**不在**这条守卫里：`0.5.0` 与 `0.6.0` 都没有发布到 npm，那一行锚定的是 npm 上
真实存在的版本（`0.4.0-beta.66`）。

---

## 1. 版本一致性（版本号必须逐字相同的五处）

| 文件 | 位置 |
|---|---|
| `package.json` | `"version"` |
| `README.md` | 「当前公开版为 \`x\`」 + `github:` 安装示例（锚定 `#vx`）+ npm 安装示例（锚定 npm 上真实存在的版本）+ 「完整历史见 CHANGELOG……（当前已到 \`x\`）」 |
| `CHANGELOG.md` | 版本标题「## x — YYYY-MM-DD · 一句话主题」，并在正文写明测试数量变化 |
| `spec/PRD.md` | 头部版本号 + 正文里写死的测试数 / 客户端行数 / bundle 字节 |
| `spec/SDD.md` | 头部版本号 + §模块清单的行数表（`wc -l` 重跑，行数变了就要改） |

改完重跑第 0 步的 `verify`。**README 是发布资产，不是随手笔记。**

> 后两处是 2026-10-02 加进来的：`spec/` 收拢了当前版 PRD 与 SDD，而它们把版本号和几项实测数字**写死在正文里**。
> `RELEASE_ASSETS_IN_SYNC_OK` 管不到它们——那条守卫只看 `README.md`。漏改的症状是「规格文档说 0.7.0、包说 0.8.0」。

> **这张表和 `AGENTS.md` §9.1 的「八处」不是同一张表，别对着数。** 这里列的是**发布资产里版本字符串必须逐字相同**的文件（发布前用）；§9.1 列的是**发版后需要顺手更新的状态类文字**（发布后用），因此多出 `AGENTS.md` §1 自己的版本行、`docs/RELEASE.md` 的「本次发布的起点」表、`docs/ARCHITECTURE.md` 与 `design.md` 的版本口径段，以及发布后要回填并逐级下移的 `docs/RELEASE.md` §6.0 实录。
>
> 两张表**互相补位**：`AGENTS.md` §1 的版本号也必须等于 `package.json`，而它不在这五个「发布资产」里；`docs/ARCHITECTURE.md` 与 `design.md` 的版本口径段更是没有任何守卫盯着。所以**发布前请配合 §9.1 第 1、7 条一起看**，别只照本表改。

---

## 2. 提交 + 打 tag

```bash
git add -A
git commit -m "release: v1.6.0 — 界面重做（Surface Refresh）+ 已安装列表的加载读数"
git tag -a v1.6.0 -m "v1.6.0"
```

tag 名必须与 `package.json` 的版本**逐字相同**（带 `v` 前缀，因为 README 的安装示例用的是 `#v…`）。

---

## 3. 推送

```bash
git push origin main
git push origin v1.6.0
```

推送失败过两次：`fatal: unable to access '…': Error in the HTTP2 framing layer`，以及
`Empty reply from server` / `Failed to connect to github.com port 443 after 75001 ms`。当时可用的做法是
降级协议并指定**实测可达**的 GitHub 地址——**可达 IP 会变，推之前先探一次**：

```bash
curl -s -o /dev/null -w "%{http_code} %{time_total}\n" --max-time 8 --resolve github.com:443:140.82.113.4 https://github.com/
git -c http.version=HTTP/1.1 -c http.curloptResolve=github.com:443:20.27.177.113 push origin main
git -c http.version=HTTP/1.1 -c http.curloptResolve=github.com:443:20.27.177.113 push origin v1.6.0
```

`2026-10-02` 实测：`140.82.121.4` 与 `140.82.112.3` 都超时（8.0s / `000`），
`140.82.113.4`（1.88s / `200`）与 `20.27.177.113`（0.79s / `200`）可用；`2026-10-03` 实测只剩
`20.27.177.113` 可用（1.37s / `200`），其余三个都超时（8.0s / `000`）——**同一天里可达的地址会换人**。

推完必须回读核对：`git rev-parse origin/main` 与 `git ls-remote origin refs/tags/v1.6.0`。
`git ls-remote` **也要带同样的两个 `-c`**（HTTP/2 那条路同样会被打断）。

**`2026-10-07` 实测（V1.2 发版）：上面那套「指定可达 IP」整条失效。** `github.com` 解析到 `20.205.243.166`，
`443` 对它以及五个已知地址（`20.27.177.113` / `140.82.113.4` / `140.82.112.3` / `140.82.121.4` / `20.205.243.166`）
**一律 6–10 秒超时（`000`）**；但同段的 `api.github.com`（`20.205.243.168`）、`codeload.github.com`（`20.205.243.165`）
与 `registry.npmjs.org` 全都 `200` —— **不是断网，只有 `github.com:443` 那一条被掐**。当时可用的做法是**走本机代理**：

```bash
curl -s -o /dev/null -w "%{http_code} %{time_total}s\n" --max-time 10 -x http://127.0.0.1:7897 https://github.com/
git -c http.proxy=http://127.0.0.1:7897 push origin main
git -c http.proxy=http://127.0.0.1:7897 push origin v1.6.0
```

**判据顺序：先直连 `curl https://github.com/` 一次（`8` 秒超时就别等了），失败再探常见本地代理端口**
（`7897` / `7890` / `1087` / `7891`；`nc -z -G 1 127.0.0.1 <port>` 看开没开），有开的就用 `-c http.proxy=…` 推。
**`gh` 与 `npm` 那些命令走 `HTTPS_PROXY=http://127.0.0.1:7897`**（`gh release create` / `gh run list` / `npm view` 都要），
**回读也要带同一个 `-c http.proxy`**（`git ls-remote` 自己就会先失败）。

---

## 4. GitHub Release

```bash
gh release create v1.6.0 \
  --title "v1.6.0 — 界面重做（Surface Refresh）+ 已安装列表的加载读数" \
  --notes-file <(sed -n '/^## 1.6.0/,/^## 1.4.0/p' CHANGELOG.md | sed '$d')
```

> ⚠️ **2026-12-18 实测**：`gh release create` 可能回 `HTTP 500`，但 Release **其实已经建好** —— 先 `gh release view vX.Y.Z --json tagName,isDraft,publishedAt` 再决定要不要重试（重试只会得到 `422 Release.tag_name already exists`）。回填的 `publishedAt` 按 view 回来的值写。

正文直接从 CHANGELOG 取该版本段落，**不要另写一份**——两份说明一定会漂移。
**正式版不带 `--prerelease`**；只有 `0.4.0-beta.x` 那种预发布版才带。

---

## 5. npm 发布

`0.8.0` 这次**发布到了 npm**（`0.5.0` 与 `0.6.0` 只在 GitHub，`0.6.1` 起每一版都是 GitHub + npm）。

> **发布凭证有两条硬约束，动手前先读 §5.1–§5.4。** 2026-10-02 之前 `~/.npmrc` 里那张长期 token 是 npm
> 条款里的 **2FA-bypass GAT**：账户级操作**已经**被它失去（实测 `npm profile get` → `E403`），
> **直接 publish 也将在 2027 年 1 月左右失去**（条款目标时间）。**本机已按 §5.1 换成交互式 2FA 会话凭证**
> （`npm profile get` → exit 0），迁移目标仍是 §5.2 的 **trusted publishing（OIDC）**。

### 5.1 现在怎么发（交互式 2FA，止血）

发布前先自检手里的凭证是不是那个被限制的 bypass token：

```bash
npm whoami                        # 期望 polinni
npm profile get                   # 若回 E403 + /-/npm/v1/user ⇒ 你正拿着 bypass-2FA 的旧 token
```

`npm profile get` 回 403，就先换一张**让 2FA 真正参与**的凭证——**不要再新建 bypass-2FA 的 token**：

```bash
npm login --auth-type=web         # 浏览器授权，真正过 2FA；会覆盖 ~/.npmrc 里的旧 token
```

旧 token 备份在 `~/.npmrc.bak-*`（**不要**提交、不要贴进文档或对话）。
条款限制的是「**绕过 2FA** 的凭证」，让 2FA 真正参与的交互式发布会话不受 2027 年 1 月那条影响。

**2026-10-02 已在本机执行过一次**（记录证据，便于下次判断手里的是什么）：

- `npm login --auth-type=web` 在后台跑到退出码 0，先把
  `https://www.npmjs.com/login?next=/login/cli/<uuid>` 打印出来，浏览器授权后写回 `~/.npmrc`。
- 换完实测：`npm whoami` → `polinni`；`npm profile get` → **exit 0**（`two-factor auth: auth-and-writes`
  ⇒ 写操作会要 OTP）；`npm dist-tag ls dsh-skill-trace` → `beta: 0.8.0` / `latest: 0.8.0`。
- 新凭证前缀 `npm_bjUA…`（**只记前缀**）；旧的那张备份在
  `~/.npmrc.bak-before-2fa-login-20261002-2137`。**这个 web 会话凭证不出现在 `npm token list` 里**
  ——那张表列的是网站上的 granular access token，别因为看不到就以为没换成功。

**账户里现在有哪些 token**（2026-10-02 用注册表 API 实测，只列前缀、名称与 `bypass_2fa`）：

| 前缀 | 名称 | `bypass_2fa` | 到期 |
|---|---|---|---|
| `npm_UJBD…` | `DSH_Skill_Trace` | **false** | 2026-12-28 |
| `npm_DSFd…` | `ci-publish` | **true** | 2026-12-25 |
| `npm_iFm2…` | `sh-session-workbench@1.0.0` | **true** | 2026-11-28 |
| `npm_gXNZ…` | `dsh-publish` | **false** | 2026-11-28 |
| `npm_vjm4…` | `dsh-personal-center` | false | 2026-09-05（**已过期**，且只对该包可写） |
| `npm_2Ahf…` | `dsh-session-kb` | **true** | 2026-08-28（**已过期**） |

三张 `bypass_2fa: true` 的正是条款要淘汰的那批（2027-01 之后连 publish 都做不了）：**别再新建**，
可撤销或让它自然过期；`npm_UJBD…`（`DSH_Skill_Trace`，非 bypass，12-28 到期）是现成的包写权限 token，
做 CI 备选时要配 `--otp`。

之后的发布照旧，两条命令，顺序不能换：

```bash
npm publish --tag latest --cache=/tmp/npm-cache-dsh                     # 这个版本第一次发布
npm dist-tag add dsh-skill-trace@0.8.0 beta --cache=/tmp/npm-cache-dsh  # 第二个标签只能这样加
```

**不要连着写 `npm publish --tag beta` 再 `npm publish --tag latest`**（旧版清单就是这么写的，而它从未
被执行到）：同一个版本第二次 publish 会被注册表拒绝，实测返回：

```
npm error code E403
npm error 403 403 Forbidden - PUT https://registry.npmjs.org/dsh-skill-trace - You cannot publish over the previously published versions: 0.4.0-beta.66.
```

正确做法是 `npm dist-tag add`（`beta.66` 与 `0.6.1` 都是这么做的）。
`prepack` 会自动重建 `dist`，所以发布产物里的客户端 bundle 一定是最新源码构建的。

两条本机与顺序上的硬约束：

1. **顺序**：`npm publish` 从本地 `git HEAD` 读 `gitHead`——**先推成功、确认本地与远端对齐，最后才
   publish**，否则 package 页上的 commit 链接永远 404（见附录 A）。
2. **本机 `~/.npm` 不可写**（DSH 沙箱所致，**不是**属主问题——不要跑 npm 建议的
   `sudo chown -R 501:20 ~/.npm`）：所有 npm 命令都带 `--cache=/tmp/npm-cache-dsh`。注册表**读**会滞后
   几十秒到几分钟，核对时用新 cache 目录加 `--prefer-online`。

临时给 OTP 也可以：`npm publish --otp=<6 位码> --tag latest --cache=/tmp/npm-cache-dsh`。

### 5.2 目标方式：trusted publishing（OIDC）——**2026-10-03 已配好并验证**

仓库里已经有 `.github/workflows/publish-npm.yml`：推 `v*` tag（或手动 `workflow_dispatch` 填版本号）即触发，
`permissions.id-token: write`，先跑本地闸门（`node --check` / `npm test` / `npm run verify`）再发布；
最后一步把 `beta` 也指到同一版。**trusted publishing 会自动附带 provenance，不需要 `--provenance`。**
它要求 npm CLI ≥ 11.5.1，而 runner 自带的 npm 是 10.x，所以 workflow 里先 `npm install -g 'npm@^11.5.1'`。

**npm 侧四项配置只有维护者能在浏览器里点**（npmjs.com → 包 `dsh-skill-trace` → Settings → Trusted Publisher）：

| 字段 | 值 |
|---|---|
| Publisher | GitHub Actions |
| Organization or user | `PolinniZhong` |
| Repository | `dsh-skill-intelligence` |
| Workflow filename | `publish-npm.yml`（**必须与文件名逐字一致**） |
| Environment | 留空 |

同一页底部 **Allowed actions** 是**两个复选框**（页面上写着 `npm stage publish` 恒允许），**两个都要勾**：

- **`Allow npm publish`** —— 不勾的话 workflow 里那句 `npm publish` 会被拒；
- **`Allow npm dist-tag`**（2026-09-30 新增，新旧配置**都默认关**）—— 不勾的话能发布，但最后那步把
  `beta` 指到同一版会失败。

**别改用 CLI 建这个连接（2026-10-02 实测）**：`npm trust github <pkg> --file <workflow> --repo <owner/repo>
--allow-publish --allow-stage-publish -y` 确实存在，但 npm 11.17.0 的 `lib/trust-cmd.js` 只认两个权限常量
（`createPackage` / `createStagedPackage`，即 `allow-publish` / `allow-stage-publish`）——**没有 `Allow npm dist-tag`
对应的开关**。而 dist-tag 权限对新旧配置都默认关、字段建好又不能改，用 CLI 建等于先把「最后一步改 `beta`」
焊死。**只能在网页上勾。** 反过来 `npm trust list <pkg>` 是可以读配置的，但它按写操作要 OTP
（实测 `EOTP`：不给 `--otp` 时它会打印一个 `https://www.npmjs.com/auth/cli/…` 授权 URL）。

**页面上那句 `Cannot be changed later` 是真的**：`Publisher` 与三个必填字段建好即固定，填错只能删掉重建
——所以上表要逐字对。

**npm 侧已于 2026-10-03 配好并验证**（实测记录见 §5.2b）：此后推 `v*` tag 就由这个 workflow 直接发布，
**本地不再需要任何 npm 凭证**。§2/§3 不变，只有 §5 从「两条 npm 命令」变成「等 workflow」；
附录 A 的顺序约束**自动满足**——workflow 检出的就是 tag 指向的那个提交，`gitHead` 天然对齐。
（workflow 自己会比对输入版本与 `package.json` 的 version，不等就 `::error::` 退出。）

### 5.2b 怎么验「npm 侧配好了没」——不需要 OTP

不用登录网页，用一次**不会改动注册表**的 workflow 运行就能问出答案（`probe=true`）：

```bash
# 用一个**已经发布过的**版本号触发（例如 0.9.2）：workflow 会故意发出 publish 请求，
# 注册表以「版本已存在」拒绝即为通过 —— 注册表因此没有被改动。
# probe=true 会拒绝「版本还没发布过」的组合，以免探针变成一次真发布。
gh workflow run publish-npm.yml -f version=0.9.2 -f probe=true
RID=$(gh run list --workflow publish-npm.yml --limit 1 --json databaseId --jq '.[0].databaseId')
gh run watch "$RID"; gh run view "$RID" --log > /tmp/oidc-probe.log
```

判据（只看「探针：OIDC 能不能换到发布令牌」那一步的日志；`--loglevel=verbose` 已写进那一步）：

| 日志里出现 | 含义 |
|---|---|
| `npm verbose oidc Successfully retrieved and set token`，随后 publish 因 `EPUBLISHCONFLICT`（`cannot publish over the previously published versions`）被拒 → 该步判为**通过**（绿色 + 一条 `::notice::`） | **配好了**：OIDC 兑换成功，拒绝只因为该版本已存在（**注册表没被改动**） |
| `npm http fetch POST 404 …/-/npm/v1/oidc/token/exchange/package/dsh-skill-trace` + `oidc Failed token exchange request with body message: OIDC token exchange error - package not found` + `npm error code ENEEDAUTH` → 该步**红**，run 红 | **还没配好**（npm 故意用 404 表示「没有能匹配这次 OIDC 身份的配置」） |
| `oidc Skipped because incorrect permissions for id-token within GitHub workflow` → 该步**红** | workflow 少了 `permissions.id-token: write` |

**版本已经在 npm 上时，推 tag 或普通 dispatch 不再产生红叉**（2026-10-03 起）：workflow 里多了一步
「这个版本在 npm 上已经有了吗」——版本已存在时 `发布（latest）` 与 `beta` 两步被跳过，替换成一条黄色通知
（`dsh-skill-trace@x 已经在 npm 上，本次跳过 publish 与 dist-tag —— 这个 run 没有发布任何内容`），run 是绿的。
于是「版本号忘了 bump 就推 tag」也不会再红；反过来，**真的该发却没发出去**（OIDC 没配、权限没勾、
注册表拒绝）仍然是红的。2026-10-03 上午那三条红 run（tag 推的那次 + 两次探针；**当天已从
Actions 里删除**，见 §6.0.7 的 CI 行）是加这一步**之前**的历史。

**2026-10-02 的实测结果：`POST …/oidc/token/exchange/package/dsh-skill-trace` 回 `404` +
`OIDC token exchange error - package not found`，随后 `npm error code ENEEDAUTH`** —— 也就是说，
那天 npm 侧**一条配置都没有**，`/access` 页面上的表单没有保存成功。

**2026-10-03 的实测结果：配好了。** 同一条探针（`gh workflow run publish-npm.yml -f version=0.9.2`）
这次红在 `npm error You cannot publish over the previously published versions: 0.9.2.`
（即 `EPUBLISHCONFLICT`）—— OIDC 兑换成功、trusted publisher 生效，红只是因为 `0.9.2` 早已发布
（**注册表没有被改动**）。同一天更早的那次还是 `ENEEDAUTH`，生效点就在那几分钟之间。
（当时还没有 `probe` 输入，用的是普通 dispatch，所以那两次都以红色收场——现在同样的验证走 `probe=true`，
见上面那张表，判为通过时 run 是绿的；那两条 run 已在当天删除。）

**2026-10-03 加了探针模式之后的实测：绿色通过。** run `37102903688`（`workflow_dispatch`，sha `b6ce853`，
14:23 CST 触发，判据步 `success`）：日志里先是 `npm verbose oidc Successfully retrieved and set token`，
随后 `npm error You cannot publish over the previously published versions: 0.9.2.` —— 该步据此判为通过并打出
`::notice::OIDC 通了…`；第 10 / 11 步（`发布（latest）` 与 `beta`）显示 `skipped`。**注册表没有被改动**：
`modified` 仍是 `2026-10-03T02:29:37.688Z`，共 7 个版本，`beta` 与 `latest` 仍指向 `0.9.2`。

同一个 run 还能顺带体检仓库侧：checkout / setup-node / `npm install -g 'npm@^11.5.1'` / 版本号比对 /
`npm ci` / 本地闸门（`node --check` + `npm test` + `npm run verify`）都应当是绿的（2026-10-02 那次就是如此）。
它们全绿、只有 publish 红，说明缺的只是 npm 侧那一下开关，而不是 workflow 有问题。

### 5.3 备选：staged publishing（本地提交 + 人工批准）

2026-09-18 新增的 token 类型 **Read and write (stage only)**：本地 `npm stage publish` 提交，维护者在 npm 上
**人工 2FA 批准**后才公开。条款明确它**保留 dist-tag 写权限**（所以两个标签仍然摆得动）。
前置条件：账户有发布权限 + **账户已启用 2FA** + npm CLI ≥ 11.15.0 + Node ≥ 22.14.0（本机 `11.17.0` / `26.5.0` 满足）。

### 5.4 npm v12 的安装期收紧：对本包**不需要任何兼容改动**

npm v12（已 tag `latest`）起，依赖的安装脚本默认不再执行（`allowScripts` 默认关），并且 `--allow-git`
与 `--allow-remote` 默认都是 `none`。对本包的影响是**零**，理由逐条可查：

- `dependencies` 为空；`scripts` 里**没有** `preinstall` / `install` / `postinstall` / `prepare`
  ——只有 `prepack`，那是**我们自己的**脚本，不是依赖的安装脚本。
- `dist/` 是提交进仓库、并随 tarball 发布的（`files` 含 `dist`），消费者装完即可用，
  **不需要 `npm approve-scripts` 放行任何东西**。
- README 推荐的两条安装命令走的是 `dsh plugin add`（DSH 自己的 pnpm 通道），不受 npm 这些默认值管辖。
  只有用 **npm** 直接从 git 装（`npm i github:PolinniZhong/dsh-skill-intelligence#v0.8.0`）才需要
  `--allow-git=all`；因为本包没有安装脚本，仍然不需要审批脚本。
- 本项目自身 `npm ci` 只有一个 devDependency（esbuild），与上面几条无关。

---

## 6. 发布后必做（缺一不可）

> 以下六步来自 `0.4.0-beta.7` → `0.4.0-beta.13` 的一次真实事故：
> 连续四个阶段的验收全部落空，用户连续多轮「看不到任何变化」。
> **`dsh plugin --profile X install` 成功，不等于 `X` 就是正在运行的那个 profile。**

### 6.0 本次 `v1.6.0` 的实际结果（2026-12-18）

| 项 | 结果 |
|---|---|
| 本地门槛 | **747 项测试全绿** · **41 组守卫全 OK**（含 `RELEASE_ASSETS_IN_SYNC_OK`、第 41 组 `INSTALLED_USAGE_OK`、`GUARD_MARKERS_ARE_BACKED_OK`）· `dist/client.js` **313823 字节**（source hash `897c885683949b96`）· 客户端 5028 行 / `require` 11 支 · `src/core/` 35 个模块 14723 行 · `src/storage/` 8 个 1704 行 · 宿主 2164 行 / 13 条路由。把 `scripts/build-client.mjs` 的三行进度改走 stderr 之后 `npm pack --dry-run --json` 可解析（52 个文件），`check-release-ready --allow-dirty --tests 747` 的「内容判据」整节查过；**唯一一条「必须处理」是 A01 那条 tag 风格假红**（16 附注 / 62 轻量，按全仓历史计数 —— 最近几版全是附注 tag）。 |
| 发布提交 / tag | `3b22545 release: v1.6.0 — 界面重做（Surface Refresh）+ 已安装列表的加载读数`（`package.json` `1.6.0`，2026-12-18 00:00:19 +0800，**10 个文件 / +138 −75**） = `origin/main`；附注 tag `v1.6.0` → 对象 `f127f39ecedd4baca8dba92a32c6a79b1c73be87`，解引用到 `3b22545d29056988bdf5f9ea5e6bd2bdfba3eeea`（打在发布提交上）。发布前把 `feat/v1.5-surface-refresh`（14 个提交）fast-forward 进 `main`：`d4854bc..3b22545 main -> main`。 |
| GitHub Release | <https://github.com/PolinniZhong/dsh-skill-intelligence/releases/tag/v1.6.0>（`gh release create v1.6.0`，`2026-12-17T16:00:46Z` 发布，非 draft、非 prerelease），正文取自 `CHANGELOG.md` 的 `## 1.6.0` 段（**3846 字节**）。⚠️ **`gh release create` 第一次回 `HTTP 500`，但 Release 其实已经建好** —— 重试回 `422 Release.tag_name already exists`，先 `gh release view v1.6.0` 再决定要不要重试。 |
| npm | **`beta` 与 `latest` 都指向 `1.6.0`**；`dsh-skill-trace@1.6.0`，`gitHead` = `3b22545d29056988bdf5f9ea5e6bd2bdfba3eeea`（= 发布提交）；**52 个文件 / 解包 2341977 字节 / shasum `25526b5325a336f64fdb97179467145533481c65`**；provenance 已发（sigstore `logIndex` = 4450575284） |
| 跨端硬判据 | 下载到的 tarball（**681218 B**）sha1 == registry 的 `dist.shasum`；`dist.fileCount` **52** / `dist.unpackedSize` **2341977** == 本地 `npm pack --dry-run --json` 报的同样两个数（本地 packedSize 与 registry 的 681218 历来不同，别拿它当判据）。 |
| 注册表传播 | publish 在 `16:00:57Z` 被接受（`+ dsh-skill-trace@1.6.0`，`Your package is being processed and may take a few minutes…`）；本地 `00:03:31`（=`16:03:31Z`）`dist-tags` 已是 `1.6.0`；无参数 tarball 到本地 `00:06:53`（`16:06:53Z`）才 **200**（之前一直 404 —— 又一回假 404 窗口）。 |
| 净室安装 | 等 tarball 200 之后，空目录 `npm i dsh-skill-trace@1.6.0` 通过：版本 `1.6.0`、`dependencies` **为空**、`dist/client.js` **313823 字节**、`src/core/` **35 个**、`src/storage/` **8 个**。 |
| 推送 / 凭证 | **直连一次就通**（未用代理、未用 `--resolve`）：`git push origin main` → `d4854bc..3b22545 main -> main`、`git push origin v1.6.0` → `* [new tag] v1.6.0 -> v1.6.0`；回读 `git rev-parse origin/main` = `3b22545`、`git ls-remote origin refs/tags/v1.6.0` = `f127f39e…`、`refs/tags/v1.6.0^{}` = `3b22545…`。**本地没用到任何 npm 凭证**（OIDC 由 workflow 走）。提交时**逐个文件 `git add`** —— `00_立项.md` 与 `进展.md` 仍 untracked（不进仓库、也不进 tarball：`files` 只有 `src` / `cordis.patch.yml` / `README.md` / `package.json` / `dist`）。 |
| CI（`.github/workflows/publish-npm.yml`） | 推 tag 自动触发 run [50095436961](https://github.com/PolinniZhong/dsh-skill-intelligence/actions/runs/50095436961)（`publish` job，`16:00:37Z` 起，**约 25 秒，绿**）；`发布（latest）` → `+ dsh-skill-trace@1.6.0`（`16:00:57Z`），`第二个标签（beta 与 latest 指向同一版）` → `+beta: dsh-skill-trace@1.6.0`；provenance `logIndex=4450575284`。 |

**这次的三条已知假红 / 待办**（没有一条是发布本身失败）：`check-release-ready` 的 **A01**（tag 风格按全仓历史计数，仍报必须处理）、`check-published` 的 **A02**（附注 tag 没 peel，仍报「远端 tag ≠ 本地 tag 指向的提交」），以及 `check-published` 在解包目录里跑 `postPublish.testCommand = npm test` 失败 —— tarball 不含 `scripts/` / `test/`（档案 notes 早就说过），这条应当从档案里拿掉或让脚本跳过。**下次发布前**要么修脚本 / 档案，要么显式 `--skip-tests`。

### 6.0.1 本次 `v1.4.0` 的实际结果（2026-10-12）

| 项 | 结果 |
|---|---|
| 本地门槛 | **740 项测试全绿**（`npm test`；CI 的闸门步也跑出 `# tests 740 / # pass 740 / # fail 0`）；**40 组守卫全 OK**（含 `RELEASE_ASSETS_IN_SYNC_OK`、第 40 组 `SKILL_TRIGGER_EVALUATION_OK` 与 `GUARD_MARKERS_ARE_BACKED_OK`）；`dist/client.js` **325620 字节**（source hash `c272c34814bced72`）、客户端 `src/dsh/client/client.js` **5906 行** / `require` **11 支**、`src/core/` **35 个模块 14634 行**（新增 `skill-trigger-evaluation.mjs`，零 `import`）、`src/storage/` **8 个 1704 行**（新增 `trigger-evaluation-store.mjs`）、宿主 `src/dsh/host/index.js` **2135 行 / 13 条路由**（新增五个 `trigger-*` 动作，全部挂在既有的第 13 条路由上，**路由一字未增**） |
| 发布提交 / tag | `088b3b9 release: v1.4.0 — Skill 触发评测（\`FR-TRIG-*\`）`（`package.json` `1.4.0`，2026-10-12 15:18 +0800，**24 个文件 / +2899 −195**）= `origin/main`；注释 tag `v1.4.0` → 对象 `a35f3cfe3806dccf4623d3e57e1e29bc24f5fb47`，解引用到 `088b3b919e307b823dd49dce0be37a9608faeb19`（打在发布提交上） |
| GitHub Release | <https://github.com/PolinniZhong/dsh-skill-intelligence/releases/tag/v1.4.0>（`gh release create v1.4.0`，`2026-10-12T07:19:01Z` 发布，非 draft、非 prerelease，`targetCommitish: main`），正文取自 `CHANGELOG.md` 的 `## 1.4.0` 段（**9736 字节**） |
| npm | **`beta` 与 `latest` 都指向 `1.4.0`**；`dsh-skill-trace@1.4.0`，`gitHead` = `088b3b919e307b823dd49dce0be37a9608faeb19`（= 发布提交）；**52 个文件 / 解包 2500244 字节 / shasum `0ee6400df0a3c975dd7608906bd0969bf535ea4f`**；npm 记了 **provenance**（`predicateType: https://slsa.dev/provenance/v1`，sigstore `logIndex=3223428415`） |
| 跨端硬判据 | ① 下载下来的 tarball（**763710 B**）`shasum -a 1` = `0ee6400df0a3c975dd7608906bd0969bf535ea4f`，**== registry 的 `dist.shasum`**；② registry 的 `dist.fileCount` **52** / `dist.unpackedSize` **2500244** == 本地 `npm pack --dry-run --json --ignore-scripts` 报的同样两个数（本地 packedSize **754813 B** 与 registry 的 763710 B 历来不同，差的是 tar/gzip 框架元数据 —— **别拿它当判据**）。本轮顺带核过那条「5 个新文件必须 `git add`」的预警：进包的其实是 **2 个**（`src/core/skill-trigger-evaluation.mjs` 与 `src/storage/trigger-evaluation-store.mjs`），另外 3 个是 `test/`，**不随包发布** |
| 注册表传播（又见假 404） | `发布（latest）` 在 `07:19:09Z` 被接受、`beta` 在 `07:19:11Z` 指好；packument 的 `time['1.4.0']` 是 **`07:20:25Z`**、dist-tags 在本地 `15:20:38`（`07:20:38Z`）已能看到（CI 绿之后约 1.5 分钟）。**tarball 是另一段**：无参数的 `…/dsh-skill-trace-1.4.0.tgz` 在本地 `15:19`–`15:24`（`07:19`–`07:24Z`）一直 **404**，而带 `?cb=<随机>` 的同一个 URL 从 **`15:23:25`（`07:23:25Z`）** 起就回 **200** —— 这正是 CDN 的**负缓存**（`cache-control: public, max-age=300` 那一类），**无参数的稳定 200 要到本地 `15:24:59`（`07:24:59Z`）**，即 CI 绿之后约 **5.8 分钟**。判据仍与 `1.3.0` / `1.2.0` 相同：**以「tarball 200 + `time['1.4.0']` 在」为发布完成的标志，不要只看 CI 的绿色**；探的时候用 `curl -s -o /dev/null -w '%{http_code}'`，**不要** `curl -sI … \| head -1`（走本机代理时它会先回一行 `HTTP/1.1 200 Connection established`，**看起来像 200**） |
| 净室安装 | 等无参数 tarball 200 之后，空目录 `npm i dsh-skill-trace@1.4.0` 通过：版本 `1.4.0`、`dependencies` **为空**、`dist/client.js` **325620 字节**（与本地构建同口径）、`src/core/` **35 个 `.mjs`**（含这一版新增的 `skill-trigger-evaluation.mjs`）、`src/storage/` **8 个**（含 `trigger-evaluation-store.mjs`）、宿主入口 `import` 可加载（导出 `apply` / `createSessionMutationQueue` / `name` / `sessionEventLog` / `shouldPersistReceipt` / `skillEvidenceSignature`）；**`test/` 不随包发布** |
| 推送 / 凭证 | **直连一次就通**：`curl https://github.com/` → `200` / **1.68 s**，未用代理、未用 `--resolve`；`git push origin main` → `37a105f..088b3b9 main -> main`、`git push origin v1.4.0` → `* [new tag] v1.4.0 -> v1.4.0`；回读 `git rev-parse origin/main` = `088b3b9`（0 领先 / 0 落后）、`git ls-remote origin refs/tags/v1.4.0` = `a35f3cfe…`、`refs/tags/v1.4.0^{}` = `088b3b9…`。**本地没用到任何 npm 凭证**（OIDC 由 workflow 走）。提交时**逐个文件 `git add`、没有用 `git add -A`**（教训：`-A` 会把未跟踪的探针脚本一起带进发布/回填提交） |
| CI（`.github/workflows/publish-npm.yml`） | 推 tag 自动触发 run [38217035437](https://github.com/PolinniZhong/dsh-skill-intelligence/actions/runs/38217035437)（job `114704072385`，**25 秒，绿**，`07:18:49Z` → `07:19:14Z`）；`headSha 088b3b9…`；第 8 步日志逐字是 `npm 上还没有 dsh-skill-trace@1.4.0` ⇒ 走的是**真正的 publish 分支**（第 13 步「版本已存在 —— 跳过发布」是 skipped）；`发布（latest）` → `+ dsh-skill-trace@1.4.0`（`07:19:09Z`，包体 763.7 kB）、`第二个标签` → `+beta: dsh-skill-trace@1.4.0`（`07:19:11Z`）；provenance 发到 sigstore（`logIndex=3223428415`） |

### 6.0.2 本次 `v1.3.0` 的实际结果（2026-10-11）

| 项 | 结果 |
|---|---|
| 本地门槛 | **690 项测试全绿**（`npm test`，≈4.5 s；`pretest` 重建后的 `dist/client.js` 与提交里的一致，重建后 `git status` 无 `dist` 差异）；**39 组守卫全 OK**（含 `RELEASE_ASSETS_IN_SYNC_OK`、第 39 组 `SKILL_REVIEW_TOOL_OK` 与 `GUARD_MARKERS_ARE_BACKED_OK`）；`dist/client.js` **293246 字节**（source hash `9ec62e37d7dbfa2e`；`shasum -a 256` 前 16 为 `38d5ee32fbb4c897`）、客户端 `src/dsh/client/client.js` **5400 行**（这一版**一字未改**）、`src/core/` **34 个模块 13973 行**（新增 `skill-review.mjs` 1119 行、零依赖零 `import`）、`src/storage/` **7 个 1411 行**、宿主 `src/dsh/host/index.js` **2002 行 13 条路由**（新增的是模型可见只读工具 `skill_review` 的注册与一条 `context:skill-review` 系统提示节，**路由一字未增**） |
| 发布提交 / tag | `bddaac0 release: v1.3.0 — Agent-native Skill Review（只读工具 skill_review）`（`package.json` `1.3.0`，2026-10-11 09:40 +0800，**15 个文件 / +2405 −97**）= `origin/main`；注释 tag `v1.3.0` → 对象 `5c3c062d5cc5b7ab6105bb4c53a73622439b06af`，解引用到 `bddaac0b0000898a19df79cf4b5934376068f56d`（打在发布提交上） |
| GitHub Release | <https://github.com/PolinniZhong/dsh-skill-intelligence/releases/tag/v1.3.0>（`gh release create v1.3.0`，`2026-10-11T01:41:08Z` 发布，非 draft、非 prerelease，`targetCommitish: main`），正文取自 `CHANGELOG.md` 的 `## 1.3.0` 段（**5153 字节**） |
| npm | **`beta` 与 `latest` 都指向 `1.3.0`**；`dsh-skill-trace@1.3.0`，`gitHead` = `bddaac0b0000898a19df79cf4b5934376068f56d`（= 发布提交）；**50 个文件 / 解包 2286431 字节 / shasum `be94fb8a777a55103322e03eee374d00fb4dda7b`**；npm 记了 **provenance**（`predicateType: https://slsa.dev/provenance/v1`，sigstore `logIndex=3197415634`） |
| 跨端硬判据 | ① 下载下来的 tarball（**706894 B**）`shasum -a 1` = `be94fb8a777a55103322e03eee374d00fb4dda7b`，**== registry 的 `dist.shasum`**；② registry 的 `dist.fileCount` **50** / `dist.unpackedSize` **2286431** == 本地 `npm pack --dry-run --json --ignore-scripts` 报的同样两个数（本地 packedSize 697277 B 与 registry 的 706894 B 历来不同，差的是 tar/gzip 框架元数据 —— **别拿它当判据**） |
| 注册表传播（又一次两段式） | `发布（latest）` 在 `01:41:22Z` 被接受、`beta` 在 `01:41:24Z` 指好；packument 直到 **`01:45:31Z`** 才有 `1.3.0`（CI 绿之后约 4 分钟），而 `…/-/dsh-skill-trace-1.3.0.tgz` 在本地 `09:42`–`09:46`（`01:42`–`01:46Z`）一直 **404**、带上 `?cb=<随机>` 从 `09:45:38` 起才回 200，**无参数的稳定 200 要到本地 `09:47:10`**（CI 绿之后约 **5.7 分钟**）。判据与 `1.2.0` 相同：**以「tarball 200 + `time['1.3.0']` 在」为发布完成的标志，不要只看 CI 的绿色** |
| 净室安装 | 等 tarball 200 之后，空目录 `npm i dsh-skill-trace@1.3.0` 通过：版本 `1.3.0`、`dependencies` **为空**、`dist/client.js` **293246 字节**（与本地构建同口径）、`src/core/` **34 个 `.mjs`**（含这一版新增的 `skill-review.mjs`）、`src/storage/` **7 个**、宿主入口 `import` 可加载（导出 `apply` / `createSessionMutationQueue` / `name` / `sessionEventLog` / `shouldPersistReceipt` / `skillEvidenceSignature`）；**`test/` 不随包发布** |
| 推送 / 凭证 | **直连一次就通**：`curl https://github.com/` → `200` / **1.59 s**，未用代理、未用 `--resolve`；`git push origin main` → `25fc4cf..bddaac0 main -> main`、`git push origin v1.3.0` → `* [new tag] v1.3.0 -> v1.3.0`；回读 `git rev-parse origin/main` = `bddaac0`（0 领先 / 0 落后）、`git ls-remote origin refs/tags/v1.3.0` = `5c3c062d…`、`refs/tags/v1.3.0^{}` = `bddaac0…`。**本地没用到任何 npm 凭证**（OIDC 由 workflow 走） |
| CI（`.github/workflows/publish-npm.yml`） | 推 tag 自动触发 run [38102646334](https://github.com/PolinniZhong/dsh-skill-intelligence/actions/runs/38102646334)（job `114361584503`，**31 秒，绿**，`01:40:57Z` → `01:41:28Z`）；`headSha bddaac0…`；第 8 步日志逐字是 `npm 上还没有 dsh-skill-trace@1.3.0` ⇒ 走的是**真正的 publish 分支**（第 13 步「版本已存在 —— 跳过发布」是 skipped）；`发布（latest）` → `+ dsh-skill-trace@1.3.0`（`01:41:22Z`，包体 706.9 kB）、`第二个标签` → `+beta: dsh-skill-trace@1.3.0`（`01:41:24Z`）；provenance 发到 sigstore（`logIndex=3197415634`） |

### 6.0.3 本次 `v1.2.0` 的实际结果（2026-10-07）

| 项 | 结果 |
|---|---|
| 本地门槛 | **662 项测试全绿**（`npm test`，4790.94 ms，`pretest` 重建后的 `dist/client.js` 与提交里的一致）；**38 组守卫全 OK**（含 `RELEASE_ASSETS_IN_SYNC_OK`、V1.2 新增的七组 `SKILL_EVIDENCE_*` 与 `GUARD_MARKERS_ARE_BACKED_OK`）；`node scripts/build-client.mjs` → `dist/client.js` **293246 字节**（source hash `9ec62e37d7dbfa2e`），客户端 `src/dsh/client/client.js` **5400 行**、`src/core/` **33 个模块 12854 行**（新增 `skill-evidence.mjs` 909 行）、`src/storage/` **7 个 1411 行**、宿主 `src/dsh/host/index.js` **1844 行 13 条路由**（这一版**一行未动**） |
| 发布提交 / tag | `70f4d3e release: v1.2.0 — Skill 证据模型（Skill Evidence Model）+ Skill 框架重构`（`package.json` `1.2.0`，2026-10-07）；注释 tag `v1.2.0` → 对象 `8a53f249aff3338d638b54d03a6fa28a49401ea4`，解引用到 `70f4d3efd4df5da70e2a4f14e2eba0b99bfb891f`（打在发布提交上） |
| GitHub Release | <https://github.com/PolinniZhong/dsh-skill-intelligence/releases/tag/v1.2.0>（`gh release create v1.2.0`，正文取自 `CHANGELOG.md` 的 `## 1.2.0` 段，**26246 字节**） |
| npm | **`beta` 与 `latest` 都指向 `1.2.0`**；`dsh-skill-trace@1.2.0`，`gitHead` = `70f4d3efd4df5da70e2a4f14e2eba0b99bfb891f`（= 发布提交）；**49 个文件 / 解包 2225214 字节 / shasum `591709e0596aa774108051b8d45ffb330e0b4d28`**；npm 记了 **provenance**（sigstore `logIndex=3122050325`） |
| 注册表传播（又一次两段式） | packument 在 `02:50:49Z` 就有 `1.2.0`（`time['1.2.0']`，CI 绿之后约 2 分钟）；**tarball 又晚了几分钟** —— 本地 `10:51`–`10:54`（`02:51`–`02:54Z`）`…/-/dsh-skill-trace-1.2.0.tgz` 一直 404，本地 **`10:54:42`** 才第一次 200（CI 绿之后约 **6 分钟**）。判据与 `1.1.0` 相同：**以「tarball 200 + `time['1.2.0']` 在」为发布完成的标志，不要只看 CI 的绿色。** **本机的额外坑**：探 tarball 不能用 `curl -sI … | head -1` —— 走了本机代理时它会先回一行 `HTTP/1.1 200 Connection established`，看起来像 200；要用 `curl -s -o /dev/null -w "%{http_code}"` |
| 净室安装 | 等 tarball 200 之后，空目录 `npm i dsh-skill-trace@1.2.0` 通过：版本 `1.2.0`、`dependencies` 为空、`dist/client.js` **293246 字节**（与本地构建同口径）、`src/core/` **33 个 `.mjs`**（含这一版新增的 `skill-evidence.mjs`）、`src/storage/` **7 个**、宿主入口 `import` 可加载（导出 `apply` / `createSessionMutationQueue` / `name` / `sessionEventLog` / `shouldPersistReceipt` / `skillEvidenceSignature`）；**`test/` 不随包发布** |
| 推送 / 凭证 | **直连 `github.com:443` 这次全断** —— `curl https://github.com/` 10 秒超时 `000`，六个已知 IP（含当天 DNS 解析出的 `20.205.243.166`）一律 6 秒 `000`；同一时刻 `api.github.com` / `codeload.github.com` / `registry.npmjs.org` 都正常，说明**只有这一条路被掐**，不是断网。改用本机代理（`127.0.0.1:7897`，先 `nc -z -G 1` 逐个探端口）：`git -c http.proxy=http://127.0.0.1:7897 push origin main` → `c636273..70f4d3e main -> main`、`… push origin v1.2.0` → `* [new tag] v1.2.0 -> v1.2.0`；回读 `git rev-parse origin/main` = `70f4d3e`、`git ls-remote origin refs/tags/v1.2.0` = `8a53f249…`。`gh` 与 `npm` 走 `HTTPS_PROXY=http://127.0.0.1:7897`。**本地没用到任何 npm 凭证**（OIDC 由 workflow 走）；完整判据见 §3 |
| CI（`.github/workflows/publish-npm.yml`） | 推 tag 自动触发 run [37563772379](https://github.com/PolinniZhong/dsh-skill-intelligence/actions/runs/37563772379)（job `112606745899`，**24 秒，绿**，`02:48:51Z`）；`headSha 70f4d3e…`；npm 发布带 provenance（`predicateType: https://slsa.dev/provenance/v1`） |

### 6.0.4 本次 `v1.1.0` 的实际结果（2026-10-06）

| 项 | 结果 |
|---|---|
| 本地门槛 | **643 项测试全绿**；**31 组守卫全 OK**（含 `RELEASE_ASSETS_IN_SYNC_OK` / `CLIENT_BUNDLE_CONTRACT_OK` / `GUARD_MARKERS_ARE_BACKED_OK`，第 31 组 `SKILL_STANDARD_ALIGNMENT_OK` 是这一版新加的）；`node scripts/build-client.mjs` → `dist/client.js` **234965 字节**（source hash `71125cf37d020c7c`），客户端 `src/dsh/client/client.js` **4495 行**、`src/core/` **32 个模块 11945 行**、`src/storage/` **7 个 1411 行**、宿主 `src/dsh/host/index.js` **1844 行 13 条路由**（这一版**一行未动**） |
| 发布提交 / tag | `1a057bf release: v1.1.0 — 详情级导航 + Agent Skills 开放标准`（`package.json` `1.1.0`，2026-10-06）；注释 tag `v1.1.0` → 对象 `0be20e5c39177cf2a5c85c77a2c72ab94d440819`，解引用到 `1a057bfd9d8c78f401d4d52216091d787f6e4cd7`（打在发布提交上） |
| GitHub Release | <https://github.com/PolinniZhong/dsh-skill-intelligence/releases/tag/v1.1.0>（`gh release create v1.1.0`，正文取自 `CHANGELOG.md` 的 `## 1.1.0` 段） |
| npm | **`beta` 与 `latest` 都指向 `1.1.0`**；`dsh-skill-trace@1.1.0`，`gitHead` = `1a057bfd9d8c78f401d4d52216091d787f6e4cd7`（= 发布提交）；**48 个文件 / 解包 1905899 字节 / shasum `536ca816f488dca4c779bff478845a35031496dc`**；npm 记了 **provenance**（sigstore `logIndex=3099273022`） |
| 注册表传播（这次的教训） | 注册表读侧**明显慢于历史**：packument 在 `01:40:13Z` 才有 `1.1.0`、dist-tags 约 **`01:41:45Z`** 才翻转（`npm dist-tag add` 自己就提示「正在处理，可能几分钟」）；**tarball 更晚** —— 本地 `09:40`–`09:43`（`01:40`–`01:43Z`）`…/-/dsh-skill-trace-1.1.0.tgz` 仍 404（净室安装因此报 `E404`），本地 **`09:44`** 起才稳定 200。**判据：以「解包能下载（tarball 200）+ `time['1.1.0']` 在」为发布完成的标志，不要只看 CI 的绿色**；CI 的 `+ dsh-skill-trace@1.1.0` 只说明**接受**了这次发布 |
| 净室安装 | 等 tarball 200 之后，空目录 `npm i dsh-skill-trace@1.1.0` 通过：版本 `1.1.0`、`dependencies` **为空**、`dist/client.js` **234965 字节**（与本地构建同口径）、`src/core/` **32 个 `.mjs`**（含这一版改动的 `skill-profiles.mjs` 与 `skill-validation.mjs`）、`src/storage/` **7 个**、宿主入口 `import` 可加载（导出 `apply` / `createSessionMutationQueue` / `name` / `sessionEventLog` / `shouldPersistReceipt` / `skillEvidenceSignature`）；**`test/` 不随包发布** |
| 推送 / 凭证 | **直连 `git push` 这次一次就通**（未用 `--resolve` 降级）：`b4d935a..1a057bf main -> main`、`* [new tag] v1.1.0`；回读 `git rev-parse origin/main` = `1a057bf`、`git ls-remote origin refs/tags/v1.1.0` = `0be20e5c…`。**本地没用到任何 npm 凭证**（OIDC 由 workflow 走） |
| CI（`.github/workflows/publish-npm.yml`） | 推 tag 自动触发 run [37400044375](https://github.com/PolinniZhong/dsh-skill-intelligence/actions/runs/37400044375)（job `112064956742`，**22 秒，绿**）。`step 10 发布（latest）` → `+ dsh-skill-trace@1.1.0`（`01:37:05Z`，包体 601.5 kB）；`step 11 第二个标签` → `+beta: dsh-skill-trace@1.1.0`（`01:37:07Z`）。**步骤 13「版本已存在 —— 跳过发布」是 skipped**，即这次走的是真正的 publish 分支。日志读法：`gh run view --log` 在本机会 `operation not permitted`，用 `gh api repos/PolinniZhong/dsh-skill-intelligence/actions/jobs/112064956742/logs` |

### 6.0.5 本次 `v1.0.0` 的实际结果（2026-10-05）

| 项 | 结果 |
|---|---|
| 本地门槛 | **636 项测试全绿**（52 个测试文件）；**30 组守卫全 OK**（含 `RELEASE_ASSETS_IN_SYNC_OK` 与 `GUARD_MARKERS_ARE_BACKED_OK`）；`node scripts/build-client.mjs` → `dist/client.js` **228715 字节**（source hash `54bee3888d0299d8`），重建后 `git status` 无 `dist` 差异 |
| 发布提交 / tag | `3cca1ae release: v1.0.0 — Skill 评测（Evaluation Case / Run / 对照 / 四段证据）`（`package.json` `1.0.0`，2026-10-05）；注释 tag `v1.0.0` → 对象 `c5272f4dcb960ee4d5733c3aab69cebb41ac58b9` |
| GitHub Release | <https://github.com/PolinniZhong/dsh-skill-intelligence/releases/tag/v1.0.0>（`gh release create v1.0.0`，正文取自 `CHANGELOG.md` 的 `## 1.0.0` 段） |
| npm | `dsh-skill-trace@1.0.0`，`gitHead` = `3cca1aed2eeb3f32bfb1a16698123a54dd7124bd`（= 发布提交）；`dist-tags` 的 `latest` 与 `beta` **都指向 `1.0.0`** |
| 净室安装 | 本次**未做**净室安装（发版当天只回读了 registry：`npm view dsh-skill-trace@1.0.0` 能取到 `version` / `gitHead` / `dist.tarball`）——下游若报安装问题，先照 `0.10.0` 那次的净室步骤补做 |
| 推送 / 凭证 | **本地没用到任何 npm 凭证**（只推 tag，OCI 由 workflow 走 OIDC）。推送本身很吃力：直连 `Failed to connect to github.com port 443 after 75005 ms`，`140.82.114.4` / `140.82.121.4` → `Empty reply from server`，`140.82.112.3` → `SSL connection timeout`；最终用 `git -c http.version=HTTP/1.1 -c http.curloptResolve=github.com:443:140.82.113.4 push origin main`（`033a50b..3cca1ae`）与同名命令推 `v1.0.0` 成功。**可达 IP 当天有效**：`140.82.114.4` / `140.82.121.4` / `140.82.112.3` / `140.82.113.4` / `20.27.177.113` 的 `ls-remote` 都能通，但**只有最后一次 push 真的落地** |
| CI（`.github/workflows/publish-npm.yml`） | 推 tag 自动触发 run [37335200103](https://github.com/PolinniZhong/dsh-skill-intelligence/actions/runs/37335200103)，**success**：OIDC 发布 npm 并把 `beta` 指到同一版 |

### 6.0.6 本次 `v0.10.0` 的实际结果（2026-10-05）

| 项 | 结果 |
|---|---|
| 本地门槛 | **590 项测试全绿**；**29 组守卫全 OK**（含 `RELEASE_ASSETS_IN_SYNC_OK` 与 `GUARD_MARKERS_ARE_BACKED_OK`）；`node scripts/build-client.mjs` → `dist/client.js` **189256 字节**（source hash `faed5e9cef7db24c`），重建后 `git status` 无 `dist` 差异 |
| 发布提交 / tag | `fd9cf03 release: v0.10.0 — Skill 实例验收`（`package.json` `0.10.0`，2026-10-05 07:45:50 +0800，**7 个文件 / +69 −54**）= `origin/main`；tag `v0.10.0` → 注释对象 `ae5c08a9f3b32af100d87135305293616d545c20`，解引用到 `fd9cf03e04218358553021e99215cb48ee7d4e9c`（打在发布提交上，符合规则） |
| GitHub Release | <https://github.com/PolinniZhong/dsh-skill-intelligence/releases/tag/v0.10.0>（2026-10-04T23:48:02Z 发布，`Latest`、非 prerelease、非 draft），正文取 `CHANGELOG.md` 的 `## 0.10.0` 段（14 行） |
| npm | **`beta` 与 `latest` 都指向 `0.10.0`**（由推 tag 触发的 CI 自己发布，不是本地 `npm publish`；`npm view` 从 `0.9.2` 变为 `0.10.0` 约用 3 分钟，符合历史传播延迟）：发布提交**先推**，`gitHead` 就是 `fd9cf03e04218358553021e99215cb48ee7d4e9c`；包名仍是 `dsh-skill-trace`；**45 个文件 / 包体 507865 字节（≈496 kB）/ 解包 1596043 字节 / shasum `fb58339bd51f9b34279d28ad9c8dfb6fff47696b`**；npm 记了 **provenance**（sigstore `logIndex=3078941896`） |
| 净室安装 | 空目录 `npm i dsh-skill-trace@0.10.0` 通过：版本 `0.10.0`、`dependencies` **为空**、`dist/client.js` **189256 字节**（与本地构建同口径）、`src/core/` **30 个 `.mjs`**（含这一版新增的 `skill-instance-test.mjs`）、`src/storage/` **6 个**、宿主入口可 `require`（导出 `apply` 等）；**`test/` 不随包发布** |
| 推送 / 凭证 | 2026-10-05 探针：`github.com` 直连**超时**（`Failed to connect to github.com port 443 after 75013 ms`），改用 `--resolve` 逐个试：`20.27.177.113` → **200**、`140.82.112.3` → **200**、当天 DNS 给出的 `20.205.243.166` → **连不上**；最终 `git -c http.version=HTTP/1.1 -c http.curloptResolve=github.com:443:20.27.177.113 push` 成功（`b1c4e6c..fd9cf03 main -> main`，tag 为新推）。**本地一个 npm 凭证都没用到**（OIDC trusted publishing 自己发布）——§5.1 那张旧 GAT 与 web-login token 这次都没碰 |
| CI（`.github/workflows/publish-npm.yml`） | 推 tag 自动触发 run [37245035576](https://github.com/PolinniZhong/dsh-skill-intelligence/actions/runs/37245035576)（`push`，分支 `v0.10.0`，2026-10-04T23:47:40Z，**24 秒，绿**）：闸门全过 → `发布（latest）` → `+ dsh-skill-trace@0.10.0`（并把 provenance 发到 sigstore）→ `第二个标签` → `+beta: dsh-skill-trace@0.10.0`。**这一版没有出现过红 run**：版本在 npm 上不存在，走的是真正的 publish 分支（不是「跳过发布 + 黄色通知」那条路） |

### 6.0.7 本次 `v0.9.2` 的实际结果（2026-10-03）

| 项 | 结果 |
|---|---|
| 本地门槛 | **561 项测试全绿**；**28 组守卫全 OK**（含 `RELEASE_ASSETS_IN_SYNC_OK` 与 `GUARD_MARKERS_ARE_BACKED_OK`）；`node scripts/build-client.mjs` → `dist/client.js` **170324 字节**（source hash `66dd0b76118e7b85`），重建后 `git status` 无 `dist` 差异 |
| 发布提交 / tag | `1811d98 release: v0.9.2 — Skill 验收 / Skill Modify / 已安装列表排序`（`package.json` `0.9.2`，2026-10-03 10:26:02 +0800，33 个文件 / +7308 −255）= `origin/main`；tag `v0.9.2` → 注释对象 `b5f1e0c414e2e5d6020689b54745ef6ee517d3c3`，解引用到 `1811d986979423d4b03324293851314ad5665d11`（打在发布提交上，符合规则） |
| GitHub Release | <https://github.com/PolinniZhong/dsh-skill-intelligence/releases/tag/v0.9.2>（2026-10-03 02:26:24 UTC，`Latest`、非 prerelease、非 draft），正文取 `CHANGELOG.md` 的 `## 0.9.2` 段（72 行） |
| npm | **`beta` 与 `latest` 都指向 `0.9.2`**（`npm publish` 与 `npm dist-tag add` 都立即返回成功，注册表读侧约 2 分钟内可见）：发布提交**先推**，`gitHead` 就是 `1811d986979423d4b03324293851314ad5665d11`；包名仍是 `dsh-skill-trace`；**44 个文件 / 包体 463.1 kB / 解包 1474857 字节 / shasum `db47bdb987fc2cfb2eaa9c2e8dc4aeb6c6009c02`** |
| 净室安装 | 空目录 `npm i dsh-skill-trace@0.9.2` 通过：版本 `0.9.2`、`dependencies` 为空、`dist/client.js` **170324 字节**、`src/core/` **29 个 `.mjs`**（含新增的 `skill-profiles.mjs` / `skill-validation.mjs` / `skill-modification.mjs`）、`src/storage/modification-snapshot-store.mjs` 在、宿主入口可 `import`（导出 `apply` / `createSessionMutationQueue` / `name` …） |
| 推送 / 凭证 | 2026-10-03 探针：四个地址（`20.27.177.113` / `140.82.113.4` / `140.82.121.4` / `140.82.112.3`）此刻全回 `200`；用 `20.27.177.113` 推送成功（`fc12276..1811d98 main -> main`，tag 为新推）。**凭证踩坑**：`~/.npmrc` 里 2026-10-02 换上的 web-login token 已失效（`https://registry.npmjs.org/-/whoami` 回 **401**），本次改用备份里的旧 GAT（`~/.npmrc.bak-before-2fa-login-20261002-2137`：`whoami` 200 / 账户级 `/-/npm/v1/user` 403）发布 —— 它到 2027-01 前仍能直接 publish；使用时写进 `/tmp/npmrc-dsh-publish`（`600`，不进仓库），`~/.npmrc` 保持原样。**下一版发布前先跑一次 `npm whoami`，401 就重新 `npm login --auth-type=web`**（§5.1） |
| 凭证复检 | **2026-10-05 再测一次**：`npm whoami`（读 `~/.npmrc`）→ **E401**（那张 web-login token 仍失效）；`~/.npmrc.bak-before-2fa-login-20261002-2137` 经临时 userconfig（`600`，测完即删）→ **`whoami` = `polinni`** ✓；另一份 `~/.npmrc.bak.1788094194` → **E401** ✗。⇒ 直接 publish 只能走**第一份备份**那条临时 userconfig 路径；**首选仍是推 `v*` tag 让 OIDC workflow 发布**（不需要任何本地凭证）。 |
| CI（`.github/workflows/publish-npm.yml`） | **那天先后出现过三条红色 run，它们都不是「CI 验证失败」，红的只有 `发布（latest）` 这一步**：① 推 tag `v0.9.2` 自动触发的那条（`push`，02:26:18 UTC，sha `1811d98`）→ `npm error code ENEEDAUTH`，因为那时 npm 侧还没配 trusted publisher —— 真正的发布是随后按上一条用本地凭证做的；② 手动探针（10:49）→ 同样 `ENEEDAUTH`；③ 手动探针（10:52，npm 侧配好之后）→ `cannot publish over the previously published versions: 0.9.2`，**这是成功信号**（OIDC 兑换成功，红只因版本已存在）。三条里的 checkout / setup-node / `npm install -g npm@^11.5.1` / 版本号比对 / `npm ci` / 闸门（`node --check` + `npm test` + `npm run verify`）**全部是绿的**。**根因当天就修掉了**：workflow 加了「版本已在 npm 上 → 跳过发布 + 黄色通知」的判断与 `probe=true` 模式，随后那次探针 run `37102903688`（sha `b6ce853`）**绿色通过**、注册表未被改动（见 §5.2b）。**上面这三条红 run 已在 2026-10-03 从 Actions 删除**（`gh run delete`）——它们无法变绿（`gh run rerun` 实测仍 failure：重跑用的是 `1811d98` 那份旧 workflow），而这条 workflow 现在只剩一条绿色 run；「当时为什么会红」的记录就留在这里与 §5.2b。 |

### 6.0.8 本次 `v0.8.0` 的实际结果（2026-10-02）

| 项 | 结果 |
|---|---|
| 本地门槛 | **474 项测试全绿**；**25 组守卫全 OK**（含 `RELEASE_ASSETS_IN_SYNC_OK` 与 `GUARD_MARKERS_ARE_BACKED_OK`）；`node scripts/build-client.mjs` → `dist/client.js` **142672 字节**（source hash `f53a7ac5965b38b0`），重建后 `git status` 无 `dist` 差异 |
| 发布提交 / tag | `9a61387 release: v0.8.0 — Skill 演进：血缘 / 差异 / 界面`（`package.json` `0.8.0`，2026-10-02 20:51:40 +0800）= `origin/main`；tag `v0.8.0` → 注释对象 `783c4b2ffd1f3aa2ad6913df8afd3bbf623fd091`，解引用到 `9a61387`（打在发布提交上，符合规则） |
| GitHub Release | <https://github.com/PolinniZhong/dsh-skill-intelligence/releases/tag/v0.8.0>（2026-10-02 12:52:00 UTC，`Latest`、非 prerelease），正文取 `CHANGELOG.md` 的 `## 0.8.0` 段 |
| npm | **`beta` 与 `latest` 都指向 `0.8.0`**（注册表 `12:54:23 UTC` 生效，传播约 2 分钟；`npm dist-tag ls` 起初仍回 `0.7.1`，以 cache-busted packument 为准）：发布提交**先推**，`gitHead` 就是 `9a61387`；包名仍是 `dsh-skill-trace`；**40 个文件 / 包体 386.1 kB / 解包 1.2 MB / shasum `42a51dca83c74225d5239d34a985f56892e425fe`** |
| 净室安装 | `npm i dsh-skill-trace@0.8.0` 通过：`dist/client.js` **142672 字节**、`src/core/skill-lineage.mjs` / `src/core/skill-diff.mjs` / `src/storage/skill-lineage-store.mjs` 都在、宿主入口可 `require`（导出 `apply` / `createSessionMutationQueue` …）、`dependencies` 为空 |
| 推送 | 2026-10-02 探针：`140.82.121.4` / `140.82.112.3` / `20.27.177.113` / `140.82.113.4` 此刻全回 `200`（前两个在 0.7.1 发版时超时）；用 `20.27.177.113` 推送成功（`3a1bf0a..9a61387`）。**`-c http.curloptResolve` 的写法是 `HOST:PORT:ADDRESS`（冒号分隔）**——写成 `github.com:443,<IP>` 会报 `Couldn't parse CURLOPT_RESOLVE entry 'github.com:443,<IP>'` |

### 6.0.9 上一版 `v0.7.1` 的实际结果（2026-10-02 已执行）

| 项 | 结果 |
|---|---|
| 发布提交 | `74a161d release: v0.7.1 — 品牌迁移：DSH Skill Intelligence（DSH Skill 智能实验室）`（`package.json` `0.7.1`） |
| `origin/main` | `74a161de0ca1b619a1389a942ddbe88b78fa5f7c` —— 与本地 `main` **0 领先 / 0 落后** |
| tag | `v0.7.1` → 注释对象 `8abbacee672154beae23d72332b29fd76c0c0e63`，解引用到 `74a161d`（打在发布提交上，符合规则） |
| GitHub Release | <https://github.com/PolinniZhong/dsh-skill-intelligence/releases/tag/v0.7.1>（`Latest`，`prerelease=false`、`draft=false`），正文取 `CHANGELOG.md` 的 39 行 `## 0.7.1` 段 |
| npm | **`beta` 与 `latest` 都指向 `0.7.1`**（§5 本次已执行）：发布提交 `74a161d` **先推**，`gitHead` 就是它；37 个文件 / 包体 348.0 kB / 解包 1.1 MB / shasum `2379892b6fe5a61ba5d00502545a707982e8fb13`；注册表传播有延迟 |
| 本地门槛 | **429 项测试全绿**；**23 组守卫全 OK**（含 `RELEASE_ASSETS_IN_SYNC_OK` 与 `GUARD_MARKERS_ARE_BACKED_OK`）；`node scripts/build-client.mjs` → `dist/client.js` **129315 字节**（source hash `58ed0ec27f941c3f`），重建后 `git status` 无 `dist` 差异 |
| 附属产出 | 向 `awesome-dsh-plugin/awesome-dsh-plugin` 投稿：PR [#6351](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin/pull/6351)，只加 `data/plugins/PolinniZhong__dsh-skill-intelligence.yml`（`category: skill`） |

### 6.0.10 上一版 `v0.7.0` 的实际结果（2026-10-02 已执行）

| 项 | 结果 |
|---|---|
| 发布提交 | `5fac5d9 release: v0.7.0 — Skill 理解与复用：读得懂、存得住、复刻得走`（`package.json` `0.7.0`） |
| `origin/main` | `5fac5d961fa7b01e91ef02f81c76c85a1dcee431` —— 与本地 `main` **0 领先 / 0 落后** |
| tag | `v0.7.0` → 注释对象 `9ceb019ba63039a8e56635d43ca00298b92a830b`，解引用到 `5fac5d9`（打在发布提交上，符合规则） |
| GitHub Release | <https://github.com/PolinniZhong/dsh-skill-trace/releases/tag/v0.7.0>（`Latest`，`prerelease=false`、`draft=false`），正文取 `CHANGELOG.md` 的 266 行 `## 0.7.0` 段 |
| npm | **`beta` 与 `latest` 都指向 `0.7.0`**（§5 本次已执行）：口径提交 `9800098` **先推**，`gitHead` 就是它；37 个文件 / 346.6 kB / 解包 1070413 字节 / shasum `015bbf75aee07c5dd921fdc093727e2795c1d155`；约 3.5 分钟后注册表才对上；空目录安装验证通过 |
| 本地门槛 | **429 项测试全绿**；**23 组守卫全 OK**（含 `GUARD_MARKERS_ARE_BACKED_OK` 与 `RELEASE_ASSETS_IN_SYNC_OK`）；`node scripts/build-client.mjs` → `dist/client.js` **129280 字节**（source hash `31d39c71f13aeeb8`），重建后 `git status` 无 `dist` 差异 |

### 6.0.11 上一版 `v0.6.1` 的实际结果（2026-10-01 已执行）

| 项 | 结果 |
|---|---|
| 发布提交 | `b3bc500 release: v0.6.1 — SKILL.md 面板不再被框架层压成 2px`（`package.json` `0.6.1`） |
| `origin/main` | `b3bc500744dc1ced6365c31fe87f1bc19f8c000d` —— 与本地 `main` **0 领先 / 0 落后** |
| tag | `v0.6.1` → 注释对象 `dee6a27926abab3fc1deb91dcc263893c9a3fd63`，解引用到 `b3bc500`（打在发布提交上，符合规则） |
| GitHub Release | <https://github.com/PolinniZhong/dsh-skill-trace/releases/tag/v0.6.1>（`Latest`，`prerelease=false`、`draft=false`），正文取 `CHANGELOG.md` 的 29 行 `## 0.6.1` 段 |
| npm | **`beta` 与 `latest` 都指向 `0.6.1`**（§5 本次已执行）：33 个文件 / 293.8 kB，shasum `bc30888…`，`gitHead` `c27da14`；`npm publish` 返回 **202**，注册表 `latest` 约 **6 分钟**后才对上；净室安装验证通过 |
| 本地门槛 | 397 项测试全绿；全部守卫 OK（含 `RELEASE_ASSETS_IN_SYNC_OK`——它先抓到了 README 安装示例还写着 `#v0.6.0`）；重建后 `dist/client.js` 108839 字节（source hash `88295843d1d2553e`） |
| 活体验证 | 运行中的宿主在 `http://127.0.0.1:3080/plugins/?…dsh-skill-trace/client.js…` 返回的合并 bundle（200、5.59 MB）里 grep 到 `flex:0 0 auto;height:min(72vh,640px)`——**这一版是纯客户端改动，这条规则就是它的指纹**。注意客户端 bundle 由 DSH 插件加载器读取，插件自己**不**暴露 client 路由：`/skill-trace/client.js` 与 `/plugins/dsh-skill-trace/client.js` 都是 404，别拿它们当探针；宿主路由 `/skill-trace/context` 与 `/skill-trace/catalog` 都是 200 |
| 渲染台实测 | `.st-detail-doc` 高度 **2px → 640px**，内部滚动区 clientHeight **24 → 539** / scrollHeight 4233；主内容区 scrollHeight 3399 |
| README 五张截图 | 用 Chrome for Testing 以真实 1600×1050 视口重拍后转 jpg：`skill-list.jpg` 69384B / `installed-skills.jpg` 334705B / `skill-detail.jpg` 266250B / `skill-detail-table.jpg` 289567B / `skill-detail-zh.jpg` 335350B |

### 6.0.12 上一版 `v0.6.0` 的实际结果（2026-10-01）

| 项 | 结果 |
|---|---|
| 发布提交 | `9e9e6b3 release: v0.6.0 — Skill 详情拆成四层：框架 / 运行逻辑 / 步骤证据 / 表格`（`package.json` `0.6.0`） |
| `origin/main` | `9e9e6b3f906ab995e99d078ac0e0be025110a1a3` —— 与本地 `main` **0 领先 / 0 落后** |
| tag | `v0.6.0` → 注释对象 `a0462c21087f00cd76974817224fb73c132fd645`，解引用到 `9e9e6b3`（打在发布提交上，符合规则） |
| GitHub Release | <https://github.com/PolinniZhong/dsh-skill-trace/releases/tag/v0.6.0>（`Latest`），正文取 `CHANGELOG.md` 的 69 行 `## 0.6.0` 段 |
| npm | `beta` 与 `latest` **仍都是 `0.4.0-beta.66`** —— §5 整节按计划跳过，这是**已知状态**不是漂移 |
| 运行中的 profile | `core-020`，`node_modules/dsh-skill-trace` 是 **`link:` 到工作区**的软链（`~/.dsh/profiles/core-020/package.json:15`），所以它**已经**在读 `0.6.0`，**不需要**执行 §6.2 的 GitHub 安装 |
| 宿主探针 | `/skill-trace/context` 200、`/skill-trace/catalog` 200；真实会话 `skills` 列表 `ui-craft` / `available` / `runCount 1` |

> `npm view` 若报 `EPERM … Your cache folder contains root-owned files`，是**本机 `~/.npm` 属主问题**，与发布无关；加 `--cache /tmp/npm-cache-probe` 即可读到 dist-tags。

### 6.1 从运行中的进程反查它加载了什么

```bash
lsof -p "$(cat ~/.dsh/.harness.pid)" | grep -o '\.dsh/profiles/[a-z0-9-]*' | sort -u
```

（备选：`ps -p "$(cat ~/.dsh/.harness.pid)" -o command= | tr ' ' '\n' | grep -A1 profile`。
注意 `tr` 会把 `--profile` 和它的值拆到相邻两行，**第一次排查时用了 `| tail -1` 取错行，
拿到的是端口号 `3080`**，差点又错过根因。）

### 6.2 往**上一步查到的** profile 安装

```bash
# npm 与 github: 两种写法都能用（0.6.1 起两处都有），这里用 github: 写法（与 README 的安装示例一致）
dsh plugin --profile <上一步的输出> add "github:PolinniZhong/dsh-skill-trace#v0.7.0&path:/"
```

### 6.3 版本一致

pin（`~/.dsh/profiles/<p>/package.json` 里的依赖声明） == lockfile ==
`~/.dsh/profiles/<p>/node_modules/dsh-skill-trace/package.json` 的 version == 已发布 commit。

### 6.4 内容一致

已装 `src/` 与已发布 commit 逐文件 sha256 比对。`diff -rq` 无输出即可。

### 6.5 行为探针 —— **这是唯一能真正回答问题的一步**

前四步都只是**必要条件**：它们证明的是「我装的那个目录是对的」，
而不是「用户运行的是我装的那个目录」。

```bash
# 探针：/skill-trace/catalog 是 beta.69 才有的端点，更早的进程对它只会回 404
curl -s "http://127.0.0.1:3080/skill-trace/catalog?sessionId=probe"

# 第二枚探针：beta.69 新增的翻译端点（GET 应当 404/405，POST 才存在）
curl -s -X POST -H 'content-type: application/json' -d '{}' \
  "http://127.0.0.1:3080/skill-trace/translate"

# 对照组：老路由，用来确认探针本身没写错
curl -s -o /dev/null -w "%{http_code}\n" "http://127.0.0.1:3080/skill-trace/context?sessionId=probe"
```

`/skill-trace/catalog` 是这一版区分「新代码在不在跑的进程里」最干净的一枚探针：它在 beta.68 及更早的进程上根本不存在。`sessionId=probe` 不是真会话，Registry 解析不出来，因此 `installed` 会是 `null`——**空数据也是 200**，探针要证明的是「这个端点存在并答得出来」，不是「它有数据」。发布前再拿一个**真实会话 id** 跑一次，确认 `coverage` 为 `complete`、`skills[]` 非空。

期望（2026-10-01 在运行中的宿主上实测）：

```json
{"ok":true,"sessionId":"probe","workspaceLabel":"工作区未连接",
 "list":{"schemaVersion":1,"sessionId":"probe","scope":"session-loaded-skills-only",
         "skills":[],"skillCount":0,
         "limitations":["registry-unavailable-so-descriptions-and-definition-status-are-missing"]}}
```

`sessionId=probe` 不是真会话，所以**空列表也是 200**——探针要证明的是「这个端点存在并答得出来」，
不是「它有数据」。对照组返回 `200`。若探针返回 `404` 或 `{"ok":false,"error":"not found"}`，
说明**新代码不在运行中的进程里**；若返回 `400 {"ok":false,"error":"sessionId 必填"}`，
说明参数没被解析，同样是旧代码。

### 6.5b 中文预览：证明**这一次的修复**在跑的进程里

`0.4.0-beta.69` 里的中文预览在用户手里连败五次，五次的原因各不相同（见 `CHANGELOG.md` 的 `#### 二之一` / `#### 二之二`）。上面那枚 `/catalog` 探针只能证明「beta.68 之后的代码在」，**证明不了第五次修复在**——所以这一版多一枚探针。

**宿主侧**（要真跑一次翻译，一到三分钟；发布会话本来就要验这一条）：

```bash
SID=$(ls -t ~/.dsh/sessions | head -1)                       # 挑一个真实会话
curl -s "http://127.0.0.1:3080/skill-trace/skill?sessionId=$SID&skillName=ui-craft" \
  | python3 -c 'import json,sys; d=json.load(sys.stdin); print(d["skill"]["definition"]["content"]["sha256"])'
# 拿上面那个 sha256 去翻译；把输出存文件，别打屏
curl -s -X POST -H 'content-type: application/json' \
  -d "{\"sessionId\":\"$SID\",\"skillName\":\"ui-craft\",\"sourceSha256\":\"<上一步的 sha256>\"}" \
  --max-time 900 "http://127.0.0.1:3080/skill-trace/translate" -o /tmp/translate-probe.json
python3 -c 'import json; d=json.load(open("/tmp/translate-probe.json")); print(sorted(d))'
```

| 输出 | 说明 |
|---|---|
| `['chunkCount','fallbackChunks','fallbackReasons',…]` | 分段策略与段级原因在**运行中的宿主**里 —— `10dc8be` 之后的代码 |
| 只有 `['code','error','ok','violations']` | 宿主还是旧的（`violations` 是整篇校验时代的返回形状） |
| `ok: true` 且 `fallbackReasons` 为空 | 这一版翻译成功了 |

**第五次修复本身**（`looksUntranslated` / `alignHeadingLevels` / 拆段重试）**没有独立的探针**：宿主不对外报版本号，而它的表现只在模型犯错时才可见。这一条靠 §6.4 的逐文件 sha256 比对来钉 —— 已安装 `src/` 与已发布 commit 一致，那 `13a68df` 就一定在。**不要为了一个探针去加一条新路由**，那会引入一个只有发布时才被走到的新分支。

**客户端侧**：横幅里出现「**模型把原文原样返回了**」这九个字，说明 `13a68df` 的客户端在跑（这个字符串是那一版才加进 `TRANSLATION_RULE_TEXT` 的）。它是 `dist/client.js` 里的内容，同样由 §6.4 的文件比对覆盖。

### 6.5c 反例：没有新路由的那一版，就没有路由探针

> **这是历史记录，不是本版的形状。** `1.0.0`（V1.0）**有**新路由（第 13 条 `POST /skill-trace/evaluation`），所以它照 §6.5 的路由探针走；下面这一段留的是「某一版没有任何新路由时，验收只能靠人眼」的实例。

四层（框架 / 本次运行逻辑 / 步骤证据 / 表格）全在客户端，它们的视图模型也只在 `buildSkillDetail()` 里
组装（`src/core/skill-view-model.mjs` 新增两支 import，宿主 `src/dsh/host/index.js` 一行没改，路由表
仍是那七条）。所以 §6.5 的两枚探针**能证明宿主是新的，但区分不了这一版的前后** —— 它们在这一版之前
就是 200。

这一版唯一能证明「客户端是新」的静态手段仍是 §6.4 的逐文件 sha256，而**动态手段只有重启后的人眼**。
验收清单见 `01_重构方案/发布会话验收清单.md`；最小的一组是：打开一个详情页（**用 `ui-craft` 这类复杂
Skill，不要用四步的示例**），主内容区从上到下应依次是「Skill 框架」（多个角色模块 + 一个「声明流程」
子模块 + 一个「渐进披露」子模块）、「本次运行逻辑」（五段，每段带状态与事实）、「步骤证据」，
最后才是 `SKILL.md`；框架里每个小节的右侧是**观察**状态或不可点的行，不是「已执行」；把文档滚到
任何一张表，应看到带边框的真表格，而不是一列竖线。

**一段话就能判断反了没有**：如果「Skill 框架」还是那条 `01 → 02 → 03 → 04`，说明跑的还是旧 bundle；
如果界面里出现「已执行」「未执行」「已完成」「已加载」「已读取」中的任何一个，那是**旧行为**或
**改错了** —— 这一版刻意只允许说「暂无足够证据」。两组禁用词分别由 `FLOW_EVIDENCE_FORBIDDEN` 与
`RUNTIME_LOGIC_FORBIDDEN` 定义，`SKILL_FRAMEWORK_OK` 逐条查解析后的标签。

### 6.6 重启宿主，然后**重跑 6.5 与 6.5b**

宿主把代码读进内存后不会自动换。不重启就跑 6.5 得到的是旧的答案。

### 6.7 中文预览的寿命（人眼，一分钟）

这一条**没有任何探针能替**，因为它一半在客户端、一半在用户的操作顺序里：

1. 在详情页点「翻译」，等出中文 → 返回列表 → 打开**另一个** Skill → 再切回原来那个 → **中文预览还在**（不该重译）。
2. 完全退出 DeepSeek Harness 再进来 → 那个 Skill 的译文**应该是没有的**（缓存只活在插件进程里，`src/core/translation-cache.mjs`）。

第 2 步失败（退出后译文还在）意味着它落盘了 —— 那是 `FR-UI-047` 违规，比功能没做更严重，必须当事故处理。

---

## 7. 两个必须记住的陷阱

### 7.1 客户端路径在启动时解析，文件在请求时读取

| 阶段 | 行为 |
|---|---|
| 宿主启动 | 解析 `package.json` 的 `exports['./client']`，记下**路径字符串** |
| 浏览器请求 | 读该路径**当时的**文件内容 |

所以插件在宿主运行期间被替换版本、且新旧版本的 `./client` 指向**不同文件**时，
宿主仍记着旧路径，而该文件已被新版换成不带 `window.__ModuleLoader__.load({...})` 注册包装的普通模块
→ 外壳把它原样发给浏览器 → **它从不注册 → 插件界面静默消失**。

> **安装插件后必须立即重启宿主。中间的窗口期插件界面会消失。**
> 这不是可选步骤。

### 7.2 验收有五个层次，缺一层就有盲区

| 层次 | 回答的问题 | 何时覆盖 |
|---|---|---|
| 单元 / 契约测试 | 模型算得对吗 | 每次 |
| `verify-project` 守卫 | 结构约束还在吗 | 每次 |
| **对运行中的宿主打接口** | **这个端点真的在跑的进程里吗** | 6.5 / 6.5b |
| **渲染台截图（近似应用）** | **画面照着真实载荷长得对吗** | 改界面后 |
| **真实应用里复现 + 人眼看** | **用户看到的就是这个吗、可读吗** | 发布前 / 发布后手动 |

前两层全绿**不能**替代第三层。曾经出现过：单元测试、契约测试、verify 全绿，
而折叠节点在界面上把「24 个节点」写错的情况——因为缺陷在「客户端拿哪个数字去显示」，
不在「模型算得对不对」。

**第四层也不等于第五层。** `0.4.0-beta.67` 一度把渲染台当成了终点，结果两个缺陷都只在真实应用里出现：

- 渲染台的 `?view=` 默认值是 `map`，于是它**自带一个视图选择**，把「宿主给的旧偏好要不要被尊重」
  这整条分支短路掉了——所有截图都没走过那条路径。现在渲染台不写默认值，偏好只能靠载荷演示。
- 渲染台只截**最后一帧**。React #310 要两帧才出现（第一帧 loading、第二帧有数据），
  所以截图永远看不到它。抓到它的是用 CDP 连上真实应用、点开那个标签页、读 console。
- 它**不加载宿主主题**。所有 `--dsw-alias-*` 都退回渲染台自己的回退值，所以「暗色下看不看得清」
  在渲染台上永远显示为正常。

最后一行是**至今仍未完全自动化**的一层：布局是否重叠、两个页面在 DSH WebView 里是否真的可读、
标签页会不会整片空白。只有人看过才算数。

---

## 8. 收尾

```bash
git status --porcelain   # 应为空
git log --oneline -1     # 应是 release commit
```

回到 `README.md` 确认「当前公开版为」写的就是刚推的那个版本——
**如果 tag 没推成，这一行就是假话**，而它是这份文件里最容易被别人复制的一行。
