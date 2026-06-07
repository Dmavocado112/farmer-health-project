/*
 * ─────────────────────────────────────────────
 *  Terra Viva — Farmer Health Information Page
 *  Design: Organic Naturalism
 *  Palette: cream bg, sage green, terracotta, earth brown
 *  Typography: Bitter (headings) + Source Sans 3 (body)
 *  PRIMARY FEATURE: Vital Signs Screening Tool
 *  Languages: EN, ES, HT (Haitian Creole)
 * ─────────────────────────────────────────────
 */
import { useLanguage } from "@/contexts/LanguageContext";
import type { Language } from "@/contexts/LanguageContext";
import LanguageToggle from "@/components/LanguageToggle";
import SectionCard from "@/components/SectionCard";
import FadeIn from "@/components/FadeIn";
import VitalSignsForm, { type VitalInputs } from "@/components/VitalSignsForm";
import VitalResults from "@/components/VitalResults";
import PastResults from "@/components/PastResults";
import { generatePrintHTML } from "@/components/PrintableResults";
import { useVitalHistory } from "@/hooks/useVitalHistory";
import {
  analyzeBP,
  analyzeHR,
  analyzeRR,
  analyzeSpO2,
  analyzeTemp,
  analyzeGlucose,
  getOverallSummary,
  type VitalResult,
  type OverallSummary,
  type TranslatedString,
} from "@/lib/vitals";
import {
  heroContent,
  bpSection,
  bpReadings,
  diabetesSection,
  heatStrokeSection,
  preventionSection,
  resourcesSection,
} from "@/lib/content";
import {
  Heart,
  Droplets,
  ShieldCheck,
  HandHeart,
  ExternalLink,
  Phone,
  AlertTriangle,
  ChevronUp,
  ClipboardCheck,
  Stethoscope,
  BookOpen,
  ArrowDown,
  Sun,
  Flame,
} from "lucide-react";
import { useState, useEffect, useRef } from "react";

/* ── Image URLs ── */
const HERO_IMG =
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663541284930/DJLAZvgxR9u586CNyUJ2iH/hero-farm-health-GV6mRwKsfiKvj8pY5yuLtV.webp";
const HEART_IMG =
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663541284930/DJLAZvgxR9u586CNyUJ2iH/heart-health-TLEU3mrt58dJNoZCRdxHnd.webp";
const DIABETES_IMG =
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663541284930/DJLAZvgxR9u586CNyUJ2iH/diabetes-health-nHkuA9dKymrejdj3mP8mxk.webp";
const PREVENTION_IMG =
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663541284930/DJLAZvgxR9u586CNyUJ2iH/prevention-tips-QfQTtK622ukuKhCzHpBd28.webp";
const RESOURCES_IMG =
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663541284930/DJLAZvgxR9u586CNyUJ2iH/resources-community-DTS2cKZ88n7mnguoV79nGh.webp";

export default function Home() {
  const { lang, t } = useLanguage();
  const [showBackToTop, setShowBackToTop] = useState(false);

  /* Helper for TranslatedString objects */
  const tl = (obj: TranslatedString) => t(obj.en, obj.es, obj.ht);

  /* ── Screening tool state ── */
  const [results, setResults] = useState<VitalResult[] | null>(null);
  const [overall, setOverall] = useState<OverallSummary | null>(null);
  const [screeningDate, setScreeningDate] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const resultsRef = useRef<HTMLDivElement>(null);
  const { records, saveRecord, deleteRecord, clearAll } = useVitalHistory();

  /* ── Active section tab for educational content ── */
  const [activeSection, setActiveSection] = useState<"screening" | "learn">("screening");

  useEffect(() => {
    const handleScroll = () => setShowBackToTop(window.scrollY > 600);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  /* ── Locale for date formatting ── */
  const getLocale = (l: Language) => {
    if (l === "es") return "es-US";
    if (l === "ht") return "fr-HT";
    return "en-US";
  };

  /* ── Analysis handler ── */
  const handleAnalyze = (inputs: VitalInputs) => {
    setIsAnalyzing(true);

    setTimeout(() => {
      const bp = analyzeBP(parseFloat(inputs.systolic), parseFloat(inputs.diastolic));
      const hr = analyzeHR(parseFloat(inputs.heartRate));
      const rr = analyzeRR(parseFloat(inputs.respRate));
      const spo2 = analyzeSpO2(parseFloat(inputs.spo2));
      const temp = analyzeTemp(parseFloat(inputs.temperature));
      const glucose = analyzeGlucose(parseFloat(inputs.glucose));

      const allResults = [bp, hr, rr, spo2, temp, glucose];
      const overallResult = getOverallSummary(allResults);

      const now = new Date();
      const dateStr = now.toLocaleDateString(getLocale(lang), {
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });

      setResults(allResults);
      setOverall(overallResult);
      setScreeningDate(dateStr);
      setIsAnalyzing(false);

      setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    }, 600);
  };

  /* ── Print handler ── */
  const handlePrint = () => {
    if (!results || !overall) return;
    const html = generatePrintHTML({
      results,
      overall,
      date: screeningDate,
      lang,
    });
    const win = window.open("", "_blank");
    if (win) {
      win.document.write(html);
      win.document.close();
    }
  };

  /* ── Save handler ── */
  const handleSave = () => {
    if (!results || !overall) return;
    const record = {
      id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
      date: screeningDate,
      results,
      overall,
    };
    saveRecord(record);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* ── Sticky Header ── */}
      <header className="sticky top-0 z-50 bg-cream/80 backdrop-blur-md border-b border-sage/15">
        <div className="container flex items-center justify-between py-3">
          <div className="flex items-center gap-2">
            <Heart className="w-5 h-5 text-terracotta" fill="currentColor" />
            <span className="font-serif font-semibold text-earth text-sm sm:text-base">
              {t("Farmer Health Info", "Información de Salud", "Enfòmasyon Sante")}
            </span>
          </div>
          <LanguageToggle />
        </div>
      </header>

      {/* ── Hero Section — Compact with CTA ── */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={HERO_IMG}
            alt=""
            className="w-full h-full object-cover"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-earth/60 via-earth/40 to-earth/70" />
        </div>
        <div className="relative container py-12 sm:py-16 text-center">
          <FadeIn>
            <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight mb-3 drop-shadow-lg">
              {tl(heroContent.title)}
            </h1>
          </FadeIn>
          <FadeIn delay={100}>
            <p className="text-base sm:text-lg text-cream max-w-xl mx-auto leading-relaxed drop-shadow-md mb-6">
              {tl(heroContent.subtitle)}
            </p>
          </FadeIn>
          <FadeIn delay={200}>
            <div className="flex flex-wrap justify-center gap-3">
              <button
                onClick={() => {
                  setActiveSection("screening");
                  document.getElementById("screening-tool")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-sage text-white font-bold text-base shadow-lg hover:shadow-xl transition-all duration-200 active:scale-[0.97]"
              >
                <Stethoscope className="w-5 h-5" />
                {t("Check My Vitals", "Revisar Mis Signos", "Tcheke Siy Vital Mwen")}
              </button>
              <button
                onClick={() => {
                  setActiveSection("learn");
                  document.getElementById("learn")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/20 backdrop-blur-sm text-white font-semibold text-base border border-white/30 shadow-md hover:bg-white/30 transition-all duration-200 active:scale-[0.97]"
              >
                <BookOpen className="w-5 h-5" />
                {t("Health Information", "Información de Salud", "Enfòmasyon Sante")}
              </button>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── Section Navigation Tabs ── */}
      <nav className="sticky top-[53px] z-40 bg-cream/95 backdrop-blur-sm border-b border-sage/10">
        <div className="container flex">
          <button
            onClick={() => {
              setActiveSection("screening");
              document.getElementById("screening-tool")?.scrollIntoView({ behavior: "smooth" });
            }}
            className={`flex-1 flex items-center justify-center gap-2 py-3 text-sm sm:text-base font-semibold transition-colors duration-200 border-b-3 ${
              activeSection === "screening"
                ? "border-sage text-sage"
                : "border-transparent text-earth-light hover:text-earth"
            }`}
          >
            <Stethoscope className="w-4 h-4" />
            {t("Vital Signs Screening", "Examen de Signos Vitales", "Egzamen Siy Vital")}
          </button>
          <button
            onClick={() => {
              setActiveSection("learn");
              document.getElementById("learn")?.scrollIntoView({ behavior: "smooth" });
            }}
            className={`flex-1 flex items-center justify-center gap-2 py-3 text-sm sm:text-base font-semibold transition-colors duration-200 border-b-3 ${
              activeSection === "learn"
                ? "border-terracotta text-terracotta"
                : "border-transparent text-earth-light hover:text-earth"
            }`}
          >
            <BookOpen className="w-4 h-4" />
            {t("Health Education", "Educación de Salud", "Edikasyon Sante")}
          </button>
        </div>
      </nav>

      {/* ═══════════════════════════════════════════
           PRIMARY: VITAL SIGNS SCREENING TOOL
         ═══════════════════════════════════════════ */}
      <section id="screening-tool" className="container py-8 sm:py-10">
        <FadeIn>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 rounded-full bg-sage/15 flex items-center justify-center shrink-0">
              <ClipboardCheck className="w-6 h-6 text-sage" />
            </div>
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-earth">
                {t("Vital Signs Screening", "Examen de Signos Vitales", "Egzamen Siy Vital")}
              </h2>
              <p className="text-earth-light text-sm">
                {t(
                  "Enter your numbers below and we'll explain what they mean",
                  "Ingrese sus números abajo y le explicaremos qué significan",
                  "Antre chif ou yo anba a epi n ap eksplike ou kisa yo vle di"
                )}
              </p>
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={100}>
          <div className="mt-6">
            <SectionCard borderColor="border-l-sage" className="!p-5 sm:!p-7">
              <div className="flex items-start gap-2.5 p-3 rounded-lg bg-sage-light/40 border border-sage/15 mb-5">
                <Stethoscope className="w-5 h-5 text-sage shrink-0 mt-0.5" />
                <p className="text-sm text-earth leading-relaxed">
                  {t(
                    "A nurse at the booth will tell you your vital sign numbers. Enter them below to see what they mean for your health.",
                    "Una enfermera en el puesto le dirá sus números de signos vitales. Ingréselos abajo para ver qué significan para su salud.",
                    "Yon enfimyè nan estann nan ap di ou chif siy vital ou yo. Antre yo anba a pou wè kisa yo vle di pou sante ou."
                  )}
                </p>
              </div>
              <VitalSignsForm onSubmit={handleAnalyze} isLoading={isAnalyzing} />
            </SectionCard>
          </div>
        </FadeIn>

        {/* ── Results ── */}
        {results && overall && (
          <div ref={resultsRef} className="mt-6 scroll-mt-28">
            <FadeIn>
              <SectionCard borderColor="border-l-sage" className="!p-5 sm:!p-7">
                <VitalResults
                  results={results}
                  overall={overall}
                  onPrint={handlePrint}
                  onSave={handleSave}
                  date={screeningDate}
                />
              </SectionCard>
            </FadeIn>
          </div>
        )}

        {/* ── Past Screenings ── */}
        {records.length > 0 && (
          <div className="mt-6">
            <FadeIn>
              <SectionCard borderColor="border-l-olive" className="!p-5 sm:!p-7">
                <PastResults
                  records={records}
                  onDelete={deleteRecord}
                  onClearAll={clearAll}
                />
              </SectionCard>
            </FadeIn>
          </div>
        )}

        {/* ── Link to educational content ── */}
        <FadeIn delay={200}>
          <div className="mt-8 text-center">
            <button
              onClick={() => {
                setActiveSection("learn");
                document.getElementById("learn")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="inline-flex items-center gap-2 text-sage font-semibold hover:text-sage/80 transition-colors"
            >
              <ArrowDown className="w-4 h-4" />
              {t(
                "Learn more about blood pressure, diabetes, heat stroke & prevention",
                "Aprenda más sobre presión arterial, diabetes, golpe de calor y prevención",
                "Aprann plis sou tansyon, dyabèt, kout chalè ak prevansyon"
              )}
            </button>
          </div>
        </FadeIn>
      </section>

      {/* ── Divider ── */}
      <div className="py-2" aria-hidden="true">
        <svg viewBox="0 0 1200 40" className="w-full h-8 text-sage/15" preserveAspectRatio="none">
          <path
            d="M0,20 C200,35 400,5 600,20 C800,35 1000,5 1200,20"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
        </svg>
      </div>

      {/* ═══════════════════════════════════════════
           EDUCATIONAL CONTENT
         ═══════════════════════════════════════════ */}
      <div id="learn">
        <main className="container py-8 sm:py-12 space-y-10 sm:space-y-14">
          {/* ═══ BLOOD PRESSURE ═══ */}
          <section id="blood-pressure">
            <FadeIn>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-full bg-sage/15 flex items-center justify-center shrink-0">
                  <Heart className="w-6 h-6 text-sage" />
                </div>
                <div>
                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-earth">
                    {tl(bpSection.title)}
                  </h2>
                  <p className="text-earth-light text-sm font-medium">
                    {tl(bpSection.subtitle)}
                  </p>
                </div>
              </div>
            </FadeIn>

            <div className="space-y-5">
              <FadeIn delay={50}>
                <SectionCard borderColor="border-l-sage">
                  <div className="flex flex-col sm:flex-row gap-5 items-start">
                    <img
                      src={HEART_IMG}
                      alt={t("Heart health illustration", "Ilustración de salud del corazón", "Ilistrasyon sante kè")}
                      className="w-28 h-28 sm:w-36 sm:h-36 rounded-lg object-cover mx-auto sm:mx-0 shrink-0"
                      loading="lazy"
                    />
                    <div>
                      <h3 className="font-serif text-lg font-semibold text-earth mb-2">
                        {t("What Is High Blood Pressure?", "¿Qué es la Presión Arterial Alta?", "Kisa Tansyon Wo ye?")}
                      </h3>
                      <p className="text-foreground text-base leading-relaxed">
                        {tl(bpSection.whatIsIt)}
                      </p>
                    </div>
                  </div>
                </SectionCard>
              </FadeIn>

              <FadeIn delay={100}>
                <SectionCard borderColor="border-l-sage">
                  <h3 className="font-serif text-lg font-semibold text-earth mb-2">
                    {tl(bpSection.numbersTitle)}
                  </h3>
                  <p className="text-foreground text-base leading-relaxed mb-4">
                    {tl(bpSection.numbersExplain)}
                  </p>
                  <div className="overflow-x-auto -mx-2">
                    <table className="w-full text-sm sm:text-base">
                      <thead>
                        <tr className="border-b-2 border-sage/20">
                          <th className="text-left py-2.5 px-2 font-semibold text-earth">
                            {tl(bpSection.tableHeaders.category)}
                          </th>
                          <th className="text-center py-2.5 px-2 font-semibold text-earth">
                            {tl(bpSection.tableHeaders.systolic)}
                          </th>
                          <th className="text-center py-2.5 px-2 font-semibold text-earth">
                            {tl(bpSection.tableHeaders.diastolic)}
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {bpReadings.map((row, i) => (
                          <tr key={i} className={`${row.color} border-b border-sage/10`}>
                            <td className="py-2.5 px-2 font-medium rounded-l-md">
                              {tl(row.category)}
                            </td>
                            <td className="py-2.5 px-2 text-center font-mono font-semibold">
                              {row.systolic}
                            </td>
                            <td className="py-2.5 px-2 text-center font-mono font-semibold rounded-r-md">
                              {row.diastolic}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </SectionCard>
              </FadeIn>

              <FadeIn delay={150}>
                <SectionCard borderColor="border-l-sage">
                  <h3 className="font-serif text-lg font-semibold text-earth mb-3">
                    {tl(bpSection.symptomsTitle)}
                  </h3>
                  <ul className="space-y-2 mb-4">
                    {bpSection.symptoms.map((s, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-base text-foreground">
                        <span className="mt-1.5 w-2 h-2 rounded-full bg-sage shrink-0" />
                        {tl(s)}
                      </li>
                    ))}
                  </ul>
                  <div className="flex items-start gap-2.5 p-3 rounded-lg bg-terracotta-light/40 border border-terracotta/15">
                    <AlertTriangle className="w-5 h-5 text-terracotta shrink-0 mt-0.5" />
                    <p className="text-sm font-medium text-earth">
                      {tl(bpSection.symptomsNote)}
                    </p>
                  </div>
                </SectionCard>
              </FadeIn>

              <FadeIn delay={200}>
                <SectionCard borderColor="border-l-sage">
                  <h3 className="font-serif text-lg font-semibold text-earth mb-3">
                    {tl(bpSection.risksTitle)}
                  </h3>
                  <ul className="space-y-2">
                    {bpSection.risks.map((r, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-base text-foreground">
                        <span className="mt-1.5 w-2 h-2 rounded-full bg-terracotta shrink-0" />
                        {tl(r)}
                      </li>
                    ))}
                  </ul>
                </SectionCard>
              </FadeIn>
            </div>
          </section>

          {/* ── Divider ── */}
          <div className="py-2" aria-hidden="true">
            <svg viewBox="0 0 1200 40" className="w-full h-8 text-sage/15" preserveAspectRatio="none">
              <path d="M0,20 C200,35 400,5 600,20 C800,35 1000,5 1200,20" fill="none" stroke="currentColor" strokeWidth="2" />
            </svg>
          </div>

          {/* ═══ DIABETES ═══ */}
          <section id="diabetes">
            <FadeIn>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-full bg-terracotta/15 flex items-center justify-center shrink-0">
                  <Droplets className="w-6 h-6 text-terracotta" />
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-earth">
                  {tl(diabetesSection.title)}
                </h2>
              </div>
            </FadeIn>

            <div className="space-y-5">
              <FadeIn delay={50}>
                <SectionCard borderColor="border-l-terracotta">
                  <div className="flex flex-col sm:flex-row gap-5 items-start">
                    <img
                      src={DIABETES_IMG}
                      alt={t("Diabetes illustration", "Ilustración de diabetes", "Ilistrasyon dyabèt")}
                      className="w-28 h-28 sm:w-36 sm:h-36 rounded-lg object-cover mx-auto sm:mx-0 shrink-0"
                      loading="lazy"
                    />
                    <div>
                      <h3 className="font-serif text-lg font-semibold text-earth mb-2">
                        {t("What Is Diabetes?", "¿Qué es la Diabetes?", "Kisa Dyabèt ye?")}
                      </h3>
                      <p className="text-foreground text-base leading-relaxed">
                        {tl(diabetesSection.whatIsIt)}
                      </p>
                    </div>
                  </div>
                </SectionCard>
              </FadeIn>

              <FadeIn delay={100}>
                <SectionCard borderColor="border-l-terracotta">
                  <h3 className="font-serif text-lg font-semibold text-earth mb-4">
                    {tl(diabetesSection.typesTitle)}
                  </h3>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="p-4 rounded-lg bg-sage-light/50 border border-sage/15">
                      <h4 className="font-serif font-semibold text-earth mb-2">
                        {tl(diabetesSection.type1.title)}
                      </h4>
                      <p className="text-sm text-foreground leading-relaxed">
                        {tl(diabetesSection.type1.description)}
                      </p>
                    </div>
                    <div className="p-4 rounded-lg bg-terracotta-light/50 border border-terracotta/15">
                      <h4 className="font-serif font-semibold text-earth mb-2">
                        {tl(diabetesSection.type2.title)}
                      </h4>
                      <p className="text-sm text-foreground leading-relaxed">
                        {tl(diabetesSection.type2.description)}
                      </p>
                    </div>
                  </div>
                </SectionCard>
              </FadeIn>

              <FadeIn delay={150}>
                <SectionCard borderColor="border-l-terracotta">
                  <h3 className="font-serif text-lg font-semibold text-earth mb-3">
                    {tl(diabetesSection.symptomsTitle)}
                  </h3>
                  <ul className="space-y-2">
                    {diabetesSection.symptoms.map((s, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-base text-foreground">
                        <span className="mt-1.5 w-2 h-2 rounded-full bg-terracotta shrink-0" />
                        {tl(s)}
                      </li>
                    ))}
                  </ul>
                </SectionCard>
              </FadeIn>

              <FadeIn delay={200}>
                <SectionCard borderColor="border-l-terracotta">
                  <h3 className="font-serif text-lg font-semibold text-earth mb-3">
                    {tl(diabetesSection.risksTitle)}
                  </h3>
                  <ul className="space-y-2">
                    {diabetesSection.risks.map((r, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-base text-foreground">
                        <span className="mt-1.5 w-2 h-2 rounded-full bg-terracotta shrink-0" />
                        {tl(r)}
                      </li>
                    ))}
                  </ul>
                </SectionCard>
              </FadeIn>
            </div>
          </section>

          {/* ── Divider ── */}
          <div className="py-2" aria-hidden="true">
            <svg viewBox="0 0 1200 40" className="w-full h-8 text-terracotta/15" preserveAspectRatio="none">
              <path d="M0,20 C200,5 400,35 600,20 C800,5 1000,35 1200,20" fill="none" stroke="currentColor" strokeWidth="2" />
            </svg>
          </div>

          {/* ═══ HEAT STROKE ═══ */}
          <section id="heat-stroke">
            <FadeIn>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center shrink-0">
                  <Sun className="w-6 h-6 text-amber-600" />
                </div>
                <div>
                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-earth">
                    {tl(heatStrokeSection.title)}
                  </h2>
                  <p className="text-earth-light text-sm font-medium">
                    {tl(heatStrokeSection.subtitle)}
                  </p>
                </div>
              </div>
            </FadeIn>

            <div className="space-y-5 mt-6">
              {/* What is heat stroke */}
              <FadeIn delay={50}>
                <SectionCard borderColor="border-l-amber-500">
                  <h3 className="font-serif text-lg font-semibold text-earth mb-2">
                    {t("What Is Heat Stroke?", "¿Qué es el Golpe de Calor?", "Kisa Kout Chalè ye?")}
                  </h3>
                  <p className="text-foreground text-base leading-relaxed">
                    {tl(heatStrokeSection.whatIsIt)}
                  </p>
                </SectionCard>
              </FadeIn>

              {/* Stages of heat illness */}
              <FadeIn delay={100}>
                <SectionCard borderColor="border-l-amber-500">
                  <h3 className="font-serif text-lg font-semibold text-earth mb-4">
                    {tl(heatStrokeSection.stagesTitle)}
                  </h3>
                  <div className="space-y-4">
                    {heatStrokeSection.stages.map((stage, i) => {
                      const stageColors = [
                        "bg-yellow-50 border-yellow-200",
                        "bg-orange-50 border-orange-200",
                        "bg-red-50 border-red-300",
                      ];
                      const iconColors = ["text-yellow-600", "text-orange-600", "text-red-600"];
                      return (
                        <div key={i} className={`p-4 rounded-lg border ${stageColors[i]}`}>
                          <h4 className={`font-serif font-bold ${iconColors[i]} mb-2 flex items-center gap-2`}>
                            {i === 2 && <Flame className="w-4 h-4" />}
                            {tl(stage.title)}
                          </h4>
                          <p className="text-sm text-foreground leading-relaxed">
                            {tl(stage.description)}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </SectionCard>
              </FadeIn>

              {/* Risk factors */}
              <FadeIn delay={150}>
                <SectionCard borderColor="border-l-amber-500">
                  <h3 className="font-serif text-lg font-semibold text-earth mb-3">
                    {tl(heatStrokeSection.riskFactorsTitle)}
                  </h3>
                  <ul className="space-y-2">
                    {heatStrokeSection.riskFactors.map((r, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-base text-foreground">
                        <span className="mt-1.5 w-2 h-2 rounded-full bg-amber-500 shrink-0" />
                        {tl(r)}
                      </li>
                    ))}
                  </ul>
                </SectionCard>
              </FadeIn>

              {/* First Aid */}
              <FadeIn delay={200}>
                <SectionCard borderColor="border-l-red-400">
                  <h3 className="font-serif text-lg font-semibold text-earth mb-3 flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 text-red-500" />
                    {tl(heatStrokeSection.firstAidTitle)}
                  </h3>
                  <ol className="space-y-2.5 list-none">
                    {heatStrokeSection.firstAidSteps.map((step, i) => (
                      <li key={i} className="flex items-start gap-3 text-base text-foreground">
                        <span className="shrink-0 w-6 h-6 rounded-full bg-red-100 text-red-700 text-sm font-bold flex items-center justify-center mt-0.5">
                          {i + 1}
                        </span>
                        {tl(step)}
                      </li>
                    ))}
                  </ol>
                </SectionCard>
              </FadeIn>

              {/* Prevention */}
              <FadeIn delay={250}>
                <SectionCard borderColor="border-l-sage">
                  <h3 className="font-serif text-lg font-semibold text-earth mb-3 flex items-center gap-2">
                    <ShieldCheck className="w-5 h-5 text-sage" />
                    {tl(heatStrokeSection.preventionTitle)}
                  </h3>
                  <ul className="space-y-2.5">
                    {heatStrokeSection.preventionTips.map((tip, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-base text-foreground">
                        <span className="mt-1.5 w-2 h-2 rounded-full bg-sage shrink-0" />
                        {tl(tip)}
                      </li>
                    ))}
                  </ul>
                </SectionCard>
              </FadeIn>

              {/* Emergency reminder */}
              <FadeIn delay={300}>
                <div className="flex items-start gap-3 p-4 rounded-xl bg-red-50 border-2 border-red-300">
                  <AlertTriangle className="w-6 h-6 text-red-600 shrink-0 mt-0.5" />
                  <p className="text-base font-semibold text-red-800 leading-relaxed">
                    {tl(heatStrokeSection.emergencyReminder)}
                  </p>
                </div>
              </FadeIn>
            </div>
          </section>

          {/* ── Divider ── */}
          <div className="py-2" aria-hidden="true">
            <svg viewBox="0 0 1200 40" className="w-full h-8 text-sage/15" preserveAspectRatio="none">
              <path d="M0,20 C200,35 400,5 600,20 C800,35 1000,5 1200,20" fill="none" stroke="currentColor" strokeWidth="2" />
            </svg>
          </div>

          {/* ═══ PREVENTION TIPS ═══ */}
          <section id="prevention">
            <FadeIn>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-12 h-12 rounded-full bg-olive/15 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-6 h-6 text-olive" />
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-earth">
                  {tl(preventionSection.title)}
                </h2>
              </div>
              <p className="text-earth-light text-base ml-15 mb-6">
                {tl(preventionSection.subtitle)}
              </p>
            </FadeIn>

            <FadeIn delay={50}>
              <div className="mb-6 rounded-xl overflow-hidden shadow-sm">
                <img
                  src={PREVENTION_IMG}
                  alt={t("Healthy lifestyle illustration", "Ilustración de estilo de vida saludable", "Ilistrasyon fason viv an sante")}
                  className="w-full h-48 sm:h-64 object-cover"
                  loading="lazy"
                />
              </div>
            </FadeIn>

            <div className="space-y-5">
              {preventionSection.categories.map((cat, ci) => (
                <FadeIn key={ci} delay={100 + ci * 50}>
                  <SectionCard borderColor={ci % 2 === 0 ? "border-l-olive" : "border-l-sage"}>
                    <h3 className="font-serif text-lg font-semibold text-earth mb-3 flex items-center gap-2">
                      <span className="text-2xl" role="img" aria-hidden="true">{cat.icon}</span>
                      {tl(cat.title)}
                    </h3>
                    <ul className="space-y-2.5">
                      {cat.tips.map((tip, ti) => (
                        <li key={ti} className="flex items-start gap-2.5 text-base text-foreground">
                          <span className="mt-2 w-1.5 h-1.5 rounded-full bg-olive shrink-0" />
                          {tl(tip)}
                        </li>
                      ))}
                    </ul>
                  </SectionCard>
                </FadeIn>
              ))}
            </div>
          </section>

          {/* ── Divider ── */}
          <div className="py-2" aria-hidden="true">
            <svg viewBox="0 0 1200 40" className="w-full h-8 text-olive/15" preserveAspectRatio="none">
              <path d="M0,20 C200,35 400,5 600,20 C800,35 1000,5 1200,20" fill="none" stroke="currentColor" strokeWidth="2" />
            </svg>
          </div>

          {/* ═══ RESOURCES ═══ */}
          <section id="resources">
            <FadeIn>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-12 h-12 rounded-full bg-amber-warm/15 flex items-center justify-center shrink-0">
                  <HandHeart className="w-6 h-6 text-amber-warm" />
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-earth">
                  {tl(resourcesSection.title)}
                </h2>
              </div>
              <p className="text-earth-light text-base ml-15 mb-6">
                {tl(resourcesSection.subtitle)}
              </p>
            </FadeIn>

            <FadeIn delay={50}>
              <div className="mb-6 rounded-xl overflow-hidden shadow-sm">
                <img
                  src={RESOURCES_IMG}
                  alt={t("Community health resources illustration", "Ilustración de recursos de salud comunitarios", "Ilistrasyon resous sante kominotè")}
                  className="w-full h-48 sm:h-64 object-cover"
                  loading="lazy"
                />
              </div>
            </FadeIn>

            <div className="space-y-6">
              {resourcesSection.categories.map((cat, ci) => (
                <FadeIn key={ci} delay={100 + ci * 50}>
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-earth mb-3 flex items-center gap-2">
                      {ci === 2 && <Phone className="w-5 h-5 text-emergency" />}
                      {tl(cat.title)}
                    </h3>
                    <div className="space-y-3">
                      {cat.resources.map((res, ri) => (
                        <SectionCard
                          key={ri}
                          borderColor={
                            ci === 2
                              ? "border-l-emergency"
                              : ci === 1
                                ? "border-l-amber-warm"
                                : "border-l-sage"
                          }
                          className="!p-4"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div className="min-w-0">
                              <h4 className="font-semibold text-earth text-base mb-1">
                                {tl(res.name)}
                              </h4>
                              <p className="text-sm text-muted-foreground leading-relaxed mb-2">
                                {tl(res.description)}
                              </p>
                              <a
                                href={res.url}
                                target={(res as any).isPhone ? undefined : "_blank"}
                                rel={(res as any).isPhone ? undefined : "noopener noreferrer"}
                                className="inline-flex items-center gap-1.5 text-sage font-semibold text-sm hover:text-sage/80 transition-colors"
                              >
                                {(res as any).isPhone ? (
                                  <Phone className="w-3.5 h-3.5" />
                                ) : (
                                  <ExternalLink className="w-3.5 h-3.5" />
                                )}
                                {res.urlLabel}
                              </a>
                            </div>
                          </div>
                        </SectionCard>
                      ))}
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </section>
        </main>
      </div>

      {/* ── Footer ── */}
      <footer className="bg-earth text-cream/80 mt-12">
        <div className="container py-8 text-center space-y-3">
          <p className="font-serif text-lg text-cream font-semibold">
            {t("Thank you for taking care of your health!", "¡Gracias por cuidar de su salud!", "Mèsi paske ou pran swen sante ou!")}
          </p>
          <p className="text-sm text-cream/60 max-w-md mx-auto leading-relaxed">
            {t(
              "This information is for educational purposes only and does not replace professional medical advice. Always consult your healthcare provider for personal health decisions.",
              "Esta información es solo con fines educativos y no reemplaza el consejo médico profesional. Siempre consulte a su proveedor de salud para decisiones de salud personales.",
              "Enfòmasyon sa a se pou edikasyon sèlman epi li pa ranplase konsèy medikal pwofesyonèl. Toujou konsilte pwofesyonèl sante ou pou desizyon sante pèsonèl."
            )}
          </p>
          <div className="flex items-center justify-center gap-1.5 text-xs text-cream/40 pt-2">
            <Heart className="w-3 h-3" fill="currentColor" />
            <span>{t("Farmer Health Intervention Project", "Proyecto de Intervención de Salud para Agricultores", "Pwojè Entèvansyon Sante pou Kiltivatè")}</span>
          </div>
        </div>
      </footer>

      {/* ── Back to Top ── */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={`
          fixed bottom-6 right-6 z-50
          w-11 h-11 rounded-full
          bg-sage text-white shadow-lg
          flex items-center justify-center
          transition-all duration-300 ease-out
          hover:shadow-xl hover:bg-sage/90
          active:scale-[0.95]
          ${showBackToTop ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"}
        `}
        aria-label={t("Back to top", "Volver arriba", "Retounen anwo")}
      >
        <ChevronUp className="w-5 h-5" />
      </button>
    </div>
  );
}
