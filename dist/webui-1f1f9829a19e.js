// src/locales/en.json
var en_default = {
  "world.label": "OpenCode Quota",
  "config.title": "OpenCode Quota",
  "config.desc": "Monitors OpenCode Go 5-hour, weekly, and monthly allowances. Add API keys in the Allowance panel (stored in deployment .env).",
  "config.pollMinutes.title": "Polling interval",
  "config.pollMinutes.desc": "How often to poll allowances in the background. Takes effect after restarting this World.",
  "config.pollMinutes.suffix": " min",
  "config.alertAt.title": "Alert threshold",
  "config.alertAt.desc": "Fires one threshold event when any window reaches this used percentage; does not repeat while staying above it.",
  "config.notify.title": "Push allowance events",
  "config.notify.desc": "When off, keeps tools, panel, and local history active without pushing threshold or reset events to the bot.",
  "config.resetTrigger.title": "Reset event trigger",
  "config.resetTrigger.desc": "Delivery mode for window reset events. Defaults to piggyback so the bot is not woken on its own.",
  "config.thresholdTrigger.title": "Threshold alert trigger",
  "config.thresholdTrigger.desc": "Delivery mode when crossing the alert line. Defaults to piggyback; switch to debounce or flush for active wakeups.",
  "config.displayMode.title": "Display mode",
  "config.displayMode.desc": "used shows percentage consumed; remaining shows percentage left. Also switchable at the top of the panel.",
  "config.retainDays.title": "History retention",
  "config.retainDays.desc": "How long to retain local JSONL snapshots for trends and history queries (default 35 days, range 7\u2013365).",
  "config.retainDays.suffix": " days",
  "config.baseUrl.title": "Gateway URL",
  "config.baseUrl.desc": "OpenCode Go gateway URL (default https://opencode.ai/inference).",
  "window.rolling": "5-hour",
  "window.weekly": "Weekly",
  "window.monthly": "Monthly",
  "lamp.hint.remaining": "{left}% left \xB7 {used}% used",
  "lamp.hint.used": "{used}% used \xB7 {left}% left",
  "badge.noData": "No data",
  "badge.remaining": "{left}% left",
  "badge.distinctKeys": "Keys",
  "storage.label": "OpenCode quota history",
  "storage.stat": "{count} record(s)",
  "storage.cleared": "Cleared OpenCode quota history ({count} record(s))",
  "storage.clearedEmpty": "OpenCode quota history was already empty",
  "prompt.title": "OpenCode Quota \xB7 Env Prompt",
  "prompt.desc": "Supplies the stable monitored source list and read-only diagnostic boundaries.",
  "prompt.var.endpoints": "Currently monitored OpenCode sources.",
  "err.unknownPanel": "Unknown panel: {panel}",
  "err.unknownMethod": "Unknown method: {method}",
  "err.keyEmptyOrSpace": "API key cannot be empty or contain spaces/newlines.",
  "err.keyDuplicateAdd": 'This API key is already monitored (same as "{name}").',
  "err.keyDuplicateUpdate": 'New key duplicates "{name}"; avoid configuring the same key twice.',
  "err.invalidEnvName": "Invalid secret environment variable name.",
  "err.keyNotFound": "Key entry not found: {secret}",
  "err.defaultEnvRemove": "Default variable {secret} comes from deployment .env; remove that line directly from .env.",
  "panel.title": "Allowance",
  "panel.desc": "Inspect live 5-hour, weekly, and monthly OpenCode Go allowances, reset countdowns, monthly pace, and API keys.",
  "panel.headTitle": "Allowance",
  "panel.mode.remaining": "Left",
  "panel.mode.used": "Used",
  "panel.btn.keys": "Keys",
  "panel.btn.keysCount": "Keys \xB7 {count}",
  "panel.btn.addKey": "Add key",
  "panel.btn.refreshTitle": "Refresh allowance now",
  "panel.btn.refreshBusy": "Reading",
  "panel.btn.collapse": "Hide",
  "panel.btn.edit": "Edit",
  "panel.btn.cancel": "Cancel",
  "panel.btn.remove": "Remove",
  "panel.btn.save": "Save",
  "panel.btn.addAndCheck": "Add & check",
  "panel.btn.saving": "Saving\u2026",
  "panel.keys.title": "API Keys",
  "panel.keys.desc": "Keys are stored in deployment .env via Cortico (owner-only), never in config.json; only masked suffixes are shown.",
  "panel.keys.labelPlaceholder": "Label (optional, e.g. Primary)",
  "panel.keys.secretPlaceholder": "Paste OpenCode Go API key",
  "panel.keys.editNamePlaceholder": "Display name",
  "panel.keys.rotatePlaceholder": "Leave blank to keep; paste a new key to rotate",
  "panel.keys.pasteFirst": "Paste an OpenCode Go API key first.",
  "panel.keys.missingVal": "Missing",
  "panel.keys.envDefaultTag": ".env",
  "panel.keys.toastAdded": "Saved to deployment .env and refreshed",
  "panel.keys.toastUpdated": "Key rotated and refreshed",
  "panel.keys.toastRenamed": "Label saved",
  "panel.keys.confirmRemoveTitle": 'Remove key "{label}"?',
  "panel.keys.confirmRemoveBody": "Stops monitoring {secret}. Local history is kept and resumes if the same key is added again.",
  "panel.keys.toastRemoved": 'Removed "{label}"',
  "panel.headBadge.dedup": "{slots} entries \xB7 {keys} keys",
  "panel.headBadge.keys": "{keys} keys",
  "panel.headBadge.sharedSingle": "{slots} entries \xB7 1 key",
  "panel.status.ok": "Healthy",
  "panel.status.mid": "Half+",
  "panel.status.warn": "Alert",
  "panel.status.limit": "Limited",
  "panel.status.error": "Failed",
  "panel.status.idle": "Waiting",
  "panel.status.cachedFailed": "Cached \xB7 failed",
  "panel.window.rolling": "5-hour",
  "panel.window.weekly": "Weekly",
  "panel.window.monthly": "Monthly",
  "panel.window.rollingShort": "5h",
  "panel.window.weeklyShort": "Wk",
  "panel.window.monthlyShort": "Mo",
  "panel.gauge.subUsed": "{pct}% used",
  "panel.gauge.subRemaining": "{pct}% left",
  "panel.gauge.badgeLimit": "Cap",
  "panel.gauge.badgeWarn": "Alert",
  "panel.gauge.aria": "{window} {metric} {pct}%",
  "panel.gauge.alertMark": "Alert line: {alertAt}% used ({remAlert}% left)",
  "panel.time.underOneMin": "< 1m",
  "panel.time.rateLimitedReset": "Limited \xB7 resets in {dur}",
  "panel.time.rateLimited": "Rate limited",
  "panel.time.resettingSoon": "Resetting soon",
  "panel.time.resetsIn": "Resets in {dur}",
  "panel.time.resetTooltip": "Expected reset: {time}",
  "panel.card.sharedKey": "Aliases",
  "panel.card.readFailed": "Read failed: {err}",
  "panel.card.waiting": "Waiting for initial allowance snapshot\u2026",
  "panel.card.staleBanner": "Latest refresh failed; showing cached data: {err}",
  "panel.trend.titleRemaining": "Monthly left {pct}%",
  "panel.trend.titleUsed": "Monthly used {pct}%",
  "panel.trend.cycle": "{start} \u2013 {end}",
  "panel.trend.paceDepleted": "Exhausted this cycle",
  "panel.trend.paceHitRemaining": "Est. 0% on {date}",
  "panel.trend.paceHitUsed": "Est. 100% on {date}",
  "panel.trend.paceEndRemaining": "Est. {pct}% left at reset",
  "panel.trend.paceEndUsed": "Est. {pct}% used at reset",
  "panel.trend.paceCalm": "No notable burn yet",
  "panel.trend.today": "Today",
  "panel.trend.zoomReset": "{start} \u2013 {end} \xB7 Reset",
  "panel.trend.ariaRemaining": "Monthly remaining allowance trend and forecast",
  "panel.trend.ariaUsed": "Monthly used allowance trend and forecast",
  "panel.trend.gapLabel": "~{days}d gap \xB7 resets {end}",
  "panel.trend.depletedZero": "Depleted 0%",
  "panel.trend.calloutHitRemaining": "0% on {date}",
  "panel.trend.calloutEndRemaining": "{pct}% left",
  "panel.trend.calloutHitUsed": "100% on {date}",
  "panel.trend.calloutEndUsed": "Est. {pct}%",
  "panel.trend.hoverGap": "{ts} \xB7 Forecast gap (0%)",
  "panel.trend.hoverEstRemaining": "{ts} \xB7 Est. {rem}% left ({used}% used)",
  "panel.trend.hoverEstUsed": "{ts} \xB7 Est. {used}% used ({rem}% left)",
  "panel.trend.hoverActualRemaining": "{ts} \xB7 Actual {rem}% left ({used}% used)",
  "panel.trend.hoverActualUsed": "{ts} \xB7 Actual {used}% used ({rem}% left)",
  "panel.trend.dailyAvg": "{rate}% / day",
  "panel.trend.samples": "{count} samples",
  "panel.trend.estimated": "est. from cycle",
  "panel.trend.zoomHintDefault": "Scroll to zoom",
  "panel.trend.zoomHintZoomed": "Drag to pan \xB7 dbl-click reset",
  "panel.trend.legendActual": "Actual",
  "panel.trend.legendForecast": "Forecast",
  "panel.trend.legendLimitRemaining": "0% cap",
  "panel.trend.legendLimitUsed": "100% cap",
  "panel.footer.lastRead": "Read {time}",
  "panel.footer.noData": "No data",
  "panel.footer.pollEvery": "Every {min}m",
  "panel.footer.retainDays": "Keep {days}d",
  "panel.footer.alertRemaining": "Alert \u2264 {rem}% left",
  "panel.footer.alertUsed": "Alert \u2265 {alertAt}%",
  "panel.empty.invalidGatewayTitle": "Invalid gateway URL",
  "panel.empty.invalidGatewayDesc": "Check the OpenCode gateway URL under Config (default https://opencode.ai/inference).",
  "panel.empty.noKeysTitle": "Add an OpenCode Go API key",
  "panel.empty.noKeysDesc": "Stored in deployment .env via Cortico, or set OPENCODE_QUOTA_API_KEY directly in .env."
};

// src/locales/zh.json
var zh_default = {
  "world.label": "OpenCode \u989D\u5EA6",
  "config.title": "OpenCode \u989D\u5EA6",
  "config.desc": "\u76D1\u63A7 OpenCode Go \u6BCF 5 \u5C0F\u65F6\u3001\u6BCF\u5468\u4E0E\u6BCF\u6708\u8BA2\u9605\u989D\u5EA6\uFF1BAPI Key \u5728\u300C\u989D\u5EA6\u300D\u9762\u677F\u4E2D\u7ECF\u6846\u67B6\u5199\u5165\u90E8\u7F72 .env\u3002",
  "config.pollMinutes.title": "\u8BFB\u53D6\u95F4\u9694",
  "config.pollMinutes.desc": "\u540E\u53F0\u8F6E\u8BE2\u989D\u5EA6\u7684\u95F4\u9694\uFF0C\u4FEE\u6539\u540E\u9700\u91CD\u542F\u672C World \u751F\u6548\u3002",
  "config.pollMinutes.suffix": " \u5206\u949F",
  "config.alertAt.title": "\u544A\u8B66\u7EBF",
  "config.alertAt.desc": "\u4EFB\u4E00\u7A97\u53E3\u5DF2\u7528\u6BD4\u4F8B\u8FBE\u5230\u6B64\u503C\u65F6\u89E6\u53D1\u4E00\u6B21\u8D8A\u7EBF\u4E8B\u4EF6\uFF0C\u6301\u7EED\u9AD8\u4E8E\u9608\u503C\u65F6\u4E0D\u91CD\u590D\u63A8\u9001\u3002",
  "config.notify.title": "\u63A8\u9001\u989D\u5EA6\u4E8B\u4EF6",
  "config.notify.desc": "\u5173\u95ED\u540E\u4EC5\u4FDD\u7559\u67E5\u8BE2\u5DE5\u5177\u3001\u9762\u677F\u4E0E\u672C\u5730\u5386\u53F2\uFF0C\u4E0D\u5411 Bot \u63A8\u9001\u544A\u8B66\u4E0E\u91CD\u7F6E\u4E8B\u4EF6\u3002",
  "config.resetTrigger.title": "\u7A97\u53E3\u91CD\u7F6E\u6295\u9012\u89C4\u5219",
  "config.resetTrigger.desc": "\u989D\u5EA6\u5237\u65B0\u65F6\u7684\u6295\u9012\u65B9\u5F0F\uFF1B\u9ED8\u8BA4 piggyback \u9759\u9ED8\u642D\u8F66\uFF0C\u4E0D\u5355\u72EC\u5524\u9192 Bot\u3002",
  "config.thresholdTrigger.title": "\u8D8A\u7EBF\u544A\u8B66\u6295\u9012\u89C4\u5219",
  "config.thresholdTrigger.desc": "\u989D\u5EA6\u8D8A\u8FC7\u544A\u8B66\u7EBF\u65F6\u7684\u6295\u9012\u65B9\u5F0F\uFF1B\u9ED8\u8BA4 piggyback \u9759\u9ED8\u642D\u8F66\uFF0C\u5982\u9700\u4E3B\u52A8\u5524\u9192\u53EF\u6539\u9009 debounce \u6216 flush\u3002",
  "config.displayMode.title": "\u663E\u793A\u6A21\u5F0F",
  "config.displayMode.desc": "used \u6309\u5DF2\u7528\u6BD4\u4F8B\u663E\u793A\uFF0Cremaining \u6309\u5269\u4F59\u6BD4\u4F8B\u663E\u793A\uFF1B\u4E5F\u53EF\u5728\u989D\u5EA6\u9762\u677F\u9876\u90E8\u5207\u6362\u3002",
  "config.retainDays.title": "\u5386\u53F2\u4FDD\u7559\u5929\u6570",
  "config.retainDays.desc": "\u672C\u5730 JSONL \u5FEB\u7167\u4FDD\u7559\u65F6\u957F\uFF0C\u7528\u4E8E\u6708\u5EA6\u8D8B\u52BF\u56FE\u4E0E\u5386\u53F2\u67E5\u8BE2\uFF08\u9ED8\u8BA4 35 \u5929\uFF0C\u8303\u56F4 7\u2013365 \u5929\uFF09\u3002",
  "config.retainDays.suffix": " \u5929",
  "config.baseUrl.title": "\u7F51\u5173\u5730\u5740",
  "config.baseUrl.desc": "OpenCode Go \u7F51\u5173\u5730\u5740\uFF0C\u9ED8\u8BA4 https://opencode.ai/inference\u3002",
  "window.rolling": "\u6BCF 5 \u5C0F\u65F6",
  "window.weekly": "\u6BCF\u5468",
  "window.monthly": "\u6BCF\u6708",
  "lamp.hint.remaining": "\u5269\u4F59 {left}% \xB7 \u5DF2\u7528 {used}%",
  "lamp.hint.used": "\u5DF2\u7528 {used}% \xB7 \u5269\u4F59 {left}%",
  "badge.noData": "\u672A\u8BFB\u5230",
  "badge.remaining": "\u5269 {left}%",
  "badge.distinctKeys": "\u72EC\u7ACB Key",
  "storage.label": "OpenCode \u989D\u5EA6\u5386\u53F2",
  "storage.stat": "{count} \u6761\u8BB0\u5F55",
  "storage.cleared": "\u5DF2\u6E05\u7A7A OpenCode \u989D\u5EA6\u5386\u53F2\uFF08{count} \u6761\uFF09",
  "storage.clearedEmpty": "OpenCode \u989D\u5EA6\u5386\u53F2\u672C\u5C31\u4E3A\u7A7A",
  "prompt.title": "OpenCode \u989D\u5EA6 \xB7 \u73AF\u5883\u63D0\u793A\u8BCD",
  "prompt.desc": "\u63D0\u4F9B\u7A33\u5B9A\u7684\u76D1\u63A7\u6765\u6E90\u5217\u8868\u4E0E\u53EA\u8BFB\u8BCA\u65AD\u8FB9\u754C\u3002",
  "prompt.var.endpoints": "\u5F53\u524D\u76D1\u63A7\u7684 OpenCode \u6765\u6E90\u5217\u8868\u3002",
  "err.unknownPanel": "\u672A\u77E5\u9762\u677F\uFF1A{panel}",
  "err.unknownMethod": "\u672A\u77E5\u65B9\u6CD5\uFF1A{method}",
  "err.keyEmptyOrSpace": "API Key \u4E0D\u80FD\u4E3A\u7A7A\uFF0C\u4E14\u4E0D\u80FD\u5305\u542B\u7A7A\u683C\u6216\u6362\u884C\u3002",
  "err.keyDuplicateAdd": "\u8FD9\u628A API Key \u5DF2\u5728\u76D1\u63A7\u4E2D\uFF08\u4E0E\u300C{name}\u300D\u76F8\u540C\uFF09\uFF0C\u65E0\u9700\u91CD\u590D\u6DFB\u52A0\u3002",
  "err.keyDuplicateUpdate": "\u65B0\u5BC6\u94A5\u4E0E\u300C{name}\u300D\u91CD\u590D\uFF0C\u8BF7\u52FF\u91CD\u590D\u914D\u7F6E\u540C\u4E00\u628A Key\u3002",
  "err.invalidEnvName": "\u65E0\u6548\u7684\u5BC6\u94A5\u73AF\u5883\u53D8\u91CF\u540D\u3002",
  "err.keyNotFound": "\u672A\u627E\u5230\u5BC6\u94A5\u6761\u76EE\uFF1A{secret}",
  "err.defaultEnvRemove": "\u9ED8\u8BA4\u53D8\u91CF {secret} \u6765\u81EA\u672C\u90E8\u7F72 .env\uFF0C\u8BF7\u76F4\u63A5\u4ECE .env \u4E2D\u5220\u9664\u8BE5\u884C\u3002",
  "panel.title": "\u989D\u5EA6",
  "panel.desc": "\u67E5\u770B OpenCode Go \u5404\u7A97\u53E3\u5B9E\u65F6\u989D\u5EA6\u3001\u91CD\u7F6E\u5012\u8BA1\u65F6\u4E0E\u6708\u5EA6\u8D8B\u52BF\u9884\u6D4B\uFF0C\u5E76\u7BA1\u7406\u4E13\u7528 API Key\u3002",
  "panel.headTitle": "\u8BA2\u9605\u989D\u5EA6",
  "panel.mode.remaining": "\u5269\u4F59",
  "panel.mode.used": "\u5DF2\u7528",
  "panel.btn.keys": "\u5BC6\u94A5",
  "panel.btn.keysCount": "\u5BC6\u94A5 \xB7 {count}",
  "panel.btn.addKey": "\u6DFB\u52A0\u5BC6\u94A5",
  "panel.btn.refreshTitle": "\u7ACB\u5373\u5237\u65B0\u989D\u5EA6",
  "panel.btn.refreshBusy": "\u8BFB\u53D6\u4E2D",
  "panel.btn.collapse": "\u6536\u8D77",
  "panel.btn.edit": "\u7F16\u8F91",
  "panel.btn.cancel": "\u53D6\u6D88",
  "panel.btn.remove": "\u79FB\u9664",
  "panel.btn.save": "\u4FDD\u5B58",
  "panel.btn.addAndCheck": "\u6DFB\u52A0\u5E76\u8BFB\u53D6",
  "panel.btn.saving": "\u4FDD\u5B58\u4E2D\u2026",
  "panel.keys.title": "\u5BC6\u94A5\u7BA1\u7406",
  "panel.keys.desc": "\u5BC6\u94A5\u7ECF\u6846\u67B6\u5199\u5165\u672C\u90E8\u7F72 .env\uFF08\u4EC5\u672C\u4EBA\u53EF\u8BFB\uFF09\uFF0C\u4E0D\u843D\u76D8\u81F3 config.json\uFF0C\u9875\u9762\u4EC5\u5C55\u793A\u8131\u654F\u5C3E\u6807\u3002",
  "panel.keys.labelPlaceholder": "\u540D\u79F0\uFF08\u53EF\u9009\uFF0C\u5982 \u4E3B\u529B Key\uFF09",
  "panel.keys.secretPlaceholder": "\u7C98\u8D34 OpenCode Go API Key",
  "panel.keys.editNamePlaceholder": "\u663E\u793A\u540D\u79F0",
  "panel.keys.rotatePlaceholder": "\u7559\u7A7A\u4FDD\u7559\u539F\u5BC6\u94A5\uFF1B\u7C98\u8D34\u65B0 Key \u5373\u66FF\u6362",
  "panel.keys.pasteFirst": "\u8BF7\u5148\u7C98\u8D34 OpenCode Go API Key\u3002",
  "panel.keys.missingVal": "\u672A\u8BFB\u5230\u503C",
  "panel.keys.envDefaultTag": "\u6765\u81EA .env",
  "panel.keys.toastAdded": "\u5DF2\u5199\u5165\u90E8\u7F72 .env \u5E76\u5237\u65B0\u989D\u5EA6",
  "panel.keys.toastUpdated": "\u5BC6\u94A5\u5DF2\u66F4\u6362\u5E76\u5237\u65B0\u989D\u5EA6",
  "panel.keys.toastRenamed": "\u540D\u79F0\u5DF2\u4FDD\u5B58",
  "panel.keys.confirmRemoveTitle": "\u79FB\u9664\u5BC6\u94A5\u300C{label}\u300D\uFF1F",
  "panel.keys.confirmRemoveBody": "\u5C06\u505C\u6B62\u76D1\u63A7\u73AF\u5883\u53D8\u91CF {secret}\uFF1B\u672C\u5730\u5386\u53F2\u4FDD\u7559\uFF0C\u91CD\u65B0\u6DFB\u52A0\u540C\u628A Key \u4F1A\u81EA\u52A8\u8854\u63A5\u3002",
  "panel.keys.toastRemoved": "\u5DF2\u79FB\u9664\u300C{label}\u300D",
  "panel.headBadge.dedup": "{slots} \u6761\u76EE \xB7 {keys} \u628A Key",
  "panel.headBadge.keys": "{keys} \u628A Key",
  "panel.headBadge.sharedSingle": "{slots} \u6761\u76EE\u5171\u7528 1 \u628A Key",
  "panel.status.ok": "\u5145\u8DB3",
  "panel.status.mid": "\u8FC7\u534A",
  "panel.status.warn": "\u544A\u8B66",
  "panel.status.limit": "\u8FBE\u4E0A\u9650",
  "panel.status.error": "\u5931\u8D25",
  "panel.status.idle": "\u7B49\u5F85\u4E2D",
  "panel.status.cachedFailed": "\u7F13\u5B58 \xB7 \u5237\u65B0\u5931\u8D25",
  "panel.window.rolling": "\u6BCF 5 \u5C0F\u65F6",
  "panel.window.weekly": "\u6BCF\u5468",
  "panel.window.monthly": "\u6BCF\u6708",
  "panel.window.rollingShort": "5h",
  "panel.window.weeklyShort": "\u5468",
  "panel.window.monthlyShort": "\u6708",
  "panel.gauge.subUsed": "\u5DF2\u7528 {pct}%",
  "panel.gauge.subRemaining": "\u5269 {pct}%",
  "panel.gauge.badgeLimit": "\u4E0A\u9650",
  "panel.gauge.badgeWarn": "\u544A\u8B66",
  "panel.gauge.aria": "{window} {metric} {pct}%",
  "panel.gauge.alertMark": "\u544A\u8B66\u7EBF\uFF1A\u5DF2\u7528 {alertAt}%\uFF08\u5269\u4F59 {remAlert}%\uFF09",
  "panel.time.underOneMin": "\u4E0D\u8DB3 1m",
  "panel.time.rateLimitedReset": "\u5DF2\u9650\u989D \xB7 {dur} \u540E\u91CD\u7F6E",
  "panel.time.rateLimited": "\u5DF2\u8FBE\u4E0A\u9650",
  "panel.time.resettingSoon": "\u5373\u5C06\u91CD\u7F6E",
  "panel.time.resetsIn": "{dur} \u540E\u91CD\u7F6E",
  "panel.time.resetTooltip": "\u9884\u8BA1\u91CD\u7F6E\uFF1A{time}",
  "panel.card.sharedKey": "\u522B\u540D",
  "panel.card.readFailed": "\u8BFB\u53D6\u5931\u8D25\uFF1A{err}",
  "panel.card.waiting": "\u7B49\u5F85\u9996\u6B21\u989D\u5EA6\u8BFB\u6570\u2026",
  "panel.card.staleBanner": "\u6700\u8FD1\u4E00\u6B21\u5237\u65B0\u5931\u8D25\uFF0C\u5F53\u524D\u5C55\u793A\u7F13\u5B58\u8BFB\u6570\uFF1A{err}",
  "panel.trend.titleRemaining": "\u672C\u6708\u5269\u4F59 {pct}%",
  "panel.trend.titleUsed": "\u672C\u6708\u5DF2\u7528 {pct}%",
  "panel.trend.cycle": "{start} \u2013 {end}",
  "panel.trend.paceDepleted": "\u672C\u6708\u5DF2\u8017\u5C3D",
  "panel.trend.paceHitRemaining": "\u9884\u8BA1 {date} \u8017\u5C3D",
  "panel.trend.paceHitUsed": "\u9884\u8BA1 {date} \u89E6\u9876",
  "panel.trend.paceEndRemaining": "\u5468\u671F\u672B\u9884\u8BA1\u5269 {pct}%",
  "panel.trend.paceEndUsed": "\u5468\u671F\u672B\u9884\u8BA1\u7528 {pct}%",
  "panel.trend.paceCalm": "\u6682\u65E0\u660E\u663E\u6D88\u8017",
  "panel.trend.today": "\u4ECA\u5929",
  "panel.trend.zoomReset": "{start} \u2013 {end} \xB7 \u8FD8\u539F",
  "panel.trend.ariaRemaining": "\u672C\u6708\u5269\u4F59\u989D\u5EA6\u8D8B\u52BF\u4E0E\u9884\u6D4B\u56FE",
  "panel.trend.ariaUsed": "\u672C\u6708\u5DF2\u7528\u989D\u5EA6\u8D8B\u52BF\u4E0E\u9884\u6D4B\u56FE",
  "panel.trend.gapLabel": "\u7A7A\u6863\u7EA6 {days} \u5929 \xB7 {end} \u91CD\u7F6E",
  "panel.trend.depletedZero": "\u5DF2\u8017\u5C3D 0%",
  "panel.trend.calloutHitRemaining": "\u9884\u8BA1 {date} \u8017\u5C3D",
  "panel.trend.calloutEndRemaining": "\u9884\u8BA1\u5269 {pct}%",
  "panel.trend.calloutHitUsed": "\u9884\u8BA1 {date} \u89E6\u9876",
  "panel.trend.calloutEndUsed": "\u9884\u8BA1 {pct}%",
  "panel.trend.hoverGap": "{ts} \xB7 \u9884\u6D4B\u7A7A\u6863\uFF080%\uFF09",
  "panel.trend.hoverEstRemaining": "{ts} \xB7 \u9884\u6D4B\u5269 {rem}%\uFF08\u5DF2\u7528 {used}%\uFF09",
  "panel.trend.hoverEstUsed": "{ts} \xB7 \u9884\u6D4B\u7528 {used}%\uFF08\u5269 {rem}%\uFF09",
  "panel.trend.hoverActualRemaining": "{ts} \xB7 \u5B9E\u6D4B\u5269 {rem}%\uFF08\u5DF2\u7528 {used}%\uFF09",
  "panel.trend.hoverActualUsed": "{ts} \xB7 \u5B9E\u6D4B\u7528 {used}%\uFF08\u5269 {rem}%\uFF09",
  "panel.trend.dailyAvg": "\u65E5\u5747 {rate}%",
  "panel.trend.samples": "{count} \u6761\u6837\u672C",
  "panel.trend.estimated": "\u6309\u5DF2\u7528\u4F30\u7B97",
  "panel.trend.zoomHintDefault": "\u6EDA\u8F6E\u7F29\u653E",
  "panel.trend.zoomHintZoomed": "\u62D6\u52A8\u5E73\u79FB \xB7 \u53CC\u51FB\u8FD8\u539F",
  "panel.trend.legendActual": "\u5B9E\u6D4B",
  "panel.trend.legendForecast": "\u9884\u6D4B\u865A\u7EBF",
  "panel.trend.legendLimitRemaining": "0% \u8017\u5C3D",
  "panel.trend.legendLimitUsed": "100% \u4E0A\u9650",
  "panel.footer.lastRead": "\u6700\u8FD1 {time}",
  "panel.footer.noData": "\u5C1A\u672A\u8BFB\u53D6",
  "panel.footer.pollEvery": "\u6BCF {min} \u5206\u949F",
  "panel.footer.retainDays": "\u4FDD\u7559 {days} \u5929",
  "panel.footer.alertRemaining": "\u544A\u8B66 \u2264 \u5269 {rem}%",
  "panel.footer.alertUsed": "\u544A\u8B66 \u2265 {alertAt}%",
  "panel.empty.invalidGatewayTitle": "\u7F51\u5173\u5730\u5740\u65E0\u6548",
  "panel.empty.invalidGatewayDesc": "\u8BF7\u5728\u300C\u914D\u7F6E\u300D\u9875\u7B7E\u6838\u5BF9 OpenCode \u7F51\u5173\u5730\u5740\uFF08\u9ED8\u8BA4 https://opencode.ai/inference\uFF09\u3002",
  "panel.empty.noKeysTitle": "\u6DFB\u52A0 OpenCode Go API Key",
  "panel.empty.noKeysDesc": "\u5BC6\u94A5\u4F1A\u7ECF\u6846\u67B6\u4FDD\u5B58\u4E8E\u672C\u90E8\u7F72 .env\uFF0C\u4E5F\u53EF\u76F4\u63A5\u914D\u7F6E OPENCODE_QUOTA_API_KEY\u3002"
};

// src/webui/icons-data.ts
var PHOSPHOR_ICONS = {
  "arrow-counter-clockwise": [["M216,128a88,88,0,1,1-88-88A88,88,0,0,1,216,128Z", "0.2"], ["M224,128a96,96,0,0,1-94.71,96H128A95.38,95.38,0,0,1,62.1,197.8a8,8,0,0,1,11-11.63A80,80,0,1,0,71.43,71.39a3.07,3.07,0,0,1-.26.25L44.59,96H72a8,8,0,0,1,0,16H24a8,8,0,0,1-8-8V56a8,8,0,0,1,16,0V85.8L60.25,60A96,96,0,0,1,224,128Z"]],
  "arrows-clockwise": [["M216,128a88,88,0,1,1-88-88A88,88,0,0,1,216,128Z", "0.2"], ["M224,48V96a8,8,0,0,1-8,8H168a8,8,0,0,1,0-16h28.69L182.06,73.37a79.56,79.56,0,0,0-56.13-23.43h-.45A79.52,79.52,0,0,0,69.59,72.71,8,8,0,0,1,58.41,61.27a96,96,0,0,1,135,.79L208,76.69V48a8,8,0,0,1,16,0ZM186.41,183.29a80,80,0,0,1-112.47-.66L59.31,168H88a8,8,0,0,0,0-16H40a8,8,0,0,0-8,8v48a8,8,0,0,0,16,0V179.31l14.63,14.63A95.43,95.43,0,0,0,130,222.06h.53a95.36,95.36,0,0,0,67.07-27.33,8,8,0,0,0-11.18-11.44Z"]],
  "chart-line-up": [["M224,64V208H32V48H208A16,16,0,0,1,224,64Z", "0.2"], ["M232,208a8,8,0,0,1-8,8H32a8,8,0,0,1-8-8V48a8,8,0,0,1,16,0V156.69l50.34-50.35a8,8,0,0,1,11.32,0L128,132.69,180.69,80H160a8,8,0,0,1,0-16h40a8,8,0,0,1,8,8v40a8,8,0,0,1-16,0V91.31l-58.34,58.35a8,8,0,0,1-11.32,0L96,123.31l-56,56V200H224A8,8,0,0,1,232,208Z"]],
  "clock-countdown": [["M224,128a96,96,0,1,1-96-96A96,96,0,0,1,224,128Z", "0.2"], ["M232,136.66A104.12,104.12,0,1,1,119.34,24,8,8,0,0,1,120.66,40,88.12,88.12,0,1,0,216,135.34,8,8,0,0,1,232,136.66ZM120,72v56a8,8,0,0,0,8,8h56a8,8,0,0,0,0-16H136V72a8,8,0,0,0-16,0Zm40-24a12,12,0,1,0-12-12A12,12,0,0,0,160,48Zm36,24a12,12,0,1,0-12-12A12,12,0,0,0,196,72Zm24,36a12,12,0,1,0-12-12A12,12,0,0,0,220,108Z"]],
  "key": [["M232,98.36C230.73,136.92,198.67,168,160.09,168a71.68,71.68,0,0,1-26.92-5.17h0L120,176H96v24H72v24H40a8,8,0,0,1-8-8V187.31a8,8,0,0,1,2.34-5.65l58.83-58.83h0A71.68,71.68,0,0,1,88,95.91c0-38.58,31.08-70.64,69.64-71.87A72,72,0,0,1,232,98.36Z", "0.2"], ["M216.57,39.43A80,80,0,0,0,83.91,120.78L28.69,176A15.86,15.86,0,0,0,24,187.31V216a16,16,0,0,0,16,16H72a8,8,0,0,0,8-8V208H96a8,8,0,0,0,8-8V184h16a8,8,0,0,0,5.66-2.34l9.56-9.57A79.73,79.73,0,0,0,160,176h.1A80,80,0,0,0,216.57,39.43ZM224,98.1c-1.09,34.09-29.75,61.86-63.89,61.9H160a63.7,63.7,0,0,1-23.65-4.51,8,8,0,0,0-8.84,1.68L116.69,168H96a8,8,0,0,0-8,8v16H72a8,8,0,0,0-8,8v16H40V187.31l58.83-58.82a8,8,0,0,0,1.68-8.84A63.72,63.72,0,0,1,96,95.92c0-34.14,27.81-62.8,61.9-63.89A64,64,0,0,1,224,98.1ZM192,76a12,12,0,1,1-12-12A12,12,0,0,1,192,76Z"]],
  "pencil-simple": [["M221.66,90.34,192,120,136,64l29.66-29.66a8,8,0,0,1,11.31,0L221.66,79A8,8,0,0,1,221.66,90.34Z", "0.2"], ["M227.31,73.37,182.63,28.68a16,16,0,0,0-22.63,0L36.69,152A15.86,15.86,0,0,0,32,163.31V208a16,16,0,0,0,16,16H92.69A15.86,15.86,0,0,0,104,219.31L227.31,96a16,16,0,0,0,0-22.63ZM92.69,208H48V163.31l88-88L180.69,120ZM192,108.68,147.31,64l24-24L216,84.68Z"]],
  "plus": [["M216,56V200a16,16,0,0,1-16,16H56a16,16,0,0,1-16-16V56A16,16,0,0,1,56,40H200A16,16,0,0,1,216,56Z", "0.2"], ["M224,128a8,8,0,0,1-8,8H136v80a8,8,0,0,1-16,0V136H40a8,8,0,0,1,0-16h80V40a8,8,0,0,1,16,0v80h80A8,8,0,0,1,224,128Z"]],
  "trash": [["M200,56V208a8,8,0,0,1-8,8H64a8,8,0,0,1-8-8V56Z", "0.2"], ["M216,48H176V40a24,24,0,0,0-24-24H104A24,24,0,0,0,80,40v8H40a8,8,0,0,0,0,16h8V208a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16V64h8a8,8,0,0,0,0-16ZM96,40a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96Zm96,168H64V64H192ZM112,104v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm48,0v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Z"]],
  "warning-circle": [["M224,128a96,96,0,1,1-96-96A96,96,0,0,1,224,128Z", "0.2"], ["M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm-8-80V80a8,8,0,0,1,16,0v56a8,8,0,0,1-16,0Zm20,36a12,12,0,1,1-12-12A12,12,0,0,1,140,172Z"]],
  "x": [["M216,56V200a16,16,0,0,1-16,16H56a16,16,0,0,1-16-16V56A16,16,0,0,1,56,40H200A16,16,0,0,1,216,56Z", "0.2"], ["M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z"]]
};

// src/webui/icons.ts
var SVG_NS = "http://www.w3.org/2000/svg";
function renderPathsSvg(doc, paths, size = 18, className = "") {
  const svg = doc.createElementNS(SVG_NS, "svg");
  svg.setAttribute("viewBox", "0 0 256 256");
  svg.setAttribute("width", String(size));
  svg.setAttribute("height", String(size));
  svg.setAttribute("fill", "currentColor");
  svg.setAttribute("aria-hidden", "true");
  if (className) svg.setAttribute("class", className);
  for (const entry of paths) {
    const path = doc.createElementNS(SVG_NS, "path");
    path.setAttribute("d", entry[0]);
    if (entry.length > 1 && entry[1]) path.setAttribute("opacity", entry[1]);
    svg.appendChild(path);
  }
  return svg;
}
function svgIcon(doc, id, size = 18, className = "") {
  return renderPathsSvg(doc, PHOSPHOR_ICONS[id], size, className);
}

// src/webui/protocol.ts
var QUOTA_PANEL = "quota";

// src/webui/client.ts
var WINDOWS = ["rolling", "weekly", "monthly"];
var CONFIG_GROUP_ID = "world:opencode-quota";
var DISPLAY_MODE_KEY = "worlds.opencode-quota.displayMode";
var SVG_NS2 = "http://www.w3.org/2000/svg";
var HOUR_MS = 36e5;
var DAY_MS = 864e5;
var MIN_VIEW_SPAN_MS = 6 * HOUR_MS;
var LEADIN_GAP_MS = 6 * HOUR_MS;
var DIAL_W = 156;
var DIAL_H = 112;
var DIAL_CX = 78;
var DIAL_CY = 68;
var DIAL_R = 52;
var DIAL_START_DEG = 150;
var DIAL_SWEEP_DEG = 240;
var DIAL_ARC_LEN = 2 * Math.PI * DIAL_R * (DIAL_SWEEP_DEG / 360);
var DIAL_ARC_PATH = describeArcPath(DIAL_CX, DIAL_CY, DIAL_R, DIAL_START_DEG, DIAL_START_DEG + DIAL_SWEEP_DEG);
var VIEW_W = 680;
var VIEW_H = 168;
var PAD_L = 42;
var PAD_R = 50;
var PAD_T = 22;
var PAD_B = 12;
var PLOT_W = VIEW_W - PAD_L - PAD_R;
var PLOT_H = VIEW_H - PAD_T - PAD_B;
var EN_MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
var KEY_TONES = ["lavender", "sky", "sakura", "mint", "amber"];
var WINDOW_TONE = {
  rolling: "sky",
  weekly: "lavender",
  monthly: "mint"
};
function describeArcPath(cx, cy, r, startDeg, endDeg) {
  const sRad = startDeg * Math.PI / 180;
  const eRad = endDeg * Math.PI / 180;
  const x1 = cx + r * Math.cos(sRad);
  const y1 = cy + r * Math.sin(sRad);
  const x2 = cx + r * Math.cos(eRad);
  const y2 = cy + r * Math.sin(eRad);
  const large = endDeg - startDeg > 180 ? 1 : 0;
  return `M ${x1.toFixed(2)} ${y1.toFixed(2)} A ${r} ${r} 0 ${large} 1 ${x2.toFixed(2)} ${y2.toFixed(2)}`;
}
function polarPoint(cx, cy, r, deg) {
  const rad = deg * Math.PI / 180;
  return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)];
}
function isZhLanguage(lang) {
  return lang === "zh" || lang === "zh-Hant";
}
function fmt(template, vars) {
  if (!vars) return template;
  return template.replace(
    /\{([A-Za-z0-9_.-]+)\}/g,
    (raw, name) => Object.prototype.hasOwnProperty.call(vars, name) ? String(vars[name]) : raw
  );
}
function clampPercent(value) {
  return Math.max(0, Math.min(100, Math.round(value * 10) / 10));
}
function formatPercent(value) {
  const clean = Math.round(value * 10) / 10;
  return Number.isInteger(clean) ? String(clean) : String(clean);
}
function pad2(n) {
  return String(n).padStart(2, "0");
}
function formatShortMD(ms) {
  const d = new Date(ms);
  return `${d.getMonth() + 1}/${d.getDate()}`;
}
function formatHM(ms) {
  const d = new Date(ms);
  return `${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
}
function formatMDHM(ms) {
  return `${formatShortMD(ms)} ${formatHM(ms)}`;
}
function formatLocalDate(ms, zh) {
  const d = new Date(ms);
  return zh ? `${d.getMonth() + 1}\u6708${d.getDate()}\u65E5` : `${EN_MONTHS[d.getMonth()]} ${d.getDate()}`;
}
function formatDuration(ms, underOneMin) {
  const minutes = Math.floor(ms / 6e4);
  if (minutes < 1) return underOneMin;
  if (minutes < 60) return `${minutes}m`;
  const hours = Math.floor(minutes / 60);
  if (hours < 48) return `${hours}h ${pad2(minutes % 60)}m`;
  return `${Math.floor(hours / 24)}d ${hours % 24}h`;
}
function severityOf(used, alertAt, status) {
  if (used >= 100 || status === "rate-limited") return "limit";
  if (used >= alertAt) return "warn";
  if (used >= Math.min(alertAt, 50)) return "mid";
  return "ok";
}
function worstSeverity(severities) {
  const rank = { ok: 0, mid: 1, warn: 2, limit: 3 };
  let worst = "ok";
  for (const sev of severities) {
    if (rank[sev] > rank[worst]) worst = sev;
  }
  return worst;
}
function parseRgbChannels(raw) {
  const s = raw.trim();
  const hex = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(s);
  if (hex) {
    const h = hex[1].length === 3 ? hex[1].split("").map((c) => c + c).join("") : hex[1];
    return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
  }
  const rgb = /^rgba?\(\s*(\d+(?:\.\d+)?)\s*[, ]\s*(\d+(?:\.\d+)?)\s*[, ]\s*(\d+(?:\.\d+)?)/.exec(s);
  if (rgb) return [Number(rgb[1]), Number(rgb[2]), Number(rgb[3])];
  return null;
}
function relativeLuminance([r, g, b]) {
  const lin = (v) => {
    const x = v / 255;
    return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}
function syncHostAccentContrast(doc, hostRoot) {
  const win = doc.defaultView;
  if (!win) return;
  const accent = win.getComputedStyle(doc.documentElement).getPropertyValue("--accent");
  const rgb = parseRgbChannels(accent);
  hostRoot.style.setProperty(
    "--un-ocq-host-on-accent",
    rgb && relativeLuminance(rgb) > 0.44 ? "var(--on-accent, #111820)" : "#ffffff"
  );
}
function svgEl(doc, tag, attrs = {}, text) {
  const el = doc.createElementNS(SVG_NS2, tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, String(v));
  if (text !== void 0) el.textContent = text;
  return el;
}
function errorText(error) {
  return error instanceof Error ? error.message : String(error);
}
function buildAdaptiveTicks(viewStart, viewEnd, monthly, showRemaining, isZoomed, zh, todayLabel) {
  const viewSpan = Math.max(1, viewEnd - viewStart);
  const ratioOf = (ts) => (ts - viewStart) / viewSpan;
  const placed = [];
  const fits = (ratio, minDist, edgeMargin = 0.08) => ratio >= edgeMargin && ratio <= 1 - edgeMargin && placed.every((item) => Math.abs(item.ratio - ratio) >= minDist);
  if (!isZoomed && viewSpan > 14 * DAY_MS) {
    placed.push(
      { ts: viewStart, ratio: 0, label: formatLocalDate(viewStart, zh), cls: "un-ocq-tick is-start" },
      { ts: viewEnd, ratio: 1, label: formatLocalDate(viewEnd, zh), cls: "un-ocq-tick is-end" }
    );
    if (monthly.projectedHitAt !== null) {
      const r = ratioOf(monthly.projectedHitAt);
      if (fits(r, 0.12, 0.11)) {
        placed.push({
          ts: monthly.projectedHitAt,
          ratio: r,
          label: formatLocalDate(monthly.projectedHitAt, zh),
          cls: `un-ocq-tick is-hit${showRemaining ? " is-danger" : ""}`
        });
      }
    }
    const rNow = ratioOf(monthly.now);
    if (fits(rNow, 0.15, 0.12)) {
      placed.push({ ts: monthly.now, ratio: rNow, label: todayLabel, cls: "un-ocq-tick is-day" });
    }
    const rightAnchor = monthly.projectedHitAt ?? monthly.now;
    const midRight = (rightAnchor + monthly.cycleEnd) / 2;
    if (fits(ratioOf(midRight), 0.17, 0.12)) {
      placed.push({ ts: midRight, ratio: ratioOf(midRight), label: formatLocalDate(midRight, zh), cls: "un-ocq-tick" });
    }
    const midLeft = (monthly.cycleStart + monthly.now) / 2;
    if (fits(ratioOf(midLeft), 0.17, 0.12)) {
      placed.push({ ts: midLeft, ratio: ratioOf(midLeft), label: formatLocalDate(midLeft, zh), cls: "un-ocq-tick" });
    }
    return placed;
  }
  if (monthly.projectedHitAt !== null && monthly.projectedHitAt >= viewStart && monthly.projectedHitAt <= viewEnd) {
    const r = ratioOf(monthly.projectedHitAt);
    if (r >= 0.05 && r <= 0.95) {
      const hitLbl = viewSpan <= 4 * DAY_MS ? formatMDHM(monthly.projectedHitAt) : formatLocalDate(monthly.projectedHitAt, zh);
      placed.push({
        ts: monthly.projectedHitAt,
        ratio: r,
        label: hitLbl,
        cls: `un-ocq-tick is-hit${showRemaining ? " is-danger" : ""}`
      });
    }
  }
  const candidates = [];
  if (viewSpan > 4 * DAY_MS) {
    const stepDays = viewSpan > 16 * DAY_MS ? 4 : viewSpan > 8 * DAY_MS ? 2 : 1;
    const cursor = new Date(viewStart);
    cursor.setHours(0, 0, 0, 0);
    if (cursor.getTime() < viewStart) cursor.setDate(cursor.getDate() + 1);
    while (cursor.getTime() <= viewEnd) {
      candidates.push({ ts: cursor.getTime(), isMidnight: true });
      cursor.setDate(cursor.getDate() + stepDays);
    }
  } else {
    const stepHours = viewSpan > 60 * HOUR_MS ? 12 : viewSpan > 36 * HOUR_MS ? 6 : viewSpan > 20 * HOUR_MS ? 4 : viewSpan > 11 * HOUR_MS ? 2 : 1;
    const cursor = new Date(viewStart);
    cursor.setMinutes(0, 0, 0);
    const alignedHour = Math.ceil(cursor.getHours() / stepHours) * stepHours;
    cursor.setHours(alignedHour, 0, 0, 0);
    if (cursor.getTime() < viewStart) cursor.setHours(cursor.getHours() + stepHours);
    while (cursor.getTime() <= viewEnd) {
      candidates.push({ ts: cursor.getTime(), isMidnight: cursor.getHours() === 0 });
      cursor.setHours(cursor.getHours() + stepHours);
    }
  }
  let shownDateOnce = false;
  const minGap = viewSpan <= 4 * DAY_MS ? 0.13 : 0.11;
  for (const item of candidates) {
    const r = ratioOf(item.ts);
    if (!fits(r, minGap, 0.04)) continue;
    let label;
    let cls = "un-ocq-tick";
    if (viewSpan > 4 * DAY_MS) {
      label = formatShortMD(item.ts);
    } else if (item.isMidnight) {
      label = `${formatShortMD(item.ts)} 00:00`;
      cls = "un-ocq-tick is-day";
      shownDateOnce = true;
    } else if (!shownDateOnce) {
      label = formatMDHM(item.ts);
      shownDateOnce = true;
    } else {
      label = formatHM(item.ts);
    }
    placed.push({ ts: item.ts, ratio: r, label, cls, grid: true });
  }
  if (placed.length < 2) {
    const edgeFmt = viewSpan <= 4 * DAY_MS ? formatMDHM : formatShortMD;
    if (placed.every((p) => p.ratio > 0.16)) {
      placed.push({ ts: viewStart, ratio: 0, label: edgeFmt(viewStart), cls: "un-ocq-tick is-start" });
    }
    if (placed.every((p) => p.ratio < 0.84)) {
      placed.push({ ts: viewEnd, ratio: 1, label: edgeFmt(viewEnd), cls: "un-ocq-tick is-end" });
    }
  }
  return placed.sort((a, b) => a.ratio - b.ratio);
}
function evalSeriesAt(ts, monthly, showRemaining) {
  if (ts < monthly.cycleStart || ts > monthly.cycleEnd) return null;
  if (ts <= monthly.now) {
    const pts = monthly.points;
    let used2 = monthly.currentUsed;
    let kind = "actual";
    if (pts.length > 0) {
      if (ts < pts[0].ts) {
        const span = Math.max(1, pts[0].ts - monthly.cycleStart);
        const ratio2 = Math.max(0, Math.min(1, (ts - monthly.cycleStart) / span));
        used2 = pts[0].used * ratio2;
        if (pts[0].ts - monthly.cycleStart > LEADIN_GAP_MS) kind = "leadin";
      } else if (ts === pts[0].ts) {
        used2 = pts[0].used;
      } else {
        let found = false;
        for (let i = 1; i < pts.length; i += 1) {
          const a = pts[i - 1];
          const b = pts[i];
          if (ts <= b.ts) {
            const ratio2 = Math.max(0, Math.min(1, (ts - a.ts) / Math.max(1, b.ts - a.ts)));
            used2 = a.used + (b.used - a.used) * ratio2;
            found = true;
            break;
          }
        }
        if (!found) used2 = pts[pts.length - 1].used;
      }
    }
    const cleanUsed = clampPercent(used2);
    const cleanRem = clampPercent(100 - cleanUsed);
    return { kind, used: cleanUsed, rem: cleanRem, plotYVal: showRemaining ? cleanRem : cleanUsed };
  }
  if (showRemaining && (monthly.currentUsed >= 100 || monthly.projectedHitAt !== null && ts > monthly.projectedHitAt)) {
    return { kind: "gap", used: 100, rem: 0, plotYVal: 0 };
  }
  if (monthly.projectedEndUsed === null) return null;
  const fcSpan = Math.max(1, monthly.cycleEnd - monthly.now);
  const ratio = Math.max(0, Math.min(1, (ts - monthly.now) / fcSpan));
  const used = Math.round((monthly.currentUsed + (monthly.projectedEndUsed - monthly.currentUsed) * ratio) * 10) / 10;
  const rem = Math.max(0, Math.round((100 - used) * 10) / 10);
  return { kind: "forecast", used, rem, plotYVal: showRemaining ? rem : used };
}
var LedgerTrendView = class {
  constructor(doc, h, signal, tr, zh) {
    this.doc = doc;
    this.h = h;
    this.tr = tr;
    this.zh = zh;
    this.el = h("div", "un-ocq-trend");
    this.el.hidden = true;
    const head = h("div", "un-ocq-trend-head");
    const left = h("div", "un-ocq-trend-left");
    const titleWrap = h("span", "un-ocq-trend-title");
    this.titleText = h("span");
    titleWrap.append(svgIcon(doc, "chart-line-up", 15), this.titleText);
    this.cycleEl = h("span", "un-ocq-trend-cycle");
    this.paceEl = h("span", "un-ocq-trend-pace");
    left.append(titleWrap, this.cycleEl, this.paceEl);
    this.zoomBtn = h("button", "un-ocq-zoom-pill");
    this.zoomBtn.type = "button";
    this.zoomBtn.hidden = true;
    this.zoomText = h("span");
    this.zoomBtn.append(svgIcon(doc, "arrow-counter-clockwise", 12), this.zoomText);
    this.zoomBtn.addEventListener("click", () => this.resetZoom(), { signal });
    head.append(left, this.zoomBtn);
    this.chartWrap = h("div", "un-ocq-chart-wrap");
    this.svg = svgEl(doc, "svg", {
      class: "un-ocq-chart-svg",
      viewBox: `0 0 ${VIEW_W} ${VIEW_H}`,
      role: "img"
    });
    this.hoverTip = h("div", "un-ocq-hover-tip");
    this.hoverTip.hidden = true;
    this.chartWrap.append(this.svg, this.hoverTip);
    const ruler = h("div", "un-ocq-ruler");
    this.rulerInner = h("div", "un-ocq-ruler-inner");
    this.rulerInner.style.left = `${(PAD_L / VIEW_W * 100).toFixed(2)}%`;
    this.rulerInner.style.right = `${(PAD_R / VIEW_W * 100).toFixed(2)}%`;
    ruler.append(this.rulerInner);
    const foot = h("div", "un-ocq-trend-foot");
    this.avgEl = h("div", "un-ocq-avg");
    this.legendEl = h("div", "un-ocq-legend");
    foot.append(this.avgEl, this.legendEl);
    this.el.append(head, this.chartWrap, ruler, foot);
    this.bindInteractions(signal);
  }
  doc;
  h;
  tr;
  zh;
  el;
  titleText;
  cycleEl;
  paceEl;
  zoomBtn;
  zoomText;
  chartWrap;
  svg;
  hoverTip;
  rulerInner;
  avgEl;
  legendEl;
  monthly = null;
  mode = "used";
  cardIndex = 0;
  viewport = null;
  hoverTs = null;
  dragging = false;
  dragPointerId = -1;
  dragStartX = 0;
  dragOriginStart = 0;
  dragOriginEnd = 0;
  isZoomed() {
    if (!this.viewport) return false;
    const full = this.viewport.cycleEnd - this.viewport.cycleStart;
    return this.viewport.end - this.viewport.start < full * 0.995;
  }
  resetZoom() {
    if (!this.monthly) return;
    this.viewport = {
      cycleStart: this.monthly.cycleStart,
      cycleEnd: this.monthly.cycleEnd,
      start: this.monthly.cycleStart,
      end: this.monthly.cycleEnd
    };
    this.hoverTs = null;
    this.render();
  }
  pointerToRatio(clientX) {
    const rect = this.chartWrap.getBoundingClientRect();
    if (rect.width <= 0) return null;
    const svgX = (clientX - rect.left) / rect.width * VIEW_W;
    if (svgX < PAD_L - 6 || svgX > PAD_L + PLOT_W + 6) return null;
    return Math.max(0, Math.min(1, (svgX - PAD_L) / PLOT_W));
  }
  bindInteractions(signal) {
    this.chartWrap.addEventListener("wheel", (ev) => {
      if (!this.monthly || !this.viewport) return;
      if (ev.deltaY > 0 && !this.isZoomed()) return;
      ev.preventDefault();
      const ratio = this.pointerToRatio(ev.clientX) ?? 0.5;
      const fullSpan = Math.max(1, this.viewport.cycleEnd - this.viewport.cycleStart);
      const curSpan = Math.max(1, this.viewport.end - this.viewport.start);
      const anchorTs = this.viewport.start + ratio * curSpan;
      const factor = ev.deltaY < 0 ? 0.78 : 1 / 0.78;
      const minSpan = Math.min(fullSpan, MIN_VIEW_SPAN_MS);
      const nextSpan = Math.max(minSpan, Math.min(fullSpan, curSpan * factor));
      if (nextSpan >= fullSpan * 0.995) {
        this.viewport.start = this.viewport.cycleStart;
        this.viewport.end = this.viewport.cycleEnd;
      } else {
        let nextStart = anchorTs - ratio * nextSpan;
        let nextEnd = nextStart + nextSpan;
        if (nextStart < this.viewport.cycleStart) {
          nextStart = this.viewport.cycleStart;
          nextEnd = nextStart + nextSpan;
        }
        if (nextEnd > this.viewport.cycleEnd) {
          nextEnd = this.viewport.cycleEnd;
          nextStart = nextEnd - nextSpan;
        }
        this.viewport.start = nextStart;
        this.viewport.end = nextEnd;
      }
      this.hoverTs = this.viewport.start + ratio * (this.viewport.end - this.viewport.start);
      this.render();
    }, { passive: false, signal });
    this.chartWrap.addEventListener("pointerdown", (ev) => {
      if (ev.button !== 0 || !this.viewport || !this.isZoomed()) return;
      ev.preventDefault();
      this.dragging = false;
      this.dragPointerId = ev.pointerId;
      this.dragStartX = ev.clientX;
      this.dragOriginStart = this.viewport.start;
      this.dragOriginEnd = this.viewport.end;
    }, { signal });
    this.chartWrap.addEventListener("pointermove", (ev) => {
      if (!this.monthly || !this.viewport) return;
      if (this.dragPointerId !== -1 && ev.pointerId === this.dragPointerId) {
        if (!this.dragging) {
          if (Math.abs(ev.clientX - this.dragStartX) < 2) return;
          this.dragging = true;
          this.hoverTs = null;
          this.chartWrap.classList.add("is-grabbing");
          try {
            this.chartWrap.setPointerCapture(ev.pointerId);
          } catch {
          }
        }
        const rect = this.chartWrap.getBoundingClientRect();
        const plotPx = rect.width * (PLOT_W / VIEW_W);
        if (plotPx <= 0) return;
        const span = this.dragOriginEnd - this.dragOriginStart;
        const dt = -((ev.clientX - this.dragStartX) / plotPx) * span;
        let nextStart = this.dragOriginStart + dt;
        let nextEnd = this.dragOriginEnd + dt;
        if (nextStart < this.viewport.cycleStart) {
          nextStart = this.viewport.cycleStart;
          nextEnd = nextStart + span;
        }
        if (nextEnd > this.viewport.cycleEnd) {
          nextEnd = this.viewport.cycleEnd;
          nextStart = nextEnd - span;
        }
        this.viewport.start = nextStart;
        this.viewport.end = nextEnd;
        this.render();
        return;
      }
      const ratio = this.pointerToRatio(ev.clientX);
      if (ratio === null) {
        if (this.hoverTs !== null) {
          this.hoverTs = null;
          this.render();
        }
        return;
      }
      this.hoverTs = this.viewport.start + ratio * (this.viewport.end - this.viewport.start);
      this.render();
    }, { signal });
    const endDrag = (ev) => {
      if (this.dragPointerId === -1 || ev.pointerId !== this.dragPointerId) return;
      const wasDragging = this.dragging;
      this.dragging = false;
      this.dragPointerId = -1;
      if (wasDragging) {
        this.chartWrap.classList.remove("is-grabbing");
        try {
          this.chartWrap.releasePointerCapture(ev.pointerId);
        } catch {
        }
      }
    };
    const win = this.doc.defaultView ?? window;
    win.addEventListener("pointerup", endDrag, { signal });
    win.addEventListener("pointercancel", endDrag, { signal });
    this.chartWrap.addEventListener("pointerleave", () => {
      if (this.dragging) return;
      if (this.hoverTs !== null) {
        this.hoverTs = null;
        this.render();
      }
    }, { signal });
    this.chartWrap.addEventListener("dblclick", () => {
      if (this.isZoomed()) this.resetZoom();
    }, { signal });
  }
  update(monthly, mode, cardIndex) {
    this.monthly = monthly;
    this.mode = mode;
    this.cardIndex = cardIndex;
    if (!monthly) {
      this.el.hidden = true;
      this.viewport = null;
      return;
    }
    this.el.hidden = false;
    if (!this.viewport || this.viewport.cycleStart !== monthly.cycleStart || this.viewport.cycleEnd !== monthly.cycleEnd) {
      this.viewport = {
        cycleStart: monthly.cycleStart,
        cycleEnd: monthly.cycleEnd,
        start: monthly.cycleStart,
        end: monthly.cycleEnd
      };
    }
    this.render();
  }
  render() {
    const monthly = this.monthly;
    const viewport = this.viewport;
    if (!monthly || !viewport) return;
    const doc = this.doc;
    const h = this.h;
    const tr = this.tr;
    const zh = this.zh;
    const showRemaining = this.mode === "remaining";
    const zoomed = this.isZoomed();
    const viewStart = viewport.start;
    const viewEnd = viewport.end;
    const viewSpan = Math.max(1, viewEnd - viewStart);
    const currentUsed = clampPercent(monthly.currentUsed);
    const currentRem = clampPercent(100 - currentUsed);
    const startStr = formatLocalDate(monthly.cycleStart, zh);
    const endStr = formatLocalDate(monthly.cycleEnd, zh);
    this.titleText.textContent = showRemaining ? tr("panel.trend.titleRemaining", { pct: formatPercent(currentRem) }) : tr("panel.trend.titleUsed", { pct: formatPercent(currentUsed) });
    this.cycleEl.textContent = tr("panel.trend.cycle", { start: startStr, end: endStr });
    let paceText = "";
    let paceCls = "un-ocq-trend-pace";
    if (currentUsed >= 100) {
      paceText = tr("panel.trend.paceDepleted");
      paceCls += " is-danger";
    } else if (monthly.projectedHitAt !== null) {
      const date = formatLocalDate(monthly.projectedHitAt, zh);
      paceText = showRemaining ? tr("panel.trend.paceHitRemaining", { date }) : tr("panel.trend.paceHitUsed", { date });
      if (showRemaining) paceCls += " is-danger";
    } else if (monthly.dailyRate > 0 && monthly.projectedEndUsed !== null) {
      const endRem = Math.max(0, Math.round((100 - monthly.projectedEndUsed) * 10) / 10);
      paceText = showRemaining ? tr("panel.trend.paceEndRemaining", { pct: formatPercent(endRem) }) : tr("panel.trend.paceEndUsed", { pct: formatPercent(monthly.projectedEndUsed) });
      paceCls += " is-ok";
    } else {
      paceText = tr("panel.trend.paceCalm");
      paceCls += " is-ok";
    }
    this.paceEl.className = paceCls;
    this.paceEl.textContent = paceText;
    this.chartWrap.classList.toggle("is-zoomed", zoomed);
    if (zoomed) {
      const rangeFmt = viewSpan <= 4 * DAY_MS ? formatMDHM : formatShortMD;
      this.zoomText.textContent = tr("panel.trend.zoomReset", { start: rangeFmt(viewStart), end: rangeFmt(viewEnd) });
      this.zoomBtn.hidden = false;
    } else {
      this.zoomBtn.hidden = true;
    }
    const ticks = buildAdaptiveTicks(viewStart, viewEnd, monthly, showRemaining, zoomed, zh, tr("panel.trend.today"));
    const xOf = (ts) => PAD_L + (ts - viewStart) / viewSpan * PLOT_W;
    const inPlotX = (x) => x >= PAD_L - 2 && x <= PAD_L + PLOT_W + 2;
    const endUsedVal = monthly.projectedEndUsed ?? currentUsed;
    let yMax = 100;
    let yTicks = [0, 50, 100];
    if (!showRemaining && endUsedVal > 100) {
      if (endUsedVal <= 170) {
        yMax = 200;
        yTicks = [0, 100, 200];
      } else if (endUsedVal <= 270) {
        yMax = 300;
        yTicks = [0, 100, 200, 300];
      } else {
        yMax = Math.ceil((endUsedVal + 30) / 100) * 100;
        yTicks = [0, 100, Math.round(yMax / 2), yMax];
      }
    }
    const yOf = (val) => PAD_T + (1 - Math.max(0, Math.min(yMax, val)) / yMax) * PLOT_H;
    const svg = this.svg;
    svg.replaceChildren();
    svg.setAttribute("aria-label", showRemaining ? tr("panel.trend.ariaRemaining") : tr("panel.trend.ariaUsed"));
    const uid = `un-ocq-c${this.cardIndex}-${showRemaining ? "r" : "u"}`;
    const defs = svgEl(doc, "defs");
    const clipPath = svgEl(doc, "clipPath", { id: `${uid}-clip` });
    clipPath.append(svgEl(doc, "rect", { x: PAD_L, y: PAD_T - 8, width: PLOT_W, height: PLOT_H + 16 }));
    defs.append(clipPath);
    const actualGrad = svgEl(doc, "linearGradient", { id: `${uid}-act`, x1: "0", y1: "0", x2: "0", y2: "1" });
    actualGrad.append(
      svgEl(doc, "stop", { offset: "0%", "stop-color": "var(--accent)", "stop-opacity": "0.18" }),
      svgEl(doc, "stop", { offset: "100%", "stop-color": "var(--accent)", "stop-opacity": "0.01" })
    );
    defs.append(actualGrad);
    const forecastColor = showRemaining && monthly.projectedHitAt !== null ? "var(--danger)" : "var(--warn)";
    const forecastGrad = svgEl(doc, "linearGradient", { id: `${uid}-fc`, x1: "0", y1: "0", x2: "0", y2: "1" });
    forecastGrad.append(
      svgEl(doc, "stop", { offset: "0%", "stop-color": forecastColor, "stop-opacity": "0.14" }),
      svgEl(doc, "stop", { offset: "100%", "stop-color": forecastColor, "stop-opacity": "0.01" })
    );
    defs.append(forecastGrad);
    svg.append(defs);
    const yZero = yOf(0);
    for (const tick of yTicks) {
      const y = yOf(tick);
      const isRefLimit = showRemaining ? tick === 0 : tick === 100;
      svg.append(svgEl(doc, "line", {
        x1: PAD_L,
        y1: y,
        x2: PAD_L + PLOT_W,
        y2: y,
        class: isRefLimit ? `un-ocq-limit-line${showRemaining && (monthly.projectedHitAt !== null || currentUsed >= 100) ? " is-zero-hit" : ""}` : "un-ocq-grid-dot"
      }));
      svg.append(svgEl(doc, "text", {
        x: PAD_L - 8,
        y: y + 3.5,
        "text-anchor": "end",
        class: "un-ocq-ylabel"
      }, `${tick}%`));
    }
    if (zoomed) {
      for (const tick of ticks) {
        if (!tick.grid) continue;
        const x = PAD_L + tick.ratio * PLOT_W;
        svg.append(svgEl(doc, "line", { x1: x, y1: PAD_T, x2: x, y2: yZero, class: "un-ocq-vgrid" }));
      }
    }
    const plotG = svgEl(doc, "g", { "clip-path": `url(#${uid}-clip)` });
    const startVal = showRemaining ? 100 : 0;
    const xNow = xOf(monthly.now);
    if (inPlotX(xNow)) {
      plotG.append(svgEl(doc, "line", { x1: xNow, y1: PAD_T, x2: xNow, y2: yZero, class: "un-ocq-vguide" }));
    }
    const xStart = xOf(monthly.cycleStart);
    const yStart = yOf(startVal);
    const xEnd = xOf(monthly.cycleEnd);
    const xHit = monthly.projectedHitAt !== null ? xOf(monthly.projectedHitAt) : null;
    const usedMergedAtEnd = !showRemaining && monthly.projectedEndUsed !== null && xHit !== null && monthly.projectedHitAt !== null && inPlotX(xHit) && inPlotX(xEnd) && Math.abs(xEnd - xHit) < 22 && Math.abs(yOf(endUsedVal) - yOf(100)) < 16;
    if (xHit !== null && inPlotX(xHit)) {
      const guideX = usedMergedAtEnd ? xEnd : xHit;
      plotG.append(svgEl(doc, "line", { x1: guideX, y1: PAD_T, x2: guideX, y2: yZero, class: "un-ocq-vguide is-hit" }));
    }
    const valOf = (used) => showRemaining ? clampPercent(100 - used) : clampPercent(used);
    const pts = monthly.points.map((p) => ({ ts: p.ts, x: xOf(p.ts), y: yOf(valOf(p.used)), used: p.used }));
    if (pts.length > 0 && pts[0].ts - monthly.cycleStart > LEADIN_GAP_MS) {
      plotG.append(svgEl(doc, "line", {
        x1: xStart,
        y1: yStart,
        x2: pts[0].x,
        y2: pts[0].y,
        class: "un-ocq-leadin"
      }));
    }
    if (pts.length >= 2) {
      const polyPts = pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
      const areaD = `M ${pts[0].x.toFixed(1)} ${yZero.toFixed(1)} ` + pts.map((p) => `L ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ") + ` L ${pts[pts.length - 1].x.toFixed(1)} ${yZero.toFixed(1)} Z`;
      plotG.append(svgEl(doc, "path", { d: areaD, fill: `url(#${uid}-act)` }));
      plotG.append(svgEl(doc, "polyline", { points: polyPts, class: "un-ocq-actual" }));
    } else if (pts.length === 1) {
      const areaD = `M ${xStart.toFixed(1)} ${yZero.toFixed(1)} L ${xStart.toFixed(1)} ${yStart.toFixed(1)} L ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)} L ${pts[0].x.toFixed(1)} ${yZero.toFixed(1)} Z`;
      plotG.append(svgEl(doc, "path", { d: areaD, fill: `url(#${uid}-act)`, opacity: "0.55" }));
    }
    const yNow = yOf(valOf(currentUsed));
    const dotG = svgEl(doc, "g");
    const labelG = svgEl(doc, "g");
    if (showRemaining) {
      if (currentUsed >= 100) {
        const gapStart = Math.max(PAD_L, xNow);
        const gapEnd = Math.min(PAD_L + PLOT_W, xEnd);
        const gapW = Math.max(0, gapEnd - gapStart);
        if (gapW > 2) {
          plotG.append(svgEl(doc, "rect", { x: gapStart, y: yZero - 5, width: gapW, height: 5, class: "un-ocq-gap-band" }));
          if (gapW >= 120) {
            const days = Math.max(1, Math.ceil((monthly.cycleEnd - monthly.now) / DAY_MS));
            labelG.append(svgEl(doc, "text", {
              x: gapStart + gapW / 2,
              y: yZero - 11,
              "text-anchor": "middle",
              class: "un-ocq-gap-label"
            }, tr("panel.trend.gapLabel", { days, end: endStr })));
          }
        }
        if (inPlotX(xNow)) {
          const labelX = Math.max(PAD_L + 30, Math.min(PAD_L + PLOT_W - 30, xNow));
          labelG.append(svgEl(doc, "text", {
            x: labelX,
            y: yZero - 14,
            "text-anchor": "middle",
            class: "un-ocq-callout is-danger"
          }, tr("panel.trend.depletedZero")));
        }
      } else if (xHit !== null && monthly.projectedHitAt !== null) {
        const fcArea = `M ${xNow.toFixed(1)} ${yZero.toFixed(1)} L ${xNow.toFixed(1)} ${yNow.toFixed(1)} L ${xHit.toFixed(1)} ${yZero.toFixed(1)} Z`;
        plotG.append(svgEl(doc, "path", { d: fcArea, fill: `url(#${uid}-fc)` }));
        plotG.append(svgEl(doc, "line", {
          x1: xNow,
          y1: yNow,
          x2: xHit,
          y2: yZero,
          class: "un-ocq-forecast is-danger"
        }));
        const gapStart = Math.max(PAD_L, xHit);
        const gapEnd = Math.min(PAD_L + PLOT_W, xEnd);
        const gapW = Math.max(0, gapEnd - gapStart);
        if (gapW > 2) {
          plotG.append(svgEl(doc, "rect", { x: gapStart, y: yZero - 5, width: gapW, height: 5, class: "un-ocq-gap-band" }));
          if (gapW >= 120) {
            const days = Math.max(1, Math.round((monthly.cycleEnd - monthly.projectedHitAt) / DAY_MS));
            labelG.append(svgEl(doc, "text", {
              x: gapStart + gapW / 2,
              y: yZero - 11,
              "text-anchor": "middle",
              class: "un-ocq-gap-label"
            }, tr("panel.trend.gapLabel", { days, end: endStr })));
          }
        }
        if (inPlotX(xHit)) {
          dotG.append(svgEl(doc, "circle", { cx: xHit, cy: yZero, r: 4, class: "un-ocq-dot-hit is-danger" }));
          const hasRightRoom = PAD_L + PLOT_W - xHit >= 106;
          const calloutX = hasRightRoom ? xHit + 8 : Math.max(PAD_L + 56, xHit - 8);
          const calloutY = Math.max(PAD_T + 12, Math.min(yZero - 34, yNow - 10));
          labelG.append(svgEl(doc, "text", {
            x: calloutX,
            y: calloutY,
            "text-anchor": hasRightRoom ? "start" : "end",
            class: "un-ocq-callout is-danger"
          }, tr("panel.trend.calloutHitRemaining", { date: formatLocalDate(monthly.projectedHitAt, zh) })));
        }
      } else if (monthly.projectedEndUsed !== null) {
        const remEnd = Math.max(0, Math.round((100 - monthly.projectedEndUsed) * 10) / 10);
        const yEnd = yOf(remEnd);
        const fcArea = `M ${xNow.toFixed(1)} ${yZero.toFixed(1)} L ${xNow.toFixed(1)} ${yNow.toFixed(1)} L ${xEnd.toFixed(1)} ${yEnd.toFixed(1)} L ${xEnd.toFixed(1)} ${yZero.toFixed(1)} Z`;
        plotG.append(svgEl(doc, "path", { d: fcArea, fill: `url(#${uid}-fc)` }));
        plotG.append(svgEl(doc, "line", { x1: xNow, y1: yNow, x2: xEnd, y2: yEnd, class: "un-ocq-forecast" }));
        if (inPlotX(xEnd)) {
          dotG.append(svgEl(doc, "circle", { cx: xEnd, cy: yEnd, r: 3.5, class: "un-ocq-dot-end" }));
          labelG.append(svgEl(doc, "text", {
            x: xEnd,
            y: Math.max(PAD_T + 10, yEnd - 14),
            "text-anchor": "end",
            class: "un-ocq-callout"
          }, tr("panel.trend.calloutEndRemaining", { pct: formatPercent(remEnd) })));
        }
      }
    } else if (monthly.projectedEndUsed !== null) {
      const yEnd = yOf(endUsedVal);
      const fcArea = `M ${xNow.toFixed(1)} ${yZero.toFixed(1)} L ${xNow.toFixed(1)} ${yNow.toFixed(1)} L ${xEnd.toFixed(1)} ${yEnd.toFixed(1)} L ${xEnd.toFixed(1)} ${yZero.toFixed(1)} Z`;
      plotG.append(svgEl(doc, "path", { d: fcArea, fill: `url(#${uid}-fc)` }));
      plotG.append(svgEl(doc, "line", { x1: xNow, y1: yNow, x2: xEnd, y2: yEnd, class: "un-ocq-forecast" }));
      const hitVisible = xHit !== null && monthly.projectedHitAt !== null && inPlotX(xHit);
      const endVisible = inPlotX(xEnd);
      const yLimit = yOf(100);
      const mergedAtEnd = usedMergedAtEnd;
      if (mergedAtEnd) {
        dotG.append(svgEl(doc, "circle", { cx: xEnd, cy: yEnd, r: 4, class: "un-ocq-dot-hit" }));
        const hitText = tr("panel.trend.calloutHitUsed", { date: formatLocalDate(monthly.projectedHitAt, zh) });
        labelG.append(svgEl(doc, "text", {
          x: xEnd,
          y: Math.max(PAD_T + 12, yEnd - 11),
          "text-anchor": "end",
          class: "un-ocq-callout"
        }, `${hitText} \xB7 ${formatPercent(endUsedVal)}%`));
      } else {
        const endLabelY = Math.max(PAD_T + 12, yEnd - 10);
        const endLabelLeft = xEnd - 78;
        if (hitVisible) {
          dotG.append(svgEl(doc, "circle", { cx: xHit, cy: yLimit, r: 4, class: "un-ocq-dot-hit" }));
          const hitLabelX = Math.max(PAD_L + 48, Math.min(PAD_L + PLOT_W - 56, xHit));
          let hitLabelY = yLimit - 10;
          let hitAnchor = "middle";
          let finalHitX = hitLabelX;
          const nearEndHoriz = endVisible && hitLabelX + 56 > endLabelLeft;
          const nearEndVert = endVisible && Math.abs(hitLabelY - endLabelY) < 18;
          if (nearEndHoriz && nearEndVert) {
            hitLabelY = Math.min(yZero - 6, yLimit + 18);
            if (PAD_L + PLOT_W - xHit < 58) {
              hitAnchor = "end";
              finalHitX = Math.max(PAD_L + 96, xHit - 4);
            }
          }
          labelG.append(svgEl(doc, "text", {
            x: finalHitX,
            y: hitLabelY,
            "text-anchor": hitAnchor,
            class: "un-ocq-callout"
          }, tr("panel.trend.calloutHitUsed", { date: formatLocalDate(monthly.projectedHitAt, zh) })));
        }
        if (endVisible) {
          dotG.append(svgEl(doc, "circle", { cx: xEnd, cy: yEnd, r: 3.5, class: "un-ocq-dot-end" }));
          labelG.append(svgEl(doc, "text", {
            x: xEnd,
            y: endLabelY,
            "text-anchor": "end",
            class: "un-ocq-callout"
          }, tr("panel.trend.calloutEndUsed", { pct: formatPercent(endUsedVal) })));
        }
      }
    }
    if (inPlotX(xNow)) {
      dotG.append(svgEl(doc, "circle", { cx: xNow, cy: yNow, r: 4, class: "un-ocq-dot-actual" }));
    }
    if (this.hoverTs !== null && !this.dragging) {
      const hx = xOf(this.hoverTs);
      const info = evalSeriesAt(this.hoverTs, monthly, showRemaining);
      if (info && inPlotX(hx)) {
        const hy = yOf(info.plotYVal);
        const isEstimated = info.kind !== "actual";
        plotG.append(svgEl(doc, "line", { x1: hx, y1: PAD_T, x2: hx, y2: yZero, class: "un-ocq-hover-line" }));
        dotG.append(svgEl(doc, "circle", {
          cx: hx,
          cy: hy,
          r: isEstimated ? 4.5 : 3.8,
          class: `un-ocq-hover-dot is-${info.kind}${isEstimated ? " is-dashed" : ""}`
        }));
        const ts = formatMDHM(this.hoverTs);
        const used = formatPercent(info.used);
        const rem = formatPercent(info.rem);
        if (info.kind === "gap") {
          this.hoverTip.textContent = tr("panel.trend.hoverGap", { ts });
        } else if (isEstimated) {
          this.hoverTip.textContent = showRemaining ? tr("panel.trend.hoverEstRemaining", { ts, rem, used }) : tr("panel.trend.hoverEstUsed", { ts, used, rem });
        } else {
          this.hoverTip.textContent = showRemaining ? tr("panel.trend.hoverActualRemaining", { ts, rem, used }) : tr("panel.trend.hoverActualUsed", { ts, used, rem });
        }
        this.hoverTip.className = isEstimated ? `un-ocq-hover-tip is-estimate is-${info.kind}` : "un-ocq-hover-tip";
        this.hoverTip.hidden = false;
        const pctX = hx / VIEW_W * 100;
        if (pctX > 56) {
          this.hoverTip.style.left = "auto";
          this.hoverTip.style.right = `${Math.max(1, 100 - pctX + 1.5).toFixed(2)}%`;
        } else {
          this.hoverTip.style.right = "auto";
          this.hoverTip.style.left = `${Math.max(1, pctX + 1.5).toFixed(2)}%`;
        }
      } else {
        this.hoverTip.hidden = true;
      }
    } else {
      this.hoverTip.hidden = true;
    }
    svg.append(plotG, dotG, labelG);
    this.rulerInner.replaceChildren();
    for (const tick of ticks) {
      const el = h("span", tick.cls, tick.label);
      el.style.left = `${(tick.ratio * 100).toFixed(2)}%`;
      this.rulerInner.append(el);
    }
    this.avgEl.replaceChildren(
      h("span", "un-ocq-avg-val", tr("panel.trend.dailyAvg", { rate: formatPercent(monthly.dailyRate) })),
      h("span", "", monthly.sampleCount >= 2 ? tr("panel.trend.samples", { count: monthly.sampleCount }) : tr("panel.trend.estimated")),
      h("span", "", `\xB7 ${zoomed ? tr("panel.trend.zoomHintZoomed") : tr("panel.trend.zoomHintDefault")}`)
    );
    this.legendEl.replaceChildren();
    const addLegend = (cls, label) => {
      const item = h("span", "un-ocq-legend-item");
      item.append(h("span", `un-ocq-swatch${cls ? ` ${cls}` : ""}`), h("span", "", label));
      this.legendEl.append(item);
    };
    addLegend("", tr("panel.trend.legendActual"));
    addLegend("is-forecast", tr("panel.trend.legendForecast"));
    addLegend("is-limit", showRemaining ? tr("panel.trend.legendLimitRemaining") : tr("panel.trend.legendLimitUsed"));
  }
};
function structureSignature(sources) {
  return sources.map((source) => [
    source.name,
    source.labels.join(","),
    source.keyHint ?? "",
    source.windows ? "ok" : source.error ? "err" : "wait"
  ].join("|")).join("||");
}
function keysSignature(keys) {
  return keys.map((k) => `${k.secret}|${k.label}|${k.keyHint ?? ""}|${k.envDefault ? "1" : "0"}`).join("||");
}
var quotaPanel = {
  mount(ctx) {
    const doc = ctx.root.ownerDocument;
    const { ui } = ctx;
    const zh = isZhLanguage(ctx.language);
    const baseDict = zh ? zh_default : en_default;
    let dict = { ...baseDict };
    const tr = (key, vars) => fmt(dict[key] ?? baseDict[key] ?? key, vars);
    let snapshot = null;
    let displayMode = ctx.memo.get("displayMode", "used") === "remaining" ? "remaining" : "used";
    let loadSeq = 0;
    let keySaving = false;
    let modeEpoch = 0;
    let renderedSig = "";
    let renderedKeysSig = "";
    let renderedTickets = [];
    let keysTrayOpen = false;
    let editingSecret = null;
    const root = ui.h("div", "un-ocq-root");
    ctx.root.append(root);
    syncHostAccentContrast(doc, root);
    if (typeof MutationObserver !== "undefined") {
      const observer = new MutationObserver(() => syncHostAccentContrast(doc, root));
      observer.observe(doc.documentElement, {
        attributes: true,
        attributeFilter: ["data-color-mode", "data-theme-scheme", "style"]
      });
      ctx.own({ dispose: () => observer.disconnect() });
    }
    const bar = ui.h("div", "un-ocq-bar");
    const barLeft = ui.h("div", "un-ocq-bar-left");
    const heading = ui.h("h3", "un-ocq-heading", tr("panel.headTitle"));
    const headPill = ui.h("span", "un-ocq-pill");
    headPill.dataset.tone = "lavender";
    headPill.hidden = true;
    barLeft.append(heading, headPill);
    const controls = ui.h("div", "un-ocq-controls");
    const makeModeSwitch = () => ui.segmented(
      [
        { value: "remaining", label: tr("panel.mode.remaining") },
        { value: "used", label: tr("panel.mode.used") }
      ],
      {
        value: displayMode,
        size: "sm",
        onSelect: (value) => void switchDisplayMode(value === "remaining" ? "remaining" : "used")
      }
    );
    let modeSwitch = makeModeSwitch();
    const keysBtn = ui.h("button", "un-ocq-btn");
    keysBtn.type = "button";
    const keysBtnLbl = ui.h("span", "", tr("panel.btn.keys"));
    keysBtn.append(svgIcon(doc, "key", 14), keysBtnLbl);
    keysBtn.addEventListener("click", () => {
      keysTrayOpen = !keysTrayOpen;
      if (!keysTrayOpen) editingSecret = null;
      syncTrayVisibility();
    }, { signal: ctx.signal });
    const refreshBtn = ui.h("button", "un-ocq-icon-btn");
    refreshBtn.type = "button";
    refreshBtn.title = tr("panel.btn.refreshTitle");
    refreshBtn.setAttribute("aria-label", tr("panel.btn.refreshTitle"));
    refreshBtn.append(svgIcon(doc, "arrows-clockwise", 15));
    refreshBtn.addEventListener("click", () => void load("read"), { signal: ctx.signal });
    controls.append(modeSwitch.el, keysBtn, refreshBtn);
    bar.append(barLeft, controls);
    const keysTray = ui.h("section", "un-ocq-ticket is-tray");
    keysTray.hidden = true;
    const trayHead = ui.h("div", "un-ocq-tray-head");
    const trayHeadText = ui.h("div");
    const trayTitle = ui.h("h4", "un-ocq-tray-title", tr("panel.keys.title"));
    const trayDesc = ui.h("p", "un-ocq-tray-desc", tr("panel.keys.desc"));
    trayHeadText.append(trayTitle, trayDesc);
    const trayCloseBtn = ui.h("button", "un-ocq-mini-icon");
    trayCloseBtn.type = "button";
    trayCloseBtn.title = tr("panel.btn.collapse");
    trayCloseBtn.setAttribute("aria-label", tr("panel.btn.collapse"));
    trayCloseBtn.append(svgIcon(doc, "x", 14));
    trayCloseBtn.addEventListener("click", () => {
      keysTrayOpen = false;
      editingSecret = null;
      syncTrayVisibility();
    }, { signal: ctx.signal });
    trayHead.append(trayHeadText, trayCloseBtn);
    const keyListBox = ui.h("div", "un-ocq-key-list");
    keyListBox.hidden = true;
    const keyMsg = ui.msgline();
    function buildAddForm(onSuccessCloseTray) {
      const form = ui.h("form", "un-ocq-key-form");
      const labelIn = ui.h("input", "un-ocq-input un-ocq-input-name");
      labelIn.type = "text";
      labelIn.maxLength = 40;
      labelIn.placeholder = tr("panel.keys.labelPlaceholder");
      labelIn.autocomplete = "off";
      const secretIn = ui.h("input", "un-ocq-input un-ocq-input-secret");
      secretIn.type = "password";
      secretIn.placeholder = tr("panel.keys.secretPlaceholder");
      secretIn.autocomplete = "new-password";
      secretIn.spellcheck = false;
      const submitBtn = ui.h("button", "un-ocq-btn-primary");
      submitBtn.type = "submit";
      const submitLbl = ui.h("span", "", tr("panel.btn.addAndCheck"));
      submitBtn.append(svgIcon(doc, "plus", 14), submitLbl);
      form.append(labelIn, secretIn, submitBtn);
      form.addEventListener("submit", (ev) => {
        ev.preventDefault();
        void handleAddKey(labelIn, secretIn, submitBtn, submitLbl, onSuccessCloseTray);
      }, { signal: ctx.signal });
      return form;
    }
    let trayAddForm = buildAddForm(true);
    keysTray.append(trayHead, keyListBox, trayAddForm, keyMsg);
    const message = ui.msgline();
    const ticketsBox = ui.h("div", "un-ocq-tickets");
    const footBar = ui.h("div", "un-ocq-foot");
    root.append(bar, keysTray, message, ticketsBox, footBar);
    function showToast(text, tone) {
      if (typeof ui.toast === "function") ui.toast(text, tone);
    }
    function setKeyNotice(text, bad = false) {
      keyMsg.textContent = text;
      keyMsg.classList.toggle("bad", bad);
    }
    function applyLocaleOverlay(overlay) {
      const next = overlay ? { ...baseDict, ...overlay } : { ...baseDict };
      if (JSON.stringify(next) === JSON.stringify(dict)) return;
      dict = next;
      heading.textContent = tr("panel.headTitle");
      trayTitle.textContent = tr("panel.keys.title");
      trayDesc.textContent = tr("panel.keys.desc");
      refreshBtn.title = tr("panel.btn.refreshTitle");
      refreshBtn.setAttribute("aria-label", tr("panel.btn.refreshTitle"));
      trayCloseBtn.title = tr("panel.btn.collapse");
      trayCloseBtn.setAttribute("aria-label", tr("panel.btn.collapse"));
      const rebuiltSeg = makeModeSwitch();
      modeSwitch.el.replaceWith(rebuiltSeg.el);
      modeSwitch = rebuiltSeg;
      const rebuilt = buildAddForm(true);
      trayAddForm.replaceWith(rebuilt);
      trayAddForm = rebuilt;
      renderedSig = "";
      renderedKeysSig = "";
    }
    function syncTrayVisibility() {
      const count = snapshot?.managedKeys.length ?? 0;
      const showTray = count > 0 && keysTrayOpen;
      keysTray.hidden = !showTray;
      keysBtn.hidden = count === 0;
      keysBtn.classList.toggle("is-active", showTray);
      keysBtn.setAttribute("aria-expanded", String(showTray));
      keysBtnLbl.textContent = count > 0 ? tr("panel.btn.keysCount", { count }) : tr("panel.btn.addKey");
    }
    function applySnapshot(nextSnap) {
      applyLocaleOverlay(nextSnap.localeOverlay);
      snapshot = { ...nextSnap, displayMode };
      if (nextSnap.managedKeys.length === 0) keysTrayOpen = false;
      paintAll();
    }
    async function handleAddKey(labelIn, secretIn, submitBtn, submitLbl, closeTray) {
      if (keySaving) return;
      const rawKey = secretIn.value.trim();
      const rawLabel = labelIn.value.trim();
      if (!rawKey) {
        if (closeTray) setKeyNotice(tr("panel.keys.pasteFirst"), true);
        else {
          message.textContent = tr("panel.keys.pasteFirst");
          message.classList.add("bad");
        }
        secretIn.focus();
        return;
      }
      keySaving = true;
      const lock = ui.disable(labelIn, secretIn, submitBtn);
      submitLbl.textContent = tr("panel.btn.saving");
      setKeyNotice("");
      message.textContent = "";
      message.classList.remove("bad");
      try {
        const nextSnap = await ctx.invoke("addKey", [rawLabel, rawKey]);
        if (ctx.signal.aborted) return;
        labelIn.value = "";
        secretIn.value = "";
        if (closeTray) keysTrayOpen = false;
        editingSecret = null;
        applySnapshot(nextSnap);
        showToast(tr("panel.keys.toastAdded"), "ok");
        void ctx.refresh();
      } catch (error) {
        if (ctx.signal.aborted) return;
        const text = errorText(error);
        if (closeTray) setKeyNotice(text, true);
        else {
          message.textContent = text;
          message.classList.add("bad");
        }
        showToast(text, "bad");
      } finally {
        keySaving = false;
        lock.dispose();
        if (!ctx.signal.aborted) submitLbl.textContent = tr("panel.btn.addAndCheck");
      }
    }
    async function handleUpdateKey(secret, label, newKey, saveBtn) {
      if (keySaving) return;
      keySaving = true;
      const lock = ui.disable(saveBtn);
      setKeyNotice("");
      try {
        const nextSnap = await ctx.invoke("updateKey", [secret, label, newKey]);
        if (ctx.signal.aborted) return;
        editingSecret = null;
        renderedKeysSig = "";
        applySnapshot(nextSnap);
        showToast(newKey ? tr("panel.keys.toastUpdated") : tr("panel.keys.toastRenamed"), "ok");
        void ctx.refresh();
      } catch (error) {
        if (ctx.signal.aborted) return;
        const text = errorText(error);
        setKeyNotice(text, true);
        showToast(text, "bad");
      } finally {
        keySaving = false;
        lock.dispose();
      }
    }
    async function handleRemoveKey(info, rmBtn) {
      if (keySaving) return;
      let confirmed = true;
      if (typeof ui.confirm === "function") {
        confirmed = await ui.confirm({
          title: tr("panel.keys.confirmRemoveTitle", { label: info.label }),
          body: tr("panel.keys.confirmRemoveBody", { secret: info.secret }),
          danger: true
        });
      }
      if (!confirmed || ctx.signal.aborted) return;
      keySaving = true;
      const lock = ui.disable(rmBtn);
      setKeyNotice("");
      try {
        const nextSnap = await ctx.invoke("removeKey", [info.secret]);
        if (ctx.signal.aborted) return;
        if (editingSecret === info.secret) editingSecret = null;
        renderedKeysSig = "";
        applySnapshot(nextSnap);
        showToast(tr("panel.keys.toastRemoved", { label: info.label }), "ok");
        void ctx.refresh();
      } catch (error) {
        if (ctx.signal.aborted) return;
        const text = errorText(error);
        setKeyNotice(text, true);
        showToast(text, "bad");
      } finally {
        keySaving = false;
        lock.dispose();
      }
    }
    function paintKeyList(keys, force = false) {
      const sig = `${keysSignature(keys)}#${editingSecret ?? ""}`;
      if (!force && sig === renderedKeysSig) return;
      renderedKeysSig = sig;
      keyListBox.replaceChildren();
      keyListBox.hidden = keys.length === 0;
      if (!keys.length) return;
      for (const info of keys) {
        const row = ui.h("div", "un-ocq-key-row");
        const top = ui.h("div", "un-ocq-key-row-top");
        const infoCol = ui.h("div", "un-ocq-key-info");
        infoCol.append(
          ui.h("span", "un-ocq-key-label", info.label),
          ui.h("span", "un-ocq-key-env", info.secret),
          info.keyHint ? ui.h("span", "un-ocq-mask", info.keyHint) : ui.h("span", "un-ocq-key-missing", tr("panel.keys.missingVal"))
        );
        if (info.envDefault) {
          const envPill = ui.h("span", "un-ocq-pill", tr("panel.keys.envDefaultTag"));
          envPill.dataset.tone = "mint";
          infoCol.append(envPill);
        }
        const acts = ui.h("div", "un-ocq-key-acts");
        const isEditing = editingSecret === info.secret;
        const editBtn = ui.h("button", "un-ocq-mini-icon");
        editBtn.type = "button";
        const editTip = isEditing ? tr("panel.btn.cancel") : tr("panel.btn.edit");
        editBtn.title = editTip;
        editBtn.setAttribute("aria-label", editTip);
        editBtn.append(svgIcon(doc, isEditing ? "x" : "pencil-simple", 14));
        editBtn.addEventListener("click", () => {
          editingSecret = isEditing ? null : info.secret;
          setKeyNotice("");
          paintKeyList(snapshot?.managedKeys ?? [], true);
        }, { signal: ctx.signal });
        acts.append(editBtn);
        if (!info.envDefault) {
          const rmBtn = ui.h("button", "un-ocq-mini-icon is-danger");
          rmBtn.type = "button";
          rmBtn.title = tr("panel.btn.remove");
          rmBtn.setAttribute("aria-label", tr("panel.btn.remove"));
          rmBtn.append(svgIcon(doc, "trash", 14));
          rmBtn.addEventListener("click", () => void handleRemoveKey(info, rmBtn), { signal: ctx.signal });
          acts.append(rmBtn);
        }
        top.append(infoCol, acts);
        row.append(top);
        if (isEditing) {
          const editForm = ui.h("form", "un-ocq-key-edit");
          const nameIn = ui.h("input", "un-ocq-input un-ocq-input-name");
          nameIn.type = "text";
          nameIn.maxLength = 40;
          nameIn.value = info.label;
          nameIn.placeholder = tr("panel.keys.editNamePlaceholder");
          const keyIn = ui.h("input", "un-ocq-input un-ocq-input-secret");
          keyIn.type = "password";
          keyIn.placeholder = tr("panel.keys.rotatePlaceholder");
          keyIn.autocomplete = "new-password";
          keyIn.spellcheck = false;
          const saveBtn = ui.h("button", "un-ocq-btn-primary", tr("panel.btn.save"));
          saveBtn.type = "submit";
          editForm.append(nameIn, keyIn, saveBtn);
          editForm.addEventListener("submit", (ev) => {
            ev.preventDefault();
            void handleUpdateKey(info.secret, nameIn.value.trim(), keyIn.value.trim(), saveBtn);
          }, { signal: ctx.signal });
          row.append(editForm);
        }
        keyListBox.append(row);
      }
    }
    function setRefreshLoading(loading) {
      refreshBtn.disabled = loading;
      refreshBtn.classList.toggle("is-loading", loading);
      refreshBtn.setAttribute("aria-busy", String(loading));
      const label = loading ? tr("panel.btn.refreshBusy") : tr("panel.btn.refreshTitle");
      refreshBtn.title = label;
      refreshBtn.setAttribute("aria-label", label);
    }
    function paintCountdowns() {
      const now = Date.now();
      const underOne = tr("panel.time.underOneMin");
      for (const ticket of renderedTickets) {
        for (const gauge of ticket.gauges) {
          const resetMs = Date.parse(gauge.resetsAt);
          const left = Number.isFinite(resetMs) ? resetMs - now : NaN;
          if (gauge.status === "rate-limited") {
            gauge.resetText.textContent = Number.isFinite(left) && left > 0 ? tr("panel.time.rateLimitedReset", { dur: formatDuration(left, underOne) }) : tr("panel.time.rateLimited");
          } else if (!Number.isFinite(left) || left <= 0) {
            gauge.resetText.textContent = tr("panel.time.resettingSoon");
          } else {
            gauge.resetText.textContent = tr("panel.time.resetsIn", { dur: formatDuration(left, underOne) });
          }
          if (Number.isFinite(resetMs)) {
            gauge.foot.title = tr("panel.time.resetTooltip", { time: new Date(resetMs).toLocaleString() });
          }
        }
      }
    }
    function buildGauge(window2, resetsAt, status) {
      const el = ui.h("div", "un-ocq-gauge");
      const head = ui.h("div", "un-ocq-gauge-head");
      const horizonPill = ui.h("span", "un-ocq-pill", tr(`panel.window.${window2}`));
      horizonPill.dataset.tone = WINDOW_TONE[window2];
      const alertTag = ui.h("span", "un-ocq-gauge-alert");
      alertTag.hidden = true;
      head.append(horizonPill, alertTag);
      const dial = ui.h("div", "un-ocq-dial");
      const dialSvg = svgEl(doc, "svg", {
        class: "un-ocq-dial-svg",
        viewBox: `0 0 ${DIAL_W} ${DIAL_H}`,
        role: "img"
      });
      const arcTrack = svgEl(doc, "path", { d: DIAL_ARC_PATH, class: "un-ocq-arc-track" });
      const arcFill = svgEl(doc, "path", {
        d: DIAL_ARC_PATH,
        class: "un-ocq-arc-fill",
        "stroke-dasharray": DIAL_ARC_LEN.toFixed(2),
        "stroke-dashoffset": DIAL_ARC_LEN.toFixed(2)
      });
      const arcMark = svgEl(doc, "line", { x1: 0, y1: 0, x2: 0, y2: 0, class: "un-ocq-arc-mark" });
      const arcMarkTitle = svgEl(doc, "title");
      arcMark.append(arcMarkTitle);
      dialSvg.append(arcTrack, arcFill, arcMark);
      const center = ui.h("div", "un-ocq-dial-center");
      const val = ui.h("div", "un-ocq-dial-val");
      const valNum = ui.h("span", "", "0");
      const valUnit = ui.h("span", "un-ocq-dial-unit", "%");
      val.append(valNum, valUnit);
      const sub = ui.h("span", "un-ocq-dial-sub");
      center.append(val, sub);
      dial.append(dialSvg, center);
      const foot = ui.h("div", "un-ocq-gauge-foot");
      const resetText = ui.h("span");
      foot.append(svgIcon(doc, "clock-countdown", 13), resetText);
      el.append(head, dial, foot);
      return {
        window: window2,
        el,
        horizonPill,
        alertTag,
        dialSvg,
        arcFill,
        arcMark,
        arcMarkTitle,
        valNum,
        sub,
        foot,
        resetText,
        resetsAt,
        status
      };
    }
    function buildTicket(source, index) {
      const ticket = ui.h("article", "un-ocq-ticket");
      const head = ui.h("header", "un-ocq-ticket-head");
      const ident = ui.h("div", "un-ocq-ident");
      const emblem = ui.h("span", "un-ocq-emblem");
      emblem.dataset.tone = KEY_TONES[index % KEY_TONES.length];
      emblem.append(svgIcon(doc, "key", 14));
      const nameEl = ui.h("span", "un-ocq-name", source.name);
      nameEl.title = source.name;
      ident.append(emblem, nameEl);
      if (source.keyHint) {
        ident.append(ui.h("span", "un-ocq-mask", source.keyHint));
      }
      if (source.labels.length > 1) {
        const aliases = ui.h("span", "un-ocq-aliases");
        aliases.append(ui.h("span", "un-ocq-alias-lbl", tr("panel.card.sharedKey")));
        for (const lbl of source.labels.slice(1)) {
          aliases.append(ui.h("span", "un-ocq-alias-tag", lbl));
        }
        ident.append(aliases);
      }
      const meta = ui.h("div", "un-ocq-ticket-meta");
      const statusPill = ui.h("span", "un-ocq-state-pill");
      const statusText = ui.h("span");
      statusPill.append(ui.h("span", "un-ocq-state-dot"), statusText);
      const timeEl = ui.h("span", "un-ocq-clock");
      meta.append(statusPill, timeEl);
      head.append(ident, meta);
      ticket.append(head);
      let staleBanner = null;
      let staleText = null;
      let errorTextEl = null;
      let trend = null;
      const gauges = [];
      if (source.windows) {
        staleBanner = ui.h("div", "un-ocq-stale");
        staleText = ui.h("span");
        staleBanner.append(svgIcon(doc, "warning-circle", 15), staleText);
        staleBanner.hidden = !source.error;
        ticket.append(staleBanner);
        ticket.append(ui.h("hr", "un-ocq-perforation"));
        const strip = ui.h("div", "un-ocq-gauges");
        for (const window2 of WINDOWS) {
          const g = buildGauge(window2, source.windows[window2].resetsAt, source.windows[window2].status);
          gauges.push(g);
          strip.append(g.el);
        }
        ticket.append(strip);
        const trendPerf = ui.h("hr", "un-ocq-perforation");
        trend = new LedgerTrendView(doc, ui.h.bind(ui), ctx.signal, tr, zh);
        trendPerf.hidden = !source.monthly;
        ticket.append(trendPerf, trend.el);
      } else if (source.error) {
        ticket.append(ui.h("hr", "un-ocq-perforation"));
        const errBody = ui.h("div", "un-ocq-error-body");
        errorTextEl = ui.h("span", "", tr("panel.card.readFailed", { err: source.error }));
        errBody.append(svgIcon(doc, "warning-circle", 16), errorTextEl);
        ticket.append(errBody);
      } else {
        ticket.append(ui.h("hr", "un-ocq-perforation"));
        ticket.append(ui.h("div", "un-ocq-waiting", tr("panel.card.waiting")));
      }
      return { el: ticket, statusPill, statusText, timeEl, staleBanner, staleText, errorText: errorTextEl, gauges, trend };
    }
    function updateTicket(refs, source, alertAt, cardIndex) {
      const remAlert = clampPercent(100 - alertAt);
      if (source.readAt) {
        refs.timeEl.textContent = new Date(source.readAt).toLocaleTimeString();
        refs.timeEl.hidden = false;
      } else {
        refs.timeEl.textContent = "";
        refs.timeEl.hidden = true;
      }
      let cardStatus = "idle";
      if (source.windows) {
        if (refs.staleBanner && refs.staleText) {
          refs.staleBanner.hidden = !source.error;
          refs.staleText.textContent = source.error ? tr("panel.card.staleBanner", { err: source.error }) : "";
        }
        const showRemaining = displayMode === "remaining";
        const severities = [];
        for (const gauge of refs.gauges) {
          const state = source.windows[gauge.window];
          const used = clampPercent(state.percent);
          const left = clampPercent(100 - used);
          const sev = severityOf(used, alertAt, state.status);
          severities.push(sev);
          gauge.resetsAt = state.resetsAt;
          gauge.status = state.status;
          gauge.el.className = `un-ocq-gauge is-${sev}`;
          const primary = showRemaining ? left : used;
          gauge.valNum.textContent = formatPercent(primary);
          gauge.sub.textContent = showRemaining ? tr("panel.gauge.subUsed", { pct: formatPercent(used) }) : tr("panel.gauge.subRemaining", { pct: formatPercent(left) });
          if (sev === "limit") {
            gauge.alertTag.textContent = tr("panel.gauge.badgeLimit");
            gauge.alertTag.hidden = false;
          } else if (sev === "warn") {
            gauge.alertTag.textContent = tr("panel.gauge.badgeWarn");
            gauge.alertTag.hidden = false;
          } else {
            gauge.alertTag.hidden = true;
          }
          const offset = DIAL_ARC_LEN * (1 - primary / 100);
          gauge.arcFill.setAttribute("stroke-dashoffset", offset.toFixed(2));
          gauge.arcFill.style.opacity = primary > 0 ? "1" : "0";
          const markPct = showRemaining ? remAlert : clampPercent(alertAt);
          const markDeg = DIAL_START_DEG + markPct / 100 * DIAL_SWEEP_DEG;
          const [mx1, my1] = polarPoint(DIAL_CX, DIAL_CY, DIAL_R - 6.5, markDeg);
          const [mx2, my2] = polarPoint(DIAL_CX, DIAL_CY, DIAL_R + 6.5, markDeg);
          gauge.arcMark.setAttribute("x1", mx1.toFixed(2));
          gauge.arcMark.setAttribute("y1", my1.toFixed(2));
          gauge.arcMark.setAttribute("x2", mx2.toFixed(2));
          gauge.arcMark.setAttribute("y2", my2.toFixed(2));
          gauge.arcMarkTitle.textContent = tr("panel.gauge.alertMark", { alertAt, remAlert });
          gauge.dialSvg.setAttribute(
            "aria-label",
            tr("panel.gauge.aria", {
              window: tr(`panel.window.${gauge.window}`),
              metric: showRemaining ? tr("panel.mode.remaining") : tr("panel.mode.used"),
              pct: formatPercent(primary)
            })
          );
        }
        const trendPerf = refs.trend?.el.previousElementSibling;
        if (trendPerf instanceof HTMLElement) trendPerf.hidden = !source.monthly;
        refs.trend?.update(source.monthly, displayMode, cardIndex);
        cardStatus = source.error ? "error" : worstSeverity(severities);
      } else if (source.error) {
        cardStatus = "error";
        if (refs.errorText) refs.errorText.textContent = tr("panel.card.readFailed", { err: source.error });
      }
      refs.el.className = `un-ocq-ticket is-${cardStatus}`;
      refs.statusPill.className = `un-ocq-state-pill is-${cardStatus}`;
      refs.statusText.textContent = source.windows && source.error ? tr("panel.status.cachedFailed") : tr(`panel.status.${cardStatus}`);
    }
    function paintHeaderPill(snap) {
      const keys = snap.sources.length;
      const slots = snap.managedKeys.length;
      if (keys > 1 && slots > keys) {
        headPill.textContent = tr("panel.headBadge.dedup", { slots, keys });
        headPill.hidden = false;
      } else if (keys > 1) {
        headPill.textContent = tr("panel.headBadge.keys", { keys });
        headPill.hidden = false;
      } else if (keys === 1 && slots > 1) {
        headPill.textContent = tr("panel.headBadge.sharedSingle", { slots });
        headPill.hidden = false;
      } else {
        headPill.hidden = true;
      }
    }
    function paintFooter(snap) {
      footBar.replaceChildren();
      const latest = snap.sources.map((source) => source.readAt).filter((value) => Boolean(value)).sort().at(-1);
      const rem = clampPercent(100 - snap.alertAt);
      const items = [
        latest ? tr("panel.footer.lastRead", { time: new Date(latest).toLocaleTimeString() }) : tr("panel.footer.noData"),
        tr("panel.footer.pollEvery", { min: snap.pollMinutes }),
        tr("panel.footer.retainDays", { days: snap.retainDays ?? 35 }),
        displayMode === "remaining" ? tr("panel.footer.alertRemaining", { rem }) : tr("panel.footer.alertUsed", { alertAt: snap.alertAt })
      ];
      items.forEach((item, index) => {
        if (index > 0) footBar.append(ui.h("span", "un-ocq-foot-sep", "\xB7"));
        footBar.append(ui.h("span", "", item));
      });
    }
    function paintEmpty(snap) {
      const emptySig = snap.gateway ? "__empty_nokey__" : "__empty_nogw__";
      if (renderedSig === emptySig) return;
      renderedSig = emptySig;
      renderedTickets = [];
      ticketsBox.replaceChildren();
      const empty = ui.h("section", "un-ocq-empty");
      const head = ui.h("div", "un-ocq-empty-head");
      const ico = ui.h("div", "un-ocq-empty-ico");
      const textWrap = ui.h("div");
      if (!snap.gateway) {
        ico.append(svgIcon(doc, "warning-circle", 18));
        textWrap.append(
          ui.h("h4", "un-ocq-empty-title", tr("panel.empty.invalidGatewayTitle")),
          ui.h("p", "un-ocq-empty-desc", tr("panel.empty.invalidGatewayDesc"))
        );
        head.append(ico, textWrap);
        empty.append(head);
      } else {
        ico.append(svgIcon(doc, "key", 18));
        textWrap.append(
          ui.h("h4", "un-ocq-empty-title", tr("panel.empty.noKeysTitle")),
          ui.h("p", "un-ocq-empty-desc", tr("panel.empty.noKeysDesc"))
        );
        head.append(ico, textWrap);
        empty.append(head, buildAddForm(false));
      }
      ticketsBox.append(empty);
    }
    function paintAll() {
      if (!snapshot) return;
      syncTrayVisibility();
      paintKeyList(snapshot.managedKeys);
      paintHeaderPill(snapshot);
      const { sources, alertAt } = snapshot;
      if (!sources.length) {
        paintEmpty(snapshot);
        footBar.replaceChildren();
        return;
      }
      const sig = structureSignature(sources);
      if (sig !== renderedSig) {
        renderedSig = sig;
        renderedTickets = sources.map((source, index) => buildTicket(source, index));
        ticketsBox.replaceChildren(...renderedTickets.map((refs) => refs.el));
      }
      for (let i = 0; i < sources.length; i += 1) {
        updateTicket(renderedTickets[i], sources[i], alertAt, i);
      }
      paintCountdowns();
      paintFooter(snapshot);
    }
    async function switchDisplayMode(next) {
      const epoch = ++modeEpoch;
      displayMode = next;
      ctx.memo.set("displayMode", next);
      modeSwitch.setValue(next);
      if (snapshot) {
        snapshot = { ...snapshot, displayMode: next };
        paintAll();
      }
      try {
        try {
          await ctx.setConfig(CONFIG_GROUP_ID, { [DISPLAY_MODE_KEY]: next });
        } catch {
          await ctx.invoke("mode", [next]);
        }
        if (ctx.signal.aborted || epoch !== modeEpoch) return;
        await ctx.refresh();
      } catch (error) {
        if (ctx.signal.aborted) return;
        message.textContent = errorText(error);
        message.classList.add("bad");
      }
    }
    async function load(method) {
      const seq = ++loadSeq;
      const epochAtStart = modeEpoch;
      if (method === "read") setRefreshLoading(true);
      message.classList.remove("bad");
      try {
        const nextSnap = await ctx.invoke(method);
        if (ctx.signal.aborted || seq !== loadSeq) return;
        if (epochAtStart === modeEpoch && (nextSnap.displayMode === "used" || nextSnap.displayMode === "remaining")) {
          displayMode = nextSnap.displayMode;
          ctx.memo.set("displayMode", displayMode);
          modeSwitch.setValue(displayMode);
        }
        applySnapshot(nextSnap);
        message.textContent = "";
        if (method === "read") void ctx.refresh();
      } catch (error) {
        if (ctx.signal.aborted || seq !== loadSeq) return;
        message.textContent = errorText(error);
        message.classList.add("bad");
      } finally {
        if (!ctx.signal.aborted && method === "read") setRefreshLoading(false);
      }
    }
    void load("state");
    ctx.interval(() => void load("state"), 15e3);
    ctx.interval(paintCountdowns, 1e3);
  }
};
var client_default = { panels: { [QUOTA_PANEL]: quotaPanel } };
export {
  client_default as default,
  quotaPanel
};
