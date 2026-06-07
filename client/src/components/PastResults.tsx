/*
 * Terra Viva — Past Results
 * Shows saved screening history from localStorage
 * Languages: EN, ES, HT
 */
import { useLanguage } from "@/contexts/LanguageContext";
import type { VitalRecord, Severity, TranslatedString } from "@/lib/vitals";
import { Clock, Trash2, ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";

interface Props {
  records: VitalRecord[];
  onDelete: (id: string) => void;
  onClearAll: () => void;
}

const SEVERITY_DOT: Record<Severity, string> = {
  normal: "bg-green-500",
  mild: "bg-yellow-500",
  moderate: "bg-orange-500",
  severe: "bg-red-500",
  critical: "bg-red-700",
};

export default function PastResults({ records, onDelete, onClearAll }: Props) {
  const { t } = useLanguage();
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const tl = (obj: TranslatedString) => t(obj.en, obj.es, obj.ht);

  if (records.length === 0) return null;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-serif text-lg font-semibold text-earth flex items-center gap-2">
          <Clock className="w-5 h-5 text-sage" />
          {t("Past Screenings", "Exámenes Anteriores", "Egzamen Anvan yo")}
        </h3>
        {records.length > 1 && (
          <button
            onClick={onClearAll}
            className="text-sm text-earth-light hover:text-terracotta transition-colors"
          >
            {t("Clear All", "Borrar Todo", "Efase Tout")}
          </button>
        )}
      </div>

      <div className="space-y-2">
        {records.map((rec) => {
          const isExpanded = expandedId === rec.id;
          return (
            <div
              key={rec.id}
              className="rounded-lg border border-sage/15 bg-card overflow-hidden"
            >
              <button
                onClick={() => setExpandedId(isExpanded ? null : rec.id)}
                className="w-full flex items-center gap-3 p-3.5 text-left"
              >
                <span className={`w-3 h-3 rounded-full ${SEVERITY_DOT[rec.overall.severity]} shrink-0`} />
                <div className="flex-1 min-w-0">
                  <span className="text-sm font-semibold text-earth">{rec.date}</span>
                  <p className="text-xs text-earth-light truncate">
                    {tl(rec.overall.message).slice(0, 80)}...
                  </p>
                </div>
                {isExpanded ? (
                  <ChevronUp className="w-4 h-4 text-earth-light shrink-0" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-earth-light shrink-0" />
                )}
              </button>

              {isExpanded && (
                <div className="px-3.5 pb-3.5 space-y-2">
                  {rec.results.map((r, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between text-sm py-1 border-b border-sage/10 last:border-0"
                    >
                      <span className="text-earth">
                        {tl(r.label)}
                      </span>
                      <span className="font-mono font-semibold text-earth">
                        {r.value} {r.unit}
                      </span>
                      <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${r.color} ${r.textColor}`}>
                        {tl(r.category)}
                      </span>
                    </div>
                  ))}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onDelete(rec.id);
                    }}
                    className="flex items-center gap-1.5 text-xs text-earth-light hover:text-terracotta transition-colors mt-2"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    {t("Delete this record", "Eliminar este registro", "Efase dosye sa a")}
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
