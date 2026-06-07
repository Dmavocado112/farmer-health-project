/*
 * Terra Viva — Printable Results
 * Clean, print-optimized layout that opens in a new window for printing/saving as PDF
 */
import type { VitalResult, OverallSummary } from "@/lib/vitals";
import type { Language } from "@/contexts/LanguageContext";

interface PrintData {
  results: VitalResult[];
  overall: OverallSummary;
  date: string;
  lang: Language;
}

export function generatePrintHTML(data: PrintData): string {
  const { results, overall, date, lang } = data;
  const t = (en: string, es: string, ht?: string) => {
    if (lang === "es") return es;
    if (lang === "ht") return ht ?? en;
    return en;
  };

  const tl = (obj: { en: string; es: string; ht?: string }) => t(obj.en, obj.es, obj.ht);

  const severityLabel: Record<string, string> = {
    normal: "✅",
    mild: "⚠️",
    moderate: "🟠",
    severe: "🔴",
    critical: "🚨",
  };

  const severityBg: Record<string, string> = {
    normal: "#dcfce7",
    mild: "#fef9c3",
    moderate: "#ffedd5",
    severe: "#fee2e2",
    critical: "#fecaca",
  };

  const severityText: Record<string, string> = {
    normal: "#166534",
    mild: "#854d0e",
    moderate: "#9a3412",
    severe: "#991b1b",
    critical: "#7f1d1d",
  };

  const rows = results
    .map(
      (r) => `
    <tr>
      <td style="padding:10px 12px;font-weight:600;border-bottom:1px solid #e5e7eb;">
        ${severityLabel[r.severity]} ${tl(r.label)}
      </td>
      <td style="padding:10px 12px;text-align:center;font-family:monospace;font-weight:700;font-size:16px;border-bottom:1px solid #e5e7eb;">
        ${r.value} ${r.unit}
      </td>
      <td style="padding:10px 12px;border-bottom:1px solid #e5e7eb;">
        <span style="display:inline-block;padding:2px 10px;border-radius:12px;font-size:13px;font-weight:600;background:${severityBg[r.severity]};color:${severityText[r.severity]};">
          ${tl(r.category)}
        </span>
      </td>
    </tr>
  `
    )
    .join("");

  const detailRows = results
    .map(
      (r) => `
    <div style="margin-bottom:12px;padding:10px 14px;border-left:4px solid ${severityText[r.severity]};background:${severityBg[r.severity]};border-radius:0 8px 8px 0;">
      <strong style="color:${severityText[r.severity]};">${tl(r.label)} — ${tl(r.category)}</strong>
      <p style="margin:4px 0 0;font-size:14px;color:#374151;line-height:1.5;">${tl(r.summary)}</p>
    </div>
  `
    )
    .join("");

  const overallBg = severityBg[overall.severity];
  const overallText = severityText[overall.severity];

  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${t("Vital Signs Results", "Resultados de Signos Vitales", "Rezilta Siy Vital yo")}</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #1f2937; background: #fff; padding: 24px; max-width: 700px; margin: 0 auto; }
    @media print {
      body { padding: 12px; }
      .no-print { display: none !important; }
    }
  </style>
</head>
<body>
  <div style="text-align:center;margin-bottom:24px;">
    <h1 style="font-size:22px;color:#3B2F2F;margin-bottom:4px;">
      ${t("Vital Signs Screening Results", "Resultados del Examen de Signos Vitales", "Rezilta Egzamen Siy Vital yo")}
    </h1>
    <p style="font-size:14px;color:#6b7280;">
      ${t("Farmer Health Intervention Project", "Proyecto de Intervención de Salud para Agricultores", "Pwojè Entèvansyon Sante pou Kiltivatè")}
    </p>
    <p style="font-size:14px;color:#6b7280;margin-top:4px;">
      ${t("Date", "Fecha", "Dat")}: ${date}
    </p>
  </div>

  <!-- Overall Summary -->
  <div style="padding:16px;border-radius:12px;background:${overallBg};border:2px solid ${overallText}40;margin-bottom:20px;">
    <h2 style="font-size:16px;color:${overallText};margin-bottom:6px;">
      ${t("Overall Summary", "Resumen General", "Rezime Jeneral")}
    </h2>
    <p style="font-size:15px;color:${overallText};line-height:1.5;">
      ${tl(overall.message)}
    </p>
  </div>

  <!-- Results Table -->
  <table style="width:100%;border-collapse:collapse;margin-bottom:20px;font-size:15px;">
    <thead>
      <tr style="background:#f3f4f6;">
        <th style="padding:10px 12px;text-align:left;border-bottom:2px solid #d1d5db;font-size:13px;text-transform:uppercase;color:#6b7280;">
          ${t("Vital Sign", "Signo Vital", "Siy Vital")}
        </th>
        <th style="padding:10px 12px;text-align:center;border-bottom:2px solid #d1d5db;font-size:13px;text-transform:uppercase;color:#6b7280;">
          ${t("Value", "Valor", "Valè")}
        </th>
        <th style="padding:10px 12px;text-align:left;border-bottom:2px solid #d1d5db;font-size:13px;text-transform:uppercase;color:#6b7280;">
          ${t("Status", "Estado", "Estati")}
        </th>
      </tr>
    </thead>
    <tbody>
      ${rows}
    </tbody>
  </table>

  <!-- Detailed Explanations -->
  <h2 style="font-size:16px;color:#3B2F2F;margin-bottom:12px;">
    ${t("What Your Results Mean", "Qué Significan Sus Resultados", "Kisa Rezilta Ou yo Vle Di")}
  </h2>
  ${detailRows}

  <!-- Footer -->
  <div style="margin-top:24px;padding-top:16px;border-top:1px solid #e5e7eb;text-align:center;">
    <p style="font-size:12px;color:#9ca3af;line-height:1.5;">
      ${t(
        "This screening is for educational purposes only and does not replace professional medical advice. Please share these results with your healthcare provider.",
        "Este examen es solo con fines educativos y no reemplaza el consejo médico profesional. Por favor comparta estos resultados con su proveedor de salud.",
        "Egzamen sa a se pou edikasyon sèlman e li pa ranplase konsèy medikal pwofesyonèl. Tanpri pataje rezilta sa yo ak pwofesyonèl sante ou."
      )}
    </p>
  </div>

  <!-- Print Button (hidden in print) -->
  <div class="no-print" style="text-align:center;margin-top:20px;">
    <button onclick="window.print()" style="padding:12px 32px;font-size:16px;font-weight:600;background:#6B8F71;color:white;border:none;border-radius:8px;cursor:pointer;">
      ${t("Print This Page", "Imprimir Esta Página", "Enprime Paj Sa a")}
    </button>
  </div>
</body>
</html>`;
}
