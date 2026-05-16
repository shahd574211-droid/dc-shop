export type ProductPhase =
  | "المرحلة الأولى"
  | "المرحلة الثانية"
  | "المرحلة الثالثة"
  | "المرحلة الرابعة"
  | "المرحلة الخامسة";

export type Product = {
  id: string;
  name: string;
  description: string;
  /** عرض السعر بالإنجليزية كما يظهر للزائر، مثال: «3,000 IQD» */
  price: string;
  phase: ProductPhase;
  image: string;
  imageAlt: string;
  /** أبعاد ملف الصورة بالبكسل — تُستخدم لعرض الصورة كاملة بنفس نسبة الملف داخل البطاقة. */
  imageWidth: number;
  imageHeight: number;
  /**
   * عند مساواتها لمرحلة المنتج (`phase`) يُعرض هذا العنصر كبكج بارز
   * بعد شبكة باقي منتجات تلك المرحلة في الكتالوج (منتج واحد موصى به لكل مرحلة).
   * للعيادات: استخدم `phase` الرابعة أو الخامسة مع نفس القيمة في `spotlightInPhase`؛
   * يظهر البكج بعد شبكتَي الرابعة والخامسة ضمن «مرحلة العيادات».
   */
  spotlightInPhase?: ProductPhase;
};

/** منتجات الدفعة الحالية تُسجَّل تحت المرحلة الثانية — استخدم `phase: currentBatchPhase` عند الإضافة. */
export const currentBatchPhase: ProductPhase = "المرحلة الثانية";

/** استخدم `phase: catalogPhaseThird` لكل منتج يجب أن يظهر في قسم «المرحلة الثالثة» في الكتالوج والفلترة. */
export const catalogPhaseThird: ProductPhase = "المرحلة الثالثة";

/** مراحل العيادات في البيانات؛ اختر الرابعة أو الخامسة حسب المنتج (نفس أسلوب الصور: `imageWidth` / `imageHeight`). */
export const clinicImportPhases: readonly ProductPhase[] = [
  "المرحلة الرابعة",
  "المرحلة الخامسة",
];

/** ترتيب المراحل في الشريط والصفحة */
export const phaseOrder: ProductPhase[] = [
  "المرحلة الأولى",
  "المرحلة الثانية",
  "المرحلة الثالثة",
  "المرحلة الرابعة",
  "المرحلة الخامسة",
];

export type CatalogFilter = "الكل" | ProductPhase | "مرحلة العيادات";

/** تسمية العرض الموحّدة لمرحلة العيادات في الشريط والعناوين والبطاقات */
export const clinicPhaseDisplayTitle =
  "مرحلة العيادات (المرحلة الرابعة والمرحلة الخامسة)";

export const catalogFilterChips: { key: CatalogFilter; label: string }[] = [
  { key: "الكل", label: "الكل" },
  { key: "المرحلة الأولى", label: "المرحلة الأولى" },
  { key: "المرحلة الثانية", label: "المرحلة الثانية" },
  { key: "المرحلة الثالثة", label: "المرحلة الثالثة" },
  { key: "مرحلة العيادات", label: clinicPhaseDisplayTitle },
];

export const products: Product[] = [
  {
    id: "rubber-bowl-polydent",
    name: "Rubber Bowl — وعاء خلط مطاطي",
    description:
      "جاهز تخلط المواد مثل المحترفين؟ 🔥 الـ Rubber Bowl المرن والمتين راح يكون صديقك الأمين بكل تحضير للجبس أو الألجينات 🦷💪 خفيف، سهل الغسل، ومصمم حتى يخدمك لفترة طويلة 👌💯",
    price: "3,000 IQD",
    phase: currentBatchPhase,
    image: "/products/rubber-bowl.png",
    imageAlt:
      "وعاءان خلط مطاطيان لون أخضر ولون أسود بعلامة POLYDENT لتحضير الجبس والألجين",
    imageWidth: 801,
    imageHeight: 1024,
  },
  {
    id: "dental-cast-professional",
    name: "كاست أسنان احترافي — Dental Cast",
    description:
      "الـ كاست اللي يخليك تشتغل كأنك بروفيشنال 🫰🏻 إذا تريد شغلك يطلع نظيف ودقيق مثل شغل العيادات الكبيرة... هذا الكاست هو سلاحك. جودة عالية تفاصيل واضحة وثبات ممتاز يخليك تنجز شغلك بثقة.✨",
    price: "2,000 IQD",
    phase: currentBatchPhase,
    image: "/products/dental-cast.png",
    imageAlt:
      "نموذجان جبسي للفكين العلوي والسفلي بلون أوف وايت على خلفية فاتحة",
    imageWidth: 787,
    imageHeight: 1024,
  },
  {
    id: "dental-articulator",
    name: "Articulator — أرتيكيوليتور أسنان",
    description:
      "الجهاز الأساسي لضبط الارتباط بدقة. الـ Articulator صار متوفر عندنا؛ صممناه ليساعدك على محاكاة حركة الفك الطبيعية بدقة، حتى تكون عملك احترافي من أول مرة. ليش تحتاج؟ يعطيك قياسات وحركة فك دقيقة • يوفر وقت وجهد بالعمل • ضروري بكل مختبر أسنان محترف.",
    price: "15,000 IQD",
    phase: currentBatchPhase,
    image: "/products/articulator.png",
    imageAlt:
      "أرتيكيوليتور أسنان معدني بلون أزرق مطفي مع قواعد بيضاء لتركيب النماذج",
    imageWidth: 795,
    imageHeight: 1024,
  },
  {
    id: "dental-wax-torch",
    name: "Torch — أداة تورج للشمع",
    description:
      "أداة التورج الخاصة بتسخين الشمع وعزل الشغل لطلاب طب الأسنان ✨ مناسبة لشغل المرحلة الثانية بكل سلاسة ودقة، وتساعدك تحصل على تفاصيل أنظف وتحكم أفضل أثناء العمل العملي. تسخين سريع وثابت • سهلة الاستخدام • مناسبة لأعمال الـ Wax-up والعزل.",
    price: "2,500 IQD",
    phase: currentBatchPhase,
    image: "/products/dental-torch-wax.png",
    imageAlt:
      "مسدس شمع بيوتان أخضر شفاف مع رأس تحكم وقاعدة دائرية سوداء للمختبر",
    imageWidth: 775,
    imageHeight: 1024,
  },
  {
    id: "artificial-teeth-synthetic-a2",
    name: "Artificial Teeth — أسنان صناعية (A2)",
    description:
      "أسنان صناعية بجودة عالية 🫰🏻✨ احترافية في شغلك. الـ Artificial Teeth المتوفرة عندنا تعطيك مظهراً طبيعياً ونتيجة دقيقة لكل أعمال التركيبات. ليش تختارها؟ شكل ولون أقرب للأسنان الطبيعية • متينة وتتحمل الاستخدام • مناسبة لجميع التركيبات السنية.",
    price: "4,000 IQD",
    phase: currentBatchPhase,
    image: "/products/artificial-teeth-a2.png",
    imageAlt:
      "علبة أسنان صناعية من راتنج صناعي لون A2 مع مجموعات مرتّبة على شرائح حمراء",
    imageWidth: 856,
    imageHeight: 1024,
  },
  {
    id: "dental-sheet-wax",
    name: "Dental Sheet Wax — شيت واكس",
    description:
      "شيت واكس — Dental Sheet Wax 🦷 سهل التشكيل ✨ مثالي للأعمال المختبرية في طب الأسنان، من النمذجة وصناعة القوالب، إلى تحديد المساحات والتجارب العملية. مرن وسلس في الاستخدام • مقاوم للكسر أثناء التشكيل • يعطي دقة عالية في العمل.",
    price: "5,000 IQD",
    phase: currentBatchPhase,
    image: "/products/dental-sheet-wax.png",
    imageAlt:
      "رزمة صفائح شمع أسنان حمراء مكدّسة مع فواصل بيضاء على خلفية بيضاء",
    imageWidth: 804,
    imageHeight: 1024,
  },
  {
    id: "phase-2-student-package",
    name: "بكج المرحلة الثانية — Stage 2 Package",
    description:
      "💥👩‍⚕️🦷 طلاب المرحلة الثانية! جاهزين تباشرون عملي وانتو متجهزين بكلشي؟ هذا البكج جمعنالكم أهم الأدوات اللي تحتاجوها حتى تكونون واثقين بكل خطوة 💯 🔹 مكونات بكج المرحلة الثانية: 1️⃣ ربل باول • 2️⃣ سباجيولا • 3️⃣ كاست Upper & Lower • 4️⃣ واكس شيت • 5️⃣ مونيمر + بوليمر • 6️⃣ العازل • 7️⃣ سيت أسنان • 8️⃣ ارتيكليتر • 9️⃣ تورج.",
    price: "44,000 IQD",
    phase: currentBatchPhase,
    image: "/products/phase-2-student-package.png",
    imageAlt:
      "بكج أدوات مختبر أسنان: بودرة وسائل وأدوات خلط، كاست علوي وسفلي، شيت واكس أحمر، أرتيكيوليتور، تورج، سباتيولا، وأسنان صناعية على خلفية رمادية فاتحة مع شعار المحل في أسفل الصورة",
    imageWidth: 819,
    imageHeight: 1024,
    spotlightInPhase: currentBatchPhase,
  },
  {
    id: "phase-clinic-full-disposable-package",
    name: "بكج دسبوسل كامل — Full Disposable Package (Clinics)",
    description:
      "جهزنا إلك بكج دسبوسل كامل يغطي كل احتياجاتك العملية 👩‍⚕️👨‍⚕️ بخيارات اقتصادي أو شامل — اذكر بالواتساب أي خيار تفضّل.\n\n" +
      "البكج الشامل:\n" +
      "1) مرر كيس (40 قطعة) • 2) بروب كيس (40 قطعة) • 3) توزر كيس (40 قطعة) • 4) سلايفا كيس (40 قطعة)\n" +
      "5) كلوفز باكيت (50 قطعة) • 6) ماسك باكيت (50 قطعة) • 7) تري تاول (50 قطعة) • 8) بيشنت تاول (50 قطعة)\n" +
      "9) قطن رول (4 أكياس) • 10) كبات (100 أبيض أو وردي 50) • 11) حافظة قطن رول • 12) فيس شيلد (8 قطع)\n" +
      "13) كوز (علبة) • 14) كاون 3 قطع • 15) كحول (100 ml) • 16) قطن عادي • 17) صينية\n\n" +
      "البكج الاقتصادي:\n" +
      "1) مرر كيس (40 قطعة) • 2) بروب كيس (40 قطعة) • 3) توزر كيس (40 قطعة) • 4) سلايفا كيس (40 قطعة)\n" +
      "5) ماسك باكيت (50 قطعة) • 6) كلوفز باكيت (50 قطعة) • 7) بيشنت تاول (50 قطعة) • 8) تري تاول (50 قطعة)\n" +
      "9) كوز (علبة) • 10) قطن رول (4 أكياس) • 11) كاون 3 قطع • 12) كبات (100 أبيض أو وردي 50) • 13) صينية",
    price: "45,000 IQD",
    phase: "المرحلة الرابعة",
    image: "/products/phase-clinic-full-disposable-package.png",
    imageAlt:
      "تجميعة مستلزمات دسبوسل عيادة: فيس شيلد، مرايا ومسبارات ملونة، قفازات وكمامات، أكواب وأطباق، مناشف مريض وتراي، قطن رول، وشعار Dentistry cafe shop",
    imageWidth: 541,
    imageHeight: 596,
  },
  {
    id: "phase-4-composite-package",
    name: "بكج الكومبوزت — Composite Package (المرحلة الرابعة)",
    description:
      "بكج الكومبوزت — لطلاب المرحلة الرابعة طب الأسنان 🦷✨ إذا تتحضّر للمرحلة الرابعة وتريد تبدأ بإيدك قوية، هذا البكج يجمع لك أساسيات العمل العملي حتى تكون مجهّز صح ✓\n\n" +
      "المحتويات:\n" +
      "1) كومبوزت • 2) ودجات خشب (10 قطع) • 3) مودل تدريب صغير • 4) Polishing discs (4)\n" +
      "5) فرشاة بوند • 6) فرشتان كومبوزت • 7) بارات (5) — فينشنج وبولشنج\n" +
      "8) بارات تورباين (4) • 9) لايت كيور • 10) LMArte — أدوات كومبوزت Composite Instruments\n" +
      "11) Finish strips • 12) Celluloid strips • 13) سكشنال باند (اختياري)",
    price: "85,000 IQD",
    phase: "المرحلة الرابعة",
    image: "/products/phase-4-composite-package.png",
    imageAlt:
      "بكج كومبوزت لطلاب طب الأسنان: أدوات LMArte ملونة، سرنجة كومبوزت، فرش، ميكرو أبليكاتورز، أقراص بولشنج، مودل وردي، علبة بارات، شرائط تلميع، ولايت كيور أزرق مع شعار المحل",
    imageWidth: 452,
    imageHeight: 541,
  },
  {
    id: "phase-4-surgery-package",
    name: "بكج الجراحة — Surgery Package (المرحلة الرابعة)",
    description:
      "✨ بكج الجراحة — مرحلة رابعة طب أسنان ✨🔪\n\n" +
      "لطلاب المرحلة الرابعة، جهزنا إلكم بكج كامل ومرتب يحتوي:\n\n" +
      "🦷 الأدوات:\n" +
      "• Kidney Dish (كدني دش)\n" +
      "• Dental Syringe (دنتل سرنج)",
    price: "12,000 IQD",
    phase: "المرحلة الرابعة",
    image: "/products/phase-4-surgery-package.png",
    imageAlt:
      "صينية كدني دش من الستانلس ستيل وسرنجة أسنان معدنية على خلفية فاتحة مع شعار المحل",
    imageWidth: 768,
    imageHeight: 1024,
  },
  // ——— منتجات تجريبية (نفس نمط البيانات؛ صور مؤقتة من الدفعة الحالية ——
  {
    id: "demo-phase-1-mirror-probe-set",
    name: "Mirror & Probe Set — مرآة ومسبار فحص (تجريبي)",
    description:
      "بداية قوية للمرحلة الأولى 🦷✨ مجموعة مرآة ومسبار للتدريب على الفحص السريري — منتج تجريبي لعرض شكل البطاقة والكتالوج. خفيفة • سهلة التعقيم • مناسبة للمحاضرات العملية 👌",
    price: "6,500 IQD",
    phase: "المرحلة الأولى",
    image: "/products/dental-cast.png",
    imageAlt:
      "صورة تجريبية: نموذج جبسي للفكين يُستخدم مؤقتاً لبطاقة مرآة ومسبار المرحلة الأولى",
    imageWidth: 787,
    imageHeight: 1024,
  },
  {
    id: "demo-phase-1-typodont-model",
    name: "Typodont — مودل تدريبي أساسي (تجريبي)",
    description:
      "مودل تدريبي للمرحلة الأولى 🎓💡 يساعدك تتعود على وضعية اليد والفم قبل الشغل المختبري الثقيل. هذا إدخال تجريبي — السعر والصورة للعرض فقط حتى يُستبدل بالمنتج النهائي.",
    price: "18,000 IQD",
    phase: "المرحلة الأولى",
    image: "/products/articulator.png",
    imageAlt:
      "صورة تجريبية: أرتيكيوليتور يُعرض مؤقتاً لبطاقة مودل Typodont المرحلة الأولى",
    imageWidth: 795,
    imageHeight: 1024,
  },
  {
    id: "demo-phase-3-endo-files",
    name: "Endodontic Files — ملفات قناة جذر (تجريبي)",
    description:
      "ملفات قناة للمرحلة الثالثة 🔬🦷 تدريب منظم على التنظيف والتحضير — وصف تجريبي بنفس أسلوب المحل. متوفرة للعرض في الكتالوج؛ تواصل واتساب للتأكد من التوفر الفعلي 📲",
    price: "9,500 IQD",
    phase: catalogPhaseThird,
    image: "/products/dental-torch-wax.png",
    imageAlt:
      "صورة تجريبية: أداة تورج تُستخدم مؤقتاً لبطاقة ملفات قناة المرحلة الثالثة",
    imageWidth: 775,
    imageHeight: 1024,
  },
  {
    id: "demo-phase-3-rubber-dam-kit",
    name: "Rubber Dam Kit — طقم عازل مطاطي (تجريبي)",
    description:
      "عازل مطاطي + إطار + مشابك 🛡️✨ أساسي لشغل المرحلة الثالثة بحقل جاف ونظيف. منتج تجريبي — المحتوى والسعر قريبان من المنتجات الحقيقية لاختبار التصفية والعرض في الصفحة.",
    price: "12,000 IQD",
    phase: catalogPhaseThird,
    image: "/products/rubber-bowl.png",
    imageAlt:
      "صورة تجريبية: وعاء خلط مطاطي يُعرض مؤقتاً لبطاقة طقم العازل المرحلة الثالثة",
    imageWidth: 801,
    imageHeight: 1024,
  },
  {
    id: "demo-phase-3-cavity-prep-burs",
    name: "Cavity Prep Burs — بارات تحضير تجويف (تجريبي)",
    description:
      "بارات تحضير للتجويف والحشوات 🔄💎 مناسبة لتدريبات المرحلة الثالثة — إدخال تجريبي مع وصف تفصيلي لاختبار «اقرأ المزيد» في البطاقة. جودة عرضية • تنوع أشكال • للتدريب العملي.",
    price: "7,500 IQD",
    phase: catalogPhaseThird,
    image: "/products/artificial-teeth-a2.png",
    imageAlt:
      "صورة تجريبية: علبة أسنان صناعية تُستخدم مؤقتاً لبطاقة بارات التجويف",
    imageWidth: 856,
    imageHeight: 1024,
  },
  {
    id: "demo-phase-3-student-package",
    name: "بكج المرحلة الثالثة — Stage 3 Package (تجريبي)",
    description:
      "💥🦷 بكج تجريبي للمرحلة الثالثة يجمع أساسيات العمل العملي:\n\n" +
      "1) عازل مطاطي • 2) ملفات قناة • 3) بارات تحضير • 4) مواد عزل\n" +
      "5) مرآة ومسبار • 6) قفازات وكمامات (عينة)\n\n" +
      "للعرض في الكتالوج فقط — اذكر «بكج المرحلة الثالثة تجريبي» بالواتساب عند الطلب الحقيقي.",
    price: "55,000 IQD",
    phase: catalogPhaseThird,
    image: "/products/phase-2-student-package.png",
    imageAlt:
      "صورة تجريبية: بكج أدوات مختبر يُعرض مؤقتاً لبطاقة بكج المرحلة الثالثة",
    imageWidth: 819,
    imageHeight: 1024,
    spotlightInPhase: catalogPhaseThird,
  },
  {
    id: "demo-phase-5-prosth-wax-kit",
    name: "Crown & Bridge Wax — شمع تاج وجسر (تجريبي)",
    description:
      "شمع تاج وجسر للمرحلة الخامسة 👑✨ تشكيل دقيق قبل الصب — منتج تجريبي لملء قسم العيادات/الخامسة في الفلتر. مرن • لون موحّد • مناسب للنمذجة الاحترافية.",
    price: "8,000 IQD",
    phase: "المرحلة الخامسة",
    image: "/products/dental-sheet-wax.png",
    imageAlt:
      "صورة تجريبية: رزمة شيت واكس لبطاقة شمع التاج والجسر المرحلة الخامسة",
    imageWidth: 804,
    imageHeight: 1024,
  },
  {
    id: "demo-phase-5-impression-trays",
    name: "Impression Trays — قوالب انطباع (تجريبي)",
    description:
      "قوالب انطباع بمقاسات متعددة 📐🦷 للمرحلة الخامسة وعيادات التعويضات — إدخال تجريبي مع صورة مؤقتة. خفيفة • قابلة للتعقيم • تساعدك تختار المقاس الصح من أول مرة.",
    price: "10,000 IQD",
    phase: "المرحلة الخامسة",
    image: "/products/phase-4-composite-package.png",
    imageAlt:
      "صورة تجريبية: بكج كومبوزت يُعرض مؤقتاً لبطاقة قوالب الانطباع",
    imageWidth: 452,
    imageHeight: 541,
  },
  {
    id: "demo-phase-5-clinic-lab-package",
    name: "بكج مختبر العيادة — Clinic Lab Package (تجريبي)",
    description:
      "✨ بكج تجريبي للمرحلة الخامسة / العيادات ✨\n\n" +
      "يشمل للعرض:\n" +
      "• شمع تاج وجسر • قوالب انطباع • أدوات تلميع\n" +
      "• مواد دسبوسل أساسية (عينة)\n\n" +
      "السعر والمحتوى للاختبار في الواجهة — تواصل واتساب للبكج الفعلي.",
    price: "62,000 IQD",
    phase: "المرحلة الخامسة",
    image: "/products/phase-clinic-full-disposable-package.png",
    imageAlt:
      "صورة تجريبية: تجميعة دسبوسل تُستخدم مؤقتاً لبطاقة بكج مختبر العيادة",
    imageWidth: 541,
    imageHeight: 596,
    spotlightInPhase: "المرحلة الخامسة",
  },
];


export function productsInPhase(phase: ProductPhase) {
  return products.filter((p) => p.phase === phase);
}

/** منتج واحد يُعرض كبكج بارز بعد شبكة المرحلة (أول تطابق لـ `spotlightInPhase`). */
export function spotlightProductForPhase(phase: ProductPhase): Product | undefined {
  return productsInPhase(phase).find((p) => p.spotlightInPhase === phase);
}

/** عناصر المرحلة باستثناء منتج الـ spotlight إن وُجد. */
export function phaseCatalogItemsExcludingSpotlight(phase: ProductPhase): Product[] {
  const spot = spotlightProductForPhase(phase);
  if (!spot) return productsInPhase(phase);
  return productsInPhase(phase).filter((p) => p.id !== spot.id);
}

/** يقرأ `?phase=` من الرابط (قيم آمنة للمشاركة). */
export function catalogFilterFromPhaseQuery(
  value: string | null | undefined,
): CatalogFilter {
  if (value == null || value === "") return "الكل";
  const v = String(value).trim().toLowerCase();
  const map: Record<string, CatalogFilter> = {
    "1": "المرحلة الأولى",
    "2": "المرحلة الثانية",
    "3": "المرحلة الثالثة",
    "4": "المرحلة الرابعة",
    "5": "المرحلة الخامسة",
    clinic: "مرحلة العيادات",
    عيادات: "مرحلة العيادات",
  };
  return map[v] ?? "الكل";
}

/** قيمة `phase` للرابط؛ `null` يعني إزالة المعامل (عرض الكل). */
export function phaseQueryValue(filter: CatalogFilter): string | null {
  if (filter === "الكل") return null;
  if (filter === "مرحلة العيادات") return "clinic";
  const idx = phaseOrder.indexOf(filter as ProductPhase);
  return idx >= 0 ? String(idx + 1) : null;
}

/** تسمية الشارة على بطاقة المنتج — توحيد الرابعة والخامسة تحت فئة العيادات */
export function productPhaseBadgeLabel(phase: ProductPhase): string {
  if (phase === "المرحلة الرابعة" || phase === "المرحلة الخامسة") {
    return clinicPhaseDisplayTitle;
  }
  return phase;
}

/** تسمية مختصرة للشارات على الشاشات الضيقة (الهاتف). */
export function productPhaseBadgeLabelShort(phase: ProductPhase): string {
  if (phase === "المرحلة الرابعة" || phase === "المرحلة الخامسة") {
    return "مرحلة العيادات";
  }
  const idx = phaseOrder.indexOf(phase);
  return idx >= 0 ? `المرحلة ${idx + 1}` : phase;
}

export function productsInClinicPhases() {
  return [
    ...productsInPhase("المرحلة الرابعة"),
    ...productsInPhase("المرحلة الخامسة"),
  ];
}

/** بكج عيادات: أول منتج في الرابعة أو الخامسة له `spotlightInPhase === phase`. */
export function spotlightClinicPackage(): Product | undefined {
  const inFourth = productsInPhase("المرحلة الرابعة").find(
    (p) => p.spotlightInPhase === p.phase,
  );
  if (inFourth) return inFourth;
  return productsInPhase("المرحلة الخامسة").find(
    (p) => p.spotlightInPhase === p.phase,
  );
}

/** المرحلة الرابعة في كتالوج العيادات (بدون بطاقة البكج إن وُجدت في الرابعة). */
export function clinicCatalogPhase4Items(): Product[] {
  const spot = spotlightClinicPackage();
  const all = productsInPhase("المرحلة الرابعة");
  if (spot?.phase === "المرحلة الرابعة")
    return all.filter((p) => p.id !== spot.id);
  return all;
}

/** المرحلة الخامسة في كتالوج العيادات (بدون بطاقة البكج إن وُجدت في الخامسة). */
export function clinicCatalogPhase5Items(): Product[] {
  const spot = spotlightClinicPackage();
  const all = productsInPhase("المرحلة الخامسة");
  if (spot?.phase === "المرحلة الخامسة")
    return all.filter((p) => p.id !== spot.id);
  return all;
}

/** بكج أو حزمة مرحلة (ليس منتجاً مفرداً في عرض الرئيسية). */
export function isProductPackage(product: Product): boolean {
  return (
    product.spotlightInPhase != null ||
    /بكج|package/i.test(product.name) ||
    product.id.includes("package")
  );
}

/** تسمية شريط البكج البارز على البطاقة. */
export function packageSpotlightBannerLabel(product: Product): string {
  if (
    product.phase === "المرحلة الرابعة" ||
    product.phase === "المرحلة الخامسة"
  ) {
    return "بكج مرحلة العيادات";
  }
  const phaseNum = phaseOrder.indexOf(product.phase) + 1;
  return phaseNum > 0 ? `بكج المرحلة ${phaseNum}` : "بكج مرحلة";
}

const homeFeaturedPackageIds: readonly string[] = [
  "phase-2-student-package",
  "phase-clinic-full-disposable-package",
];

/** منتجات مفردة للصفحة الرئيسية — توزيع على المراحل دون البكجات. */
export function getHomePageSingleProducts(limit = 12): Product[] {
  const singles = products.filter((p) => !isProductPackage(p));
  const byPhase = phaseOrder.map((phase) =>
    singles.filter((p) => p.phase === phase),
  );
  const picked: Product[] = [];
  const seen = new Set<string>();
  let round = 0;

  while (picked.length < limit) {
    let added = false;
    for (const group of byPhase) {
      const item = group[round];
      if (item && !seen.has(item.id)) {
        picked.push(item);
        seen.add(item.id);
        added = true;
        if (picked.length >= limit) break;
      }
    }
    if (!added) break;
    round++;
  }

  return picked;
}

/** بكجات الصفحة الرئيسية: بكجان بارزان ثم بقية البكجات مرتبة حسب المرحلة. */
export function getHomePagePackages(): {
  featured: Product[];
  more: Product[];
} {
  const all = products.filter(isProductPackage);
  const featured = homeFeaturedPackageIds
    .map((id) => all.find((p) => p.id === id))
    .filter((p): p is Product => p != null);
  const featuredSet = new Set(featured.map((p) => p.id));
  const more = all
    .filter((p) => !featuredSet.has(p.id))
    .sort(
      (a, b) =>
        phaseOrder.indexOf(a.phase) - phaseOrder.indexOf(b.phase) ||
        a.name.localeCompare(b.name, "ar"),
    );
  return { featured, more };
}

/** @deprecated استخدم `getHomePageSingleProducts` و`getHomePagePackages` */
export function getFeaturedProducts(count = 6) {
  return getHomePageSingleProducts(count);
}
