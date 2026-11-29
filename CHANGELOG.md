# BirdCoder 更新日志

本文件只记录**当前版本**——`##` 标题就是本次发布打的 tag，不累积历史版本条目；往期条目随各自版本的提交保留在 git 历史里（`git log -p CHANGELOG.md`）。「上游变更」按该 tag 内的实际提交归纳并注明来源（上游发布该版 Release notes 时以其正文为准并核对仓库落点）；「BirdCoder 本次更新」记录 fork 在该版本上的自有变更（SDKWork 组件、品牌、打包与部署等），不受上游发布节奏影响。

## 0.2.3-alpha.3（fork 同步 2026-11-28）

本版本把 `deepseek-ai/deepseek-harness` `master` 的 **0.2.3-alpha.3 发布工作线**完整合入 fork。上游从上一合并基底 `dsh-v0.2.3-alpha.2`（`4b399c39a6`）推进到 `841f76d3c5`（`Merge pull request #9462 ... worktree-release-dsh-0.2.3-alpha.3`），相对基底新增 **1150 个提交（其中 934 个非 merge 功能/修复提交）、6033 个文件变更**（+249458 / −32204）。合并保留真实双亲 merge commit（`dbc0e79e07`，双亲 `e137551bfb` + `841f76d3c5`），上游 1150 个提交记录、commit message 与代码注释逐字随合并进入仓库（`git rev-list HEAD..upstream/master = 0`）。合入后另有一次 `fix(merge)` 修复三方并集在 6 个 JSON 清单里的分隔符与重复键问题（`854f8c4952`）。

### 上游变更（deepseek-harness 0.2.3-alpha.3）

以下按该工作线内的实际提交归纳，并逐项核对仓库落点；上游尚未为 tip 打独立 release tag（当前 `git describe` 为 `dsh-v0.2.3-alpha.2-1150-g841f76d3c5`），故按提交正文归纳而非 Release notes 正文。

#### 会话、Sidechat 与 SQLite 存储

* **Sidechat / 会话来源分类**：side conversation 记录 `parentSession` 来源，消费者按 origin 分类（`feat(session): record a side conversation's source as parentSession`）；侧边会话在 UI 中隐藏并按来源区分（`feat(sidechat): record side origin and hide side conversations`）；`/side` 在最近完成的 Turn 处分叉，与普通 fork 一致（`feat(sidechat): fork /side at the latest completed Turn`）。
* **SQLite 会话事件改为行式存储**（`feat(session)!: store SQLite events as rows with derived tables`，破坏性变更）：配套提供派生表；`feat(session): archive idle SQLite Sessions and add on-demand store compaction` 增加空闲会话归档与按需压缩。
* **收件箱认领恢复**（`feat(agent-loop): recover inbox claims before step start`）：步骤开始前恢复未完成的 inbox 认领，避免并发丢任务。
* **待办提醒**：提醒智能体核对过期任务列表（`feat(todo): remind agents to reconcile stale task lists`）。

#### 客户端插件加载与 /client 子路径

* **动态插件加载**：三个 Client 包改为立即动态插件加载（`feat(client): load three Client packages as immediately dynamic plugins`），构建期 `<request>/client` 交由模块表处理（`feat(client): leave <request>/client to the module table at build time`），并发布动态 bundle 的依赖样式资源（`feat(client): publish dependency stylesheet assets from dynamic bundles`）、加载包内 chunk 依赖（`feat(client): load package-local chunk dependencies`）。
* **`/client` 子路径导出**：三个 Client 包暴露 `/client` 子路径（`feat(client): expose the /client subpath of three Client packages`）；脚本侧在包根复用 `./client` 类型时强制要求 `/client`（`feat(scripts): require /client where the package root reuses ./client types`）。
* **SlotMap 合并**：脚本在两种 `ui-slots` 模块名下都能读取 SlotMap 合并结果（`feat(scripts): read SlotMap merges under both ui-slots module names`）。

#### 审阅（Forge）与工作树

* 审阅页支持从活动行打开单个提交的变更、默认以会话自身 HEAD 对比其它分支、按分支/worktree 展示其它分支并保留本地改动行（`feat(forge)` 系列）；本地改动视图支持 stage/unstage/restore 文件（`#9166`）并显示相关会话的 checkout。
* 子智能体默认模型可在 Plugins 页选择（`feat(subagent): choose a default Subagent model on the Plugins page`）。

#### MCP、连接器与多模态

* Connectors 标签把自定义 MCP server 行按连接器行样式绘制，并在动作插槽提供「Add MCP server」（`feat(client-ui-connectors)` 两条）；`mcp-manager` 把受管 server 声明为 servers 字典旁的独立行。
* **帧转发预览**：新增 frame forwarding 共享纹理接口与传输（`feat(desktop): add shared texture interface and transport`）、视频帧转发（`feat(frame-forwarding): video-frame forwarding support`，`#8440`）、实验性 Office 预览 bundle（`#8441`）。
* **CUA**：PTC 模式推荐联动 Settings Agent 预设，Windows 权限面板告警与引导重做，应用同意按权限属性匹配；沙箱接受更弱的 `sandbox_permissions` 请求作为 no-op。

#### 桌面与发布

* 桌面设置迁移到 v1、未解锁频道锁定 stable 并发送 feed 头；桌面发布器把目标频道与打包频道解耦（`feat(desktop-publisher)`）。
* CLI 源码启动内存耗尽时留下 heap 诊断（`feat(cli): leave heap diagnostics`）；DeepSeek 推理请求头标记子代理与直接父会话（`feat(llm)`，`#9298`）。
* `/client` 类型面与 vendor、脚本检查工具随上述结构同步（`feat(scripts)` 系列）。

### BirdCoder 本次更新（fork 自有）

本版本 fork 侧在合并前提交了一整批 SDKWork 一方能力（`e137551bfb` 及其前序 6 个提交），并在合并中按 fork-first 全部保留：

* **MCP Connector 一方化**（`feat(sdkwork): migrate MCP connector ...`）：`plugins/dsh-mcp-connector` 迁移为 `plugins/sdkwork-mcp-connector`，接入 SDKWork 云连接器目录（`sdkwork-catalog` / `fetchSdkworkCatalogEntries`），host 注入服务、面板页与消息协议一并随包发布；上游侧的 MCP 增强（受管 server 独立行、Connectors 动作插槽）在合并后并存。
* **一方 SkillHub 安装能力**：新增 `packages/host/sdkwork-skillhub`（安装器、路由、共享契约、双语 README 与测试），把云端技能安装收进 fork 自有 host 包。
* **专家与技能目录页**：`ui-sdkwork-markets` 新增 `ExpertsCatalogPage`、`SkillsCatalogPage`、`expertUsage`、`skillsInstaller`，专家市场改为一方目录；`MarketsPage` 的搜索改由页头统一持有（header-owned search），插件面板、连接器主题与安装 toast 对齐；旧的 `ExpertMarketSurface` / `expertMarketPanel` 探针随之退役。
* **桌面多开发实例**：`feat(desktop): add per-lane development instances ...` 为各开发通道提供独立实例，并打磨市场页与移动端连接体验。
* **类型与门禁维护**：`tsconfig.base.json` / `tsconfig.host.json` / `tsconfig.client.ts` 与 workspace、lockfile 随新包同步；`client-runtime` 包清单与装配名册测试对齐。

### 合并保真与注意事项

* 保真审计（`upstream-merge-fidelity-audit.mjs HEAD`）：上游单边改动文件 5444 个，`DROPPED = 0`；上游文件缺失 35 项均为 fork 既有有意偏离（CI 四件套、whale 图标与 SVG、PWA 图标集、`render-app-icons.ts`、`app-icons.spec.ts`、`website/public/{favicon.svg,wordmark.svg}`、`scripts/release/publish.*`、agent locale JSON、postmortem 0003）；冲突标记 0、unmerged 0。
* BirdCoder 品牌在合并后复核：`Brand.tsx` 仍渲染 `BirdLogo` / `BirdWordmark`，官方名称槽未回退上游 `BrandWordmark`；`EmptyHero` 保留静态鸟标；`WelcomePage` 与 `SignInDialog` 仍渲染共享 `LoginPanel`；启动页 `createBootBrand()` 保持在位——图标、标语与登录面全部采用当前仓库版本。
* SDKWork 自有包、connector、skillhub、专家/技能市场、desktop carrier/app、fork tsconfig 引用与打包/CI 配置均取 fork 行为，上游新增功能在其旁并集；生成物与 lockfile 取 fork 侧内容。
* 三方并集在 6 个 JSON 清单（根 `package.json`、`apps/desktop-host/package.json`、`packages/bundle/web-app/package.json`、`packages/api/gateway/tsconfig.client.json`、`packages/test-support/client-runtime/package.json`、`.oxlintrc.json`）产生过缺分隔符与重复键，已由 `fix(merge)` 修复并通过 JSON 解析校验；后续编译/测试面的潜在问题按约定在合并完成后单独处理。
* 回归检查发现并集策略在 30 个源码文件里留下重复声明与语法破坏，已用真正的三方合并（`git merge-file --diff3`）逐块重建：保留 fork 定制（`FORK DIVERGENCE`、SDKWork、React 19 类型写法）的同时补回上游新增标识符（如 `sidebarAnimating`、`createDocumentPortal` 等）；全仓 14828 个源码文件复验 0 语法错误，品牌资产与登录面字节完整。

### 发布与打包修复

* **版本族对齐**：上游把 dsh 一方包推进到 `0.2.3-alpha.3`，fork 自有 92 个包仍停在 `alpha.2`，会让 `verifyReleaseVersions` 拒绝单一 tag 发布；已全部对齐到 `0.2.3-alpha.3`（505 个非 private 成员同版本，0 偏差）。
* **submodule 前移**：`plugins/dsh-im`（v5.10.0 → v5.11.0，8 提交）与 `plugins/dsh-better-sidebar`（→ v0.34.0-alpha.1，69 提交，含「适配 DSH 0.2.3-alpha.3 的 `/client` 入口」）更新到各自远端分支最新；其余三个已最新不动。
* **依赖规范**：本地保持 `pnpm-workspace.yaml` 的 `../sdkwork-*` 相对路径与 `workspace:*`，release 仍按 `sdkwork-sources.manifest.json` + `agent.workflow.json` 双 pin 的 git 仓库依赖 checkout（40 个 pin 双记录 0 偏差），遵循 sdkwork-specs。本地 sibling 比 pin 新造成的 `verify-sdkwork-dependencies` 提示不在打包 lane 路径上，未前移未验证的 pin。
* **打包门禁修复（main 上 Release 连续失败的真因）**：`Release (dsh)` / `Release (vendor)` 的 `pnpm install --frozen-lockfile` 报 `ERR_PNPM_OUTDATED_LOCKFILE` —— 根 `devDependencies` 缺 `pnpm-lock.yaml` 的根 importer 记录，且 `publint` 被 merge 丢失。已把 `dsh-tool-executor-native` / `dsh-tool-executor-ptc` 补入 lockfile 根 importer、`publint` 补回根 devDependencies（`scripts/publint-all.ts` 直接引用它）。同时 `patches/electron-updater@6.8.9.patch` 的 fork 版内容（新增 `sdkwork-daxuedazi-v` tag 前缀识别）与 lockfile 记录的补丁哈希不一致，已同步 `patchedDependencies` 与两处 `patch_hash=`。
* **依赖放置策略修复**：`verify-package-dependencies` 在 177 个包上通过 0 违规 —— `ui-sdkwork-experts` 把 5 个非 Cordis peer 并为 devDependencies、`dsh-typert-protocol` 归入 dependencies；`ui-sdkwork-markets` 的两次方构建输入（`@sdkwork/featured-contracts`、`@sdkwork/featured-pc-react`）移入 devDependencies；`client/web` 补回 `dsh-client-ui-dockkit` / `dsh-client-ui-primitives` / `dsh-client-ui-slots` 的 devDependencies 声明；`dsh-session#SessionId`（纯字符串 brand 构造）与 `dsh-system-prompt#PERSONA_PREFIX_SECTION`（分节名常量）补入安全导出分类。
* **版本门禁**：`release:verify --family dsh` 506 成员同版本、`--family vendor` 17 成员均通过，pack 顺序可解。

### 本仓库（sdkwork-daxuedazi）本次同步（2026-11-29）

本次从 `git@github.com:sdkwork-ai/sdkwork-birdcoder2.git` 的 `main`（`7a609758ca`，含 `deepseek-ai/deepseek-harness` `dsh-v0.2.3-alpha.3` 发布工作线）同步到当前 fork。合并基底 `b36e8836`：上游侧新增 **1165 个提交、6236 个文件变更**（+291390 / −36847），本仓库侧 **130 个自有提交**全部保留。采用真实双亲 merge commit，未 squash、未 rebase、未 cherry-pick，上游 commit message 与代码注释逐字进入历史；本节只记录当前 `0.2.3-alpha.3` 版本，不叠加历史版本条目。

#### 本仓库侧能力（合并前 130 个提交，全部保留）

* **发布与打包**：SDKWork 依赖 pin 统一到各 sibling 远端 `main`；容器 repair 支持按产物名只重建失败 lane（`repair-artifacts` / `repair-runs`），桌面与容器 bundle 成功任务原样复用；修复品牌化 NSIS `Name` 二次覆盖导致的 `warningsAsErrors` 失败、只重建镜像时被 GitHub 连带跳过的任务，以及 `@personalized-recommendations` 陈旧清单与版本族门禁。Release 命名沿用「项目名-版本」，安装期端口与数据卷路径可由环境变量覆盖。
* **品牌与 OEM**：OEM brand home 启动时保持空目录、不再接管上游 `~/.dash`；桌面按品牌派生 application id、发布仓库与回调协议；`daxuedazi://` IAM 回调、`~/.daxuedazi` home、学伴AI 显示名与三处鸟标栅格保持本仓库版本；桌面 shell 中英文文案、图标、标语与登录面全部沿用当前仓库。
* **桌面开发环境**：开发/线上双通道各自隔离 Harness home、浏览器数据、一次性项目、primary runtime 与 Web 页面快照，开发页烘焙 `standalone.development`、线上页烘焙 `cloud.production`；本次合并进一步并入上游的原生 addon 构建与 `launcher.lock` / `lane-instance.json` 通道实例登记。
* **客户端与插件**：settings-menu 抽出 persona UI 状态并精简桌面设置菜单；官方账号入口消费共享 `@sdkwork/iam-pc-official-accounts`；模板库恢复并纳入 Client 图；`ui-sdkwork-message-center` 与 `ui-sdkwork-template-library` 的版本与测试面标记对齐门禁。
* **环境与子模块**：分层环境 profile、部署凭据与引导令牌留在用户私有凭据库；`dsh-better-sidebar` → `44592dbb`（v0.34.0-alpha.1）、`dsh-im` → `6d49cfe6`、`sdkwork-deepseekbot` → ADR-0310 open Subpanel 默认；全仓双语配对重新记录。

#### 冲突处理（31 处，fork-first）

* 代码并集：`apps/desktop/src/main.ts` 采用上游 `DesktopHostProcess` 新对象参数签名，同时保留品牌 Web 端口 `DSH_DESKTOP_HOST_WEB_PORT`；`AccountMenu.tsx` 跟随上游 `/client` 导入路径并保留本仓库图标面；`WorkspaceBrowser.tsx` 并入上游 `useContextMenuOpener` 与本仓库 `requestWorkspaceAction` / `onSessionArchive`；`HeroShell.module.css` 保留本仓库的静态鸟标 hover 规则。
* `apps/desktop/scripts/dev.ts`：上游版本在线通道分支本身残缺（未导入 `parseArgs`、`online` 未定义、`prepareDevelopmentApp` 调用与新接口不符），故以本仓库可运行实现为底，并入上游新增的 `workspaceNativePackages()` 原生构建与 lane 实例登记 / launcher lock；品牌派生端口、页面快照校验与双通道环境烘焙保持本仓库行为。
* 上游主动迁移一律跟随：`plugins/dsh-mcp-connector` gitlink 随上游移除，功能由一方 `plugins/sdkwork-mcp-connector` 承载；专家市场探针与旧文档段落随上游退役；消息中心测试改用上游重命名 `message-center.host.spec.ts`。上游 `42cac852662` 删除的 installed-update 人工验收套件由后续上游 merge 复活了 15 个文件（其兄弟模块仍处于删除状态，导入悬空），本轮按上游删除意图重新清理，详见末节。
* 配置与文档：`.gitignore` 并集本仓库 ACL / dsh-market 忽略项与上游 artifacts 项；`desktop-host` 依赖同时保留本仓库 `dsh-host-authentication-desktop` 与上游 `dsh-shared-texture`；`web-app` 清单与 `pnpm-lock.yaml` 采纳上游（上游已把 fork 依赖重排到正确块）；i18n 哈希按已解决文档重新生成，未叠加历史记录。
* 全部 59 个删除项均为上游同批删除，无本仓库文件被误删；unmerged 与真实冲突标记均为 0。

#### 合并保真复核

* 祖先关系：`git merge-base --is-ancestor upstream/main HEAD` 为真，`git rev-list --count HEAD..upstream/main` 为 0，上游 1165 个提交全部随 merge commit 入树。
* 品牌/OEM：`FishLogo` 未进入 fork 表面，`BirdLogo` / `BirdWordmark` / `LoginPanel` / `createBootBrand()` 与鸟标栅格保持当前仓库版本；图标、标语、登录面与显示名未被上游覆盖。
* 按交付约定，编译与测试问题不在合并阶段处理，留待 merge 完成后单独收敛。

#### 增量同步（2026-11-29，上游后续 3 个提交）

首次同步 push 成功后，`upstream/main` 又从 `7a609758ca` 推进到 `0d9c9fd298`。已再次以真实双亲 merge commit 合入全部 3 个新增提交（`c8e0faafd2` 版本族对齐与 submodule 前移、`1b949bf4e7` MCP 遗留 checkout 忽略、`0d9c9fd298` 上游 merge），commit message 与注释逐字保留：

* **版本族对齐**：沿用上游 `fix(release)` 的 `0.2.3-alpha.2` → `0.2.3-alpha.3`，把 92 个 fork 自有包全部对齐；上游遗漏的 fork 独有 `ui-sdkwork-template-library` 也一并补齐，避免 `verifyReleaseVersions` 的单一 tag 门禁残留偏差。
* **子模块前移**：`plugins/dsh-better-sidebar` 从 `d00f0211` 快进到 `44592dbb`（v0.34.0-alpha.1，含 DSH 0.2.3-alpha.3 `/client` 入口适配，10 个提交，无分叉）；`plugins/dsh-im` 已与上游同指针，未动。
* **冲突处理（2 处）**：`.gitignore` 取并集——保留本仓库 ACL / dsh-market 忽略项，并吸收上游对遗留 `dsh-mcp-connector` checkout 的忽略（去重后只留一条规则）；submodule 指针按上游快进。无文件误删，unmerged 与真实冲突标记均为 0。
* **Changelog 同步**：上游本次对单版本章节的补记（回归三方合并重建、版本族对齐、submodule 前移与依赖规范）已合入同一 `0.2.3-alpha.3` 节，未叠加任何历史版本；上方「环境与子模块」条目同步更新为最终指针。

#### 合并后回归检查（2026-11-29）

以 TypeScript 解析器对全仓 11027 个 `.ts/.tsx/.js/.mjs/.cjs` 文件做语法复核，并以 AST 扫描 10965 个文件的顶层重复声明；上游同批发现 2 处语法错误与 2 处重复常量（上游 `CHANGELOG.md` 声称「0 语法错误」与实际不符，这些缺陷来自更早一轮 merge 的覆盖叠加，fork 与 upstream 均带病）。本仓库按 fork-first 修复，四项均已消除：

* `apps/desktop/scripts/electron-builder-config.mjs`：两个堆叠的 `const unpack`（第一个数组未闭合）合并为单一数组，保留上游 `receiverBase.json` 原生 frame-forwarding 清单与 fork 的 `node-addon-system-*` 模式。
* `tsdown.config.ts`：两个堆叠的 `export default defineConfig(...)`（第二个引用未导入的 `isBuildFaceClient`）合并为一个，保留 fork 的 `readBuildFace(options, meta)` 签名与上游新增的 `vendor/im/*` glob。
* `scripts/gen-client-catalog.ts`：重复 `MAX_ENTRY_LINES`（135 / 137）取较大值 137，覆盖上游 Office 行与 fork 组合 toolview 卡片。
* `scripts/verify-npm-install-layout.ts`：重复 `MAX_RESOLUTION_WORK_UNITS`（2_450_000 / 1_420_265）取派生值与测试断言一致的 2_450_000。

复核结果：语法错误 0、顶层重复声明 0、unmerged 0、冲突标记 0；严格 JSON 异常只有 84 个 tsconfig 的 JSONC 注释与 1 个带 BOM 的 crates 规格文件，均为 base/upstream 既有格式；`.oxlintrc.json` 的缺键问题在末节单独修复。保真审计（基底 `b36e8836` → `upstream/main`）：上游新增 1787、修改 4209、重命名 268 个文件在 HEAD 中缺失 0；3 个上游删除项（`installed-update-distribution.ts` 及两个测试）先按「上游仍引用」保留，后在上游把引用一并删除后按删除意图清理（见末节）。品牌/OEM 表面、`BirdLogo`/`BirdWordmark`/`LoginPanel`/`createBootBrand()`、学伴AI 图标标语与三处鸟标栅格全部在位。版本族 `alpha.2` 残留 0 / `alpha.3` 517，两个子模块指针与上游一致。

#### 同步收敛复核（2026-11-29 17:10）

* **上游无新增**：`sdkwork-ai/sdkwork-birdcoder2` `main` 仍停在 `0d9c9fd298`（2026-11-29 01:34，`Merge remote-tracking branch 'origin/main'`），`deepseek-ai/deepseek-harness` `master` 仍停在 `841f76d3c5`；两者均为 HEAD 祖先（`git rev-list --count HEAD..upstream/main = 0`），故本轮不再制造空 merge commit，上游 commit message 与注释已随既有 merge 逐字在历史中。
* **不误删校验**：`git diff --diff-filter=D upstream/main HEAD` 为 0 —— 上游 `main` 的每个文件在 HEAD 中都有对应落点；全仓冲突标记扫描 0 命中。
* **fork 侧新增提交归纳**：`47775aac50` 前移 `sdkwork-deepseekbot` submodule pin 并对齐 workspace 清单（`apps/bundle/web-app`、`tool-sdkwork-deploy` / `tool-sdkwork-knowledge` 的 executor 依赖、`tsconfig.base.json` 路径与重生成的 lockfile、`sdkwork-sources.manifest.json`）；`50234bacbd` 恢复 lockfile 根 importer 与依赖放置门禁；`142e0743c4` 修复回归审计发现的并集覆盖缺陷（见上节）。
* **并集残留清理**：`scripts/verify-cordis-config.ts` 两个堆叠的 `node:fs` / `node:path` 导入块合并为一组（取并集 `existsSync, globSync, readFileSync` 与 `dirname, isAbsolute, join, relative, resolve`）；`scripts/verify-npm-install-layout.ts` 的重复 `const index` 去掉未被使用的首个声明，保留 `release` 派生值参与最终解析。
* **品牌契约复核**：`BirdLogo` / `BirdWordmark` / `LoginPanel`（欢迎窗、账号弹窗、IAM 浮层三处）/ `createBootBrand()` 全部在位，`Brand.tsx` 官方名称槽仍渲染 `BirdWordmark`；`FishLogo` 仅存在于 `ui-primitives` 内部与测试，未进入任何 fork 表面；75 个 `sdkwork` 自有包（`packages/host/sdkwork-*`、`packages/client/ui-sdkwork-*`）完整保留，图标、标语与登录面均取当前仓库版本。

#### 同步补完与合并后修复（2026-11-29 20:20）

本轮把上游合并遗留的「并集覆盖」一次性收敛，并把同步记录写入 `.sdkwork/upstream-sync-anchor.json`：

* **上游状态复核**：`git fetch upstream --prune` 后 `upstream/main` 仍为 `0d9c9fd298`，`git merge-base --is-ancestor upstream/main HEAD` 为真、`git rev-list --count HEAD..upstream/main = 0` —— 上游**没有新增提交**，故不再制造空 merge commit；上游 commit message、注释与 CHANGELOG 当前版本内容已随既有 merge（`b9cb5366ef`）逐字在历史中。anchor 已按真实远端（`sdkwork-ai/sdkwork-birdcoder2` `main`）、已合并 SHA 与该 merge commit 更新。
* **`/client` 拼写补完**（`d6effbe05c`）：上游把 `ui-slots` / `ui-primitives` / `ui-dockkit` 改为 immediately dynamic 包、root 类型即 `./client` 声明；本仓库的包根解析到 Host 入口，所以仓库内引用全部改为 `<package>/client`（值、类型与 `declare module` 增强）。`verify-client-packages` 现在 147 个包全绿（1779 处 `/client` 引用、207 处增强），并清掉并集留下的重复 import 声明、未使用参数与 3 处遗留 non-null 断言；`ui-sdkwork-experts` 多余的 `./assets/*` 导出随上游「包资产只从 Client 源码相对引用」规则移除；两个 npm 名与目录名不一致的 fork 包补了手写 tsconfig 别名，`gen-tsconfig-paths --check` 通过。
* **并集覆盖修复**（`f72e65f47b`）：`apps/desktop-host` 恢复 Linux sharp guard、Office 引擎解析与 SDKWork 启动环境的正确顺序、桌面 cordis patch 与 lane 端口；`apps/desktop` 恢复 Deployments update-config 来源与 IAM 登录 IPC；Client 侧并入上游 turn-error 修复座位（`ui-chat`）、Workspace 行/侧栏修复与 apiproxy 的 `SessionOrigin` 投影；同步上游子系统文档（llm-streaming、tools）与 client/cordis/tool 三套 catalog。
* **`.oxlintrc.json` 修复**：该文件在合并中被丢掉了 `"rules": {`、`"plugins": [`、`member-delimiter-style` 的 `delimiter` 与两条规则值，导致 oxlint（以及 staged lint hook）完全无法解析配置；已按合并前最后一个合法版本恢复缺失结构，保留上游新增的 `scripts/fixtures/client-package-consumer/**` 忽略项。
* **OEM 身份门禁修复**：`oem-brand` 随上游移入 `ui-primitives/src/client/` 后，`verify-oem-identity` 仍读旧路径而误报 6 个表面缺失；已同步门禁、其 spec 与 `brands/README(.zh).md`、`AGENTS.md` 的路径引用 —— `verify-oem-identity` 现在报告 **78 个表面完好**。
* **installed-update 套件清理**：上游 `42cac852662` 删除了整条人工验收套件（含 `installed-update-qualification.ts` 等模块），后续上游 merge 又复活了其中 15 个文件（5 个脚本、4 个 spec、6 个 README），留下悬空导入并让 `apps/desktop` 的 typecheck 报 30 个错误。本轮按上游删除意图重新删除这 15 个文件，从 `verify-oem-identity` 的 `BRAND_DERIVED` 与 `brands/README(.zh).md` 移除该脚本的产物名派生条目，并在 anchor 的 `deletedByFork` 记录理由；`tests/README.md` 的「人工安装升级测试」在删除后仍自洽（其锚点与日志开关均保留）。
* **合并后复核**：全仓 10590 个 TS/TSX 文件 TypeScript 解析错误 0；上游单边改动保真审计（基底 `4b399c39a6` → `0d9c9fd298`，12064 个上游变更文件）除上游把 `apps/desktop/cli/dsh` 重命名为 `birdcoder`（本仓库对应 `daxuedazi`）两处品牌重命名外，**0 处上游内容被吞**；`verify-oem-identity` 78 表面、`verify-cordis-config` 472 个配置、`gen-cordis-catalog` / `gen-client-catalog` / `gen-cordis-api` / `gen-tool-catalog` / `gen-tsconfig-paths` 全部通过。品牌图标、标语、登录面与 `BirdLogo` / `BirdWordmark` / `LoginPanel` / `createBootBrand()` 全部取当前仓库版本。

本文件只保留当前版本一节；往期条目随各自版本的提交留在 git 历史里（`git log -p CHANGELOG.md`）。Release notes 就是本节内容。
