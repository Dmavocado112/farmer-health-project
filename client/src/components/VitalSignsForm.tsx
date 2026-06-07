/*
 * Terra Viva — Vital Signs Input Form
 * Large, mobile-friendly inputs for 6 vital signs
 * Languages: EN, ES, HT (Haitian Creole)
 */
import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { Heart, Droplets, Wind, Activity, Thermometer, FlaskConical } from "lucide-react";

export interface VitalInputs {
  heartRate: string;
  systolic: string;
  diastolic: string;
  respRate: string;
  spo2: string;
  temperature: string;
  glucose: string;
}

const EMPTY: VitalInputs = {
  heartRate: "",
  systolic: "",
  diastolic: "",
  respRate: "",
  spo2: "",
  temperature: "",
  glucose: "",
};

interface Props {
  onSubmit: (inputs: VitalInputs) => void;
  isLoading?: boolean;
}

export default function VitalSignsForm({ onSubmit, isLoading }: Props) {
  const { t } = useLanguage();
  const [inputs, setInputs] = useState<VitalInputs>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof VitalInputs, string>>>({});

  const set = (key: keyof VitalInputs) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputs((prev) => ({ ...prev, [key]: e.target.value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const validate = (): boolean => {
    const errs: Partial<Record<keyof VitalInputs, string>> = {};
    const num = (v: string) => {
      const n = parseFloat(v);
      return isNaN(n) ? null : n;
    };

    if (!inputs.heartRate || num(inputs.heartRate) === null || num(inputs.heartRate)! < 20 || num(inputs.heartRate)! > 250) {
      errs.heartRate = t("Enter a value between 20–250", "Ingrese un valor entre 20–250", "Antre yon valè ant 20–250");
    }
    if (!inputs.systolic || num(inputs.systolic) === null || num(inputs.systolic)! < 50 || num(inputs.systolic)! > 300) {
      errs.systolic = t("Enter a value between 50–300", "Ingrese un valor entre 50–300", "Antre yon valè ant 50–300");
    }
    if (!inputs.diastolic || num(inputs.diastolic) === null || num(inputs.diastolic)! < 20 || num(inputs.diastolic)! > 200) {
      errs.diastolic = t("Enter a value between 20–200", "Ingrese un valor entre 20–200", "Antre yon valè ant 20–200");
    }
    if (!inputs.respRate || num(inputs.respRate) === null || num(inputs.respRate)! < 4 || num(inputs.respRate)! > 60) {
      errs.respRate = t("Enter a value between 4–60", "Ingrese un valor entre 4–60", "Antre yon valè ant 4–60");
    }
    if (!inputs.spo2 || num(inputs.spo2) === null || num(inputs.spo2)! < 50 || num(inputs.spo2)! > 100) {
      errs.spo2 = t("Enter a value between 50–100", "Ingrese un valor entre 50–100", "Antre yon valè ant 50–100");
    }
    if (!inputs.temperature || num(inputs.temperature) === null || num(inputs.temperature)! < 85 || num(inputs.temperature)! > 110) {
      errs.temperature = t("Enter a value between 85–110", "Ingrese un valor entre 85–110", "Antre yon valè ant 85–110");
    }
    if (!inputs.glucose || num(inputs.glucose) === null || num(inputs.glucose)! < 20 || num(inputs.glucose)! > 600) {
      errs.glucose = t("Enter a value between 20–600", "Ingrese un valor entre 20–600", "Antre yon valè ant 20–600");
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(inputs);
    }
  };

  const handleClear = () => {
    setInputs(EMPTY);
    setErrors({});
  };

  const fieldClass = (key: keyof VitalInputs) =>
    `w-full px-4 py-3.5 text-lg rounded-lg border-2 transition-colors duration-150
     bg-white text-earth font-medium placeholder:text-earth-light/50
     focus:outline-none focus:ring-2 focus:ring-sage/40
     ${errors[key] ? "border-red-400 focus:border-red-400" : "border-sage/20 focus:border-sage"}`;

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Heart Rate */}
      <div>
        <label className="flex items-center gap-2 text-base font-semibold text-earth mb-1.5">
          <Heart className="w-5 h-5 text-terracotta" />
          {t("Heart Rate", "Frecuencia Cardíaca", "Bat Kè")}
          <span className="text-sm font-normal text-earth-light ml-auto">bpm</span>
        </label>
        <input
          type="number"
          inputMode="numeric"
          placeholder={t("e.g. 72", "ej. 72", "egz. 72")}
          value={inputs.heartRate}
          onChange={set("heartRate")}
          className={fieldClass("heartRate")}
        />
        {errors.heartRate && <p className="text-red-600 text-sm mt-1">{errors.heartRate}</p>}
      </div>

      {/* Blood Pressure — two fields side by side */}
      <div>
        <label className="flex items-center gap-2 text-base font-semibold text-earth mb-1.5">
          <Activity className="w-5 h-5 text-sage" />
          {t("Blood Pressure", "Presión Arterial", "Tansyon")}
          <span className="text-sm font-normal text-earth-light ml-auto">mmHg</span>
        </label>
        <div className="flex gap-3 items-start">
          <div className="flex-1">
            <input
              type="number"
              inputMode="numeric"
              placeholder={t("Systolic (top)", "Sistólica (arriba)", "Sistolik (anwo)")}
              value={inputs.systolic}
              onChange={set("systolic")}
              className={fieldClass("systolic")}
            />
            {errors.systolic && <p className="text-red-600 text-sm mt-1">{errors.systolic}</p>}
          </div>
          <span className="text-2xl text-earth-light font-bold mt-3">/</span>
          <div className="flex-1">
            <input
              type="number"
              inputMode="numeric"
              placeholder={t("Diastolic (bottom)", "Diastólica (abajo)", "Dyastolik (anba)")}
              value={inputs.diastolic}
              onChange={set("diastolic")}
              className={fieldClass("diastolic")}
            />
            {errors.diastolic && <p className="text-red-600 text-sm mt-1">{errors.diastolic}</p>}
          </div>
        </div>
      </div>

      {/* Respiratory Rate */}
      <div>
        <label className="flex items-center gap-2 text-base font-semibold text-earth mb-1.5">
          <Wind className="w-5 h-5 text-olive" />
          {t("Respiratory Rate", "Frecuencia Respiratoria", "Vitès Respirasyon")}
          <span className="text-sm font-normal text-earth-light ml-auto">
            {t("breaths/min", "resp/min", "souf/min")}
          </span>
        </label>
        <input
          type="number"
          inputMode="numeric"
          placeholder={t("e.g. 16", "ej. 16", "egz. 16")}
          value={inputs.respRate}
          onChange={set("respRate")}
          className={fieldClass("respRate")}
        />
        {errors.respRate && <p className="text-red-600 text-sm mt-1">{errors.respRate}</p>}
      </div>

      {/* SpO2 */}
      <div>
        <label className="flex items-center gap-2 text-base font-semibold text-earth mb-1.5">
          <Droplets className="w-5 h-5 text-blue-500" />
          {t("Oxygen Saturation (SpO2)", "Saturación de Oxígeno (SpO2)", "Oksijèn nan San (SpO2)")}
          <span className="text-sm font-normal text-earth-light ml-auto">%</span>
        </label>
        <input
          type="number"
          inputMode="numeric"
          placeholder={t("e.g. 98", "ej. 98", "egz. 98")}
          value={inputs.spo2}
          onChange={set("spo2")}
          className={fieldClass("spo2")}
        />
        {errors.spo2 && <p className="text-red-600 text-sm mt-1">{errors.spo2}</p>}
      </div>

      {/* Temperature */}
      <div>
        <label className="flex items-center gap-2 text-base font-semibold text-earth mb-1.5">
          <Thermometer className="w-5 h-5 text-amber-warm" />
          {t("Temperature", "Temperatura", "Tanperati")}
          <span className="text-sm font-normal text-earth-light ml-auto">°F</span>
        </label>
        <input
          type="number"
          inputMode="decimal"
          step="0.1"
          placeholder={t("e.g. 98.6", "ej. 98.6", "egz. 98.6")}
          value={inputs.temperature}
          onChange={set("temperature")}
          className={fieldClass("temperature")}
        />
        {errors.temperature && <p className="text-red-600 text-sm mt-1">{errors.temperature}</p>}
      </div>

      {/* Glucose */}
      <div>
        <label className="flex items-center gap-2 text-base font-semibold text-earth mb-1.5">
          <FlaskConical className="w-5 h-5 text-terracotta" />
          {t("Blood Glucose", "Glucosa en Sangre", "Sik nan San")}
          <span className="text-sm font-normal text-earth-light ml-auto">mg/dL</span>
        </label>
        <input
          type="number"
          inputMode="numeric"
          placeholder={t("e.g. 95", "ej. 95", "egz. 95")}
          value={inputs.glucose}
          onChange={set("glucose")}
          className={fieldClass("glucose")}
        />
        {errors.glucose && <p className="text-red-600 text-sm mt-1">{errors.glucose}</p>}
      </div>

      {/* Buttons */}
      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          disabled={isLoading}
          className="flex-1 py-4 rounded-lg bg-sage text-white font-bold text-lg
            shadow-md hover:shadow-lg hover:bg-sage/90
            transition-all duration-200 active:scale-[0.97]
            disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {isLoading
            ? t("Analyzing...", "Analizando...", "Ap analize...")
            : t("Check My Vitals", "Revisar Mis Signos", "Tcheke Siy Vital Mwen")}
        </button>
        <button
          type="button"
          onClick={handleClear}
          className="px-5 py-4 rounded-lg border-2 border-sage/20 text-earth-light font-semibold text-lg
            hover:border-sage/40 hover:bg-sage-light/30
            transition-all duration-200 active:scale-[0.97]"
        >
          {t("Clear", "Limpiar", "Efase")}
        </button>
      </div>
    </form>
  );
}
