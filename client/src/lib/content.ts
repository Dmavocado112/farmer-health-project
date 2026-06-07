/*
 * ─────────────────────────────────────────────
 *  Terra Viva — Health Education Content
 *  Languages: English, Spanish, Haitian Creole
 * ─────────────────────────────────────────────
 */

interface T { en: string; es: string; ht: string; }

/* ═══ HERO ═══ */
export const heroContent = {
  title: {
    en: "Your Health Matters",
    es: "Su Salud Importa",
    ht: "Sante Ou Enpòtan",
  } as T,
  subtitle: {
    en: "Free health screening and information for farmworkers and their families. Know your numbers, protect your future.",
    es: "Exámenes de salud e información gratuita para trabajadores agrícolas y sus familias. Conozca sus números, proteja su futuro.",
    ht: "Egzamen sante gratis ak enfòmasyon pou travayè agrikòl ak fanmi yo. Konnen chif ou yo, pwoteje avni ou.",
  } as T,
};

/* ═══ BLOOD PRESSURE ═══ */
export const bpSection = {
  title: { en: "High Blood Pressure", es: "Presión Arterial Alta", ht: "Tansyon Wo" } as T,
  subtitle: { en: "The Silent Killer", es: "El Asesino Silencioso", ht: "Asasen Silansye a" } as T,
  whatIsIt: {
    en: "Blood pressure is the force of blood pushing against the walls of your arteries. When this pressure stays high over time, it damages your heart and blood vessels. High blood pressure (hypertension) often has no symptoms — that's why it's called the \"silent killer.\" The only way to know if you have it is to get checked.",
    es: "La presión arterial es la fuerza de la sangre empujando contra las paredes de sus arterias. Cuando esta presión se mantiene alta con el tiempo, daña su corazón y vasos sanguíneos. La presión arterial alta (hipertensión) a menudo no tiene síntomas — por eso se llama el \"asesino silencioso.\" La única forma de saber si la tiene es hacerse un examen.",
    ht: "Tansyon se fòs san an ap pouse kont mi atè yo. Lè presyon sa a rete wo pandan lontan, li domaje kè ou ak veso san yo. Tansyon wo (ipètansyon) souvan pa gen sentòm — se poutèt sa yo rele li \"asasen silansye a.\" Sèl fason pou konnen si ou genyen li se fè yon tchèkòp.",
  } as T,
  numbersTitle: { en: "What Do the Numbers Mean?", es: "¿Qué Significan los Números?", ht: "Kisa Chif yo Vle Di?" } as T,
  numbersExplain: {
    en: "Blood pressure is measured with two numbers: systolic (top number, when your heart beats) and diastolic (bottom number, when your heart rests between beats). Both numbers matter.",
    es: "La presión arterial se mide con dos números: sistólica (número de arriba, cuando su corazón late) y diastólica (número de abajo, cuando su corazón descansa entre latidos). Ambos números importan.",
    ht: "Tansyon mezire ak de chif: sistolik (chif anwo a, lè kè ou bat) ak dyastolik (chif anba a, lè kè ou repoze ant bat yo). Tou de chif yo enpòtan.",
  } as T,
  tableHeaders: {
    category: { en: "Category", es: "Categoría", ht: "Kategori" } as T,
    systolic: { en: "Systolic (top)", es: "Sistólica (arriba)", ht: "Sistolik (anwo)" } as T,
    diastolic: { en: "Diastolic (bottom)", es: "Diastólica (abajo)", ht: "Dyastolik (anba)" } as T,
  },
  symptomsTitle: { en: "Symptoms to Watch For", es: "Síntomas a Vigilar", ht: "Sentòm pou Siveye" } as T,
  symptoms: [
    { en: "Severe headaches", es: "Dolores de cabeza severos", ht: "Gwo tèt fè mal" },
    { en: "Nosebleeds", es: "Sangrado nasal", ht: "San nan nen" },
    { en: "Shortness of breath", es: "Dificultad para respirar", ht: "Souf kout" },
    { en: "Chest pain", es: "Dolor de pecho", ht: "Doulè nan lestomak" },
    { en: "Dizziness or feeling faint", es: "Mareos o sensación de desmayo", ht: "Tèt vire oswa santi ou pral tonbe" },
    { en: "Vision problems", es: "Problemas de visión", ht: "Pwoblèm nan je" },
  ] as T[],
  symptomsNote: {
    en: "Important: Most people with high blood pressure feel fine! That's why regular screening is so important — don't wait for symptoms.",
    es: "Importante: ¡La mayoría de las personas con presión alta se sienten bien! Por eso los exámenes regulares son tan importantes — no espere a tener síntomas.",
    ht: "Enpòtan: Pifò moun ki gen tansyon wo santi yo byen! Se poutèt sa egzamen regilye tèlman enpòtan — pa tann sentòm.",
  } as T,
  risksTitle: { en: "Health Risks", es: "Riesgos para la Salud", ht: "Risk pou Sante" } as T,
  risks: [
    { en: "Heart attack and heart disease", es: "Ataque al corazón y enfermedad cardíaca", ht: "Kriz kadyak ak maladi kè" },
    { en: "Stroke", es: "Derrame cerebral", ht: "Konjesyon serebral" },
    { en: "Kidney damage", es: "Daño a los riñones", ht: "Domaj nan ren" },
    { en: "Vision loss", es: "Pérdida de visión", ht: "Pèdi vizyon" },
    { en: "Memory problems", es: "Problemas de memoria", ht: "Pwoblèm memwa" },
  ] as T[],
};

export const bpReadings = [
  { category: { en: "Normal", es: "Normal", ht: "Nòmal" } as T, systolic: "< 120", diastolic: "< 80", color: "bg-green-50" },
  { category: { en: "Elevated", es: "Elevada", ht: "Yon Ti Jan Wo" } as T, systolic: "120–129", diastolic: "< 80", color: "bg-yellow-50" },
  { category: { en: "High (Stage 1)", es: "Alta (Etapa 1)", ht: "Wo (Etap 1)" } as T, systolic: "130–139", diastolic: "80–89", color: "bg-orange-50" },
  { category: { en: "High (Stage 2)", es: "Alta (Etapa 2)", ht: "Wo (Etap 2)" } as T, systolic: "≥ 140", diastolic: "≥ 90", color: "bg-red-50" },
  { category: { en: "Crisis", es: "Crisis", ht: "Kriz" } as T, systolic: "> 180", diastolic: "> 120", color: "bg-red-100" },
];

/* ═══ DIABETES ═══ */
export const diabetesSection = {
  title: { en: "Diabetes", es: "Diabetes", ht: "Dyabèt" } as T,
  whatIsIt: {
    en: "Diabetes is a condition where your body cannot properly use or make insulin — the hormone that helps sugar (glucose) enter your cells for energy. When sugar stays in your blood instead, it can damage your heart, kidneys, eyes, and nerves over time.",
    es: "La diabetes es una condición donde su cuerpo no puede usar o producir insulina correctamente — la hormona que ayuda al azúcar (glucosa) a entrar en sus células para obtener energía. Cuando el azúcar se queda en su sangre, puede dañar su corazón, riñones, ojos y nervios con el tiempo.",
    ht: "Dyabèt se yon kondisyon kote kò ou pa ka itilize oswa fè ensilin kòrèkteman — òmòn ki ede sik (glikoz) antre nan selil ou pou enèji. Lè sik la rete nan san ou olye de sa, li ka domaje kè ou, ren ou, je ou, ak nè ou ak tan.",
  } as T,
  typesTitle: { en: "Type 1 vs. Type 2", es: "Tipo 1 vs. Tipo 2", ht: "Tip 1 vs. Tip 2" } as T,
  type1: {
    title: { en: "Type 1 Diabetes", es: "Diabetes Tipo 1", ht: "Dyabèt Tip 1" } as T,
    description: {
      en: "The body's immune system attacks the cells that make insulin. Usually diagnosed in children and young adults. Requires daily insulin injections. Not caused by diet or lifestyle.",
      es: "El sistema inmunológico del cuerpo ataca las células que producen insulina. Generalmente se diagnostica en niños y adultos jóvenes. Requiere inyecciones diarias de insulina. No es causada por la dieta o el estilo de vida.",
      ht: "Sistèm iminitè kò a atake selil ki fè ensilin. Anjeneral yo dyagnostike li nan timoun ak jèn granmoun. Li mande piki ensilin chak jou. Li pa koze pa rejim oswa fason ou viv.",
    } as T,
  },
  type2: {
    title: { en: "Type 2 Diabetes", es: "Diabetes Tipo 2", ht: "Dyabèt Tip 2" } as T,
    description: {
      en: "The body doesn't use insulin well (insulin resistance). Most common type — about 90% of diabetes cases. Often linked to weight, diet, and activity level. Can often be managed with lifestyle changes and medication.",
      es: "El cuerpo no usa bien la insulina (resistencia a la insulina). El tipo más común — aproximadamente el 90% de los casos de diabetes. A menudo está relacionada con el peso, la dieta y el nivel de actividad. A menudo se puede manejar con cambios en el estilo de vida y medicamentos.",
      ht: "Kò a pa itilize ensilin byen (rezistans ensilin). Tip ki pi komen — anviwon 90% ka dyabèt yo. Souvan lye ak pwa, rejim, ak nivo aktivite. Souvan ou ka jere li ak chanjman nan fason ou viv ak medikaman.",
    } as T,
  },
  symptomsTitle: { en: "Common Symptoms", es: "Síntomas Comunes", ht: "Sentòm Ki Komen" } as T,
  symptoms: [
    { en: "Frequent urination (peeing a lot)", es: "Orinar con frecuencia (ir mucho al baño)", ht: "Pipi souvan (ale nan twalèt anpil)" },
    { en: "Excessive thirst", es: "Sed excesiva", ht: "Swaf anpil" },
    { en: "Unexplained weight loss", es: "Pérdida de peso inexplicable", ht: "Pèdi pwa san rezon" },
    { en: "Blurred vision", es: "Visión borrosa", ht: "Vizyon twoub" },
    { en: "Feeling very tired", es: "Sentirse muy cansado", ht: "Santi ou fatige anpil" },
    { en: "Slow-healing cuts or sores", es: "Cortadas o heridas que sanan lentamente", ht: "Koupe oswa blesi ki geri dousman" },
    { en: "Tingling or numbness in hands/feet", es: "Hormigueo o adormecimiento en manos/pies", ht: "Pikotman oswa angodisman nan men/pye" },
  ] as T[],
  risksTitle: { en: "Health Risks", es: "Riesgos para la Salud", ht: "Risk pou Sante" } as T,
  risks: [
    { en: "Heart disease and stroke", es: "Enfermedad cardíaca y derrame cerebral", ht: "Maladi kè ak konjesyon serebral" },
    { en: "Kidney failure", es: "Insuficiencia renal", ht: "Ren sispann fonksyone" },
    { en: "Blindness and vision problems", es: "Ceguera y problemas de visión", ht: "Avèg ak pwoblèm vizyon" },
    { en: "Nerve damage (especially in feet)", es: "Daño a los nervios (especialmente en los pies)", ht: "Domaj nan nè (sitou nan pye)" },
    { en: "Foot problems that can lead to amputation", es: "Problemas en los pies que pueden llevar a amputación", ht: "Pwoblèm pye ki ka mennen nan anpitasyon" },
  ] as T[],
};

/* ═══ HEAT STROKE ═══ */
export const heatStrokeSection = {
  title: { en: "Heat Stroke & Heat Illness", es: "Golpe de Calor y Enfermedades por Calor", ht: "Kout Chalè ak Maladi Chalè" } as T,
  subtitle: {
    en: "A critical danger for outdoor workers",
    es: "Un peligro crítico para trabajadores al aire libre",
    ht: "Yon danje kritik pou travayè deyò",
  } as T,
  whatIsIt: {
    en: "Heat stroke is the most serious heat-related illness. It happens when your body can no longer control its temperature — your body temperature rises rapidly, your sweating mechanism fails, and your body cannot cool down. Body temperature can rise to 106°F (41°C) or higher within 10–15 minutes. Heat stroke is a medical emergency that can cause death or permanent disability if not treated immediately.",
    es: "El golpe de calor es la enfermedad más grave relacionada con el calor. Ocurre cuando su cuerpo ya no puede controlar su temperatura — su temperatura corporal sube rápidamente, su mecanismo de sudoración falla y su cuerpo no puede enfriarse. La temperatura corporal puede subir a 106°F (41°C) o más en 10–15 minutos. El golpe de calor es una emergencia médica que puede causar la muerte o discapacidad permanente si no se trata inmediatamente.",
    ht: "Kout chalè se maladi ki pi grav ki gen rapò ak chalè. Li rive lè kò ou pa ka kontwole tanperati li ankò — tanperati kò ou monte rapidman, mekanis transpirasyon ou echwe, epi kò ou pa ka refwadi. Tanperati kò a ka monte jiska 106°F (41°C) oswa plis nan 10–15 minit. Kout chalè se yon ijans medikal ki ka lakòz lanmò oswa andikap pèmanan si yo pa trete li touswit.",
  } as T,
  stagesTitle: { en: "Stages of Heat Illness", es: "Etapas de Enfermedad por Calor", ht: "Etap Maladi Chalè" } as T,
  stages: [
    {
      title: { en: "Heat Cramps", es: "Calambres por Calor", ht: "Kranp Chalè" } as T,
      description: {
        en: "Painful muscle cramps, usually in the legs or abdomen. The earliest warning sign. Stop work, rest in shade, and drink water.",
        es: "Calambres musculares dolorosos, generalmente en las piernas o abdomen. La primera señal de advertencia. Deje de trabajar, descanse en la sombra y tome agua.",
        ht: "Kranp misk ki fè mal, anjeneral nan janm oswa vant. Premye siy avètisman. Sispann travay, repoze nan lonbraj, epi bwè dlo.",
      } as T,
    },
    {
      title: { en: "Heat Exhaustion", es: "Agotamiento por Calor", ht: "Epwizman Chalè" } as T,
      description: {
        en: "Heavy sweating, weakness, cold/pale/clammy skin, fast/weak pulse, nausea, dizziness. Move to a cool place, loosen clothes, apply cool cloths, sip water. Seek medical help if vomiting or symptoms last more than 1 hour.",
        es: "Sudoración excesiva, debilidad, piel fría/pálida/húmeda, pulso rápido/débil, náuseas, mareos. Muévase a un lugar fresco, afloje la ropa, aplique paños fríos, tome agua a sorbos. Busque ayuda médica si vomita o los síntomas duran más de 1 hora.",
        ht: "Swe anpil, feblès, po frèt/pal/imid, batman kè vit/fèb, kè plen, tèt vire. Deplase nan yon kote fre, lache rad, mete twal fre, bwè dlo dousman. Chèche èd medikal si ou vonmi oswa sentòm yo dire plis pase 1 èdtan.",
      } as T,
    },
    {
      title: { en: "Heat Stroke (EMERGENCY)", es: "Golpe de Calor (EMERGENCIA)", ht: "Kout Chalè (IJANS)" } as T,
      description: {
        en: "Body temperature above 103°F, hot/red/dry skin (no sweating), rapid/strong pulse, confusion, loss of consciousness. CALL 911 IMMEDIATELY. Move person to shade, cool them with any means available. Do NOT give fluids if unconscious.",
        es: "Temperatura corporal superior a 103°F, piel caliente/roja/seca (sin sudoración), pulso rápido/fuerte, confusión, pérdida de conciencia. LLAME AL 911 INMEDIATAMENTE. Mueva a la persona a la sombra, enfríela con cualquier medio disponible. NO dé líquidos si está inconsciente.",
        ht: "Tanperati kò pi wo pase 103°F, po cho/wouj/sèch (pa gen transpirasyon), batman kè vit/fò, konfizyon, pèdi konesans. RELE 911 TOUSWIT. Deplase moun nan nan lonbraj, refwadi yo ak nenpòt mwayen ki disponib. PA bay likid si moun nan san konesans.",
      } as T,
    },
  ],
  riskFactorsTitle: { en: "Risk Factors for Farm Workers", es: "Factores de Riesgo para Trabajadores Agrícolas", ht: "Faktè Risk pou Travayè Agrikòl" } as T,
  riskFactors: [
    { en: "Working outdoors in direct sun for long hours", es: "Trabajar al aire libre bajo el sol directo por largas horas", ht: "Travay deyò nan solèy dirèk pou plizyè èdtan" },
    { en: "High humidity (sweat doesn't evaporate to cool you)", es: "Alta humedad (el sudor no se evapora para enfriarlo)", ht: "Gwo imidite (swe pa evapore pou refwadi ou)" },
    { en: "Physical labor that generates body heat", es: "Trabajo físico que genera calor corporal", ht: "Travay fizik ki pwodui chalè nan kò" },
    { en: "Not drinking enough water during work", es: "No tomar suficiente agua durante el trabajo", ht: "Pa bwè ase dlo pandan travay" },
    { en: "Wearing heavy or dark clothing/PPE", es: "Usar ropa pesada u oscura/equipo de protección", ht: "Mete rad lou oswa fonse/ekipman pwoteksyon" },
    { en: "Not being acclimatized to the heat (new workers or returning after time off)", es: "No estar aclimatado al calor (trabajadores nuevos o que regresan después de un descanso)", ht: "Pa abitye ak chalè a (nouvo travayè oswa moun ki retounen apre yon repo)" },
    { en: "Certain medications (blood pressure pills, diuretics, antihistamines)", es: "Ciertos medicamentos (pastillas para la presión, diuréticos, antihistamínicos)", ht: "Sèten medikaman (grenn tansyon, diyiretik, antiistaminik)" },
    { en: "Previous heat illness", es: "Enfermedad por calor previa", ht: "Maladi chalè anvan" },
  ] as T[],
  firstAidTitle: { en: "First Aid: What to Do", es: "Primeros Auxilios: Qué Hacer", ht: "Premye Swen: Kisa pou Fè" } as T,
  firstAidSteps: [
    { en: "Call 911 immediately — heat stroke is a life-threatening emergency", es: "Llame al 911 inmediatamente — el golpe de calor es una emergencia que pone en peligro la vida", ht: "Rele 911 touswit — kout chalè se yon ijans ki menase lavi" },
    { en: "Move the person to shade or a cool area", es: "Mueva a la persona a la sombra o un área fresca", ht: "Deplase moun nan nan lonbraj oswa yon kote fre" },
    { en: "Remove excess clothing", es: "Quite el exceso de ropa", ht: "Retire rad an twòp" },
    { en: "Cool the person rapidly: apply cold water or ice to neck, armpits, and groin", es: "Enfríe a la persona rápidamente: aplique agua fría o hielo en el cuello, axilas e ingles", ht: "Refwadi moun nan rapidman: mete dlo frèt oswa glas nan kou, anba bra, ak lenn" },
    { en: "Fan the person while wetting their skin", es: "Abanique a la persona mientras moja su piel", ht: "Vante moun nan pandan ou mouye po yo" },
    { en: "If conscious and able to swallow, give small sips of cool water", es: "Si está consciente y puede tragar, dé pequeños sorbos de agua fresca", ht: "Si moun nan gen konesans epi ka vale, bay ti gòje dlo fre" },
    { en: "Stay with the person until help arrives", es: "Quédese con la persona hasta que llegue la ayuda", ht: "Rete ak moun nan jiskaske èd rive" },
  ] as T[],
  preventionTitle: { en: "Prevention Tips for Farm Workers", es: "Consejos de Prevención para Trabajadores Agrícolas", ht: "Konsèy Prevansyon pou Travayè Agrikòl" } as T,
  preventionTips: [
    { en: "Drink water every 15–20 minutes, even if you're not thirsty — don't wait until you feel thirsty", es: "Tome agua cada 15–20 minutos, aunque no tenga sed — no espere hasta sentir sed", ht: "Bwè dlo chak 15–20 minit, menm si ou pa swaf — pa tann jiskaske ou santi ou swaf" },
    { en: "Take rest breaks in the shade — at least 5 minutes every hour in extreme heat", es: "Tome descansos en la sombra — al menos 5 minutos cada hora en calor extremo", ht: "Pran repo nan lonbraj — omwen 5 minit chak èdtan nan chalè ekstrèm" },
    { en: "Wear lightweight, light-colored, loose-fitting clothing", es: "Use ropa ligera, de colores claros y holgada", ht: "Mete rad lejè, koulè klè, ki pa sere" },
    { en: "Wear a wide-brimmed hat to shade your face and neck", es: "Use un sombrero de ala ancha para dar sombra a su cara y cuello", ht: "Mete yon chapo ak gwo bò pou bay lonbraj nan figi ak kou ou" },
    { en: "Know the signs of heat illness — watch out for yourself AND your coworkers", es: "Conozca las señales de enfermedad por calor — cuídese a sí mismo Y a sus compañeros", ht: "Konnen siy maladi chalè — veye tèt ou AK kòlèg travay ou yo" },
    { en: "New workers: take 1–2 weeks to gradually increase work time in heat", es: "Trabajadores nuevos: tómese 1–2 semanas para aumentar gradualmente el tiempo de trabajo en el calor", ht: "Nouvo travayè: pran 1–2 semèn pou ogmante tan travay nan chalè a dousman" },
    { en: "Avoid alcohol and heavy meals before and during work in heat", es: "Evite el alcohol y las comidas pesadas antes y durante el trabajo en el calor", ht: "Evite alkòl ak gwo repa anvan ak pandan travay nan chalè" },
    { en: "Use sunscreen (SPF 30+) — sunburn reduces your body's ability to cool itself", es: "Use protector solar (FPS 30+) — las quemaduras solares reducen la capacidad de su cuerpo para enfriarse", ht: "Itilize krèm solèy (SPF 30+) — boule solèy diminye kapasite kò ou pou refwadi tèt li" },
  ] as T[],
  emergencyReminder: {
    en: "REMEMBER: If someone stops sweating, is confused, or collapses in the heat — this is an emergency. Call 911 immediately.",
    es: "RECUERDE: Si alguien deja de sudar, está confundido o se desmaya en el calor — esto es una emergencia. Llame al 911 inmediatamente.",
    ht: "SONJE: Si yon moun sispann swe, konfizyon, oswa tonbe nan chalè a — sa se yon ijans. Rele 911 touswit.",
  } as T,
};

/* ═══ PREVENTION TIPS ═══ */
export const preventionSection = {
  title: { en: "Prevention Tips", es: "Consejos de Prevención", ht: "Konsèy Prevansyon" } as T,
  subtitle: {
    en: "Simple steps to protect your health every day",
    es: "Pasos simples para proteger su salud todos los días",
    ht: "Etap senp pou pwoteje sante ou chak jou",
  } as T,
  categories: [
    {
      icon: "🥗",
      title: { en: "Healthy Eating", es: "Alimentación Saludable", ht: "Manje Ki Bon pou Sante" } as T,
      tips: [
        { en: "Eat more fruits and vegetables — aim for at least 5 servings a day", es: "Coma más frutas y verduras — intente al menos 5 porciones al día", ht: "Manje plis fwi ak legim — vize omwen 5 pòsyon pa jou" },
        { en: "Reduce salt (sodium) — avoid adding extra salt and limit processed foods", es: "Reduzca la sal (sodio) — evite agregar sal extra y limite los alimentos procesados", ht: "Diminye sèl (sodyòm) — evite mete sèl anplis epi limite manje ki trete" },
        { en: "Choose whole grains (brown rice, whole wheat tortillas) over white/refined grains", es: "Elija granos integrales (arroz integral, tortillas de trigo integral) en vez de granos blancos/refinados", ht: "Chwazi grenn antye (diri mawon, pen ble antye) olye de grenn blan/rafine" },
        { en: "Drink water instead of sugary drinks like soda and juice", es: "Tome agua en lugar de bebidas azucaradas como refrescos y jugos", ht: "Bwè dlo olye de bwason ki gen sik tankou soda ak ji" },
        { en: "Cook at home when possible — you control what goes in your food", es: "Cocine en casa cuando sea posible — usted controla lo que va en su comida", ht: "Kwit manje lakay lè ou kapab — ou kontwole sa ki nan manje ou" },
      ] as T[],
    },
    {
      icon: "🏃",
      title: { en: "Physical Activity", es: "Actividad Física", ht: "Aktivite Fizik" } as T,
      tips: [
        { en: "Aim for 30 minutes of moderate activity most days (walking counts!)", es: "Intente 30 minutos de actividad moderada la mayoría de los días (¡caminar cuenta!)", ht: "Vize 30 minit aktivite modere pifò jou (mache konte!)" },
        { en: "Take short walks during breaks — even 10 minutes helps", es: "Tome caminatas cortas durante los descansos — incluso 10 minutos ayuda", ht: "Fè ti mach pandan repo — menm 10 minit ede" },
        { en: "Stretch before and after physical work to prevent injury", es: "Estírese antes y después del trabajo físico para prevenir lesiones", ht: "Etire anvan ak apre travay fizik pou evite blesi" },
        { en: "Find activities you enjoy — dancing, gardening, playing with kids", es: "Encuentre actividades que disfrute — bailar, jardinería, jugar con los niños", ht: "Jwenn aktivite ou renmen — danse, jaden, jwe ak timoun" },
      ] as T[],
    },
    {
      icon: "🧘",
      title: { en: "Stress Management", es: "Manejo del Estrés", ht: "Jere Estrès" } as T,
      tips: [
        { en: "Take deep breaths when feeling stressed — breathe in for 4 counts, hold for 4, breathe out for 4", es: "Respire profundo cuando se sienta estresado — inhale por 4 tiempos, sostenga por 4, exhale por 4", ht: "Pran gwo souf lè ou santi ou estrese — respire antre pou 4 kont, kenbe pou 4, souf sòti pou 4" },
        { en: "Get 7–9 hours of sleep each night", es: "Duerma 7–9 horas cada noche", ht: "Dòmi 7–9 èdtan chak nwit" },
        { en: "Talk to someone you trust about your worries", es: "Hable con alguien de confianza sobre sus preocupaciones", ht: "Pale ak yon moun ou fè konfyans sou enkyetid ou" },
        { en: "Take time for activities that bring you joy", es: "Tómese tiempo para actividades que le den alegría", ht: "Pran tan pou aktivite ki ba ou lajwa" },
      ] as T[],
    },
    {
      icon: "🏥",
      title: { en: "Regular Check-ups", es: "Chequeos Regulares", ht: "Tchèkòp Regilye" } as T,
      tips: [
        { en: "Get your blood pressure checked at least once a year", es: "Hágase revisar la presión arterial al menos una vez al año", ht: "Fè tcheke tansyon ou omwen yon fwa pa ane" },
        { en: "Get a diabetes screening (blood sugar test) annually if you're over 35 or have risk factors", es: "Hágase un examen de diabetes (prueba de azúcar en sangre) anualmente si tiene más de 35 años o tiene factores de riesgo", ht: "Fè yon tès dyabèt (tès sik nan san) chak ane si ou gen plis pase 35 an oswa ou gen faktè risk" },
        { en: "Don't skip medications — take them as prescribed even when you feel fine", es: "No deje de tomar sus medicamentos — tómelos como se los recetaron incluso cuando se sienta bien", ht: "Pa sote medikaman — pran yo jan yo preskri menm lè ou santi ou byen" },
        { en: "Visit a community health center — many offer sliding-scale fees for farmworkers", es: "Visite un centro de salud comunitario — muchos ofrecen tarifas ajustadas para trabajadores agrícolas", ht: "Vizite yon sant sante kominotè — anpil ofri tarif ajiste pou travayè agrikòl" },
      ] as T[],
    },
  ],
};

/* ═══ RESOURCES ═══ */
export const resourcesSection = {
  title: { en: "Resources & Help", es: "Recursos y Ayuda", ht: "Resous ak Èd" } as T,
  subtitle: {
    en: "Free and low-cost resources available to you",
    es: "Recursos gratuitos y de bajo costo disponibles para usted",
    ht: "Resous gratis ak pri ba ki disponib pou ou",
  } as T,
  categories: [
    {
      title: { en: "National Health Resources", es: "Recursos Nacionales de Salud", ht: "Resous Sante Nasyonal" } as T,
      resources: [
        {
          name: {
            en: "Centers for Disease Control (CDC)",
            es: "Centros para el Control de Enfermedades (CDC)",
            ht: "Sant pou Kontwòl Maladi (CDC)",
          } as T,
          description: {
            en: "Trusted health information on blood pressure, diabetes, heat illness, and more",
            es: "Información de salud confiable sobre presión arterial, diabetes, enfermedades por calor y más",
            ht: "Enfòmasyon sante ou ka fè konfyans sou tansyon, dyabèt, maladi chalè, ak plis ankò",
          } as T,
          url: "https://www.cdc.gov",
          urlLabel: "cdc.gov",
        },
        {
          name: {
            en: "American Diabetes Association (ADA)",
            es: "Asociación Americana de Diabetes (ADA)",
            ht: "Asosyasyon Ameriken Dyabèt (ADA)",
          } as T,
          description: {
            en: "Diabetes education, recipes, and support programs",
            es: "Educación sobre diabetes, recetas y programas de apoyo",
            ht: "Edikasyon sou dyabèt, resèt, ak pwogram sipò",
          } as T,
          url: "https://www.diabetes.org",
          urlLabel: "diabetes.org",
        },
        {
          name: {
            en: "American Heart Association (AHA)",
            es: "Asociación Americana del Corazón (AHA)",
            ht: "Asosyasyon Ameriken Kè (AHA)",
          } as T,
          description: {
            en: "Heart health information, blood pressure tools, and healthy living guides",
            es: "Información sobre salud del corazón, herramientas de presión arterial y guías de vida saludable",
            ht: "Enfòmasyon sante kè, zouti tansyon, ak gid pou viv an sante",
          } as T,
          url: "https://www.heart.org",
          urlLabel: "heart.org",
        },
      ],
    },
    {
      title: { en: "Farmworker-Specific Resources", es: "Recursos para Trabajadores Agrícolas", ht: "Resous pou Travayè Agrikòl" } as T,
      resources: [
        {
          name: {
            en: "National Center for Farmworker Health (NCFH)",
            es: "Centro Nacional de Salud para Trabajadores Agrícolas (NCFH)",
            ht: "Sant Nasyonal Sante pou Travayè Agrikòl (NCFH)",
          } as T,
          description: {
            en: "Health resources specifically for farmworkers and their families",
            es: "Recursos de salud específicamente para trabajadores agrícolas y sus familias",
            ht: "Resous sante espesyalman pou travayè agrikòl ak fanmi yo",
          } as T,
          url: "http://www.ncfh.org",
          urlLabel: "ncfh.org",
        },
        {
          name: {
            en: "Find a Migrant Health Center Near You",
            es: "Encuentre un Centro de Salud Migrante Cerca de Usted",
            ht: "Jwenn yon Sant Sante Migran Tou Pre Ou",
          } as T,
          description: {
            en: "Locate community health centers that serve farmworkers — many offer services on a sliding fee scale",
            es: "Localice centros de salud comunitarios que atienden a trabajadores agrícolas — muchos ofrecen servicios con tarifas ajustadas a sus ingresos",
            ht: "Jwenn sant sante kominotè ki sèvi travayè agrikòl — anpil ofri sèvis ak tarif ajiste selon revni ou",
          } as T,
          url: "https://findahealthcenter.hrsa.gov",
          urlLabel: "findahealthcenter.hrsa.gov",
        },
        {
          name: {
            en: "Farmworker Justice",
            es: "Justicia para Trabajadores Agrícolas",
            ht: "Jistis pou Travayè Agrikòl",
          } as T,
          description: {
            en: "Advocacy and resources for farmworker health and rights",
            es: "Defensa y recursos para la salud y los derechos de los trabajadores agrícolas",
            ht: "Defans ak resous pou sante ak dwa travayè agrikòl",
          } as T,
          url: "https://www.farmworkerjustice.org",
          urlLabel: "farmworkerjustice.org",
        },
      ],
    },
    {
      title: {
        en: "Crisis & Emergency Numbers",
        es: "Números de Crisis y Emergencia",
        ht: "Nimewo Kriz ak Ijans",
      } as T,
      resources: [
        {
          name: { en: "Emergency Services", es: "Servicios de Emergencia", ht: "Sèvis Ijans" } as T,
          description: {
            en: "For any life-threatening emergency",
            es: "Para cualquier emergencia que ponga en peligro la vida",
            ht: "Pou nenpòt ijans ki menase lavi",
          } as T,
          url: "tel:911",
          urlLabel: "911",
          isPhone: true,
        },
        {
          name: {
            en: "988 Suicide & Crisis Lifeline",
            es: "Línea de Prevención del Suicidio y Crisis 988",
            ht: "Liy Kriz ak Swisid 988",
          } as T,
          description: {
            en: "Free, confidential support 24/7 — available in English and Spanish",
            es: "Apoyo gratuito y confidencial las 24 horas — disponible en inglés y español",
            ht: "Sipò gratis ak konfidansyèl 24/7 — disponib an Anglè ak Panyòl",
          } as T,
          url: "tel:988",
          urlLabel: "988",
          isPhone: true,
        },
        {
          name: {
            en: "Poison Control",
            es: "Control de Envenenamiento",
            ht: "Kontwòl Pwazon",
          } as T,
          description: {
            en: "For pesticide exposure or poisoning emergencies",
            es: "Para emergencias de exposición a pesticidas o envenenamiento",
            ht: "Pou ijans ekspozisyon pestisid oswa anpwazonnman",
          } as T,
          url: "tel:1-800-222-1222",
          urlLabel: "1-800-222-1222",
          isPhone: true,
        },
      ],
    },
  ],
};
