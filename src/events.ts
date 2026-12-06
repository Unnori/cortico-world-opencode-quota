/** 单一事件声明源：同时驱动运行时推送与 WorldDefinition.describe.events。 */
import type { EventEnvelope, TriggerMode } from 'cortico/core/types.ts';
import { nowIso } from 'cortico/core/util.ts';

export interface OpenCodeQuotaEventSpec {
  readonly type: string;
  readonly trigger: TriggerMode;
  readonly origin: EventEnvelope['origin'];
  readonly description: { readonly zh: string; readonly en: string };
}

/** 遵循 Cortico/AGENTS.md §2：<id>.<noun>，段内不使用连字符。 */
export const OPENCODE_QUOTA_EVENTS = {
  threshold: {
    type: 'opencode_quota.threshold',
    trigger: 'piggyback',
    origin: 'internal',
    description: {
      zh: '某个额度窗口刚越过配置的告警线（默认 piggyback 静默搭车，可在配置中修改投递规则）。',
      en: 'An allowance window crossed the configured alert threshold (defaults to piggyback; configurable).',
    },
  },
  reset: {
    type: 'opencode_quota.reset',
    trigger: 'piggyback',
    origin: 'internal',
    description: {
      zh: '某个额度窗口已重置刷新（默认 piggyback 静默搭车，可在配置中修改投递规则）。',
      en: 'An allowance window reset after a usage drop (defaults to piggyback; configurable).',
    },
  },
  unavailable: {
    type: 'opencode_quota.unavailable',
    trigger: 'piggyback',
    origin: 'internal',
    description: {
      zh: '某个来源的额度读取失败（仅归档不唤醒 Bot，同一故障仅记录一次）。',
      en: 'A source could not be read (archive-only without waking the bot; recorded once per outage).',
    },
  },
} as const satisfies Record<string, OpenCodeQuotaEventSpec>;

export type OpenCodeQuotaEventKey = keyof typeof OPENCODE_QUOTA_EVENTS;

export const OPENCODE_QUOTA_EVENT_LIST: ReadonlyArray<OpenCodeQuotaEventSpec> = Object.values(OPENCODE_QUOTA_EVENTS);

/** 新闻电报体事件封装：仅报可验证事实，零情绪、零催促。 */
export function buildQuotaEvent(
  spec: OpenCodeQuotaEventSpec,
  worldId: string,
  timezone: string,
  text: string,
): Omit<EventEnvelope, 'cursor'> {
  return {
    type: spec.type,
    ts: nowIso(timezone),
    source: worldId,
    origin: spec.origin,
    senderKey: worldId,
    text,
  };
}
