import { createContext, useContext } from "react";
import type { Dictionary } from "./id";
import type { L10n } from "@/data/profile";

export type Lang = "id" | "en";

export interface I18nContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: Dictionary;
  pick: (value: L10n) => string;
}

export const I18nContext = createContext<I18nContextValue | null>(null);

export function useT() {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    throw new Error("useT: must be used inside I18nProvider");
  }
  return ctx;
}
