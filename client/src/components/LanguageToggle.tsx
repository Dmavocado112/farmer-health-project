/*
 * Terra Viva — Language Toggle
 * Three-language pill selector: EN | ES | KR (Haitian Creole)
 */
import { useLanguage, type Language } from "@/contexts/LanguageContext";
import { Globe } from "lucide-react";

const LANGS: { code: Language; label: string }[] = [
  { code: "en", label: "EN" },
  { code: "es", label: "ES" },
  { code: "ht", label: "KR" },
];

export default function LanguageToggle() {
  const { lang, setLang } = useLanguage();

  const ariaLabel =
    lang === "en"
      ? "Change language"
      : lang === "es"
        ? "Cambiar idioma"
        : "Chanje lang";

  return (
    <div
      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full
        bg-white/90 backdrop-blur-sm border border-sage/30
        shadow-sm"
      role="group"
      aria-label={ariaLabel}
    >
      <Globe className="w-4 h-4 text-sage" />
      {LANGS.map((l, i) => (
        <span key={l.code} className="flex items-center">
          {i > 0 && <span className="text-sage/40 mx-0.5">|</span>}
          <button
            onClick={() => setLang(l.code)}
            className={`px-1.5 py-0.5 text-sm font-semibold rounded transition-all duration-150
              ${lang === l.code
                ? "text-sage bg-sage/10"
                : "text-earth-light hover:text-earth"
              }`}
            aria-pressed={lang === l.code}
            aria-label={l.label}
          >
            {l.label}
          </button>
        </span>
      ))}
    </div>
  );
}
