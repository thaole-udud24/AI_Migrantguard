import { translate, type AppTranslationKey, type TranslationKey } from '@migrantguard/i18n';

export type Key = AppTranslationKey | TranslationKey;

// shortcut: fixed to Vietnamese; read the chosen language once the settings screen exists.
export const t = (key: Key, vars?: Record<string, string | number>): string => translate('vi', key, vars);
