<p align="center">
  <img src="https://readme.sqnori.com/hero/opencode-quota.webp" width="170" alt="OpenCode 额度 cortico-world-opencode-quota" />
</p>

<h1 align="center">OpenCode 额度 · cortico-world-opencode-quota</h1>

<p align="center">
  Cortico / Coopanion 的<strong>轻量 OpenCode Go 订阅额度诊断 World 扩展</strong>：经框架密钥隔离安全管理单/多把 API Key，用单层手账票据卡与 240° 精密弧形仪表呈现每 5 小时、每周、每月实时额度与可缩放月度趋势预测，同时把模型侧上下文压缩到极简两行。
</p>

<p align="center">
  简体中文 ｜ <a href="./README_en.md">English</a>
</p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://readme.sqnori.com/svg/badge?label=Cortico&amp;value=World%20API%20v6&amp;tone=lavender&amp;mode=dark" />
    <img src="https://readme.sqnori.com/svg/badge?label=Cortico&amp;value=World%20API%20v6&amp;tone=lavender&amp;mode=light" alt="Cortico World API v6" />
  </picture>
  <a href="https://www.npmjs.com/package/cortico-world-opencode-quota">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://readme.sqnori.com/svg/npm/cortico-world-opencode-quota?mode=dark" />
      <img src="https://readme.sqnori.com/svg/npm/cortico-world-opencode-quota?mode=light" alt="npm version" />
    </picture>
  </a>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://readme.sqnori.com/svg/badge?label=License&amp;value=MIT&amp;tone=sky&amp;mode=dark" />
    <img src="https://readme.sqnori.com/svg/badge?label=License&amp;value=MIT&amp;tone=sky&amp;mode=light" alt="License MIT" />
  </picture>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://readme.sqnori.com/svg/badge?label=Node&amp;value=%3E%3D22&amp;tone=mint&amp;mode=dark" />
    <img src="https://readme.sqnori.com/svg/badge?label=Node&amp;value=%3E%3D22&amp;tone=mint&amp;mode=light" alt="Node >= 22" />
  </picture>
</p>

> **Cortico 分层与标签**：`kind = "world"` · `api = 6` · Tags：`diagnostics`（公开扩展市场「诊断」分类；纯只读查询与低打扰状态观测，不写入 Bot Memory）
>
> **相关文件**：[更新日志](CHANGELOG.md) ｜ [素材与开源图标版权声明](ASSETS_LICENSE.md) ｜ [工具与事件自描述清单](describe.json)

---

<!-- UNNORI-GALLERY:START -->
<p align="center">
  <img src="https://img.sqnori.com/readme/screenshots/opencode-quota/01-cover.webp" width="840" alt="OpenCode 额度 宣传首图" />
</p>
<!-- UNNORI-GALLERY:END -->

## ✨ 核心能力

- **手账票据与 240° 精密弧形仪表面板**：每把独立 Key 渲染为单层手账票据卡（虚线撕口分隔、无盒中盒嵌套），以三枚 240° 开放式 SVG 弧形仪表直观呈现每 5 小时、每周、每月额度、弧上径向告警线刻度与本地每秒重置倒计时，全面追随 Cortico / Coopanion 全部明暗及形象主题。
- **去边框编辑感月度趋势与虚线预测**：基于本地 JSONL 历史绘制本月实际用量/余量曲线与线性预测虚线，采用极细底线标尺刻度与点阵参考线；支持以光标为锚点滚轮缩放（自动细化至逐日与小时）、左键拖动平移、双击或按钮一键还原，并在剩余模式下清晰标出预计耗尽日与重置前空档期。
- **已用 / 剩余一键切换与多 Key 去重聚合**：顶部提供「剩余 / 已用」分段开关，即时同步弧形仪表、月度折线图、页头四态灯与顶部读数徽标并持久化；同一把 Key 对应多条槽位时自动合并为单次网关请求与单张票据卡。
- **框架级密钥隔离**：在面板密钥托盘内直接新增、改名、更换或移除多把 OpenCode Go API Key，所有密钥统一经框架 `ctx.storeSecret()` 写入本部署 `.env`（仅本人可读），不落盘至 `config.json`，页面仅展示脱敏尾标（`••••xxxx`）。
- **极简诊断模型契约与低打扰事件**：环境提示词仅 2 行（约 39 est. tokens），工具表仅暴露 2 个带 `snapshot` 交接去重的只读工具（`ocq_read`、`ocq_history`），越线与窗口重置默认走 `piggyback` 静默搭车不打扰日常对话。
- **完整中英双语与包外持久翻译槽位**：内置平铺 `zh.json`（主源）与 `en.json`（官英），并支持在 `<部署数据目录>/opencode-quota/locales/<lang>.json` 写入自定义语种覆写（扩展升级永不覆盖）。

---

## 🚀 30 秒本地启用

1. **从扩展市场安装（推荐）**：在 Cortico / Coopanion WebUI 的「World 扩展 → 扩展市场」搜索并安装 **`cortico-world-opencode-quota`**，重启宿主后启用「OpenCode 额度」。
2. **添加 API Key（二选一）**：
   - **面板直填**：打开左侧「OpenCode 额度 → 额度」面板，无密钥时会自动展示内联引导表单，填写可选名称并粘贴 OpenCode Go API Key，点击「添加并读取」即可；
   - **环境变量直配**：在本部署目录 `.env` 中写入 `OPENCODE_QUOTA_API_KEY=<你的密钥>`，启用后自动识别。
3. **本机目录开发安装**：克隆仓库并完成验证后，在 WebUI 的「World 扩展 → 扩展市场」选择本机目录安装并重启宿主：

```bash
pnpm install
pnpm run verify
```

---

## 📖 核心机制与面板设计

### 1. 手账票据主题与多主题轻融合

> <img src="https://img.sqnori.com/stickers/Nori_peek.webp" width="58" align="left" alt="Nori 扶墙探头暗中观察" />
> <strong>纯用户侧视觉，零模型上下文负担</strong>：240° 弧形仪表、10 枚本地 Phosphor Duotone 矢量图标、编辑感月度趋势标尺与密钥管理托盘全部在浏览器侧离线渲染，绝不注入提示词或工具回执，不占用任何模型 Token。<br clear="left" />

- **视觉与语义分工清晰**：时间窗口标签与多 Key 标识使用低饱和 Unnori 分类色（天青蓝 / 薰衣草紫 / 薄荷绿）轻轻区分，而健康、过半、越线告警与达上限状态严格走宿主语义变量（`--ok` / `--warn` / `--danger`），确保在任意宿主配色下都不会误判状态。
- **打开不联网、按需刷新**：打开面板先读取已轮询快照，随后每 15 秒同步一次状态、每秒走本地时钟刷新重置倒计时；仅点击右上角刷新图标或新增/更换密钥时才立即向网关发一次请求。偶发网络抖动时保留上次有效缓存并在票据内显示轻提示条，不抹空既有读数。
- **自适应防重叠标注**：当 `used` 模式下预测触顶日紧邻周期末（如预计 `101%`）时，触顶与期末标注自动合并为单点单标签；中距接近时自动将触顶标注翻至 100% 参考线下方避让，避免文字重影或圆点裁边。

### 2. 无损历史存储与密钥指纹衔接

- 历史快照落在 `<部署数据目录>/opencode-quota-history.jsonl`：首次加载进内存建立索引后，面板刷新、趋势计算与条数统计均为 **0 磁盘 I/O**。
- 采用**变化去重 + 30 分钟低频心跳 + 变化前稳态锚点**，将 35 天完整月度记录压缩至约 300 KB 且曲线拐点零失真；过期裁剪使用同目录临时文件（`wx` + `0o600`）加 `renameSync` 原子替换。
- 新记录以域隔离的单向 SHA-256 截断密钥指纹（`keyId`）归属，绝不落盘明文；同一把 Key 无论改名、移除重加还是更换网关代理地址，历史曲线都会连续衔接，并自动兼容早期无指纹历史记录。

---

## 🛡️ 隐私边界与安全防护

> <img src="https://img.sqnori.com/stickers/Nori_plead.webp" width="58" align="left" alt="Nori 双手合十提醒安全" />
> <strong>密钥绝不进 config.json</strong>：所有 API Key 均经框架 <code>ctx.storeSecret()</code> 写入本部署 <code>.env</code>（仅本人可读），配置段 <code>worlds.opencode-quota.keys</code> 只存展示名与环境变量名；不扫描其他模型供应商目录，也不读取 <code>ctx.botDir</code>。<br clear="left" />

- **网络与响应防线**：网关地址仅允许 `http` / `https` 且拒绝内嵌用户名密码，仅截断至 `/inference` 拼装 `/go/v1/usage`；请求显式禁用重定向（`redirect: 'error'`）防 `Authorization` / `x-api-key` 随 3xx 泄露，附带 15 秒超时上限与 64 KiB 流式响应体封顶。
- **全链路脱敏**：页面仅展示末 4 位脱敏尾标（短密钥全打码 `••••`）；若网关错误正文或非法 JSON 回显了密钥，报错写入日志与回执前会先替换为 `[redacted]`。
- **诚实停机与清理边界**：`stop()` 立即清除定时器并中止在途网络请求与重试等待；在 WebUI「数据清理」清空历史记录时只清空 JSONL 快照，绝不误删 `<dataDir>/opencode-quota/locales/` 中的用户自定义翻译文件。

---

## 🧩 Cortico 契约、Tags 与 Philosophy 对齐

> <img src="https://img.sqnori.com/stickers/Nori_idea.webp" width="58" align="left" alt="Nori 亮起小灯泡" />
> <strong>诊断型 World 的克制原则</strong>：额度监控属于基础设施观测边界——平时安安静静记录，需要查数时一行给清事实，绝不把整张图表或催促话术塞进 Coo 的对话上下文。<br clear="left" />

- **契约与四层隔离**：声明 `cortico.kind = "world"`、`cortico.api = 6` 与自描述文件 `describe.json`；严格停留在外部环境边界，不读写 Bot 的 Memory、不耦合具体 Persona、不硬编码其他 World 工具名，并通过自动化单测拦截对 `ctx.botDir` 的任何读取。
- **Tags 声明依据**：仅声明 `diagnostics`——本扩展只向模型提供低频只读订阅额度查询与可选低打扰状态事件，不读取用户隐私内容、不执行系统命令、不注入外部第三方文本。
- **Philosophy 三原则落点**：
  - **面向未来设计**：`ocq_read` 与 `ocq_history` 均标 `['read', 'snapshot']`，上下文交接时 Core 自动仅保留最新快照；提供按 `endpoint` 与 `days` 精确查询的干净通道，不向静态前缀注入高频跳动读数以保护模型 KV Cache。
  - **最小先验干预**：越线与重置事件默认走 `piggyback`（静默入队不单独唤醒 Bot），`ENV_PROMPT.md` 明确不要求主动回复，由 Coo 自主决定是否提及；同一来源、窗口、事件类型带 30 分钟冷却防风暴，且所有失败态统一返回 `{ text, failed: true }` 明告原因。
  - **诚实的认知论**：工具回执与新闻电报体事件仅陈述网关可核验的已用/剩余百分比、倒计时与样本数；无历史样本时诚实返回空态而非假造 `0%`；读取失败事件以 `deliver: false` 仅归档不骚扰对话；趋势图明确以虚线区分线性预测与本地实测。

---

## ⚙️ 常用配置项

全部 8 项位于 `worlds.opencode-quota.*`（不含明文密钥；密钥在「额度」面板经框架 `.env` 管理）：

| 配置项 | 键名 | 默认值 | 热生效 | 说明 |
| :--- | :--- | :---: | :---: | :--- |
| 读取间隔 | `pollMinutes` | `1` 分钟 | 否 | 后台轮询间隔（`1–180` 分钟），修改后重启本 World 生效 |
| 告警线 | `alertAt` | `80%` | 是 | 任一窗口已用比例达到此值时触发一次越线事件，持续高于阈值不重复推 |
| 推送额度事件 | `notify` | `true` | 是 | 关闭后保留工具、面板与本地历史，不向 Bot 推送越线与重置事件 |
| 窗口重置投递规则 | `resetTrigger` | `piggyback` | 是 | 窗口刷新事件的投递方式，支持宿主全部 5 档（`piggyback` / `debounce` / `flush` / `preempt` / `interrupt`） |
| 越线告警投递规则 | `thresholdTrigger` | `piggyback` | 是 | 越过告警线事件的投递方式，默认静默搭车，需主动唤醒可改选 `debounce` 或 `flush` |
| 显示模式 | `displayMode` | `used` | 是 | `used` 按已用比例显示，`remaining` 按剩余比例显示，面板顶栏同步切换 |
| 历史保留天数 | `retainDays` | `35` 天 | 是 | 本地 JSONL 保留时长（`7–365` 天），用于月度趋势图与 `ocq_history` |
| 网关地址 | `baseUrl` | `https://opencode.ai/inference` | 是 | OpenCode Go 网关地址 |

> **已知限制**：仅适用于提供 `/go/v1/usage` 接口的 OpenCode Go 订阅账户；越线与重置基线保存在进程内存中，重启后首次读取仅建立基线不报警；在面板移除密钥仅停止本 World 监控，如需彻底清除 `.env` 里的旧行可手动编辑本部署 `.env`。

---

## 🧰 暴露工具、推送事件与本地验证

<details>
<summary>📋 展开查看全部工具、事件与验证命令</summary>

### 暴露工具（2 个，均为只读快照，不消耗额度）

| 工具名 | 标签 | 参数 | 用途与回执说明 |
| :--- | :---: | :--- | :--- |
| `ocq_read` | `read`, `snapshot`（`interruptible`） | `endpoint?` | 查询当前 5 小时 / 每周 / 每月已用与剩余比例及重置倒计时；单行紧凑回执，未配置/未知来源/全部失败返回 `{ text, failed: true }` |
| `ocq_history` | `read`, `snapshot` | `endpoint?`, `days?`（`1–365`） | 查询本地历史样本数、各窗峰值、最新已用/剩余值与本月日均消耗及预计耗尽日；无样本返回明确空态，未知来源返回 `{ text, failed: true }` |

### 推送事件（3 种，单一声明源 `src/events.ts`）

| 事件 type | 默认投递规则 | 触发时机 |
| :--- | :---: | :--- |
| `opencode_quota.threshold` | `piggyback`（可配） | 某个窗口首次从告警线下方越过 `alertAt`（30 分钟同类冷却） |
| `opencode_quota.reset` | `piggyback`（可配） | 某个窗口用量显著回落（≥ 5 个百分点），忽略空闲期 `resetsAt` 滑动 |
| `opencode_quota.unavailable` | `piggyback`（`deliver: false` 仅归档） | 某个来源读取失败，仅写入事件库不唤醒 Bot，同一故障只记一次 |

### 本地验证命令

```bash
# 1. 构建内容哈希 WebUI + Node/Web 双端类型检查 + 全量单测（44 项）
pnpm run verify

# 2. 在 Cortico 仓库根核对自描述与扩展装载契约
pnpm describe:extension <扩展目录>
pnpm check:extension <扩展目录>
```

</details>

<!-- 1. 明暗自适应四角星渐隐分割线 -->
<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://readme.sqnori.com/svg/divider?mode=dark" />
    <img src="https://readme.sqnori.com/svg/divider?mode=light" alt="divider" width="100%" />
  </picture>
</p>

<!-- 2. 云纪的 Cortico 扩展家族（Unnori Suite — 云端热更新卡片） -->
<details>
<summary>✨ 云纪的 Cortico 扩展家族（Unnori Suite）</summary>

<!-- UNNORI-SUITE:START -->
<p align="center">
  <a href="https://readme.sqnori.com/suite?from=cortico-world-opencode-quota">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://readme.sqnori.com/svg/suite?current=cortico-world-opencode-quota&amp;mode=dark" />
      <img src="https://readme.sqnori.com/svg/suite?current=cortico-world-opencode-quota&amp;mode=light" alt="云纪的 Cortico 扩展家族（实时目录）" width="100%" />
    </picture>
  </a>
</p>
<p align="center"><sub>云端实时热更新 — 点击上方卡片打开可点击的 GitHub / npm 传送门：<a href="https://readme.sqnori.com/suite?from=cortico-world-opencode-quota">readme.sqnori.com/suite</a></sub></p>
<!-- UNNORI-SUITE:END -->

</details>

<!-- 3. 专属动态小纸条卡片 -->
<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://readme.sqnori.com/note/@opencode-quota?mode=dark" />
    <img src="https://readme.sqnori.com/note/@opencode-quota?mode=light" alt="Cat Note" />
  </picture>
</p>

<!-- 4. 自制 OC 举牌计数器 -->
<p align="center">
  <img src="https://counter.sqnori.com/@Unnori.cortico-world-opencode-quota?length=5&amp;height=112&amp;gap=2&amp;hd=1" alt="Visits" />
</p>

<!-- 5. 折叠赞赏区 -->
<!-- UNNORI-TIP:START -->
<details>
<summary>☕ 请猫猫喝杯奶茶（微信赞赏 · 爱发电与鸣谢名单）</summary>

<p align="center">
  <em>“有钱的捧个钱场，没钱的捧个人场～啥都不捧也可以～祝身体倍儿棒！”</em><br/>
  <strong>优先推荐微信赞赏（0% 平台抽成，直接到账个人钱包）</strong>；微信扫码可<strong>自定义金额</strong>并选择<strong>匿名</strong>或<strong>留言</strong>。
</p>

<p align="center">
  <img src="https://img.sqnori.com/2026/11/d2f19471e015c047bdeaf020ac6a3ea8.jpg" width="210" alt="米诺Minus 的微信赞赏码" />
  &nbsp;&nbsp;&nbsp;&nbsp;
  <img src="https://img.sqnori.com/stickers/Nori_love.webp" width="196" alt="云纪递爱心表情包（画师：米画师 @十一飒）" />
</p>

<p align="center">
  也可前往官方爱发电支持（约 6% 平台抽成，同样支持自定义与留言）：<a href="https://ifdian.net/a/nori-studio">ifdian.net/a/nori-studio</a><br/>
  想上鸣谢名单的朋友，请在打赏/发电留言中写下希望展示的昵称；未留言则默认匿名致谢（保护隐私）。
</p>

<p align="center">
  <a href="https://readme.sqnori.com/sponsor?from=cortico-world-opencode-quota">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://readme.sqnori.com/svg/credits?mode=dark" />
      <img src="https://readme.sqnori.com/svg/credits?mode=light" alt="鸣谢名单（仅展示最新几位）" />
    </picture>
  </a>
</p>
<p align="center"><sub>独立赞助与完整鸣谢页（双语同步）：<a href="https://readme.sqnori.com/sponsor?from=cortico-world-opencode-quota">readme.sqnori.com/sponsor</a></sub></p>

<p align="center">
  <sub>
    右侧表情包画师：米画师 <a href="https://www.mihuashi.com/profiles/368212">@十一飒</a> ｜ 约稿人：@云纪<br/>
    允许日常聊天用作表情包，<strong>严禁 AI 生图/训练投喂、冒作个人 OC 或任何商业用途</strong>，完整条款见 <a href="https://img.sqnori.com/stickers/LICENSE">stickers/LICENSE</a> 与 <a href="./ASSETS_LICENSE.md">ASSETS_LICENSE.md</a>。
  </sub>
</p>

</details>
<!-- UNNORI-TIP:END -->

<!-- 6. 轻量撒花感谢语 + 三 OC 联名署名章 + 分层版权一行说明 -->
<p align="center">
  <img src="https://img.sqnori.com/stickers/Nori_sparkle.webp" width="56" align="middle" alt="Nori 抱爱心撒花" />
  &nbsp;如果这个小扩展正好帮到你，欢迎点颗 Star 或在赞赏栏留句话，三只小家伙都会超开心～
</p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://readme.sqnori.com/svg/crest?mode=dark" />
    <img src="https://readme.sqnori.com/svg/crest?mode=light" alt="Made with love by 云纪 & 云洄 & Gemini" />
  </picture>
</p>

<p align="center">
  <sub>
    云纪表情包（<code>Nori_*.webp</code>）画师：米画师 <a href="https://www.mihuashi.com/profiles/368212">@十一飒</a>（约稿人 @云纪，见 <a href="https://img.sqnori.com/stickers/LICENSE">stickers/LICENSE</a>）；内置矢量图标采用 Phosphor Icons Duotone（MIT）；其余装饰配图均为 AI 辅助生成（含二创改造形象），详见 <a href="./ASSETS_LICENSE.md">ASSETS_LICENSE.md</a>。
  </sub>
</p>
