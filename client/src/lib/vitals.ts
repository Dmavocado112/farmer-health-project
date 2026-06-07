/*
 * ─────────────────────────────────────────────
 *  Clinical Vital Sign Thresholds & Analysis
 *  Sources: AHA, CDC, WHO, ADA clinical guidelines
 *  Terra Viva — Farmer Health Info
 *  Languages: English, Spanish, Haitian Creole
 * ─────────────────────────────────────────────
 */

export type Severity = "normal" | "mild" | "moderate" | "severe" | "critical";

export interface TranslatedString {
  en: string;
  es: string;
  ht?: string;
}

export interface VitalResult {
  label: TranslatedString;
  value: string;
  unit: string;
  severity: Severity;
  color: string;       // tailwind bg class
  textColor: string;   // tailwind text class
  category: TranslatedString;
  summary: TranslatedString;
}

export interface OverallSummary {
  severity: Severity;
  message: TranslatedString;
}

/* ── Severity → Color mapping ── */
const COLORS: Record<Severity, { color: string; textColor: string }> = {
  normal:   { color: "bg-green-100",  textColor: "text-green-800" },
  mild:     { color: "bg-yellow-100", textColor: "text-yellow-800" },
  moderate: { color: "bg-orange-100", textColor: "text-orange-800" },
  severe:   { color: "bg-red-100",    textColor: "text-red-800" },
  critical: { color: "bg-red-200",    textColor: "text-red-900" },
};

/* ══════════════════════════════════════════════
   BLOOD PRESSURE (mmHg)
   Source: AHA 2017 Guidelines
   ══════════════════════════════════════════════ */
export function analyzeBP(systolic: number, diastolic: number): VitalResult {
  const label = { en: "Blood Pressure", es: "Presión Arterial", ht: "Tansyon" };
  const value = `${systolic}/${diastolic}`;
  const unit = "mmHg";

  if (systolic > 180 || diastolic > 120) {
    return {
      label, value, unit,
      severity: "critical",
      ...COLORS.critical,
      category: { en: "Hypertensive Crisis", es: "Crisis Hipertensiva", ht: "Kriz Tansyon Wo" },
      summary: {
        en: "Your blood pressure is dangerously high. Seek emergency medical care immediately. Call 911 if you have symptoms like chest pain, shortness of breath, or severe headache.",
        es: "Su presión arterial está peligrosamente alta. Busque atención médica de emergencia inmediatamente. Llame al 911 si tiene síntomas como dolor de pecho, dificultad para respirar o dolor de cabeza severo.",
        ht: "Tansyon ou wo anpil, li danjere. Chèche swen medikal ijans touswit. Rele 911 si ou gen sentòm tankou doulè nan lestomak, souf kout, oswa gwo tèt fè mal.",
      },
    };
  }
  if (systolic >= 140 || diastolic >= 90) {
    return {
      label, value, unit,
      severity: "severe",
      ...COLORS.severe,
      category: { en: "Hypertensive Stage 2", es: "Hipertensión Etapa 2", ht: "Tansyon Wo Etap 2" },
      summary: {
        en: "Your blood pressure is high. You should see a doctor soon to discuss treatment options, which may include medication and lifestyle changes.",
        es: "Su presión arterial está alta. Debe ver a un doctor pronto para hablar sobre opciones de tratamiento, que pueden incluir medicamentos y cambios en el estilo de vida.",
        ht: "Tansyon ou wo. Ou ta dwe wè yon doktè byento pou pale sou opsyon tretman, ki ka gen ladan medikaman ak chanjman nan fason ou viv.",
      },
    };
  }
  if (systolic >= 130 || diastolic >= 80) {
    return {
      label, value, unit,
      severity: "moderate",
      ...COLORS.moderate,
      category: { en: "Hypertensive Stage 1", es: "Hipertensión Etapa 1", ht: "Tansyon Wo Etap 1" },
      summary: {
        en: "Your blood pressure is slightly high. Talk to your doctor about lifestyle changes like reducing salt, exercising more, and managing stress.",
        es: "Su presión arterial está un poco alta. Hable con su doctor sobre cambios en el estilo de vida como reducir la sal, hacer más ejercicio y manejar el estrés.",
        ht: "Tansyon ou yon ti jan wo. Pale ak doktè ou sou chanjman nan fason ou viv tankou diminye sèl, fè plis egzèsis, epi jere estrès.",
      },
    };
  }
  if (systolic >= 120 && diastolic < 80) {
    return {
      label, value, unit,
      severity: "mild",
      ...COLORS.mild,
      category: { en: "Elevated", es: "Elevada", ht: "Yon Ti Jan Wo" },
      summary: {
        en: "Your blood pressure is a little above normal. This is a good time to start healthy habits to prevent it from getting higher.",
        es: "Su presión arterial está un poco por encima de lo normal. Este es un buen momento para comenzar hábitos saludables y evitar que suba más.",
        ht: "Tansyon ou yon ti jan pi wo pase nòmal. Se yon bon moman pou kòmanse abitid ki bon pou sante pou anpeche li monte plis.",
      },
    };
  }
  if (systolic >= 90 && diastolic >= 60) {
    return {
      label, value, unit,
      severity: "normal",
      ...COLORS.normal,
      category: { en: "Normal", es: "Normal", ht: "Nòmal" },
      summary: {
        en: "Your blood pressure is in a healthy range. Keep up the good work with healthy eating and staying active!",
        es: "Su presión arterial está en un rango saludable. ¡Siga así con la alimentación saludable y manteniéndose activo!",
        ht: "Tansyon ou nan yon nivo ki bon pou sante. Kontinye konsa ak manje ki bon pou sante epi rete aktif!",
      },
    };
  }
  // Low blood pressure
  return {
    label, value, unit,
    severity: "mild",
    ...COLORS.mild,
    category: { en: "Low", es: "Baja", ht: "Ba" },
    summary: {
      en: "Your blood pressure is lower than normal. If you feel dizzy or lightheaded, mention this to your doctor.",
      es: "Su presión arterial está más baja de lo normal. Si se siente mareado o aturdido, menciónelo a su doctor.",
      ht: "Tansyon ou pi ba pase nòmal. Si ou santi tèt ou vire oswa ou santi ou fèb, di doktè ou sa.",
    },
  };
}

/* ══════════════════════════════════════════════
   HEART RATE (bpm)
   Source: AHA — normal resting 60–100 bpm
   ══════════════════════════════════════════════ */
export function analyzeHR(hr: number): VitalResult {
  const label = { en: "Heart Rate", es: "Frecuencia Cardíaca", ht: "Bat Kè" };
  const value = `${hr}`;
  const unit = "bpm";

  if (hr < 40) {
    return {
      label, value, unit,
      severity: "severe",
      ...COLORS.severe,
      category: { en: "Severe Bradycardia", es: "Bradicardia Severa", ht: "Kè Bat Twò Dousman" },
      summary: {
        en: "Your heart rate is very low. Please see a doctor as soon as possible to have this evaluated.",
        es: "Su frecuencia cardíaca está muy baja. Por favor vea a un doctor lo antes posible para que la evalúen.",
        ht: "Kè ou ap bat twò dousman. Tanpri wè yon doktè pi vit posib pou fè yo evalye sa.",
      },
    };
  }
  if (hr < 60) {
    return {
      label, value, unit,
      severity: "mild",
      ...COLORS.mild,
      category: { en: "Bradycardia", es: "Bradicardia", ht: "Kè Bat Dousman" },
      summary: {
        en: "Your heart rate is below the typical range. This can be normal for very fit people, but mention it to your doctor if you feel tired or dizzy.",
        es: "Su frecuencia cardíaca está por debajo del rango típico. Esto puede ser normal para personas muy activas, pero menciónelo a su doctor si se siente cansado o mareado.",
        ht: "Kè ou ap bat pi dousman pase nòmal. Sa ka nòmal pou moun ki an fòm, men di doktè ou si ou santi ou fatige oswa tèt ou vire.",
      },
    };
  }
  if (hr <= 100) {
    return {
      label, value, unit,
      severity: "normal",
      ...COLORS.normal,
      category: { en: "Normal", es: "Normal", ht: "Nòmal" },
      summary: {
        en: "Your heart rate is in a healthy range. A steady resting heart rate is a good sign of heart health.",
        es: "Su frecuencia cardíaca está en un rango saludable. Una frecuencia cardíaca en reposo estable es una buena señal de salud del corazón.",
        ht: "Kè ou ap bat nan yon nivo ki bon pou sante. Yon kè ki bat estab lè ou repoze se yon bon siy pou sante kè ou.",
      },
    };
  }
  if (hr <= 120) {
    return {
      label, value, unit,
      severity: "moderate",
      ...COLORS.moderate,
      category: { en: "Tachycardia", es: "Taquicardia", ht: "Kè Bat Vit" },
      summary: {
        en: "Your heart rate is higher than normal. This can happen with stress, caffeine, or dehydration. If it stays high at rest, talk to your doctor.",
        es: "Su frecuencia cardíaca está más alta de lo normal. Esto puede pasar con estrés, cafeína o deshidratación. Si se mantiene alta en reposo, hable con su doctor.",
        ht: "Kè ou ap bat pi vit pase nòmal. Sa ka rive ak estrès, kafeyin, oswa dezidwatasyon. Si li rete wo lè ou repoze, pale ak doktè ou.",
      },
    };
  }
  return {
    label, value, unit,
    severity: "severe",
    ...COLORS.severe,
    category: { en: "High Tachycardia", es: "Taquicardia Alta", ht: "Kè Bat Twò Vit" },
    summary: {
      en: "Your heart rate is very high. If you are resting and your heart rate is this fast, seek medical attention.",
      es: "Su frecuencia cardíaca está muy alta. Si está en reposo y su corazón late así de rápido, busque atención médica.",
      ht: "Kè ou ap bat twò vit. Si ou repoze epi kè ou ap bat konsa vit, chèche swen medikal.",
    },
  };
}

/* ══════════════════════════════════════════════
   RESPIRATORY RATE (breaths/min)
   Source: WHO — normal adult 12–20 breaths/min
   ══════════════════════════════════════════════ */
export function analyzeRR(rr: number): VitalResult {
  const label = { en: "Respiratory Rate", es: "Frecuencia Respiratoria", ht: "Vitès Respirasyon" };
  const value = `${rr}`;

  if (rr < 8) {
    return {
      label, value, unit: "breaths/min",
      severity: "severe",
      ...COLORS.severe,
      category: { en: "Dangerously Low", es: "Peligrosamente Baja", ht: "Danjrezman Ba" },
      summary: {
        en: "Your breathing rate is very low. This needs immediate medical evaluation.",
        es: "Su frecuencia respiratoria está muy baja. Esto necesita evaluación médica inmediata.",
        ht: "Respirasyon ou twò dousman. Sa bezwen evalyasyon medikal touswit.",
      },
    };
  }
  if (rr < 12) {
    return {
      label, value, unit: "breaths/min",
      severity: "mild",
      ...COLORS.mild,
      category: { en: "Low", es: "Baja", ht: "Ba" },
      summary: {
        en: "Your breathing rate is a bit low. This may be normal if you are relaxed, but mention it to your doctor.",
        es: "Su frecuencia respiratoria está un poco baja. Esto puede ser normal si está relajado, pero menciónelo a su doctor.",
        ht: "Respirasyon ou yon ti jan dousman. Sa ka nòmal si ou rilaks, men di doktè ou sa.",
      },
    };
  }
  if (rr <= 20) {
    return {
      label, value, unit: "breaths/min",
      severity: "normal",
      ...COLORS.normal,
      category: { en: "Normal", es: "Normal", ht: "Nòmal" },
      summary: {
        en: "Your breathing rate is normal. You are breathing at a healthy pace.",
        es: "Su frecuencia respiratoria es normal. Está respirando a un ritmo saludable.",
        ht: "Respirasyon ou nòmal. Ou ap respire nan yon vitès ki bon pou sante.",
      },
    };
  }
  if (rr <= 25) {
    return {
      label, value, unit: "breaths/min",
      severity: "moderate",
      ...COLORS.moderate,
      category: { en: "Elevated", es: "Elevada", ht: "Yon Ti Jan Wo" },
      summary: {
        en: "Your breathing rate is a bit fast. This can happen with anxiety, pain, or fever. If it continues, talk to your doctor.",
        es: "Su frecuencia respiratoria está un poco rápida. Esto puede pasar con ansiedad, dolor o fiebre. Si continúa, hable con su doctor.",
        ht: "Respirasyon ou yon ti jan vit. Sa ka rive ak enkyetid, doulè, oswa lafyèv. Si li kontinye, pale ak doktè ou.",
      },
    };
  }
  return {
    label, value, unit: "breaths/min",
    severity: "severe",
    ...COLORS.severe,
    category: { en: "High", es: "Alta", ht: "Wo" },
    summary: {
      en: "Your breathing rate is very fast. This may indicate a medical problem. Please seek medical attention.",
      es: "Su frecuencia respiratoria está muy rápida. Esto puede indicar un problema médico. Por favor busque atención médica.",
      ht: "Respirasyon ou twò vit. Sa ka endike yon pwoblèm medikal. Tanpri chèche swen medikal.",
    },
  };
}

/* ══════════════════════════════════════════════
   SpO2 — Oxygen Saturation (%)
   Source: WHO, AHA — normal ≥ 95%
   ══════════════════════════════════════════════ */
export function analyzeSpO2(spo2: number): VitalResult {
  const label = { en: "Oxygen Saturation (SpO2)", es: "Saturación de Oxígeno (SpO2)", ht: "Oksijèn nan San (SpO2)" };
  const value = `${spo2}`;
  const unit = "%";

  if (spo2 >= 95) {
    return {
      label, value, unit,
      severity: "normal",
      ...COLORS.normal,
      category: { en: "Normal", es: "Normal", ht: "Nòmal" },
      summary: {
        en: "Your oxygen level is healthy. Your body is getting the oxygen it needs.",
        es: "Su nivel de oxígeno es saludable. Su cuerpo está recibiendo el oxígeno que necesita.",
        ht: "Nivo oksijèn ou bon pou sante. Kò ou ap resevwa oksijèn li bezwen.",
      },
    };
  }
  if (spo2 >= 90) {
    return {
      label, value, unit,
      severity: "moderate",
      ...COLORS.moderate,
      category: { en: "Mild Concern", es: "Leve Preocupación", ht: "Ti Enkyetid" },
      summary: {
        en: "Your oxygen level is a little low. This could be due to altitude or a breathing issue. Mention this to your doctor.",
        es: "Su nivel de oxígeno está un poco bajo. Esto podría deberse a la altitud o un problema respiratorio. Menciónelo a su doctor.",
        ht: "Nivo oksijèn ou yon ti jan ba. Sa ka akòz altitid oswa yon pwoblèm respirasyon. Di doktè ou sa.",
      },
    };
  }
  return {
    label, value, unit,
    severity: "severe",
    ...COLORS.severe,
    category: { en: "Seek Medical Attention", es: "Busque Atención Médica", ht: "Chèche Swen Medikal" },
    summary: {
      en: "Your oxygen level is low. This needs medical attention. Please see a healthcare provider as soon as possible.",
      es: "Su nivel de oxígeno está bajo. Esto necesita atención médica. Por favor vea a un proveedor de salud lo antes posible.",
      ht: "Nivo oksijèn ou ba. Sa bezwen atansyon medikal. Tanpri wè yon pwofesyonèl sante pi vit posib.",
    },
  };
}

/* ══════════════════════════════════════════════
   TEMPERATURE (°F)
   Source: CDC — normal ~97.8–99.1°F
   ══════════════════════════════════════════════ */
export function analyzeTemp(tempF: number): VitalResult {
  const label = { en: "Temperature", es: "Temperatura", ht: "Tanperati" };
  const value = `${tempF.toFixed(1)}`;
  const unit = "°F";

  if (tempF < 95) {
    return {
      label, value, unit,
      severity: "severe",
      ...COLORS.severe,
      category: { en: "Hypothermia", es: "Hipotermia", ht: "Ipotèmi" },
      summary: {
        en: "Your body temperature is very low. This could be hypothermia. Warm up gradually and seek medical help.",
        es: "Su temperatura corporal está muy baja. Esto podría ser hipotermia. Caliéntese gradualmente y busque ayuda médica.",
        ht: "Tanperati kò ou trè ba. Sa ka ipotèmi. Chofe kò ou dousman epi chèche èd medikal.",
      },
    };
  }
  if (tempF < 97.8) {
    return {
      label, value, unit,
      severity: "mild",
      ...COLORS.mild,
      category: { en: "Below Normal", es: "Por Debajo de lo Normal", ht: "Pi Ba Pase Nòmal" },
      summary: {
        en: "Your temperature is a little low. This is usually not a concern, but stay warm and mention it if you feel unwell.",
        es: "Su temperatura está un poco baja. Esto generalmente no es preocupante, pero manténgase abrigado y menciónelo si se siente mal.",
        ht: "Tanperati ou yon ti jan ba. Sa pa souvan yon pwoblèm, men rete cho epi di doktè ou si ou pa santi ou byen.",
      },
    };
  }
  if (tempF <= 99.1) {
    return {
      label, value, unit,
      severity: "normal",
      ...COLORS.normal,
      category: { en: "Normal", es: "Normal", ht: "Nòmal" },
      summary: {
        en: "Your temperature is in the normal range. No fever detected.",
        es: "Su temperatura está en el rango normal. No se detectó fiebre.",
        ht: "Tanperati ou nan nivo nòmal. Pa gen lafyèv.",
      },
    };
  }
  if (tempF <= 100.4) {
    return {
      label, value, unit,
      severity: "mild",
      ...COLORS.mild,
      category: { en: "Low-grade Fever", es: "Fiebre Leve", ht: "Ti Lafyèv" },
      summary: {
        en: "You have a slight fever. Rest, drink plenty of water, and monitor your temperature. See a doctor if it gets higher.",
        es: "Tiene una fiebre leve. Descanse, tome mucha agua y vigile su temperatura. Vea a un doctor si sube más.",
        ht: "Ou gen yon ti lafyèv. Repoze, bwè anpil dlo, epi siveye tanperati ou. Wè yon doktè si li monte plis.",
      },
    };
  }
  if (tempF <= 103) {
    return {
      label, value, unit,
      severity: "moderate",
      ...COLORS.moderate,
      category: { en: "Fever", es: "Fiebre", ht: "Lafyèv" },
      summary: {
        en: "You have a fever. Rest and drink fluids. If it lasts more than a day or two, or you feel very sick, see a doctor.",
        es: "Tiene fiebre. Descanse y tome líquidos. Si dura más de uno o dos días, o se siente muy enfermo, vea a un doctor.",
        ht: "Ou gen lafyèv. Repoze epi bwè likid. Si li dire plis pase yon jou oswa de jou, oswa ou santi ou trè malad, wè yon doktè.",
      },
    };
  }
  return {
    label, value, unit,
    severity: "severe",
    ...COLORS.severe,
    category: { en: "High Fever", es: "Fiebre Alta", ht: "Gwo Lafyèv" },
    summary: {
      en: "You have a high fever. Seek medical attention soon. A fever this high can be serious, especially with other symptoms.",
      es: "Tiene fiebre alta. Busque atención médica pronto. Una fiebre así de alta puede ser seria, especialmente con otros síntomas.",
      ht: "Ou gen gwo lafyèv. Chèche swen medikal byento. Yon lafyèv konsa wo ka grav, sitou ak lòt sentòm.",
    },
  };
}

/* ══════════════════════════════════════════════
   GLUCOSE (mg/dL) — fasting reference
   Source: ADA 2024 Guidelines
   ══════════════════════════════════════════════ */
export function analyzeGlucose(glucose: number): VitalResult {
  const label = { en: "Blood Glucose", es: "Glucosa en Sangre", ht: "Sik nan San" };
  const value = `${glucose}`;
  const unit = "mg/dL";

  if (glucose < 54) {
    return {
      label, value, unit,
      severity: "critical",
      ...COLORS.critical,
      category: { en: "Severe Hypoglycemia", es: "Hipoglucemia Severa", ht: "Sik Twò Ba Grav" },
      summary: {
        en: "Your blood sugar is dangerously low. Eat or drink something with sugar right away (juice, candy, glucose tablets). Seek medical help if symptoms don't improve.",
        es: "Su azúcar en sangre está peligrosamente baja. Coma o beba algo con azúcar inmediatamente (jugo, dulce, tabletas de glucosa). Busque ayuda médica si los síntomas no mejoran.",
        ht: "Sik nan san ou ba danjrezman. Manje oswa bwè yon bagay ki gen sik touswit (ji, bonbon, tablèt glikoz). Chèche èd medikal si sentòm yo pa amelyore.",
      },
    };
  }
  if (glucose < 70) {
    return {
      label, value, unit,
      severity: "moderate",
      ...COLORS.moderate,
      category: { en: "Low (Hypoglycemia)", es: "Baja (Hipoglucemia)", ht: "Ba (Ipoglisemi)" },
      summary: {
        en: "Your blood sugar is low. Have a small snack with sugar or carbohydrates. If this happens often, talk to your doctor.",
        es: "Su azúcar en sangre está baja. Tome un pequeño bocadillo con azúcar o carbohidratos. Si esto pasa seguido, hable con su doctor.",
        ht: "Sik nan san ou ba. Manje yon ti kolasyon ki gen sik oswa kaboidrat. Si sa rive souvan, pale ak doktè ou.",
      },
    };
  }
  if (glucose <= 99) {
    return {
      label, value, unit,
      severity: "normal",
      ...COLORS.normal,
      category: { en: "Normal", es: "Normal", ht: "Nòmal" },
      summary: {
        en: "Your blood sugar is in a healthy range. Keep eating balanced meals to maintain these good levels.",
        es: "Su azúcar en sangre está en un rango saludable. Siga comiendo comidas balanceadas para mantener estos buenos niveles.",
        ht: "Sik nan san ou nan yon nivo ki bon pou sante. Kontinye manje repa balanse pou kenbe bon nivo sa yo.",
      },
    };
  }
  if (glucose <= 125) {
    return {
      label, value, unit,
      severity: "mild",
      ...COLORS.mild,
      category: { en: "Pre-diabetic Range", es: "Rango Pre-diabético", ht: "Nivo Pre-dyabèt" },
      summary: {
        en: "Your blood sugar is in the pre-diabetic range. This means you are at risk for diabetes. Healthy eating and exercise can help bring it down.",
        es: "Su azúcar en sangre está en el rango pre-diabético. Esto significa que tiene riesgo de diabetes. La alimentación saludable y el ejercicio pueden ayudar a bajarla.",
        ht: "Sik nan san ou nan nivo pre-dyabèt. Sa vle di ou gen risk pou dyabèt. Manje ki bon pou sante ak egzèsis ka ede desann li.",
      },
    };
  }
  if (glucose <= 250) {
    return {
      label, value, unit,
      severity: "moderate",
      ...COLORS.moderate,
      category: { en: "Diabetic Range", es: "Rango Diabético", ht: "Nivo Dyabèt" },
      summary: {
        en: "Your blood sugar is high, in the diabetic range. Please see a doctor to discuss testing and treatment options.",
        es: "Su azúcar en sangre está alta, en el rango diabético. Por favor vea a un doctor para hablar sobre pruebas y opciones de tratamiento.",
        ht: "Sik nan san ou wo, nan nivo dyabèt. Tanpri wè yon doktè pou pale sou tès ak opsyon tretman.",
      },
    };
  }
  return {
    label, value, unit,
    severity: "critical",
    ...COLORS.critical,
    category: { en: "Dangerously High", es: "Peligrosamente Alta", ht: "Danjrezman Wo" },
    summary: {
      en: "Your blood sugar is dangerously high. Seek medical attention immediately. Very high blood sugar can be a medical emergency.",
      es: "Su azúcar en sangre está peligrosamente alta. Busque atención médica inmediatamente. El azúcar en sangre muy alta puede ser una emergencia médica.",
      ht: "Sik nan san ou wo danjrezman. Chèche swen medikal touswit. Sik nan san ki twò wo ka yon ijans medikal.",
    },
  };
}

/* ══════════════════════════════════════════════
   OVERALL SUMMARY
   ══════════════════════════════════════════════ */
export function getOverallSummary(results: VitalResult[]): OverallSummary {
  const hasCritical = results.some((r) => r.severity === "critical");
  const hasSevere = results.some((r) => r.severity === "severe");
  const hasModerate = results.some((r) => r.severity === "moderate");
  const hasMild = results.some((r) => r.severity === "mild");

  if (hasCritical) {
    const criticalNames = results.filter((r) => r.severity === "critical").map((r) => r.label.en.toLowerCase());
    const criticalNamesEs = results.filter((r) => r.severity === "critical").map((r) => r.label.es.toLowerCase());
    const criticalNamesHt = results.filter((r) => r.severity === "critical").map((r) => (r.label.ht ?? r.label.en).toLowerCase());
    return {
      severity: "critical",
      message: {
        en: `Some of your results need urgent attention. Please seek medical care right away for your ${criticalNames.join(" and ")}. A healthcare provider can help you.`,
        es: `Algunos de sus resultados necesitan atención urgente. Por favor busque atención médica de inmediato por su ${criticalNamesEs.join(" y ")}. Un proveedor de salud puede ayudarle.`,
        ht: `Kèk nan rezilta ou yo bezwen atansyon ijans. Tanpri chèche swen medikal touswit pou ${criticalNamesHt.join(" ak ")} ou. Yon pwofesyonèl sante ka ede ou.`,
      },
    };
  }
  if (hasSevere) {
    const severeNames = results.filter((r) => r.severity === "severe").map((r) => r.label.en.toLowerCase());
    const severeNamesEs = results.filter((r) => r.severity === "severe").map((r) => r.label.es.toLowerCase());
    const severeNamesHt = results.filter((r) => r.severity === "severe").map((r) => (r.label.ht ?? r.label.en).toLowerCase());
    return {
      severity: "severe",
      message: {
        en: `We recommend you see a doctor soon about your ${severeNames.join(" and ")}. Early treatment can make a big difference.`,
        es: `Le recomendamos ver a un doctor pronto por su ${severeNamesEs.join(" y ")}. El tratamiento temprano puede hacer una gran diferencia.`,
        ht: `Nou rekòmande ou wè yon doktè byento pou ${severeNamesHt.join(" ak ")} ou. Tretman bonè ka fè yon gwo diferans.`,
      },
    };
  }
  if (hasModerate) {
    const modNames = results.filter((r) => r.severity === "moderate").map((r) => r.label.en.toLowerCase());
    const modNamesEs = results.filter((r) => r.severity === "moderate").map((r) => r.label.es.toLowerCase());
    const modNamesHt = results.filter((r) => r.severity === "moderate").map((r) => (r.label.ht ?? r.label.en).toLowerCase());
    return {
      severity: "moderate",
      message: {
        en: `Most of your vitals look good, but your ${modNames.join(" and ")} could use some attention. Talk to your doctor at your next visit.`,
        es: `La mayoría de sus signos vitales se ven bien, pero su ${modNamesEs.join(" y ")} podría necesitar atención. Hable con su doctor en su próxima visita.`,
        ht: `Pifò siy vital ou yo bon, men ${modNamesHt.join(" ak ")} ou ta ka bezwen atansyon. Pale ak doktè ou nan pwochen vizit ou.`,
      },
    };
  }
  if (hasMild) {
    return {
      severity: "mild",
      message: {
        en: "Your vitals are mostly in a healthy range with a few slightly off values. Keep up your healthy habits and mention any concerns to your doctor.",
        es: "Sus signos vitales están mayormente en un rango saludable con algunos valores ligeramente fuera de lo normal. Siga con sus hábitos saludables y mencione cualquier preocupación a su doctor.",
        ht: "Siy vital ou yo majorite nan yon nivo ki bon pou sante ak kèk valè ki yon ti jan pa nòmal. Kontinye abitid ki bon pou sante ou epi di doktè ou nenpòt enkyetid.",
      },
    };
  }
  return {
    severity: "normal",
    message: {
      en: "Great news — your vitals look healthy! Keep taking care of yourself with good food, exercise, and regular check-ups.",
      es: "¡Buenas noticias — sus signos vitales se ven saludables! Siga cuidándose con buena alimentación, ejercicio y chequeos regulares.",
      ht: "Bon nouvèl — siy vital ou yo sanble an sante! Kontinye pran swen tèt ou ak bon manje, egzèsis, ak tchèkòp regilye.",
    },
  };
}

/* ── Stored record type ── */
export interface VitalRecord {
  id: string;
  date: string;
  results: VitalResult[];
  overall: OverallSummary;
}
