/** 定义：配置默认值、实例构造与自描述。工具与事件的自描述均由单一声明源拼成。 */
import { describeTools, type WorldDefinition } from 'cortico/world.ts';
import { OPENCODE_QUOTA_DEFAULTS, type OpenCodeQuotaConfigSection } from './config.ts';
import { OPENCODE_QUOTA_EVENT_LIST } from './events.ts';
import { OPENCODE_QUOTA_TOOL_DECLS, OPENCODE_QUOTA_TOOL_SUMMARIES } from './tools.ts';
import { OpenCodeQuotaWorld } from './world.ts';

export const OPENCODE_QUOTA: WorldDefinition<OpenCodeQuotaConfigSection> = {
  id: 'opencode-quota',
  label: 'OpenCode 额度',
  defaults: () => ({ ...OPENCODE_QUOTA_DEFAULTS, keys: [] }),
  create: (ctx) =>
    new OpenCodeQuotaWorld({
      cfg: ctx.cfg,
      timezone: ctx.timezone,
      dataDir: ctx.dataDir,
      secret: (name) => ctx.secret(name),
      storeSecret: (name, value) => ctx.storeSecret(name, value),
      persist: (patch) => ctx.persist(patch),
    }),
  describe: {
    tools: describeTools(OPENCODE_QUOTA_TOOL_DECLS, OPENCODE_QUOTA_TOOL_SUMMARIES),
    events: OPENCODE_QUOTA_EVENT_LIST.map((ev) => ({
      type: ev.type,
      trigger: ev.trigger,
      description: ev.description,
    })),
  },
};
