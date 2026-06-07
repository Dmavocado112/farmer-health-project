import { createContext, useContext, useState, useCallback, type ReactNode } from "react";

export type Language = "en" | "es" | "ht";

interface LanguageContextType {
  lang: Language;
  setLang: (l: Language) => void;
  t: (en: string, es: string, ht?: string) => string;
}

const LanguageContext = createContext<LanguageContextType | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Language>("en");

  const t = useCallback(
    (en: string, es: string, ht?: string) => {
      if (lang === "es") return es;
      if (lang === "ht") return ht ?? en;
      return en;
    },
    [lang]
  );

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}
