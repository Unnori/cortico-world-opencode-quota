> [!WARNING]
> **This project is discontinued and archived (2026-12-25)**
>
> The public npm package `cortico-world-opencode-quota` has been unpublished and removed from the official Cortico Extension Market. This GitHub repository is now read-only and archived with no further updates or maintenance. Historical source code remains available here for reference or manual local-directory installation.

<p align="center">
  <img src="https://readme.sqnori.com/hero/opencode-quota.webp" width="170" alt="OpenCode Quota cortico-world-opencode-quota" />
</p>

<h1 align="center">OpenCode Quota · cortico-world-opencode-quota</h1>

<p align="center">
  A lightweight <strong>OpenCode Go subscription allowance diagnostics World extension</strong> for Cortico / Coopanion: manages one or more API keys in isolated deployment secrets, renders live 5-hour / weekly / monthly allowances with a stationery-ticket 240° arc-gauge panel and zoomable monthly pace ruler, and keeps model context down to two lean lines.
</p>

<p align="center">
  <a href="./README.md">简体中文</a> ｜ English
</p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://readme.sqnori.com/svg/badge?label=Cortico&amp;value=World%20API%20v6&amp;tone=lavender&amp;mode=dark" />
    <img src="https://readme.sqnori.com/svg/badge?label=Cortico&amp;value=World%20API%20v6&amp;tone=lavender&amp;mode=light" alt="Cortico World API v6" />
  </picture>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://readme.sqnori.com/svg/badge?label=License&amp;value=MIT&amp;tone=sky&amp;mode=dark" />
    <img src="https://readme.sqnori.com/svg/badge?label=License&amp;value=MIT&amp;tone=sky&amp;mode=light" alt="License MIT" />
  </picture>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://readme.sqnori.com/svg/badge?label=Node&amp;value=%3E%3D22&amp;tone=mint&amp;mode=dark" />
    <img src="https://readme.sqnori.com/svg/badge?label=Node&amp;value=%3E%3D22&amp;tone=mint&amp;mode=light" alt="Node >= 22" />
  </picture>
</p>

> **Cortico Layer & Tags**: `kind = "world"` · `api = 6` · Tags: `diagnostics` (public Extension Market "Diagnostics" category; read-only quota observation without touching Bot Memory)
>
> **Related Files**: [Changelog](CHANGELOG.md) ｜ [Assets & Icons License](ASSETS_LICENSE.md) ｜ [Self-Description Manifest](describe.json)

---

<!-- UNNORI-GALLERY:START -->
<p align="center">
  <img src="https://img.sqnori.com/readme/screenshots/opencode-quota/01-cover-en.webp" width="840" alt="OpenCode Quota Cover" />
</p>
<!-- UNNORI-GALLERY:END -->

## ✨ Highlights

- **Stationery-Ticket & 240° Precision Arc-Gauge Panel**: Renders each distinct API key as a single-layer stationery ticket with dashed perforations (zero box-in-box nesting). Three open 240° SVG arc gauges show 5-hour, weekly, and monthly readings, radial alert-line tick marks, and live 1-second local reset countdowns—inheriting every Cortico / Coopanion light, dark, and character theme.
- **Borderless Editorial Monthly Pace Ruler**: Plots actual monthly consumption/remaining allowance alongside a dashed linear forecast from local JSONL snapshots. Supports cursor-anchored wheel zoom (auto-refining down to daily and hourly ticks), drag-to-pan, double-click reset, hover crosshair readouts, and projected depletion gaps in Remaining mode.
- **One-Click Left / Used Toggle & Key Deduplication**: Switch between Remaining and Used modes right from the top bar—updating gauges, monthly charts, page lamps, and header badges simultaneously while persisting to config. Multiple key entries pointing to the same secret automatically merge into one gateway request and one ticket.
- **Framework-Isolated Key Management**: Add, rename, rotate, or remove multiple OpenCode Go API keys right inside the panel tray. Secrets are written exclusively to deployment `.env` via `ctx.storeSecret()` (owner-only), never stored in `config.json`, and displayed only as masked suffixes (`••••xxxx`).
- **Ultra-Lean Diagnostic Model Contract**: The environment prompt takes just two lines (~39 est. tokens), exposes only two read-only `snapshot` tools (`ocq_read`, `ocq_history`), and delivers threshold and reset events via `piggyback` by default so routine conversation stays undisturbed.
- **Bilingual UI + Persistent External Locale Override**: Ships flat `zh.json` and `en.json` dictionaries and supports user-provided overrides at `<dataDir>/opencode-quota/locales/<lang>.json` (validated by 5 runtime guardrails and preserved across upgrades).

---

## 🚀 30-Second Quick Start

1. **Availability Notice**: The public npm package and official Extension Market listing have been unpublished and removed; if you still want to run it, clone this archived repository and install it from a local directory using Step 3 below.
2. **Add an API Key (pick either)**:
   - **In the Panel**: Open **OpenCode Quota → Allowance**. When no keys are configured, an inline setup ticket appears automatically—enter an optional label, paste your OpenCode Go API key, and click **Add & check**.
   - **Via deployment `.env`**: Add `OPENCODE_QUOTA_API_KEY=<your-key>` to your deployment `.env` file and enable the World.
3. **Install from a Local Directory (Development)**: Clone the repository, verify it locally, then install the folder via **World extensions → Extension market** and restart the host:

```bash
pnpm install
pnpm run verify
```

---

## 📖 How It Works & Panel Design

### 1. Stationery-Ticket Theme & Host-First Blending

> <img src="https://img.sqnori.com/stickers/Nori_peek.webp" width="58" align="left" alt="Nori peeking curiously" />
> <strong>Pure Operator UI, Zero LLM Token Overhead</strong>: The 240° arc gauges, 10 bundled local Phosphor Duotone SVG icons, editorial timeline ruler, and key tray render strictly on the browser side—nothing visual is injected into prompts or tool receipts.<br clear="left" />

- **Semantic Clarity Meets Soft Accents**: Time horizons and multi-key emblems use Unnori's soft low-saturation classification pills (sky / lavender / mint), while healthy, mid, alert, and rate-limited states strictly follow host semantic tokens (`--ok` / `--warn` / `--danger`) so status meaning stays unmistakable across every theme.
- **Zero-Network Panel Open**: Opening the panel immediately displays the latest cached poll snapshot, refreshes state every 15 seconds, and ticks countdowns every second locally. Live gateway requests only fire on background schedule, manual refresh, or key add/rotate; transient outages keep the last good reading with a subtle stale banner.
- **Collision-Aware Forecast Callouts**: When the projected cap date sits right next to cycle reset (e.g. `101%` in Used mode), the chart automatically merges both points into a single unclipped dot and combined label; at moderate spacing, the cap label flips cleanly below the 100% line so labels never collide.

### 2. Lossless Local History & Key Fingerprint Continuity

- Snapshots live in `<dataDir>/opencode-quota-history.jsonl`. After the initial lazy load into memory, panel polling, trend queries, and record counts perform **zero disk I/O**.
- **Change deduplication + 30-minute heartbeats + pre-change plateau anchors** shrink a full 35-day cycle to ~300 KB without distorting curve inflection points; retention trimming uses atomic temp-file writes (`wx`, `0o600`) + `renameSync`.
- New snapshots bind to a domain-separated one-way SHA-256 key fingerprint (`keyId`) with zero plaintext on disk—renaming a key, re-adding it, or switching gateway proxies keeps history continuous, while automatically matching legacy pre-fingerprint records by monthly reset anchor.

---

## 🛡️ Privacy & Security Boundaries

> <img src="https://img.sqnori.com/stickers/Nori_plead.webp" width="58" align="left" alt="Nori reminding about key safety" />
> <strong>No Plaintext Keys in config.json</strong>: Every API key is stored in deployment <code>.env</code> via <code>ctx.storeSecret()</code>; <code>worlds.opencode-quota.keys</code> holds only display labels and env var names. This World never scans provider folders or reads <code>ctx.botDir</code>.<br clear="left" />

- **Strict Gateway Guardrails**: Accepts only `http` / `https` URLs without embedded credentials and trims paths to `/inference` before calling `/go/v1/usage`. Disables HTTP redirects (`redirect: 'error'`) to prevent credential leakage, enforces a 15-second timeout, and caps streamed response bodies at 64 KiB.
- **End-to-End Redaction**: Only masked 4-character suffixes (`••••xxxx`, or `••••` for short keys) appear in UI snapshots; echoed keys in HTTP errors or malformed JSON are replaced with `[redacted]` before logging or returning.
- **Clean Shutdown & Safe Cleanup**: `stop()` clears polling timers and aborts in-flight fetches immediately. Clearing storage in the WebUI removes only JSONL history records and never deletes user translations under `<dataDir>/opencode-quota/locales/`.

---

## 🧩 Cortico Contract, Tags & Philosophy

> <img src="https://img.sqnori.com/stickers/Nori_idea.webp" width="58" align="left" alt="Nori with a lightbulb idea" />
> <strong>Restrained Diagnostics by Design</strong>: An allowance monitor is an infrastructure boundary—quiet in the background, one factual line when queried, and never stuffing charts or nudges into Coo's conversation context.<br clear="left" />

- **Contract & Layer Isolation**: Declares `cortico.kind = "world"`, `cortico.api = 6`, and `describe.json`. Never reads or writes Bot Memory, never couples to a specific Persona, never references sibling World tools, and enforces zero `ctx.botDir` access via automated tests.
- **Tag Rationale**: Declares `diagnostics` only—this extension provides read-only quota diagnostics and optional quiet status events without capturing private user content, executing local commands, or injecting untrusted third-party prose.
- **Cortico Philosophy in Practice**:
  - **Design for the Future**: Both `ocq_read` and `ocq_history` carry `['read', 'snapshot']` so Core retains only the latest snapshot across context handoffs; `envPromptVars()` exposes only stable source labels (no timestamps or live numbers) to protect prompt KV Cache.
  - **Minimal Prior Intervention**: Threshold and reset events default to `piggyback` and `ENV_PROMPT.md` explicitly avoids forcing replies, leaving Coo free to decide whether to mention them. A 30-minute per-source/window/type cooldown prevents storms, and errors always return `{ text, failed: true }`.
  - **Honest Epistemology**: Tool receipts and telegraph-style events report only verifiable gateway percentages, countdowns, and local sample counts; empty history reports an explicit empty state rather than `0%`; read failures archive silently (`deliver: false`); and the trend chart clearly separates solid actuals from dashed linear forecasts.

---

## ⚙️ Configuration

All 8 keys live under `worlds.opencode-quota.*` (no plaintext API keys; manage keys inside the **Allowance** panel):

| Setting | Key | Default | Hot Reload | Description |
| :--- | :--- | :---: | :---: | :--- |
| Polling interval | `pollMinutes` | `1` min | No | Background polling cadence (`1–180` min); restarts this World to apply |
| Alert threshold | `alertAt` | `80%` | Yes | Fires one threshold event when any window reaches this used percentage |
| Push allowance events | `notify` | `true` | Yes | When off, keeps tools, panel, and local history active without pushing events to the bot |
| Reset event trigger | `resetTrigger` | `piggyback` | Yes | Delivery mode for window resets (`piggyback` / `debounce` / `flush` / `preempt` / `interrupt`) |
| Threshold alert trigger | `thresholdTrigger` | `piggyback` | Yes | Delivery mode for threshold alerts; switch to `debounce` or `flush` for proactive wakeups |
| Display mode | `displayMode` | `used` | Yes | `used` or `remaining`; synced with the top segmented toggle in the panel |
| History retention | `retainDays` | `35` days | Yes | Local JSONL retention (`7–365` days) for monthly trends and `ocq_history` |
| Gateway URL | `baseUrl` | `https://opencode.ai/inference` | Yes | OpenCode Go gateway root URL |

> **Known Limitations**: Works only with OpenCode Go subscription accounts exposing `/go/v1/usage`; threshold/reset baselines live in memory so the first poll after restart establishes a baseline without alerting; removing a key in the panel stops monitoring it without editing `.env` lines directly.

---

## 🧰 Tools, Events & Local Verification

<details>
<summary>📋 Expand to view all exposed tools, events, and verification commands</summary>

### Exposed Tools (2 read-only snapshot tools, zero quota cost)

| Tool | Tags | Arguments | Purpose & Receipt Contract |
| :--- | :---: | :--- | :--- |
| `ocq_read` | `read`, `snapshot` (`interruptible`) | `endpoint?` | Fetches live 5-hour, weekly, and monthly used/remaining percentages and reset countdowns in one compact line per source; returns `{ text, failed: true }` when unconfigured, unknown, or all sources fail |
| `ocq_history` | `read`, `snapshot` | `endpoint?`, `days?` (`1–365`) | Summarizes local sample count, window peaks, latest readings, and monthly daily burn pace; returns explicit empty text when no samples exist, or `{ text, failed: true }` for an unknown source |

### Emitted Events (3 types, single source `src/events.ts`)

| Event Type | Default Trigger | When Emitted |
| :--- | :---: | :--- |
| `opencode_quota.threshold` | `piggyback` (configurable) | A window crosses from below to at/above `alertAt` (30-min cooldown) |
| `opencode_quota.reset` | `piggyback` (configurable) | A window drops by ≥ 5 percentage points (ignores idle `resetsAt` drift) |
| `opencode_quota.unavailable` | `piggyback` (`deliver: false`, archive-only) | A source read fails; archived once per outage without waking the bot |

### Local Verification

```bash
# 1. Build content-hashed WebUI + Node/Web typecheck + full test suite (44 tests)
pnpm run verify

# 2. Verify self-description & extension mount contract from the Cortico repo root
pnpm describe:extension <extension-dir>
pnpm check:extension <extension-dir>
```

</details>

<!-- 1. Adaptive four-pointed star divider -->
<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://readme.sqnori.com/svg/divider?mode=dark" />
    <img src="https://readme.sqnori.com/svg/divider?mode=light" alt="divider" width="100%" />
  </picture>
</p>

<!-- 2. Unnori Suite (live cloud hot-updating card) -->
<details>
<summary>✨ Unnori's Cortico Extension Suite</summary>

<!-- UNNORI-SUITE-EN:START -->
<p align="center">
  <a href="https://readme.sqnori.com/suite?lang=en&amp;from=cortico-world-opencode-quota">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://readme.sqnori.com/svg/suite?current=cortico-world-opencode-quota&amp;mode=dark&amp;lang=en" />
      <img src="https://readme.sqnori.com/svg/suite?current=cortico-world-opencode-quota&amp;mode=light&amp;lang=en" alt="Unnori's Cortico Extension Suite (Live Directory)" width="100%" />
    </picture>
  </a>
</p>
<p align="center"><sub>Live cloud directory — click the card above to open clickable GitHub &amp; npm links at <a href="https://readme.sqnori.com/suite?lang=en&amp;from=cortico-world-opencode-quota">readme.sqnori.com/suite</a>.</sub></p>
<!-- UNNORI-SUITE-EN:END -->

</details>

<!-- 3. Custom English studio note card -->
<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://readme.sqnori.com/note/@opencode-quota?mode=dark&amp;lang=en" />
    <img src="https://readme.sqnori.com/note/@opencode-quota?mode=light&amp;lang=en" alt="Studio Note" />
  </picture>
</p>

<!-- 4. Custom OC visit counter -->
<p align="center">
  <img src="https://counter.sqnori.com/@Unnori.cortico-world-opencode-quota?length=5&amp;height=112&amp;gap=2&amp;hd=1" alt="Visits" />
</p>

<!-- 5. Collapsible tip jar -->
<!-- UNNORI-TIP-EN:START -->
<details>
<summary>☕ Buy the Cats a Milk Tea (Afdian, WeChat Tip &amp; Credits)</summary>

<p align="center">
  <em>"Support with a tip if you can, or just stop by and say hi—no pressure at all, wishing you good health!"</em><br/>
  <strong>Recommended for international users — Afdian:</strong> <a href="https://ifdian.net/a/nori-studio">ifdian.net/a/nori-studio</a> (supports custom amounts &amp; messages; ~6% platform fee, whereas WeChat Pay below has <strong>0% fee</strong>).
</p>

<p align="center">
  <img src="https://img.sqnori.com/2026/11/d2f19471e015c047bdeaf020ac6a3ea8.jpg" width="210" alt="WeChat Tip QR Code" />
  &nbsp;&nbsp;&nbsp;&nbsp;
  <img src="https://img.sqnori.com/stickers/Nori_love.webp" width="196" alt="Nori Love Sticker (Artist: MihuaShi @十一飒)" />
</p>

<p align="center">
  <strong>WeChat Pay (0% platform fee, straight to personal wallet):</strong> supports custom amounts, <strong>anonymous tips</strong>, and optional messages.<br/>
  Want to be in the credits? Leave your preferred display name in the message — otherwise I'll keep you anonymous to respect your privacy.
</p>

<p align="center">
  <a href="https://readme.sqnori.com/sponsor?lang=en&amp;from=cortico-world-opencode-quota">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://readme.sqnori.com/svg/credits?mode=dark&amp;lang=en" />
      <img src="https://readme.sqnori.com/svg/credits?mode=light&amp;lang=en" alt="Supporters &amp; Credits (Latest Only)" />
    </picture>
  </a>
</p>
<p align="center"><sub>Standalone sponsor &amp; full credits page: <a href="https://readme.sqnori.com/sponsor?lang=en&amp;from=cortico-world-opencode-quota">readme.sqnori.com/sponsor</a></sub></p>

<p align="center">
  <sub>
    Sticker artist: MihuaShi <a href="https://www.mihuashi.com/profiles/368212">@十一飒</a> | Commissioner: @云纪 (Nori)<br/>
    Free for personal chat stickers; <strong>no AI training/generation, no claiming as your own OC, and no commercial use</strong>. See <a href="https://img.sqnori.com/stickers/LICENSE">stickers/LICENSE</a> &amp; <a href="./ASSETS_LICENSE.md">ASSETS_LICENSE.md</a>.
  </sub>
</p>

</details>
<!-- UNNORI-TIP-EN:END -->

<!-- 6. Thank-you line + English Studio Crest -->
<p align="center">
  <img src="https://img.sqnori.com/stickers/Nori_sparkle.webp" width="56" align="middle" alt="Nori Sparkle" />
  &nbsp;If this extension helped you out, a Star or a quick note makes all three of us super happy!
</p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://readme.sqnori.com/svg/crest?mode=dark&amp;lang=en" />
    <img src="https://readme.sqnori.com/svg/crest?mode=light&amp;lang=en" alt="Made with love by Nori, Yuni & Gemini" />
  </picture>
</p>

<p align="center">
  <sub>
    Commissioned Nori stickers (<code>Nori_*.webp</code>) by MihuaShi <a href="https://www.mihuashi.com/profiles/368212">@十一飒</a> (commissioned by @云纪, see <a href="https://img.sqnori.com/stickers/LICENSE">stickers/LICENSE</a>); bundled UI icons use Phosphor Icons Duotone (MIT); other decorative visuals are AI-generated (including fan-art adaptations)—see <a href="./ASSETS_LICENSE.md">ASSETS_LICENSE.md</a>.
  </sub>
</p>
