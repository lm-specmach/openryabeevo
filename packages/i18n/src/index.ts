import en from "./locales/en.json";
import sv from "./locales/sv.json";
import ru from "./locales/ru.json";

/**
 * English is the canonical type source per CONTRIBUTING.md: every locale
 * Production locales must provide the keys in en.json. Russian is an
 * incremental translation: missing keys fall back to English.
 */
export type TranslationSchema = typeof en;

export const defaultNS = "translation";

export const resources = {
  en: { translation: en },
  sv: { translation: sv satisfies TranslationSchema },
  ru: { translation: ru },
} as const;

export type Resources = {
  translation: TranslationSchema;
};
