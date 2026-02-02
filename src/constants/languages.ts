export const SUPPORTED_LANGUAGES = [
  { code: "en", name: "English" }, // English is always "English"
  { code: "zh-CN", name: "Chinese (Simplified)" },
  { code: "zh-TW", name: "Chinese (Traditional)" },
  { code: "es", name: "Spanish" },
  { code: "ar", name: "Arabic" },
  { code: "pt", name: "Portuguese" },
  { code: "fr", name: "French" },
  { code: "ja", name: "Japanese" },
  { code: "ru", name: "Russian" },
  { code: "de", name: "German" },
  { code: "ko", name: "Korean" },
  { code: "hi", name: "Hindi" },
  { code: "vi", name: "Vietnamese" },
  { code: "it", name: "Italian" },
] as const;

export type LanguageCode = (typeof SUPPORTED_LANGUAGES)[number]["code"];

export const DEFAULT_LANGUAGE: LanguageCode = "en";

export const LANGUAGE_STORAGE_KEY = "lumina-language";
