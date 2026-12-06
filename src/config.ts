/**
 * `worlds.opencode-quota` 的配置段与配置组。默认禁用，由 Bot 或部署启用。
 *
 * 密钥不存进 `config.json`：本 World 仅在 `keys` 里记录展示名与部署 `.env` 变量名，
 * 实际 API Key 一律经框架 `ctx.storeSecret()` 写入本部署 `.env`、经 `ctx.secret()` 读取。
 */
import type { ConfigGroup, TriggerMode } from 'cortico/core/types.ts';
import type { Language } from 'cortico/core/language.ts';
import { openCodeQuotaI18n, type OpenCodeQuotaI18n } from './strings.ts';

/** 三个额度窗口的名字，与网关返回的键一致。 */
export type Window = 'rolling' | 'weekly' | 'monthly';

export const WINDOWS: readonly Window[] = ['rolling', 'weekly', 'monthly'];

/** 面板与页头徽标的额度展示方式：已用百分比或剩余百分比。 */
export type DisplayMode = 'used' | 'remaining';

export const DISPLAY_MODES: readonly DisplayMode[] = ['used', 'remaining'];

export function normalizeDisplayMode(value: unknown): DisplayMode {
  return value === 'remaining' ? 'remaining' : 'used';
}

/** 宿主的五种事件投递规则，按打扰程度从低到高排列。 */
export const TRIGGER_MODES: readonly TriggerMode[] = ['piggyback', 'debounce', 'flush', 'preempt', 'interrupt'];

export function normalizeTriggerMode(value: unknown, fallback: TriggerMode = 'piggyback'): TriggerMode {
  return typeof value === 'string' && (TRIGGER_MODES as readonly string[]).includes(value)
    ? (value as TriggerMode)
    : fallback;
}

export const MIN_RETAIN_DAYS = 7;
export const MAX_RETAIN_DAYS = 365;
export const DEFAULT_RETAIN_DAYS = 35;

export function normalizeRetainDays(value: unknown): number {
  const n = typeof value === 'number' ? Math.floor(value) : Number.NaN;
  if (!Number.isFinite(n)) return DEFAULT_RETAIN_DAYS;
  return Math.max(MIN_RETAIN_DAYS, Math.min(MAX_RETAIN_DAYS, n));
}

/**
 * 默认单 Key 环境变量名（供手动在本部署 `.env` 配置使用）；
 * 不复用 `OPENCODE_API_KEY`，避免与供应商端点的密钥变量互相覆盖。
 */
export const DEFAULT_SECRET_NAME = 'OPENCODE_QUOTA_API_KEY';

/** 面板托管的多 Key 环境变量名前缀（`OPENCODE_QUOTA_KEY_1`、`OPENCODE_QUOTA_KEY_2`…）。 */
export const KEY_SECRET_PREFIX = 'OPENCODE_QUOTA_KEY_';

/** 合法的环境变量名格式（与框架 `storeSecret` 校验保持一致）。 */
export const ENV_NAME_RE = /^[A-Za-z_][A-Za-z0-9_]*$/;

export interface KeySlot {
  /** 用户自定义的展示名称（如「主力账号」「备用 Key」），仅元信息、不含密钥。 */
  label: string;
  /** 存放在本部署 `.env` 中的环境变量名，只经 `ctx.secret()` / `ctx.storeSecret()` 读写。 */
  secret: string;
}

export function normalizeKeySlots(raw: unknown): KeySlot[] {
  if (!Array.isArray(raw)) return [];
  const seen = new Set<string>();
  const out: KeySlot[] = [];
  for (const item of raw) {
    if (!item || typeof item !== 'object') continue;
    const rec = item as { label?: unknown; secret?: unknown };
    const secret = typeof rec.secret === 'string' ? rec.secret.trim() : '';
    if (!ENV_NAME_RE.test(secret) || seen.has(secret)) continue;
    seen.add(secret);
    const label = typeof rec.label === 'string' && rec.label.trim() ? rec.label.trim().slice(0, 40) : secret;
    out.push({ label, secret });
  }
  return out;
}

export interface OpenCodeQuotaConfigSection {
  enabled: boolean;
  /** OpenCode 网关地址，默认 https://opencode.ai/inference。 */
  baseUrl: string;
  /** 本 World 托管的密钥槽位列表（只存展示名与 `.env` 变量名，绝不存明文密钥）。 */
  keys: KeySlot[];
  /** 读额度的间隔，分钟。启动时定下。 */
  pollMinutes: number;
  /** 任一窗口到这个百分比就提醒。 */
  alertAt: number;
  /** 是否把越线与重置推成事件。 */
  notify: boolean;
  /** 窗口重置（额度刷新）事件的投递规则；默认 piggyback，不单独唤醒 Bot。 */
  resetTrigger: TriggerMode;
  /** 越过告警线事件的投递规则；默认 piggyback，不单独唤醒 Bot。 */
  thresholdTrigger: TriggerMode;
  /** 面板与徽标的显示模式：已用（'used'）或剩余（'remaining'）。 */
  displayMode: DisplayMode;
  /** 本地历史记录保留天数（7–365 天，默认 35 天覆盖完整月度周期）。 */
  retainDays: number;
}

export const OPENCODE_QUOTA_DEFAULTS: OpenCodeQuotaConfigSection = {
  enabled: false,
  baseUrl: 'https://opencode.ai/inference',
  keys: [],
  pollMinutes: 1,
  alertAt: 80,
  notify: true,
  resetTrigger: 'piggyback',
  thresholdTrigger: 'piggyback',
  displayMode: 'used',
  retainDays: DEFAULT_RETAIN_DAYS,
};

/** 网关地址，去空白后为空表示没填。 */
export function configuredRoot(cfg: OpenCodeQuotaConfigSection): string {
  return (cfg.baseUrl ?? '').trim();
}

/** 唯一的配置组（不含明文密钥项；密钥在「额度」面板经框架 `.env` 安全管理）。 */
export function openCodeQuotaConfigGroups(
  language: Language = 'zh',
  i18n: OpenCodeQuotaI18n = openCodeQuotaI18n,
): ConfigGroup[] {
  const tr = i18n.resolve(language);
  const prefix = 'worlds.opencode-quota.';
  return [
    {
      id: 'world:opencode-quota',
      owner: 'world:opencode-quota',
      schema: {
        type: 'object',
        title: tr['config.title'],
        description: tr['config.desc'],
        properties: {
          [`${prefix}pollMinutes`]: {
            type: 'integer',
            title: tr['config.pollMinutes.title'],
            description: tr['config.pollMinutes.desc'],
            minimum: 1,
            maximum: 180,
            'x-suffix': tr['config.pollMinutes.suffix'],
            'x-hot': false,
          },
          [`${prefix}alertAt`]: {
            type: 'integer',
            title: tr['config.alertAt.title'],
            description: tr['config.alertAt.desc'],
            minimum: 1,
            maximum: 100,
            'x-suffix': '%',
            'x-hot': true,
          },
          [`${prefix}notify`]: {
            type: 'boolean',
            title: tr['config.notify.title'],
            description: tr['config.notify.desc'],
            'x-hot': true,
          },
          [`${prefix}resetTrigger`]: {
            type: 'string',
            enum: [...TRIGGER_MODES],
            title: tr['config.resetTrigger.title'],
            description: tr['config.resetTrigger.desc'],
            'x-hot': true,
          },
          [`${prefix}thresholdTrigger`]: {
            type: 'string',
            enum: [...TRIGGER_MODES],
            title: tr['config.thresholdTrigger.title'],
            description: tr['config.thresholdTrigger.desc'],
            'x-hot': true,
          },
          [`${prefix}displayMode`]: {
            type: 'string',
            enum: [...DISPLAY_MODES],
            title: tr['config.displayMode.title'],
            description: tr['config.displayMode.desc'],
            'x-hot': true,
          },
          [`${prefix}retainDays`]: {
            type: 'integer',
            title: tr['config.retainDays.title'],
            description: tr['config.retainDays.desc'],
            minimum: MIN_RETAIN_DAYS,
            maximum: MAX_RETAIN_DAYS,
            'x-suffix': tr['config.retainDays.suffix'],
            'x-hot': true,
          },
          [`${prefix}baseUrl`]: {
            type: 'string',
            title: tr['config.baseUrl.title'],
            description: tr['config.baseUrl.desc'],
            'x-hot': true,
          },
        },
      },
    },
  ];
}
