import React, { useEffect, useMemo, useState } from "react";
import { id } from "./id";
import { en } from "./en";
import type { L10n } from "@/data/profile";
import { I18nContext, type I18nContextValue, type Lang } from "./context";

const STORAGE_KEY = "aldhi:lang";

function detectInitialLang(): Lang {
  if (typeof window === "undefined") return "id";
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "id" || saved === "en") return saved;
  } catch {
    // Ignore storage restrictions
  }
  const navLang = navigator.language?.toLowerCase() ?? "id";
  return navLang.startsWith("id") ? "id" : "en";
}

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>(detectInitialLang);

  const setLang = (next: Lang) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage restrictions
    }
  };

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const value = useMemo<I18nContextValue>(
    () => ({
      lang,
      setLang,
      t: lang === "id" ? id : en,
      pick: (l10n: L10n) => l10n[lang],
    }),
    [lang]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}
