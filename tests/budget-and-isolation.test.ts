import { readFileSync } from 'node:fs';
import { estimateTokens } from 'cortico/core/util.ts';
import { describe, expect, it } from 'vitest';
import { OPENCODE_QUOTA } from '../src/definition.ts';
import { OPENCODE_QUOTA_TOOL_DECLS } from '../src/tools.ts';

describe('Prompt budget, describe alignment & cross-World isolation', () => {
  const promptText = readFileSync(new URL('../src/ENV_PROMPT.md', import.meta.url), 'utf8');
  const describeJson = JSON.parse(readFileSync(new URL('../describe.json', import.meta.url), 'utf8'));

  it('stays well within light-tier Unnori diagnostic token budgets', () => {
    const rendered = promptText.replace(/\{\{[^}]+\}\}/g, '主力 Key、备用 Key');
    expect(estimateTokens(rendered)).toBeLessThanOrEqual(80);
    expect(promptText.trim().split(/\r?\n/).length).toBeLessThanOrEqual(3);

    const toolsJson = JSON.stringify(
      OPENCODE_QUOTA_TOOL_DECLS.map(({ name, description, parameters }) => ({ type: 'function', name, description, parameters })),
    );
    expect(estimateTokens(toolsJson)).toBeLessThanOrEqual(300);

    const avgDesc = OPENCODE_QUOTA_TOOL_DECLS.reduce((sum, t) => sum + [...t.description].length, 0) / OPENCODE_QUOTA_TOOL_DECLS.length;
    expect(avgDesc).toBeLessThanOrEqual(35);
    expect(OPENCODE_QUOTA_TOOL_DECLS.every((t) => t.tags.includes('read') && t.tags.includes('snapshot'))).toBe(true);
  });

  it('keeps ENV_PROMPT.md synchronized with describe.json and free of forbidden copy', () => {
    expect(describeJson.prompts[0].content.replace(/\r\n?/g, '\n').trim()).toBe(promptText.replace(/\r\n?/g, '\n').trim());
    expect(promptText).not.toMatch(/主人|大肥鱼|他|她|快夸夸|务必回复|简短转告/);
  });

  it('never reads ctx.botDir during create() or envPromptVars()', () => {
    const cfg = OPENCODE_QUOTA.defaults();
    const fakeCtx = {
      id: OPENCODE_QUOTA.id,
      cfg,
      timezone: 'Asia/Shanghai',
      botName: 'TestBot',
      packageDir: 'memory-unused',
      dataDir: 'memory-unused',
      repoRoot: 'memory-unused',
      secret: () => '',
      storeSecret: () => {},
      persist: () => {},
      restart: async () => {},
      get botDir(): string {
        throw new Error('Cross-World isolation violation: must not read ctx.botDir');
      },
    } as Parameters<typeof OPENCODE_QUOTA.create>[0];
    const instance = OPENCODE_QUOTA.create(fakeCtx);
    expect(instance.envPromptVars()).toEqual({ 'opencode-quota.endpoints': '未配置' });
  });
});
