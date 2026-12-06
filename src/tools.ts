/** 工具纯声明表与双语 summary（单一短前缀 `ocq_`、极简中文描述、`snapshot` 交接去重）。 */
import type { ToolDef } from 'cortico/core/types.ts';
import { MAX_RETAIN_DAYS } from './config.ts';

export const OPENCODE_QUOTA_TOOL_DECLS: ReadonlyArray<Omit<ToolDef, 'handler'>> = [
  {
    name: 'ocq_read',
    description: '查当前 5h/周/月 OpenCode 额度与重置倒计时，只读。',
    tags: ['read', 'snapshot'],
    interruptible: true,
    parameters: {
      type: 'object',
      additionalProperties: false,
      properties: {
        endpoint: { type: 'string', description: '来源名，省略查全部' },
      },
    },
  },
  {
    name: 'ocq_history',
    description: '查本地额度峰值与月度日均消耗，只读。',
    tags: ['read', 'snapshot'],
    parameters: {
      type: 'object',
      additionalProperties: false,
      properties: {
        endpoint: { type: 'string', description: '来源名，省略查全部' },
        days: {
          type: 'integer',
          minimum: 1,
          maximum: MAX_RETAIN_DAYS,
          description: '回看天数，默认按配置',
        },
      },
    },
  },
];

export const OPENCODE_QUOTA_TOOL_SUMMARIES: Readonly<Record<string, { zh: string; en: string }>> = {
  ocq_read: {
    zh: '只读查询当前 5 小时 / 每周 / 每月 OpenCode 订阅额度与重置倒计时。',
    en: 'Reads live 5-hour, weekly, and monthly OpenCode subscription allowances and reset countdowns.',
  },
  ocq_history: {
    zh: '只读查询本地记录的近期额度峰值、最新读数与月度日均消耗。',
    en: 'Reads locally recorded quota peaks, latest readings, and monthly daily burn pace.',
  },
};

/** 兼容旧导出名，返回与 `OPENCODE_QUOTA_TOOL_DECLS` 同一份声明。 */
export function openCodeQuotaToolDecls(): ReadonlyArray<Omit<ToolDef, 'handler'>> {
  return OPENCODE_QUOTA_TOOL_DECLS;
}
