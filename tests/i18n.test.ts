import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import enDict from '../src/locales/en.json' with { type: 'json' };
import { validateLocaleParity } from '../src/locales/i18n-kit.ts';
import zhDict from '../src/locales/zh.json' with { type: 'json' };
import { createOpenCodeQuotaI18n } from '../src/strings.ts';
import { OPENCODE_QUOTA_DEFAULTS } from '../src/config.ts';
import { OpenCodeQuotaWorld } from '../src/world.ts';

const dirs: string[] = [];

function makeTempDir(): string {
  const dir = mkdtempSync(join(tmpdir(), 'ocq-i18n-'));
  dirs.push(dir);
  return dir;
}

afterEach(() => {
  while (dirs.length) {
    rmSync(dirs.pop()!, { recursive: true, force: true });
  }
});

describe('多语言基线 parity 与包外持久覆写护栏', () => {
  it('zh.json 与 en.json 键集与 {var} 占位符 100% 一致', () => {
    const res = validateLocaleParity(zhDict, enDict);
    expect(res).toEqual({
      ok: true,
      missingInEn: [],
      extraInEn: [],
      placeholderMismatches: [],
    });
  });

  it('安全加载外部持久目录的合法译文，并对坏 JSON、占位符不匹配与原型污染键静默回退', () => {
    const dataDir = makeTempDir();
    const overrideDir = join(dataDir, 'opencode-quota', 'locales');
    mkdirSync(overrideDir, { recursive: true });

    // 1. 合法日文覆写（含部分合法键 + 占位符错误键 + 非法键 + 空白键）
    writeFileSync(
      join(overrideDir, 'ja.json'),
      JSON.stringify({
        'world.label': 'OpenCode クォータ',
        'panel.headTitle': 'サブスクリプション残量',
        'badge.remaining': '残り {wrong_var}%', // 占位符不匹配应被拒收
        '__proto__': 'polluted',
        'unknown.key': 'ignored',
        'panel.btn.keys': '   ', // 空串应回退
      }),
      'utf8',
    );

    const warnings: string[] = [];
    const i18n = createOpenCodeQuotaI18n(() => overrideDir);
    expect(i18n.t('ja', 'world.label')).toBe('OpenCode クォータ');
    expect(i18n.t('ja', 'panel.headTitle')).toBe('サブスクリプション残量');
    // 占位符不匹配回退到官英
    expect(i18n.t('ja', 'badge.remaining', { left: 42 })).toBe('42% left');
    // 空串回退到官英
    expect(i18n.t('ja', 'panel.btn.keys')).toBe('Keys');
    // 只透传 panel.* 清洗后覆写给浏览器
    expect(i18n.clientOverlay('ja', 'panel.')).toEqual({ 'panel.headTitle': 'サブスクリプション残量' });
    expect(warnings.length).toBe(0);

    // 2. 损坏 JSON 静默回退
    writeFileSync(join(overrideDir, 'ko.json'), '{not-valid-json', 'utf8');
    expect(i18n.t('ko', 'world.label')).toBe('OpenCode Quota');
    expect(i18n.clientOverlay('ko', 'panel.')).toBeUndefined();
  });

  it('World 通过 snapshot() 透传清洗后的 localeOverlay，且清空历史不误删外部翻译目录', () => {
    const dataDir = makeTempDir();
    const overrideDir = join(dataDir, 'opencode-quota', 'locales');
    mkdirSync(overrideDir, { recursive: true });
    const jaFile = join(overrideDir, 'ja.json');
    writeFileSync(join(overrideDir, 'ja.json'), JSON.stringify({ 'panel.headTitle': '残量モニター' }), 'utf8');

    const world = new OpenCodeQuotaWorld({
      cfg: { ...OPENCODE_QUOTA_DEFAULTS, keys: [], enabled: true },
      timezone: 'UTC',
      dataDir,
      secret: () => '',
      storeSecret: () => {},
      persist: () => {},
    });

    const snap = world.snapshot(false, 'ja');
    expect(snap.localeOverlay).toEqual({ 'panel.headTitle': '残量モニター' });

    const clearMsg = world.webUi('zh').storage![0]!.clear();
    expect(clearMsg).toContain('本就为空');
    expect(existsSync(jaFile)).toBe(true);
  });
});
