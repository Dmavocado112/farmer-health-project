/*
 * Terra Viva — Vital Signs Results Display
 * Color-coded cards with plain-language summaries
 * Languages: EN, ES, HT
 */
import { useLanguage } from "@/contexts/LanguageContext";
import type { VitalResult, OverallSummary, Severity, TranslatedString } from "@/lib/vitals";
import {
  CheckCircle,
  AlertTriangle,
  AlertOctagon,
  Info,
  Printer,
  Save,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { useState } from "react";

interface Props {
  results: VitalResult[];
  overall: OverallSummary;
  onPrint: () => void;
  onSave: () => void;
  date: string;
}

const SEVERITY_ICON: Record<Severity, typeof CheckCircle> = {
  normal: CheckCircle,
  mild: Info,
  moderate: AlertTriangle,
  severe: AlertOctagon,
  critical: AlertOctagon,
};

const OVERALL_STYLES: Record<Severity, { bg: string; border: string; text: string; icon: string }> = {
  normal:   { bg: "bg-green-50",   border: "border-green-300",  text: "text-green-800",  icon: "text-green-600" },
  mild:     { bg: "bg-yellow-50",  border: "border-yellow-300", text: "text-yellow-800", icon: "text-yellow-600" },
  moderate: { bg: "bg-orange-50",  border: "border-orange-300", text: "text-orange-800", icon: "text-orange-600" },
  severe:   { bg: "bg-red-50",     border: "border-red-300",    text: "text-red-800",    icon: "text-red-600" },
  critical: { bg: "bg-red-100",    border: "border-red-400",    text: "text-red-900",    icon: "text-red-700" },
};

export default function VitalResults({ results, overall, onPrint, onSave, date }: Props) {
  const { t } = useLanguage();
  const [expandedIdx, setExpandedIdx] = useState<number | null>(null);

  const tl = (obj: TranslatedString) => t(obj.en, obj.es, obj.ht);

  const overallStyle = OVERALL_STYLES[overall.severity];
  const OverallIcon = SEVERITY_ICON[overall.severity];

  return (
    <div className="space-y-5">
      {/* ── Overall Summary Banner ── */}
      <div className={`rounded-xl p-5 border-2 ${overallStyle.bg} ${overallStyle.border}`}>
        <div className="flex items-start gap-3">
          <OverallIcon className={`w-7 h-7 ${overallStyle.icon} shrink-0 mt-0.5`} />
          <div>
            <h3 className={`font-serif text-xl font-bold ${overallStyle.text} mb-1`}>
              {t("Overall Results", "Resultados Generales", "Rezilta Jeneral")}
            </h3>
            <p className={`text-base leading-relaxed ${overallStyle.text}`}>
              {tl(overall.message)}
            </p>
          </div>
        </div>
      </div>

      {/* ── Action Buttons ── */}
      <div className="flex gap-3">
        <button
          onClick={onPrint}
          className="flex-1 flex items-center justify-center gap-2 py-3 rounded-lg
            bg-sage text-white font-semibold text-base
            shadow-sm hover:shadow-md hover:bg-sage/90
            transition-all duration-200 active:scale-[0.97]"
        >
          <Printer className="w-5 h-5" />
          {t("Print / Save PDF", "Imprimir / Guardar PDF", "Enprime / Sove PDF")}
        </button>
        <button
          onClick={onSave}
          className="flex items-center justify-center gap-2 px-5 py-3 rounded-lg
            border-2 border-sage/25 text-earth font-semibold text-base
            hover:border-sage/40 hover:bg-sage-light/30
            transition-all duration-200 active:scale-[0.97]"
        >
          <Save className="w-5 h-5" />
          {t("Save", "Guardar", "Sove")}
        </button>
      </div>

      {/* ── Individual Results ── */}
      <div className="space-y-3">
        <h3 className="font-serif text-lg font-semibold text-earth">
          {t("Your Results", "Sus Resultados", "Rezilta Ou yo")}
        </h3>
        <p className="text-sm text-earth-light mb-1">
          {t("Screened on", "Evaluado el", "Egzamine")} {date}
        </p>

        {results.map((r, i) => {
          const Icon = SEVERITY_ICON[r.severity];
          const isExpanded = expandedIdx === i;

          return (
            <div
              key={i}
              className={`rounded-lg border ${r.color} overflow-hidden transition-all duration-200`}
            >
              {/* Header row — always visible */}
              <button
                onClick={() => setExpandedIdx(isExpanded ? null : i)}
                className="w-full flex items-center gap-3 p-4 text-left"
              >
                <Icon className={`w-5 h-5 ${r.textColor} shrink-0`} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-baseline gap-2 flex-wrap">
                    <span className={`font-semibold text-base ${r.textColor}`}>
                      {tl(r.label)}
                    </span>
                    <span className={`text-sm font-medium ${r.textColor}/70`}>
                      {r.value} {r.unit}
                    </span>
                  </div>
                  <span className={`text-sm font-bold ${r.textColor}`}>
                    {tl(r.category)}
                  </span>
                </div>
                {isExpanded ? (
                  <ChevronUp className={`w-5 h-5 ${r.textColor} shrink-0`} />
                ) : (
                  <ChevronDown className={`w-5 h-5 ${r.textColor} shrink-0`} />
                )}
              </button>

              {/* Expanded detail */}
              {isExpanded && (
                <div className={`px-4 pb-4 pt-0 ${r.textColor}`}>
                  <p className="text-sm leading-relaxed">
                    {tl(r.summary)}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
