// Supported locales
export const SUPPORTED_LOCALES = ["en", "zh-CN", "zh-TW"] as const;

export type SupportedLocale = (typeof SUPPORTED_LOCALES)[number];

// Default locale
export const DEFAULT_LOCALE: SupportedLocale = "en";

// Locale display names
export const LOCALE_NAMES: Record<SupportedLocale, string> = {
  en: "English",
  "zh-CN": "简体中文",
  "zh-TW": "繁體中文",
};

/**
 * Check if a locale is supported
 */
export function isSupportedLocale(locale: string): locale is SupportedLocale {
  return SUPPORTED_LOCALES.includes(locale as SupportedLocale);
}

/**
 * Get the best matching locale from a list of preferred locales
 */
export function getBestLocale(preferredLocales: string[]): SupportedLocale {
  for (const locale of preferredLocales) {
    // Exact match
    if (isSupportedLocale(locale)) {
      return locale;
    }
    // Try language code only (e.g., "zh" -> "zh-CN")
    const langCode = locale.split("-")[0];
    const match = SUPPORTED_LOCALES.find((l) => l.startsWith(langCode));
    if (match) {
      return match;
    }
  }
  return DEFAULT_LOCALE;
}
