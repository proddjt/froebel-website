import type { Locale } from "./config";
import type itMessages from "./generated/it.json";

/** Shape of a locale's messages (Italian is the reference, all locales have the same keys). */
export type Messages = typeof itMessages;

type Paths<T> = {
  [K in keyof T & string]: T[K] extends string ? K : `${K}.${Paths<T[K]>}`;
}[keyof T & string];

/** Every translation key, as a dotted path: "home.title", "common.languages.it", … */
export type TranslationKey = Paths<Messages>;

/** Values for the `{placeholders}` of a message. */
export type TranslationParams = Record<string, string | number>;

export type Translator = (key: TranslationKey, params?: TranslationParams) => string;

const loaders: Record<Locale, () => Promise<Messages>> = {
  it: () => import("./generated/it.json").then((m) => m.default),
  en: () => import("./generated/en.json").then((m) => m.default),
  es: () => import("./generated/es.json").then((m) => m.default),
};

/** Loads a locale's messages (generated from src/i18n/translations/<locale>.yml). */
export function loadMessages(locale: Locale): Promise<Messages> {
  return loaders[locale]();
}

/** Builds a `t(key, params?)` function over a locale's messages. */
export function createTranslator(messages: Messages): Translator {
  return (key, params) => {
    let value: unknown = messages;
    for (const segment of key.split(".")) {
      value = (value as Record<string, unknown> | undefined)?.[segment];
    }
    if (typeof value !== "string") {
      if (process.env.NODE_ENV !== "production") console.warn(`[i18n] Missing message "${key}"`);
      return key;
    }
    if (!params) return value;
    return value.replace(/\{(\w+)\}/g, (match, name: string) =>
      name in params ? String(params[name]) : match,
    );
  };
}
