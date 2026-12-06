/**
 * 面向操作者界面的多语言入口：简体中文（zh.json）为主源，官英（en.json）为兜底，
 * 并通过 i18n-kit 支持包外持久目录 `<dataDir>/opencode-quota/locales/<lang>.json` 安全覆写。
 */
import type { Language } from 'cortico/core/language.ts';
import type { Window } from './config.ts';
import enDict from './locales/en.json' with { type: 'json' };
import { createI18n, type OptionalLocaleMap } from './locales/i18n-kit.ts';
import zhDict from './locales/zh.json' with { type: 'json' };

export type OpenCodeQuotaLocale = typeof zhDict;
export type OpenCodeQuotaLocaleKey = keyof OpenCodeQuotaLocale & string;

export const EXTRA_LOCALES: OptionalLocaleMap<OpenCodeQuotaLocale> = {};

export function createOpenCodeQuotaI18n(overrideDir?: () => string | null | undefined) {
  return createI18n<OpenCodeQuotaLocale>({
    extensionId: 'cortico-world-opencode-quota',
    zh: zhDict,
    en: enDict,
    extra: EXTRA_LOCALES,
    overrideDir,
  });
}

export type OpenCodeQuotaI18n = ReturnType<typeof createOpenCodeQuotaI18n>;

export const openCodeQuotaI18n = createOpenCodeQuotaI18n();

export function localizedWindowLabel(
  window: Window,
  language: Language,
  i18n: OpenCodeQuotaI18n = openCodeQuotaI18n,
): string {
  const key: OpenCodeQuotaLocaleKey = window === 'rolling'
    ? 'window.rolling'
    : window === 'weekly'
      ? 'window.weekly'
      : 'window.monthly';
  return i18n.t(language, key);
}
