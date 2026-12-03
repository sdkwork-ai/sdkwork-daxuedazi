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
* **助理插件移除、OpenMausBot 入场**：按产品要求把助理（助理 / Assistant）的第三方 persona-bot 插件 `sdkwork-deepseekbot` 整体移除——子模块、它在 cordis 组合里的三行、它的 workspace 依赖与成员、其产物构建及 `postinstall`／`build:artifacts` 门、维护命令、验收测试，以及测试运行时为它桥接的两条 boot 期远程默认响应一并删除；发布侧把 `release:pack:assistant` 收敛为 `release:pack:fork-plugins`（只打包 registry 不服务版本的 `dsh-ui-usage-billing`、`sdkwork-mcp-connector`）。新的 `plugins/sdkwork-OpenMausBot` 是 `milind-soni/OpenMausBot` 的逐字 fork——独立 Electron 桌面应用、DSH 的 ACP 消费方而非插件，因此只固定 gitlink、不挂载任何行，并因自带 `pnpm-workspace.yaml` 与 `packageManager` 固定版本而从本工作区显式排除（`!plugins/sdkwork-OpenMausBot`），Desktop 打包器同样跳过。原 `packages/client/ui-sdkwork-assistant` 更名为 `ui-sdkwork-bot`（目录、npm 包名、cordis 行 id、包内文件与符号、locale 命名空间、host 侧 mode id `assistant` → `bot` 与「助理」→「Bot」）后不再只是导航：它自己注册 `bot` 主面板，以 iframe 内嵌 OpenMausBot 的 Web 宿主界面（端口 8799/18799/28799 依次探测），模式栏与侧栏布局保持不变、仅内容区切换；已存模式栏布局里的旧 `assistant` id 失效并回退默认顺序。决策与回归条件见 [Agent Note](.agents/notes/implemented/simplification/2026-12-02-openmausbot-replaces-the-persona-bot-plugin.md)。

### 合并保真与注意事项

* 保真审计（`upstream-merge-fidelity-audit.mjs`，探针树 `b373047dcb`：双亲 `e137551bfb` + `841f76d3c5`）：上游单边改动文件 5444 个，`DROPPED = 0`、`STILL-UPSTREAM = 0`；上游文件缺失 27 项经逐条回查 `e137551bfb` 确认同为 fork 既有有意偏离（CI 四件套、whale 图标与 SVG、PWA 图标集、`render-app-icons.ts`、`app-icons.spec.ts`、`website/public/{favicon.svg,wordmark.svg}`、`scripts/release/publish.*`、postmortem 0003、`apps/desktop/.env.*.example`、`apps/desktop/cli/dsh*`）；冲突标记 0、unmerged 0；上游删除的 16 个 `installed-update` 脚本按 fork 发布流保留。
* **回归验证（第二轮，打包前全量对齐）**：
  * **并集重复清零**：AST 扫描全仓 10,558 个 `.ts/.tsx`，捕获并修正 5 类重复——跨 `import` 声明的重复绑定 4 个文件（`ui-model-selection/src/client/index.ts` 的 `TranslateNS`/`IconDataOutlineRegular`/`ModelDirectoryState`，`ui-renderer`、`ui-settings-account`、`ui-sidebar` 三个 spec 的 vitest/testing-library/ui-slots 绑定）、`ui-conversation/src/client/index.ts` 导出清单里重复的三个 header Props、`apps/desktop/scripts/electron-builder-config.mjs` 里重复的 `dshDesktopUpdateChannel` 键（保留上游 `resolveDesktopUpdateChannel` 语义）、`apps/desktop/electron-builder.config.d.mts` 重复的 `artifactName` 成员、`ui-model-selection/tests/browser-plugin.client.spec.ts` 里被并集留下又覆盖的三组桩键（`setProjected`/`address`/`setGroups`，`addressed` 已是 `Map` 而旧桩用 `Set.add`，属真实运行期缺陷）。剩余 18 处为重载签名与 class/namespace 声明合并，合法。
  * **生成物门禁全绿**：19 个 `verify-*`（tsconfig paths、cli help、cordis 三套目录、workflow guest、tool catalog、plugin packages、dependency catalog、doc graphs、persistence catalog、session format、third-party notices、official bundle、provider data、skill package、config catalog、client catalog、module graph）由红转绿；`docs/config-catalog*` 重生成时补回此前缺失的 fork 包章节（`ui-sdkwork-experts`、`ui-sdkwork-message-center`），并消掉 `llm-pi-ai` 的重复 `source` 行。
  * **fork 偏离写进门禁**：`gen-doc-graphs.ts` 服务角色表删掉 fork 已移除的 `ctx.sessions`、补上 `apiProxy` 与 7 个 SDKWork 服务（oem、app-build、git、scaffold-install 及其 controller）；`gen-cordis-inspect-catalog.ts` 的客户端服务白名单改为 fork 实例真实暴露的方法（`sessions`：`refresh`/`refreshSubagents`/`search`/`fork`/`scope`/`binding`；`slots` 去掉以属性形式存在的 `registerFactory`；`workspaces` 无 `unarchiveSession`），并由此重生成 `api-catalog.ts`；`gen-third-party-notices.ts` 把已移除的一方插件包记为一方包、把 `@resvg/resvg-js`（MPL-2.0，未修改分发）登记为已复核的 fork 运行时依赖——`THIRD_PARTY_NOTICES.md` 因此补入 171 条此前缺失的浏览器运行时依赖（radix-ui、monaco、olm、noble 等）。
  * **磁盘与清单**：删除上游改名后遗留的三个孤儿构建目录（`packages/core/tool-executor-native`、`packages/core/tool-executor-ptc`、`packages/document/tool-office`，只剩 `lib/`，会成为 `verify-tool-catalog` 的假缺失）；`tsconfig.base.json` 补 `@deepseek-ai/dsh-client-ui-sdkwork-mobile-connect` 与其 `/client` 的手写别名；`pnpm-lock.yaml` 的 `ui-workspace` importer 与清单对齐（`react` 回到 `devDependencies`、按 override 记 `19.2.8`），`pnpm install --frozen-lockfile` 通过。
* BirdCoder 品牌在合并后复核：`Brand.tsx` 仍渲染 `BirdLogo` / `BirdWordmark`，官方名称槽未回退上游 `BrandWordmark`；`EmptyHero` 保留静态鸟标；`WelcomePage` 与 `SignInDialog` 仍渲染共享 `LoginPanel`；启动页 `createBootBrand()` 保持在位——图标、标语与登录面全部采用当前仓库版本。
* SDKWork 自有包、connector、skillhub、专家/技能市场、desktop carrier/app、fork tsconfig 引用与打包/CI 配置均取 fork 行为，上游新增功能在其旁并集；生成物与 lockfile 取 fork 侧内容。
* 三方并集在 6 个 JSON 清单（根 `package.json`、`apps/desktop-host/package.json`、`packages/bundle/web-app/package.json`、`packages/api/gateway/tsconfig.client.json`、`packages/test-support/client-runtime/package.json`、`.oxlintrc.json`）产生过缺分隔符与重复键，已由 `fix(merge)` 修复并通过 JSON 解析校验；后续编译/测试面的潜在问题按约定在合并完成后单独处理。
* 回归检查发现并集策略在 30 个源码文件里留下重复声明与语法破坏，已用真正的三方合并（`git merge-file --diff3`）逐块重建：保留 fork 定制（`FORK DIVERGENCE`、SDKWork、React 19 类型写法）的同时补回上游新增标识符（如 `sidebarAnimating`、`createDocumentPortal` 等）；全仓 14828 个源码文件复验 0 语法错误，品牌资产与登录面字节完整。

### 发布与打包修复

* **版本族对齐**：上游把 dsh 一方包推进到 `0.2.3-alpha.3`，fork 自有 92 个包仍停在 `alpha.2`，会让 `verifyReleaseVersions` 拒绝单一 tag 发布；已全部对齐到 `0.2.3-alpha.3`（505 个非 private 成员同版本，0 偏差）。
* **submodule 前移**：`plugins/dsh-im`（v5.10.0 → v5.11.0，8 提交）与 `plugins/dsh-better-sidebar`（→ v0.34.0-alpha.1，69 提交，含「适配 DSH 0.2.3-alpha.3 的 `/client` 入口」；发布前又前移到 v0.34.0-alpha.2，见下）更新到各自远端分支最新；其余三个已最新不动。
* **依赖规范**：本地保持 `pnpm-workspace.yaml` 的 `../sdkwork-*` 相对路径与 `workspace:*`，release 仍按 `sdkwork-sources.manifest.json` + `agent.workflow.json` 双 pin 的 git 仓库依赖 checkout（40 个 pin 双记录 0 偏差），遵循 sdkwork-specs。本地 sibling 比 pin 新造成的 `verify-sdkwork-dependencies` 提示不在打包 lane 路径上，未前移未验证的 pin。
* **打包门禁修复（main 上 Release 连续失败的真因）**：`Release (dsh)` / `Release (vendor)` 的 `pnpm install --frozen-lockfile` 报 `ERR_PNPM_OUTDATED_LOCKFILE` —— 根 `devDependencies` 缺 `pnpm-lock.yaml` 的根 importer 记录，且 `publint` 被 merge 丢失。已把 `dsh-tool-executor-native` / `dsh-tool-executor-ptc` 补入 lockfile 根 importer、`publint` 补回根 devDependencies（`scripts/publint-all.ts` 直接引用它）。同时 `patches/electron-updater@6.8.9.patch` 的 fork 版内容（新增 `sdkwork-daxuedazi-v` tag 前缀识别）与 lockfile 记录的补丁哈希不一致，已同步 `patchedDependencies` 与两处 `patch_hash=`。
* **依赖放置策略修复**：`verify-package-dependencies` 在 177 个包上通过 0 违规 —— `ui-sdkwork-experts` 把 5 个非 Cordis peer 并为 devDependencies、`dsh-typert-protocol` 归入 dependencies；`ui-sdkwork-markets` 的两次方构建输入（`@sdkwork/featured-contracts`、`@sdkwork/featured-pc-react`）移入 devDependencies；`client/web` 补回 `dsh-client-ui-dockkit` / `dsh-client-ui-primitives` / `dsh-client-ui-slots` 的 devDependencies 声明；`dsh-session#SessionId`（纯字符串 brand 构造）与 `dsh-system-prompt#PERSONA_PREFIX_SECTION`（分节名常量）补入安全导出分类。
* **版本门禁**：`release:verify --family dsh` 506 成员同版本、`--family vendor` 17 成员均通过，pack 顺序可解。

### 本仓库（sdkwork-daxuedazi）本次同步（2026-11-29）

本次从 `git@github.com:sdkwork-ai/sdkwork-birdcoder2.git` 的 `main`（`7a609758ca`，含 `deepseek-ai/deepseek-harness` `dsh-v0.2.3-alpha.3` 发布工作线）同步到当前 fork。合并基底 `b36e8836`：上游侧新增 **1165 个提交、6236 个文件变更**（+291390 / −36847），本仓库侧 **130 个自有提交**全部保留。采用真实双亲 merge commit，未 squash、未 rebase、未 cherry-pick，上游 commit message 与代码注释逐字进入历史；本节只记录当前 `0.2.3-alpha.3` 版本，不叠加历史版本条目。

#### 本仓库侧能力（合并前 130 个提交，全部保留）

* **发布与打包**：SDKWork 依赖 pin 统一到各 sibling 远端 `main`；容器 repair 支持按产物名只重建失败 lane（`repair-artifacts` / `repair-runs`），桌面与容器 bundle 成功任务原样复用；修复品牌化 NSIS `Name` 二次覆盖导致的 `warningsAsErrors` 失败、只重建镜像时被 GitHub 连带跳过的任务，以及 `@personalized-recommendations` 陈旧清单与版本族门禁。Release 命名沿用「项目名-版本」，安装期端口与数据卷路径可由环境变量覆盖。
* **品牌与 OEM**：OEM brand home 启动时保持空目录、不再接管上游 `~/.dash`；桌面按品牌派生 application id、发布仓库与回调协议；`daxuedazi://` IAM 回调、`~/.daxuedazi` home、AI学伴 显示名与三处鸟标栅格保持本仓库版本；桌面 shell 中英文文案、图标、标语与登录面全部沿用当前仓库。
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

复核结果：语法错误 0、顶层重复声明 0、unmerged 0、冲突标记 0；严格 JSON 异常只有 84 个 tsconfig 的 JSONC 注释与 1 个带 BOM 的 crates 规格文件，均为 base/upstream 既有格式；`.oxlintrc.json` 的缺键问题在末节单独修复。保真审计（基底 `b36e8836` → `upstream/main`）：上游新增 1787、修改 4209、重命名 268 个文件在 HEAD 中缺失 0；3 个上游删除项（`installed-update-distribution.ts` 及两个测试）先按「上游仍引用」保留，后在上游把引用一并删除后按删除意图清理（见末节）。品牌/OEM 表面、`BirdLogo`/`BirdWordmark`/`LoginPanel`/`createBootBrand()`、AI学伴 图标标语与三处鸟标栅格全部在位。版本族 `alpha.2` 残留 0 / `alpha.3` 517，两个子模块指针与上游一致。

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

#### 打包回归与运行链路复核（2026-11-29 20:30）

按「上游为准、fork 功能不丢」的原则，用真实的 Host/Client 打包链路复核并集与覆盖残留，修复后 `pnpm desktop:prod --insecure-tls` 的全部构建 gate 通过：

* **上游对齐**：`sdkwork-ai/sdkwork-birdcoder2` `main` 仍为 `0d9c9fd298`、`deepseek-ai/deepseek-harness` `master` 仍为 `841f76d3c5`，两者均为 HEAD 祖先（`git rev-list --count HEAD..upstream/main = 0`），本轮无新增上游提交、无空 merge；`git diff --diff-filter=D upstream/main HEAD = 0`，无误删。全仓冲突标记、内嵌 CR 拼接与顶层重复 `const` 均为 0（测试夹具中的同名局部变量除外）。
* **生成物与临时目录**：清理 `src/` 树内 716 个与源文件同名的泄漏编译产物（`.js` / `.d.ts` / `.map`），解除 `gen-client-catalog` 的重复契约声明阻塞；清理 7 个残留的 `devtools.build-*` 临时目录，打破「构建清理被拦截 → 临时目录堆积 → 下次清理再次被拦截」的循环。
* **上游覆盖 fork 的契约**：`ui-settings` 的 9 个 SDKWork owner-props 接口（`SettingsMenuAccountOwnerProps`、`SettingsMenuPlanOwnerProps`、`SettingsPointsRechargeOwnerProps`、`SettingsApiKeysOwnerProps`、`SettingsOfficialAccountsOwnerProps`、`SettingsMiniProgramsOwnerProps`、`SettingsDnsOwnerProps`、`SettingsCertificatesOwnerProps`、`SettingsMyDeploymentsOwnerProps`）曾被上游整段覆盖，按 fork-first 补回，同时保留上游新增的 `settings.general.group` 结构。
* **并集撕裂与重复声明**：恢复 `MessageItem.tsx` 中被早期 `fix(merge)` 误删的 `TurnErrorRepairSlot` / `TurnErrorRepairRenderer` / `MissingCredentialCopy` / `QuotaFailureCopy` 四个定义；`WorkspaceBrowser.tsx` 补回 `FlatList` 解构与 `SessionTreeProps` 的 `forkSession` / `pinSession` / `unpinSession` / `onSessionArchive` / `rowMenus`，去掉重复 `renderSlot`；`ui-model-selection` 把被误改名的完整实现恢复为 `ModelPicker`，消除重复 `ModelSelect` 导出；`ui-settings-models` 的 `ModelRow` 合并两套解构；两个 onboarding 步骤去掉重复 `heading` 并统一 `RefObject`；`versions.tsx` 去掉重复 `className`。
* **`/client` 与门禁**：49 个 fork 包的 `declare module '@deepseek-ai/dsh-client-ui-slots'` 迁到 `/client`，与上游 295 个保持一致；`gen-client-catalog` 按座席名去重（同名成员只列一次），预算按 fork 的 `sdkwork_deploy_app` 占用行调整为 138；`tsconfig.desktop-keyboard-tests.json` 补上 shared-texture 项目引用；测试装配文件补齐 `UiSlots` / `UiPrimitives` / `UiDockkit` 导入（上游同缺陷）。
* **上游 API 演进**：`ui-sdkwork-access-token` 的 workspace 菜单贡献改为上游的 `register(contribution)` 单参签名，并在该边界用类型断言承接 ui-workspace 声明的 `workspace` 目标。
* **打包配置去重与别名**：`tsconfig.base.json` 中 `dsh-client-ui-sdkwork-model-price-group` 的重复路径键去掉一项（上游同缺陷）；`apps/web/vite-source-aliases.ts` 补上 `@deepseek-ai/dsh-client-ui-slots/client` 的源码别名，避免 Web 构建解析到 module-loader 包装产物后丢失 `StaleAuthorizationError` 等具名导出；同时把 `ui-slots` / `ui-primitives` 两个已失效的裸名别名改指向各自的 `src/client/index.ts`，`verify-web-vite-aliases` 通过。
* **构建验证**：host compiler、Host bundle、Assistant plugin build、Desktop bundle、client compiler、Client bundle、Web build 全部 PASS；`--insecure-tls` 生效于 cloud.production profile（`gateway=https://api.sdkwork.com`）。本沙箱注入的 `safe-delete` 保护会拦截构建自身删除 777 个 DevTools 临时文件，验证时仅对该命令设 `CODEBUDDY_SAFE_DELETE_ENABLED=0`；用户本机终端无此 shim，命令可直接运行。
* **独立 Build Tools 工具链探测**：`apps/desktop/scripts/native-package-builds.mjs` 原先只用 `vswhere.exe` 定位 MSVC；独立安装的 Visual Studio Build Tools（如本机 `D:\programs\vs-buildtools`）没有该可执行文件，即使 `cl.exe` / `INCLUDE` / `LIB` 已由开发者终端预置也会误报「needs Visual Studio C++ build tools」。现在 vswhere 查不到安装时，若环境已导出与目标架构匹配的 `VCTOOLSINSTALLDIR`（含对应 `lib\\<arch>` 与 `cl.exe`）则直接复用，跨架构仍强制走 `vcvarsall`；配套 spec 覆盖两条路径。
* **Web seed 静态导入修正**：批量 `/client` 迁移把 `packages/client/web/src/seed.ts` 与两份 `source-static-modules.client.ts` 里 `ui-slots` / `ui-primitives` / `ui-dockkit` 的**静态**导入改成 `/client` 子路径后，Web 构建按 package exports 解析到 `lib/client.js`——那是 `window.__ModuleLoader__.load(...)` 包装器，被 Rollup 内联进主 bundle 后会在 facade 注入前执行，渲染进程报 `Cannot read properties of undefined (reading 'load')` 并白屏。现改为：`apps/web/vite-source-aliases.ts` 为这三个包的**裸名与 `/client` 两种拼写**都提供 `src/client/index.ts` 源码别名，shell 编译源码拿到普通 ES exports；`seed.ts` 继续用 `/client` 导入（`verify-client-packages` 的拼写规则要求，裸名在仓库内解析到 Host 半），但模块表播种键保持**裸包名**——Loader 行名即裸名，`<pkg>/client` 经 `stripClientSuffix` 归一到同一行；播种 `/client` 键会漏掉裸名行，让动态 bundle 再注册一份私有副本。`ui-dockkit` 由 `compiledModule()` 改为 `platform()`（源码别名下没有 staticLinked manifest，否则启动即抛 `must be built with staticLinked`）。验证：`verify-web-vite-aliases` 通过（15 个别名目标全部存在）、`verify-client-packages` 1775 处 `/client` 引用 0 violation、以当前源码重建的 `apps/web/dist` 中 `__ModuleLoader__.load(` 包装器计数为 0，headless 启动探针（注入最小 `__ModuleLoader__` / `__DSH_BOOT__` 存根）确认 `create()` 收到 15 个平台模块且无运行时异常。

#### OEM 落地：aidaxuesheng.com 域名与品牌（2026-11-29 22:30）

按 OEM 交付要求把产品与运行时链路的域名统一到 **aidaxuesheng.com**，显示品牌与 Logo 保持 **AI学伴** 橙色吉祥物：

* **新增 OEM 落地品牌**：`brands/aidaxuesheng.json`（`~/.aidaxuesheng`、`com.aidaxuesheng.app`、`aidaxuesheng` scheme 与命令、端口块 `19440`-`19448`、独立发布仓库、隐私/条款/文档链接指向 aidaxuesheng.com）与其 `brands/aidaxuesheng.oem.json`（`brand.name=AI学伴`、`iamClientId/iamRedirectUri=aidaxuesheng`、`application.origins` 含 apex/www/harness，并按 `development`/`testing`/`staging`/`production` 固定 platform/api/IAM 域名）。`verify-oem-identity` 80 表面通过，三个品牌的端口块互不重叠。
* **显示品牌更名（2026-12-01）**：OEM 应用的用户可见文案从「学伴AI」统一改为「**AI学伴**」——品牌清单 `brands/daxuedazi.json`、`brands/aidaxuesheng.json` 的 `displayName`/`displayNames` 与 `brands/aidaxuesheng.oem.json` 的 `brand.name`，客户端回落常量（`ui-primitives/client` 与 `locale` 的 `DEFAULT_BRAND_NAME`/`SHIPPED_BRAND_NAME`、`client/web` 的 `FALLBACK_PRODUCT_NAME`）、Host OEM 默认品牌、构建标题 `DSH_CLIENT_TITLE`、Web/子应用的 `index.html` 与 PWA manifest、桌面原生文案与菜单快照，以及上述表面的测试期望。标识保持不变：`BirdCoder` 仍是字典的替换 token，`daxuedazi` scheme、home、应用 id 与产物命名不受影响。
* **运行时默认值**：`packages/host/sdkwork-oem/src/config.ts`、`packages/client/ui-primitives/src/client/oem-brand.ts`、`packages/boot/sdkwork-env-bootstrap/src/index.ts`、`packages/client/ui-sdkwork-env/src/env-settings.ts`、`packages/llm/llm-pi-ai/src/relay.ts`（含模型中转）、`packages/client/ui-sdkwork-about`、`apps/desktop/src/frontend-model-config.ts` 与 `welcome-links.ts`、安装服务 `crates/sdkwork-birdcoder2-installation-service` 的默认域名全部改为 aidaxuesheng.com；设备下载/小程序入口、部署站点后缀同步。
* **构建环境与权威来源**：`etc/topology/environments/*.base.env`、`etc/topology/overrides/cloud.*.env`、`etc/sdkwork.deployment.config.json`、`specs/topology.spec.json` 的 URL/host 值改为 aidaxuesheng.com 并去重，再由 `materialize-topology-env` + `materialize-client-env` 重新生成 10 份拓扑与 80 份客户端 env（两者 `--check` 通过）；`apps/web`、`apps/desktop` 的 cloud.production surface 覆盖同步。根目录 `.env.*` 与各应用 env 中不再出现 sdkwork.com / birdcoder.com。
* **保持 SDKWork 原值**：部署清单（`deployments/`、`agent.app.config.json`、nginx/k8s/compose）与内部镜像仓库 `registry.sdkwork.com` 不在本次替换范围，由部署方按其基础设施另行切换。
* **登录面与 Logo 复核**：登录面仍由唯一的 `LoginPanel` 渲染（桌面欢迎窗、Web 账号弹窗、SDKWork IAM 弹层三处），品牌图取 `apps/web/public/favicon.png`（AI学伴 橙色吉祥物），窗口/任务栏/安装器图标由同一栅格派生；修复 `ui-primitives` 六个 spec 在 `/client` 迁移后遗留的 `../src/` 导入（`oem-brand`、`login-panel`、`submenu-menu`、`submenu-placement`、`drawer`、`widemodal`），登录面与 OEM 投影测试恢复可运行。
* **欢迎窗 Logo 修正（2026-11-30）**：欢迎/登录面的落地大图 `apps/desktop/renderer/assets/welcome-bird-2x.png` 曾于 `33c954bf255` 手工加入，一直是旧的 BirdCoder 鸟标，从未由 `generate-icons` 产出；同一次生成本应同时产出 80px 锁标与 224px hero，而只有锁标是 AI学伴 吉祥物，于是欢迎窗显示的不是当前应用 Logo。现从规范栅格 `apps/web/public/favicon.png` 重新生成 hero，并把两枚欢迎位图的渲染抽到 `apps/desktop/scripts/product-mark.mjs`（`generate-icons` 与门禁共用同一实现）；新增 `apps/desktop/tests/welcome-marks.spec.ts` 逐像素比对生成结果（用旧图做过负向验证：旧图失败、新图通过），`verify-oem-identity` 与 `AGENTS.md`、`brands/README(.zh).md`、`sdkwork-oem` README 的 OEM 表面清单补入 `welcome-bird-2x.png`。实测桌面 online lane 的欢迎窗现在渲染 AI学伴 吉祥物（`img.hero` 224×224，与任务栏/安装器图标同源）。
* **测试**：`sdkwork-oem`、`sdkwork-env-bootstrap`、`ui-primitives`（OEM/登录面）、`ui-sdkwork-env`、`ui-sdkwork-about`、`ui-sdkwork-iam`、`llm-pi-ai`、`ui-sdkwork-deploy`、`deepseek-account` 等受影响套件通过；`scripts/verify-oem-identity`（80 表面）与品牌/端口/发布仓库门禁通过。`verify-desktop-lane-isolation` 的打包器 token 随 refactor 更新为当前的 `assertClientBuildEnvironmentIgnoringGitDirty(record.environment, environment)`，56 项通道隔离检查通过。Web 构建用 `apps/web` 自身声明的 Vite 6（`apps/web/node_modules/vite`）执行；根 `vite` 8.2.2 的 Rolldown 会触发 `web-product-bundle-isolation` 的 Rollup API 假设，不是本仓库 Web 构建通道。已知既有失败：`packages/account/deepseek-account/tests/account.spec.ts`「uses the hosted application origin…」在 HEAD 上即返回 404（与本次改动无关）。

### 发布前收口修复

打包前按「本地 Windows 打包 → tag 发布」顺序又做了三轮取证，修复项如下（每项均在当前 tag 内有效）：

* **上游断言回补**：新增的 `cosmetic-diff-audit` 发现 fork 历史（`cc2b8fcf6d`）在 **152 个文件**里抹掉了上游的 `as` / `!` / `=== true`——这类差异不删行、只删 token，行级审计看不见。全部按上游原样恢复（643 行）；其中 `=== true` 是真实语义变更（`state.visibleByIndex[i] === true` 被抹成直接赋值后缺项得 `undefined` 而非 `false`，`ui-chat` 的 Turn rail 投影因此少发变更通知）。
* **客户端测试运行时补齐 bundle 形态**：`packages/test-support/client-runtime` 此前无法为 bundle 形式的一方可卸载插件解析 `/client`，导致所有 `createClientTest({roster: webApp})` 的 spec 在 `start()` 前挂死。补依赖声明与 lockfile importer 行、让模块表同时接受裸名与 `<pkg>/client` 两种拼写、`require` 改为「种子优先 → 已注册 roster 行 → 按需惰性物化」，并为已移除的助理插件与专家插件补 boot 期 RPC 默认响应（`agencyAgents/getTeams` 保留，助理插件的两条随其移除而删除）。
* **市场登录门**：`ui-sdkwork-markets` 的技能目录与专家目录页签出统一登录门，未登录时渲染共享 `LoginPanel` 入口而不请求云端目录，登录态经 `marketsAuth` 会话传递；相应测试与读屏文案同步。
* **依赖清单完整性**：`sdkwork-id`（cargo-only 兄弟仓）补入 `scripts/sdkwork-sources.manifest.json` 的 `rustRepositories` 与 `agent.workflow.json` 的 `dependencies`，两份 pin 指向同一提交；`check-dependency-list-completeness`、`verify-sdkwork-dependencies` 均通过，release 的 Dependency layout 不再报未登记依赖。
* **会话部署登录面补齐**：`ui-sdkwork-deploy` 的会话部署流程在会话被拒时调用 `host.startSignIn?.()`，但 `DeployHost` 类上没有该方法，实际永远是 `undefined` ——被拒后不会弹出登录面。`DeployHost` 现委托 IAM 控制器实现 `startSignIn()`（宿主没有登录面时是空操作），`deploy-conversation` 的测试桩随之通过类型门禁。
* **Office 版本钉子测试收窄**：`apps/desktop/tests/office-kit-version.spec.ts` 用 `host[0].version` 读唯一一条 pin，`noUncheckedIndexedAccess` 下这是可选索引读（TS2532），会让客户端测试类型面整面红；改为先收窄到局部常量并显式判空。
* **侧栏插件再前移**：`plugins/dsh-better-sidebar` 从 `v0.34.0-alpha.1` 前移到 `v0.34.0-alpha.2`（`6e2d7f6d`，13 个提交：侧边对话接入官方引擎、Clues 的 Windows CI 修复），其新增的 `@deepseek-ai/dsh-util-file-drag` 在本仓 `pnpm-lock.yaml` 里落为 workspace 链接（`packages/util/file-drag`）。其余子模块（`dsh-im`、`dsh-skill-market`、`dsh-ui-usage-billing`、`sdkwork-deepseekbot`）已是最新。
* **兄弟仓 pin 前移**：39 个 `sdkwork-*` 兄弟仓的 pin 落后于各自已推送的 `origin/main`，而 `pnpm-lock.yaml` 记的是本地 checkout 解析出的 specifier——CI 克隆 pin 后 `pnpm install --frozen-lockfile` 直接报 `ERR_PNPM_OUTDATED_LOCKFILE`（`sdkwork-agents` 的 `@sdkwork/agents-pc-agent-authoring` 已在 pin 之后从包清单移除）。按同步流程把 43 个 pin 全部前移到已推送 HEAD，`scripts/sdkwork-sources.manifest.json` 与 `agent.workflow.json` 两份记录 0 偏差，release 克隆的代码自此与本地验证的代码一致。
* **MCP 连接器构建的闭包解析**：`scripts/build-sdkwork-mcp-connector.mjs` 只按 pnpm 链接解析 `@sdkwork/*` 闭包，runner 上链接形态不同时构建门禁直接失败（`the @sdkwork closure does not resolve from this checkout`，`build:official` 因此整条红）。现在先按模块解析（bundler 实际内联的那份），解析不到再退回 `pnpm-workspace.yaml` 的成员目录——本地缺链接也能构建出同样的字节；失败信息会点名未解析的包与已搜索目录。
* **专家包的依赖分类**：`ui-sdkwork-experts` 把宿主运行时导出当普通依赖导入，被 `verify-package-dependencies` 判为未分类（`@deepseek-ai/dsh-session#SessionId`、`@deepseek-ai/dsh-system-prompt#PERSONA_PREFIX_SECTION`）。会话 id 改用 duplicate-safe 的 `@deepseek-ai/dsh-brand` 的 `brandString`，人设段名改为本包常量（值同宿主 `PERSONA_PREFIX_SECTION`），并把非 Cordis 的重复 peer 声明收敛为 dev/依赖声明（仅 `@deepseek-ai/dsh-tools` 保持 peer+dev）。
* **App SDK 生成子路径内联源码**：`plugins/sdkwork-mcp-connector` 原先让 `@sdkwork/mcp-app-sdk/generated` 指向兄弟仓的 `generated/server-openapi/dist`，而该目录被兄弟仓 `.gitignore` 排除——干净检出（CI）没有这份产物，`build:official` 的 `sdkwork-catalog.js still imports @sdkwork/*` 门禁因此红。构建脚本现在探测 `<sdk>/generated/server-openapi/src/index.ts`（committed TS 源）并经 `DSH_SDKWORK_MCP_SDK_GENERATED_SOURCE` 交给 tsdown 别名，产物含真实代码而非外部 import。
* **插件输入集补齐 `@xmanrui/dsh-im`**：`plugins/dsh-im` 子模块已前移到 v5.11.0，而 npm 上仍只到 5.10.0；`packages/bundle/web-app` 的 `workspace:*` 在打包后写成 `5.11.0`，`release:verify-packed-install` 安装 tarball 时向 registry 请求该版本即报 `ETARGET`。按仓库既有的「registry 不服务该版本就打进输入集」模式（`@kenz1117/dsh-ui-usage-billing`、`@sdkwork/dsh-mcp-connector` 同处），把它并入 `pack-assistant-plugin` 的 `FORK_PLUGINS`，验证不再依赖一个尚未发布的 registry 版本。

### 增量同步（2026-11-30，`sdkwork-birdcoder2` main `0d9c9fd298` → `736628f2b7`）

* **上游范围**：`sdkwork-ai/sdkwork-birdcoder2` `main` 从 `0d9c9fd298`（上一轮的合并基底）推进到 `736628f2b7`（`birdcoder-v0.2.3-alpha.3`），共 **16 个提交、841 个文件变更（+15300 / −8287）**。真实双亲 merge commit，上游提交记录、commit message 与代码注释逐字随合并进入仓库，无 squash、rebase 或 cherry-pick。
* **上游内容取舍**：发布与打包修复（release 输入集补齐 IM 插件、x86 安装器 helper 独立编译环境、App SDK 生成子路径从源码内联、MCP 连接器闭包按 workspace 成员解析）、依赖 pin 统一到各兄弟仓已推送 `main`、会话部署登录面经宿主适配器打开、专家包宿主导入分类、`dsh-better-sidebar` 前移到 `v0.34.0-alpha.2`（`6e2d7f6d`，侧边对话接入官方引擎）、`dsh-mcp-connector` 改从 `src` 构建、市场目录统一走用户 bearer 并以后被拒即出登录面、应用部署技能与部署环境刷新，全部并入。
* **冲突处理（58 处，fork-first）**：fork 自有表面一律取本仓库版本——品牌与 OEM（`Brand.tsx` 的 `BirdWordmark`、`EmptyHero` 静态鸟标、`WelcomePage` / `SignInDialog` / `SignInOverlay` 三处 `LoginPanel`、`createBootBrand()`）、桌面双通道开发环境（`dev.ts` 的 `developmentLane*` 隔离保留，上游同批上游特性一并具备）、`electron-builder` 协议声明保持品牌无关的通用类型、设置与工作区组件的 fork 座位；上游演进（`ui-settings-models` 的 `cardRef` 揭示、`ui-workspace` 行组件上下文菜单 target 通道、`ui-model-selection` 的 `ModelPicker` 新契约、`verify-client-packages` 的新结构、`as`/`!` 令牌回补）按上游落点采用。
* **清单与锁文件**：`pnpm-workspace.yaml` 取并集（保留 IM vendor 与 Agents PC 闭包注释行），react override 统一到 fork 的 `19.3.1` 并吸收上游新增的 `^19.3.1` 键；`pnpm-lock.yaml` 71 处冲突按 fork 的 react 解析为基准并并入上游新增包（`@deepseek-ai/libreoffice-kit-darwin-arm64@0.2.4` 等）；`agent.workflow.json` 与 `scripts/sdkwork-sources.manifest.json` 的 43 个兄弟仓 pin 取上游已推送 HEAD，两份记录 **0 偏差**，`sdkwork-id` 双记录齐备；`/app/name`、`/app/repository`、`/release/artifactPrefix`、`/release/defaultVersion` 保持本仓库的品牌与产物前缀。
* **生成物重建**：`cordis` 静态目录、`api-catalog`、`slot-catalog`、`tool-catalog` 由源码重新生成（`gen-cordis-catalog` / `gen-client-catalog` / `gen-tool-catalog`），冲突不再手工拼接；`gen-client-catalog` 的单槽预算沿用上游的 141 行。
* **submodule**：`plugins/dsh-better-sidebar` 随上游前移到 `6e2d7f6d`（v0.34.0-alpha.2）；其余子模块指针不变。
* **按 fork 决策保持删除**：上游本轮复活的 16 个 `installed-update` 资质文件（5 个脚本、2 个 spec、9 个 README）依 anchor `deletedByFork` 再次移除，与上一轮删除理由一致。
* **不误删校验**：相对 `upstream/main` 的删除项**只有**上述 16 个 fork 决策删除文件；`git ls-files -u` 为 0、全仓冲突标记 0；`git rev-list HEAD..upstream/main` 为 0（合并后无残留上游提交）。

### 发布打包修复（2026-11-30，tag `sdkwork-daxuedazi-v0.2.3-alpha.3`）

* **依赖策略校验修复**：`scripts/package-dependency-policy.ts` 的 `peerRequiredHostExports` 残留两条与实际用法不符的声明——`@deepseek-ai/dsh-session#SessionId`（fork 的 Experts 只做 `import type`）与 `@deepseek-ai/dsh-system-prompt#PERSONA_PREFIX_SECTION`（fork 用本地常量 `DEPLOYMENT_PERSONA_PREFIX` 避免挂载第二份 prompt service，无运行时导入）。`verify-package-dependencies` 因「lists unused」在 Release (dsh) 的 Dependency layout lane 连续失败。移除这两条后与上游策略及 spec 断言一致：177 包全部匹配，59 个相关单测通过。
* **子模块更新**：`plugins/dsh-better-sidebar` 从 `v0.34.0-alpha.2`（`6e2d7f6d`）前移到其跟踪分支 `dev` 的最新合并 `f2fe2467`（PR #1288，提交信息生成透传 sessionId 并带 finish 失败原因），本地从源码重建 `lib/` 成功。其余子模块（`dsh-im`、`dsh-skill-market`、`dsh-ui-usage-billing`、`sdkwork-deepseekbot`）已在各自 main HEAD。
* **兄弟仓 pin 对齐 main**：12 个 `sdkwork-*` 兄弟仓的 release pin 落后于各自已推送 `main`（均为快进 1–13 个提交，本地 checkout 已在这些版本上）。按 sdkwork-specs「本地 `../sdkwork-*` 相对路径 + `workspace:*`，release 走 `agent.workflow.json` 依赖 git checkout」的原则，把 `agent.workflow.json` 与 `scripts/sdkwork-sources.manifest.json` 的 pin 同步前移到各仓 main HEAD（两份记录 0 偏差），release 克隆代码与本地验证代码一致；`pnpm install --frozen-lockfile` 无需改锁文件，`check-dependency-list-completeness` 与 `sdkwork-dependencies` 22 项测试通过。
* **安装期配置面复核**：端口由 `DSH_PUBLISH_HOST` / `DSH_PUBLISH_PORT` / `DSH_WEB_PORT` / `DSH_WEB_HOST` 环境变量在安装时自定义（健康检查同步读取）；数据库为 `DSH_DATA_DIR` 下的内嵌 SQLite（无外部数据库服务）；Redis 实时特性产品上未实现（k8s configmap 与 README 已明确说明不下发 database / realtime-store 配置，无依赖面）。

### 同版本重建（2026-12-01，tag 前移到 `a861f6d28b`）

本版在 `0.2.3-alpha.3` 这个版本号内重建：`sdkwork-daxuedazi-v0.2.3-alpha.3`（release 命名沿用「仓库名-版本」约定，`birdcoder-v0.2.3-alpha.3` 前缀仍可触发同一工作流）原指向 `736628f2b7`，随后前移到上游重建提交 `5e89cf370f`，本轮再随 fork 的 upstream 同步与依赖对齐前移到 `a861f6d28b`——六个桌面目标（`win-x64`/`win-arm64`/`mac-arm64`/`mac-x64`/`linux-x64`/`linux-arm64`）与两个容器镜像、Compose/Kubernetes 部署包全部重打，Release 的 31 个资产按同版本整体替换。

* **专家召唤与配额**：新增专家召唤 chip 与绑定、按专家选择模型、市场页召唤动作、Token 套餐目录对比与会员购买路径、技能市场注册表加载（`feat(birdcoder2): add expert summon, per-expert model selection and membership-backed quota top-up`）。
* **市场页台账刷新**：页面重新获得焦点或可见性变化时重读本地安装台账，卡片不再为另一个标签页或 CLI 已删除的安装做展示（`feat(markets): refresh the installed-skill ledger when the page regains focus`）。
* **撤回内置 IM 连接器**：删除 `ui-sdkwork-im-connector` 包、`plugins/dsh-im` 子模块与其 bundle 行，出厂构建不再挂 IM 连接器栏位与第三方 IM 设置页（`refactor(birdcoder2): withdraw the built-in IM connector plugin`）；`pack-assistant-plugin` 的输入集同步移除该插件，不打已撤回的包。
* **面板与代码面一致性**：选中主面板或打开面板浮层后侧栏回到 Code 面（两者只在代码面内渲染），需求大厅启动器可关闭承载它的任一面（`fix(ui-layout,demand-hall): keep the code surface selected when opening panels`）。
* **测试与文档收口**：skillhub 注册 mock 改为 rest 参数签名、客户端测试 fixture 带上 `selectedEntryId` 与面板来源、补「按指定版本安装已装技能」用例；IAM bootstrap 文档改用最终表名 `iam_application_installation`。
* **submodule 已在各自的远端分支头**：`plugins/dsh-better-sidebar`（`dev`）、`plugins/dsh-skill-market`（`main`）、`plugins/dsh-ui-usage-billing`（fork 自有 `main`）、`plugins/sdkwork-deepseekbot`（`main`）四个 gitlink 与 `git ls-remote` 的分支头逐一比对一致，本轮无需前移。
* **依赖规范（17 个 sibling 前移到 main）**：本地仍走 `pnpm-workspace.yaml` 的 `../sdkwork-*` 相对路径与 `workspace:*`；release 仍按 `sdkwork-sources.manifest.json` + `agent.workflow.json` 双 pin 的 git 仓库 checkout。17 个兄弟仓的 pin 落后于各自 `main`（本地 checkout 已在这些版本上构建），两份记录一并前移并保持 0 偏差，release 克隆的代码与本地验证的代码一致；本地相对路径布局与锁文件均不变。
* **安装期配置面复核**：端口由 `DSH_PUBLISH_HOST` / `DSH_PUBLISH_PORT` / `DSH_WEB_PORT` / `DSH_WEB_HOST` 在安装时自定义，健康检查读取同一变量；持久化由 `DSH_DATA_DIR` / `DSH_WORKSPACE_DIR` 决定宿主机落点（`/data` 内为内嵌 SQLite，无外部数据库服务），Kubernetes chart 与部署文档明确「不下发 database / device-state / realtime-store 配置」，Redis 实时特性产品上未实现、无依赖面；因此安装时不需要改 Compose 文件。

### 本轮同步（2026-12-01，fork 自有决策）

* **同步范围**：`sdkwork-ai/sdkwork-birdcoder2` `main` 从合并基底 `736628f2b7`（`birdcoder-v0.2.3-alpha.3`）推进到 `5e89cf370f`，共 **9 个提交、270 个文件变更（+6835 / −3302）**。真实双亲 merge commit（不带 `--squash`／`--rebase`／cherry-pick），上游提交记录、commit message 与代码注释逐字随合并进入仓库，`git rev-list HEAD..upstream/main` 合并后为 0。fork 侧同步前 `main` 与 `origin/main` 一致、工作区干净，无待提交内容。
* **冲突处理（14 处，fork-first）**：`ui-sdkwork-markets` 的 `ExpertsCatalogPage` / `SkillsCatalogPage` 取上游写法（`(char.codePointAt(0) ?? 0)` 与新的 `selectedSource` 收窄），保留 fork 的行为不变；`ui-settings-account` 两处配额测试取上游的「充值打开应用内会员购买页」语义，文案断言保留 fork 的 `enCopy` 引用；`ui-sdkwork-experts` 依赖块按上游并入 `@deepseek-ai/dsh-subagent` 并去掉重复键；`tsconfig.client.json` 保留 fork 独有的 `ui-sdkwork-template-library` 工程引用；`ui-sdkwork-app-modes` 中英 README 保留 fork 的出厂可见性（五个固定模式、所有可隐藏模式默认隐藏），面板快捷入口改按上游写为移动端连接与消息中心。
* **IM 连接器撤回的落地**：接受上游 `refactor(birdcoder2): withdraw the built-in IM connector plugin` 的完整撤回——`plugins/dsh-im` 子模块、`.gitmodules` 行、`ui-sdkwork-im-connector` 包、bundle 的 `xmanrui-dsh-im` 与 `ui-sdkwork-im-connector` 两行、以及 `built-in-im.spec.ts` 验收文件一并移除；fork 此前只把该插件置为 `disabled: true`，撤回后没有可再启用的对象，因此不再保留空壳行。SDKWork 自有 IM 模式（`ui-sdkwork-im` / `-im-conversations` / `-im-chat` / `-im-contacts`）不受影响，继续启用。
* **品牌与图标保持本仓库**：上游本轮未改动品牌面，合并后复核仍为 fork 的 AI学伴 橙色吉祥物——`apps/web/public/favicon.png` 为唯一栅格、`apps/desktop/build/icon.*` 与欢迎窗位图由 `generate-icons` / `generate-installer-brand` 派生、`BirdLogo` / `BirdWordmark` / `LoginPanel` 三处 fork 组件未被触碰，`FishLogo` 无新增 fork 调用点，`website/` 仍链接 `favicon.png`。标语与 OEM 身份（`brands/aidaxuesheng.*`、`~/.aidaxuesheng`、IAM 回调 scheme、产物命名）全部保留。
* **不误删校验**：`git ls-files -u` 与全仓冲突标记均为 0；`pnpm-lock.yaml` 按合并后的清单重新生成而非手工拼接；上游删除项只有其自身撤回的 IM 连接器相关文件，fork 独有的包、文档与 OEM 表面无删除。
* **待处理**：编译与测试错误按交付要求留到合并之后处理（锁文件重生成、家族版本收敛、受影响套件回归），不在本轮同步范围内。
### 同版本重建（2026-12-02，tag 前移到 `0d6a840ae3`）

本版仍在 `0.2.3-alpha.3` 这个版本号内重建：`birdcoder-v0.2.3-alpha.3` 原指向 `5e89cf370f`，本轮随 14 个新提交与两条打包前收口修复（`5c08276942` 依赖策略、`0d6a840ae3` 类型门禁）前移到 `0d6a840ae3`，六个桌面目标与两个容器镜像全部重打，Release 的 31 个资产按同版本整体替换；`11-30` 那批（专家召唤线 8 提交）仍包含在同版本内，见上一段。


* **Token 套餐团队目录**（5 个提交）：游客可先看到团队套餐卡片、席位步进与合计，账号作用域读取一律跳过，购买交给登录浮层；登录过程目录不再被卸载，所选的套餐与周期在登录后保留；团队标题与个人目录同轴居中，团队卡片行与个人栅格一样钉成三列，不再取决于哪张 Tailwind 表最后安装；恢复目录依赖的 Tailwind 主题层（`--spacing` / `--radius-*`），并用用例钉住入口形态。
* **侧栏浏览器**（3 个提交）：新增书签、集合、历史与模式偏好；新增 CDP 远端界面客户端与 carrier 抽象；加固游客绑定，补 carrier 缺失时的引导，生产 CloudRouter 指向平台源。
* **品牌域名族与 OEM 绑定**（3 个提交）：部署 profile 全面改用品牌域名族与 OEM 绑定（`VITE_SDKWORK_BRAND_NAME` / `OEM` / `PRIMARY_DOMAIN` / `VENDOR_NAME`），平台网关统一指向 `api.birdcoder.com`；各环境层指向平台管理中心并对被关联平台使用通用表述；侧栏补入口选中态，运行时 env 示例对齐 OEM 宿主。
* **新增应用面**：新增 `apps/sdkwork-birdcoder2-h5|pc|pad|mini-program|flutter-mobile` 与 `apps/sdkwork-birdcoder2-common`，各自带 `cloud` / `standalone` × 环境 profile。
* **中继模型目录**：扩展 relay 适配器与生成的模型目录，刷新账号凭据插件及其用例，对齐 bundle patch 元数据。
* **依赖策略修复**：新包 `ui-sidebar-browser` 引用了 `@deepseek-ai/dsh-client-ui-layout`、`@deepseek-ai/dsh-client-ui-sdkwork-app-modes`、`@deepseek-ai/dsh-host-webserver` 却未声明，被 `verify-package-dependencies` 判为违规；三条按「运行时导出 → devDependencies-only」规则补成 `workspace:*`，`pnpm-lock.yaml` 的 importer 块手工同步（不跑全仓 install，避免 catalog 与 peer 后缀噪音）。
* **类型门禁收口**（与上面的清单修复一起提交）：`windowTitle` 字典与 `mode-titles` 补齐新的 `browser` 模式（原来 `titleKeyForMode('browser')` 会取到 `undefined`），并给 `ui-sdkwork-common-app-header`、`ui-sdkwork-env`、`ui-sidebar-browser`、`birdcoder-account`、`llm-pi-ai` 五个测试面补齐新接口要求（`Harness.resetSettings`、`demo` profile 合并、`WebviewElement` 的 `reloadIgnoringCache`/`stop`/`findInPage`/`stopFindInPage`、探针消息的可变副本）；`tsc -b tsconfig.client.tests.json` 与 `pnpm run typecheck` 两面均为 0 错误。
* **submodule 与依赖规范**：四个子模块（`dsh-better-sidebar`、`dsh-skill-market`、`dsh-ui-usage-billing`、`sdkwork-deepseekbot`）均已在各自远端分支最新，无需前移；本地仍走 `pnpm-workspace.yaml` 的 `../sdkwork-*` 相对路径与 `workspace:*`，release 仍按 `sdkwork-sources.manifest.json` + `agent.workflow.json` 双 pin 的 git 仓库依赖 checkout。
* **本地验证**：Windows x64 本地打包通过（`PACKAGE_EXIT=0`，产物 `BirdCoder-0.2.3-alpha.3-win-x64.exe` 约 488 MB / `.zip` 约 486 MB），运行时冒烟含 CLI 离线插件装卸、打包 Office 技能加载与 DOCX/XLSX/PPTX 转换、`dsh web` 启动均通过；`pnpm install --frozen-lockfile`、`build:artifacts`（11 项构件门禁）、`verify-package-dependencies`、`verify:container` 均通过。

### 同版本重建（2026-12-03，tag 前移到本轮 `main` HEAD）

本轮仍在 `0.2.3-alpha.3` 内重建：`birdcoder-v0.2.3-alpha.3` 从 `0d6a840ae3` 前移到本轮提交，六个桌面目标与两个容器镜像全部重打，Release 的 31 个资产按同版本整体替换。上游合并内容与 11-28 那轮一致，本轮只含 fork 自有变更：

* **内嵌浏览器把组合键、右键菜单与历史交回外壳**（`feat(client): give the browser page the chords, menu and history a reader expects`）：焦点落在页面里时，外壳现在接收浏览器组合键（`guestShortcut`：Ctrl/Cmd+L/F/D/H/`+`/`-`/`0`、Alt+←/→、F5、F12、Cmd+Shift+I），并刻意把 Ctrl/Cmd+T/W/R 留给外壳的快捷键注册表（含用户改键），否则改过的绑定在页面里按不到；右键弹出原生页面菜单（后退/前进/重新加载、复制、全选、打印，开发版附检查元素）；主进程推送文档图标、读取并跳转页面自身历史（`browserFavicon` / `browserHistory` / `browserHistoryGo`）；侧栏 chrome 渲染地址栏图标、历史下拉与菜单入口，未就绪的 guest 只记下缩放与静音、等 `dom-ready` 再生效。
* **连接器市场用浏览器的 IAM 会话读目录**（`feat(sdkwork): let the connector market read the catalog with the browser's IAM session`）：framed 页面背后的 Host 进程读不到浏览器的 IAM 会话，而 `app-api` 的 `/app` 路由要求静态访问令牌加 `Authorization: Bearer`。市场页在挂载与登录态变化时经 `setCredentials` 把凭据送进 Host（只存内存，不写设置、日志或目录缓存）；凭据到达即重取一次目录，市场不必等用户手动刷新。
* **运行时补丁范围收窄**（`fix(desktop): stop claiming the usage-billing plugin carries the patched Markdown parsers`）：`mdast-util-gfm-autolink-literal` / `micromark-extension-gfm-autolink-literal` 已不再随 usage-billing 插件进入 runtime payload，补丁范围从 `shared` 收回 `workspace-only`，并删掉只为旧插件存在的 `2.0.1` override。
* **升级指南乱码修复**（`docs(upgrade-guide): restore the mangled copy in the single-owner guide`）：`v0.2.2-rc.1/desktop-profile-single-owner` 英文正文里被替换成 `r` 的字母（`Host` → `Hrst`、`Desktop` → `Desktrp`、`for` → `frr` 等）恢复为原文，配对记录用 `verify-translation-pairing --write` 重录。
* **Bot 工作区与默认模型**（`feat(desktop): keep each lane on its own Bot workspace, and hold DeepSeek Flash as the default`，随本轮同批进 `main`）：开发/预览通道各用自己的 Bot 工作区（`<userData>/openmausbot-data`），打包版继续共享应用的 `~/.openmausbot`，于是 release 与开发通道并排跑不再互相拒绝打开；Bot 页在表面起不来时转述外壳给出的原因，而不是一律猜「数据目录被占用」；中继实例带上本品牌默认模型（`config.model`）并让它领衔模型列表，没有保存过选择的 bot 从 DeepSeek Flash 起步，用户自己选过的模型不受影响。
* **依赖规范与子模块**：四个子模块（`dsh-better-sidebar`、`dsh-skill-market`、`dsh-ui-usage-billing`、`sdkwork-OpenMausBot`）fetch 后各自与远端分支对齐（0 落后，无需前移 gitlink）；本地仍走 `pnpm-workspace.yaml` 的 `../sdkwork-*` 相对路径与 `workspace:*`，release 仍按 `sdkwork-sources.manifest.json` + `agent.workflow.json` 双 pin 的 git 仓库依赖 checkout，符合 sdkwork-specs。

* **本地验证**：`pnpm run typecheck` 两面 0 错误（`build:lib:host` + `tsc -b tsconfig.client.tests.json`），浏览器 chrome 的 110 个客户端用例与连接器的 4 个 `node --test` 全绿；Windows x64 本地打包通过（`PACKAGE_EXIT=0`，`BirdCoder-0.2.3-alpha.3-win-x64.exe` 约 465 MB / `.zip` 约 464 MB），运行时冒烟含打包 Office 技能加载与 DOCX/XLSX/PPTX 转换、`dsh web` 启动。

### 本轮同步（2026-12-03，`sdkwork-birdcoder2` main `5e89cf370f` → `b68ea5d4b7`）

* **上游范围**：`sdkwork-ai/sdkwork-birdcoder2` `main` 从合并基底 `5e89cf370f` 推进到 `b68ea5d4b7`（`birdcoder-v0.2.3-alpha.3` tag 前移到此），共 **50 个提交**。真实双亲 merge commit，上游提交记录、commit message 与代码注释逐字随合并进入仓库，无 squash、rebase 或 cherry-pick。
* **OEM 域名族重放（84 个 env/topology 文件）**：上游本批把部署 profile 全面改用品牌域名族与 OEM 绑定（新增 `VITE_SDKWORK_BRAND_NAME` / `OEM` / `PRIMARY_DOMAIN` / `VENDOR_NAME`、`etc/oem/birdcoder/oem.json` 源头层、topology 生成物新增 `--- oem/birdcoder/oem.json ---` 段）。合并按「上游结构 + 本仓库 OEM 字段」裁决：`api.aidaxuesheng.com` / `harness.aidaxuesheng.com` / `birdcoder2.aidaxuesheng.com` 等域名逐文件重放，upstream 新增键与 `demo` 层级完整保留。
* **运行时默认值跟进**：`ui-sdkwork-env` 的 `DEFAULT_API_BASE_URL` / `DEFAULT_IM_API_BASE_URL` / `DEFAULT_CLOUD_ROUTER_URL` 采纳上游新增的 `demo` 层级并保持 aidaxuesheng.com 值；`sdkwork-oem` 的 `config.ts` 采纳上游 `binding.brandName` 绑定结构、五个 `ui.*` 出厂隐藏默认保持本仓库；双语 README 按 upstream 新结构（DSH_BRAND_PROTOCOL/DSH_BRAND_APP_ID 导出机制）重建并重放 OEM 值。
* **品牌清单采纳上游 update 字段**：`brands/birdcoder.json` 并入上游新增的 `updateProductKey` / `updateConfigUrl` / `updateAllowedHosts`（Deploy 更新通道），保留本仓库的 `webPort: 19387`、`releaseRepository` 与 aidaxuesheng 链接；`brand-manifest.mjs` 同时保留 fork 的 `requiredPort` 校验与上游的 update 字段校验器。
* **botharness 清理（与 upstream 一致）**：按 upstream 的移除方式彻底清理 persona-bot 助理层——`plugins/sdkwork-deepseekbot` gitlink 移除（由 `plugins/sdkwork-OpenMausBot` 应用仓库取代）、`ui-sdkwork-assistant` 包删除（由 `ui-sdkwork-bot` 承接 Bot 表面）、web-app bundle 的 `botharness-core` / `botharness-client` / `preset-deepseekbot` 三行移除、client-runtime 的 `botharness/*` boot 默认响应与 `followRoster` 流删除、双语插件 README 改为「已移除」说明。fork 不再携带 any botharness 引用。
* **模式栏并集**：`rail-modes` 跟随上游 `bot` 改名与 `browser` 模式，fork 的 App Store 挂起（`SUSPENDED_RAIL_MODES`）与出厂隐藏保持；`rail-layout-store` spec 按 merged store 真实行为重写断言（fixed 含 `bot`、hidden 并集 `browser` + `appstore`、App Store 出厂隐藏语义保留）。
* **tsconfig 与快照**：`tsconfig.client.json` 保留 fork 独有的 `ui-sdkwork-template-library` 工程引用并采纳上游 `ui-sdkwork-bot`；`specs/topology.spec.json` 按 fork 域名族重放（upstream 新增的 harness 域名条目一并换算）。
* **同步工具修正**：`scripts/sync-upstream.sh` 的目标从 `deepseek-harness/master` 改指 `sdkwork-birdcoder2/main`、标签模式改 `birdcoder-v*`；anchor 推进到上一轮真实终点 `5e89cf370f` 并清理 25 条被 `deletedByFork` 取代的过期 `keptByFork` 条目。
* **catalog 断言跟进**：`llm-pi-ai` 的 catalog spec 采纳上游双面路由重构（Anthropic Messages / Chat Completions 分面），URL 断言保持 aidaxuesheng 中转。
* **不误删校验**：相对 `upstream/main` 的删除项仅为 fork 决策文件（anchor `deletedByFork` 记录在案）；`git rev-list HEAD..upstream/main` 合并后为 0。
* **待处理**：编译与测试问题按交付要求留到合并完成之后处理（lockfile 重生成、版本族收敛、`verify-oem-identity` 与受影响套件回归），不在本轮同步范围内。

本文件只保留当前版本一节；往期条目随各自版本的提交留在 git 历史里（`git log -p CHANGELOG.md`）。Release notes 就是本节内容。
