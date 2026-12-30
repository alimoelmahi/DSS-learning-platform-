import type { CourseModule, Language, Section } from './content'
import { totCourseSections, type TotBlock } from './totCourseContent'

const sourceText = (index: number, language: Language, type: 'paragraph' | 'bullet' = 'paragraph') => {
  const block = totCourseSections[index].blocks.find(candidate => candidate.type === type)
  return block && 'text' in block ? block.text[language] : totCourseSections[index].title[language]
}

const sectionIds: Record<number, string> = {
  9: 'orientation-exercise',
  19: 'community-exercise',
  27: 'targeting-exercise',
  40: 'risk-exercise',
  51: 'mcda-exercise',
}

const dssTargets = {
  platform: 'landing',
  community: 'community',
  targeting: 'targeting',
  risk: 'risk',
  mcda: 'mcda',
} as const

type ModuleKey = keyof typeof dssTargets
type ModuleConfig = {
  id: string
  number: string
  minutes: number
  sourceIndex: number
  sectionStart: number
  sectionEnd: number
  descriptionIndex: number
  outcomesIndex: number
  required: Record<Language, string>
  dss?: ModuleKey
  sectionPrefix: string
}

const bodyText = (blocks: TotBlock[], language: Language) => blocks.flatMap(block => {
  if (block.type === 'image') return []
  if (block.type === 'table') return block.rows[language].flat()
  return [block.text[language]]
})

const courseOverviewBlocks: TotBlock[] = [
  { type: 'paragraph', text: {
    en: 'Course structure: the workshop contains seven learning modules across two connected tracks: six LRIP-DSS units (pre-course background, platform orientation, community baseline, spatial targeting, hazard and risk, and MCDA) plus one EQUANOMICS gender-responsive budgeting unit. The platform contains four geospatial applications, 93 baseline communities and seven spatial-targeting layer groups.',
    ar: 'هيكل الدورة: تتضمن الورشة سبع وحدات تعلّم ضمن مسارين مترابطين: ست وحدات لـ LRIP-DSS (معلومات تمهيدية، وتوجيه للمنصة، وخط أساس مجتمعي، واستهداف مكاني، ومخاطر وأخطار، وتحليل القرار متعدد المعايير) إضافة إلى وحدة EQUANOMICS للموازنة المراعية للنوع الاجتماعي. وتضم المنصة أربعة تطبيقات جغرافية مكانية، و93 مجتمعاً في خط الأساس، وسبع مجموعات طبقات للاستهداف المكاني.',
  } },
  { type: 'paragraph', text: {
    en: 'Adapted Concept Note agenda: three workshop days, 22–24 December 2026. Day 1 opens with 20 minutes for opening remarks and 40 minutes for an introduction to DSS. Each day includes a 15-minute break and a 45-minute break; Day 3 closes with 20 minutes for closing remarks.',
    ar: 'جدول مكيف من المذكرة المفاهيمية: ثلاثة أيام عمل في 22–24 ديسمبر 2026. يبدأ اليوم الأول بـ20 دقيقة للكلمات الافتتاحية و40 دقيقة لمقدمة إلى نظام دعم القرار. ويشمل كل يوم استراحة لمدة 15 دقيقة واستراحة لمدة 45 دقيقة، ويختتم اليوم الثالث بـ20 دقيقة للكلمات الختامية.',
  } },
  { type: 'table', rows: {
    en: [
      ['Day 1 · 22 Dec', 'Time', 'Session'],
      ['Opening remarks', '09:00–09:20', 'Session 1 · Welcome remarks [PPT]'],
      ['Introduction to DSS', '09:20–10:00', 'Session 2 · Introduction to LRIP-DSS, ABD context and platform orientation [PPT]'],
      ['Break', '10:00–10:15', '15-minute break'],
      ['Gender-responsive budgeting', '10:15–10:45', 'Session 3 · Introduction to Gender-Responsive Budgeting (GRB) [PPT]'],
      ['Break', '10:45–11:30', '45-minute break'],
      ['Module 1', '11:30–12:15', 'Session 4 · Working with the Community Baseline Information System [LAB]'],
      ['Module 1 continued', '12:15–13:00', 'Session 5 · Working with the Community Baseline Information System [LAB]'],
    ],
    ar: [
      ['اليوم الأول · 22 ديسمبر', 'الوقت', 'الجلسة'],
      ['الكلمات الافتتاحية', '09:00–09:20', 'الجلسة 1 · كلمات ترحيبية [عرض]'],
      ['مقدمة إلى نظام دعم القرار', '09:20–10:00', 'الجلسة 2 · مقدمة إلى LRIP-DSS وسياق التنمية القائمة على المناطق والتوجيه للمنصة [عرض]'],
      ['استراحة', '10:00–10:15', 'استراحة لمدة 15 دقيقة'],
      ['الموازنة المراعية للنوع الاجتماعي', '10:15–10:45', 'الجلسة 3 · مقدمة إلى الموازنة المراعية للنوع الاجتماعي (GRB) [عرض]'],
      ['استراحة', '10:45–11:30', 'استراحة لمدة 45 دقيقة'],
      ['الوحدة 1', '11:30–12:15', 'الجلسة 4 · العمل باستخدام نظام معلومات خط الأساس المجتمعي [مختبر عملي]'],
      ['متابعة الوحدة 1', '12:15–13:00', 'الجلسة 5 · العمل باستخدام نظام معلومات خط الأساس المجتمعي [مختبر عملي]'],
    ],
  } },
  { type: 'table', rows: {
    en: [
      ['Day 2 · 23 Dec', 'Time', 'Session'],
      ['Module 2', '09:00–10:00', 'Session 1 · Introduction to Spatial Area Targeting [LAB]'],
      ['Break', '10:00–10:15', '15-minute break'],
      ['Module 2 continued', '10:15–10:45', 'Session 2 · Working with the Spatial Area Targeting Tool [LAB]'],
      ['Break', '10:45–11:30', '45-minute break'],
      ['Module 3', '11:30–12:15', 'Session 3 · Understanding and Working with Risk / Service-Gap Hotspot Analysis [LAB]'],
      ['Module 3 continued', '12:15–13:00', 'Session 4 · Understanding and Working with Risk / Service-Gap Hotspot Analysis [LAB]'],
    ],
    ar: [
      ['اليوم الثاني · 23 ديسمبر', 'الوقت', 'الجلسة'],
      ['الوحدة 2', '09:00–10:00', 'الجلسة 1 · مقدمة إلى الاستهداف المكاني للمناطق [مختبر عملي]'],
      ['استراحة', '10:00–10:15', 'استراحة لمدة 15 دقيقة'],
      ['متابعة الوحدة 2', '10:15–10:45', 'الجلسة 2 · العمل باستخدام أداة الاستهداف المكاني للمناطق [مختبر عملي]'],
      ['استراحة', '10:45–11:30', 'استراحة لمدة 45 دقيقة'],
      ['الوحدة 3', '11:30–12:15', 'الجلسة 3 · فهم وتحليل بؤر المخاطر وفجوات الخدمات والعمل بها [مختبر عملي]'],
      ['متابعة الوحدة 3', '12:15–13:00', 'الجلسة 4 · فهم وتحليل بؤر المخاطر وفجوات الخدمات والعمل بها [مختبر عملي]'],
    ],
  } },
  { type: 'table', rows: {
    en: [
      ['Day 3 · 24 Dec', 'Time', 'Session'],
      ['Module 4', '09:00–10:00', 'Session 1 · Understanding and Working with Multiple Criteria Decision Analysis (MCDA) [LAB]'],
      ['Break', '10:00–10:15', '15-minute break'],
      ['Module 4 continued', '10:15–10:45', 'Session 2 · Understanding and Working with MCDA, continued [LAB]'],
      ['Break', '10:45–11:30', '45-minute break'],
      ['GRB applied case', '11:30–12:40', 'Session 3 · Sudan Gender-Responsive Budgeting training case [Group workshop]'],
      ['Closing remarks', '12:40–13:00', '20-minute closing remarks'],
    ],
    ar: [
      ['اليوم الثالث · 24 ديسمبر', 'الوقت', 'الجلسة'],
      ['الوحدة 4', '09:00–10:00', 'الجلسة 1 · فهم تحليل القرار متعدد المعايير (MCDA) والعمل به [مختبر عملي]'],
      ['استراحة', '10:00–10:15', 'استراحة لمدة 15 دقيقة'],
      ['متابعة الوحدة 4', '10:15–10:45', 'الجلسة 2 · متابعة فهم العمل باستخدام MCDA [مختبر عملي]'],
      ['استراحة', '10:45–11:30', 'استراحة لمدة 45 دقيقة'],
      ['حالة تطبيقية للموازنة المراعية', '11:30–12:40', 'الجلسة 3 · الحالة التدريبية للموازنة المراعية للنوع الاجتماعي في السودان [ورشة جماعية]'],
      ['الكلمات الختامية', '12:40–13:00', 'الكلمات الختامية لمدة 20 دقيقة'],
    ],
  } },
  { type: 'paragraph', text: {
    en: 'Participants: national, state and locality officials, planners, sector specialists and partner practitioners. Delivery combines short explanations, live DSS demonstrations, guided exercises, group decisions and participant reflection. The course is designed as Training of Trainers, so participants should also be able to explain the workflow and mentor others after the workshop.',
    ar: 'المشاركون: مسؤولون على المستوى الوطني ومستوى الولايات والمحليات، ومخططون، ومتخصصون قطاعيون، وممارسون من الشركاء. يجمع التنفيذ بين شروح موجزة، وعروض حية لنظام دعم القرار، وتمارين موجهة، وقرارات جماعية، وتأملات المشاركين. وصُممت الدورة كتدريب للمدربين، بحيث يتمكن المشاركون أيضاً من شرح سير العمل وتوجيه الآخرين بعد الورشة.',
  } },
  { type: 'paragraph', text: {
    en: 'Demo DSS access (provided for this workshop, not independently verified from the source manual): Username — demo · Password — kassala-demo. Use these only for the applications marked “Credential required”; the landing page and the Hazard/Risk and MCDA tools are open-access.',
    ar: 'بيانات دخول تجريبية لنظام دعم القرار (مقدَّمة لهذه الورشة، ولم يتم التحقق منها بشكل مستقل من الدليل المصدري): اسم المستخدم — demo · كلمة المرور — kassala-demo. تُستخدم فقط للتطبيقات المعلّمة بـ"يتطلب بيانات دخول"؛ أما الصفحة الرئيسية وأداتا الأخطار/المخاطر وMCDA فهي مفتوحة الوصول.',
  } },
]

const abdIntroSections: Section[] = [
  {
    id: 'gis-beginner-what-is-gis',
    eyebrow: { en: 'Section 00 · GIS for beginners', ar: 'القسم 00 · نظم المعلومات الجغرافية للمبتدئين' },
    title: { en: 'What Is GIS?', ar: 'ما هو نظام المعلومات الجغرافية؟' },
    body: {
      en: [
        'GIS means Geographic Information System. A simple way to understand it is: a map connected to information tables.',
        'The map answers “where?” and the connected data answer “what, how many, what condition and when?” GIS helps us put different kinds of location-based evidence on the same view.',
        'You do not need to be a map specialist to begin. In this course, the first skill is to read a map, ask a clear planning question and check the evidence behind the pattern.',
      ],
      ar: [
        'يقصد بـ GIS نظام المعلومات الجغرافية. ويمكن فهمه ببساطة بوصفه خريطةً مرتبطة بجداول من المعلومات.',
        'توضح الخريطة أين تقع الظاهرة، بينما توضح البيانات المرتبطة بها ماهيتها وعددها وحالتها وتاريخها. يسمح GIS بعرض أدلة مكانية مختلفة معاً في واجهة واحدة.',
        'لا تحتاج إلى أن تكون متخصصاً في الخرائط لتبدأ. تتمثل المهارة الأولى في هذه الدورة في قراءة الخريطة، وطرح سؤال تخطيطي واضح، والتحقق من الأدلة التي تقف خلف النمط.',
      ],
    },
    points: {
      en: ['Map: where things are', 'Table: what the features mean', 'Layers: different evidence shown together', 'Question: what planning issue are we trying to understand?'],
      ar: ['الخريطة: أين تقع الأشياء', 'الجدول: ماذا تعني الظواهر', 'الطبقات: عرض أدلة مختلفة معاً', 'السؤال: ما القضية التخطيطية التي نحاول فهمها؟'],
    },
  },
  {
    id: 'gis-beginner-data-forms',
    eyebrow: { en: 'Section 00 · GIS building blocks', ar: 'القسم 00 · اللبنات الأساسية لنظم المعلومات الجغرافية' },
    title: { en: 'How GIS Represents Information', ar: 'كيف تمثل نظم المعلومات الجغرافية المعلومات؟' },
    body: {
      en: [
        'GIS uses four familiar forms. Points mark specific locations, lines follow routes, areas show boundaries, and grids or images describe a value across a surface.',
        'Each feature also has attributes: a health facility point may include its name, sector, status and capacity; a community point may be linked to population and service information.',
      ],
      ar: [
        'تمثل نظم المعلومات الجغرافية المعلومات بأربعة أشكال مألوفة: نقطة لموقع محدد، وخط لمسار، ومساحة لحدود منطقة، وشبكة أو صورة لقيمة ممتدة على سطح.',
        'لكل ظاهرة أيضاً بيانات وصفية. فقد تتضمن نقطة المرفق الصحي اسم المرفق وقطاعه وحالته وسعته، بينما قد ترتبط نقطة المجتمع بالسكان ومعلومات الخدمات.',
      ],
    },
    matrix: {
      columns: { en: ['GIS form', 'Kassala example', 'Useful question'], ar: ['الشكل في GIS', 'مثال من كسلا', 'سؤال مفيد'] },
      rows: {
        en: [
          ['Point', 'Community, school, clinic or water point', 'Where is it, and what is recorded there?'],
          ['Line', 'Road or route', 'How can people move between locations?'],
          ['Area', 'Locality or administrative boundary', 'Which places fall inside the planning area?'],
          ['Grid / image', 'Flood susceptibility or population surface', 'Which locations fall in higher or lower classes?'],
        ],
        ar: [
          ['نقطة', 'مجتمع أو مدرسة أو عيادة أو نقطة مياه', 'أين تقع، وما المعلومات المسجلة عنها؟'],
          ['خط', 'طريق أو مسار', 'كيف يمكن للناس التنقل بين المواقع؟'],
          ['مساحة', 'محلية أو حد إداري', 'أي الأماكن تقع داخل منطقة التخطيط؟'],
          ['شبكة / صورة', 'قابلية الفيضانات أو سطح سكاني', 'أي المواقع تقع في فئات أعلى أو أقل؟'],
        ],
      },
    },
  },
  {
    id: 'gis-beginner-kassala-map',
    eyebrow: { en: 'Section 00 · Kassala demo', ar: 'القسم 00 · مثال كسلا' },
    title: { en: 'How GIS Organises the Kassala Case', ar: 'كيف تنظم نظم المعلومات الجغرافية حالة كسلا؟' },
    body: {
      en: [
        'The Kassala platform starts from a shared reference: 93 baseline communities in Reifi Kassala. Each community can be read through demographic and sector information, then compared with mapped service and risk evidence.',
        'The tools connect four planning questions: who lives where, which services exist, which places are difficult to reach, and where risks or vulnerabilities overlap with those conditions.',
      ],
      ar: [
        'تنطلق منصة كسلا من مرجع مشترك يضم 93 مجتمعاً في خط الأساس بمحلية ريفي كسلا. يمكن قراءة كل مجتمع من خلال المعلومات الديموغرافية والقطاعية، ثم مقارنته بأدلة الخدمات والمخاطر المرسومة مكانياً.',
        'وتربط الأدوات أربعة أسئلة تخطيطية: من يعيش وأين؟ ما الخدمات المتاحة؟ أين يصعب الوصول إلى الخدمات؟ وأين تتداخل المخاطر أو أوجه الضعف مع هذه الظروف؟',
      ],
    },
    points: {
      en: ['Community Baseline: who and what is there?', 'Spatial Targeting: where are services hard to reach?', 'Risk Hotspot: where do hazard and vulnerability overlap?', 'MCDA: which intervention options compare best?'],
      ar: ['خط الأساس المجتمعي: من يوجد وما الموجود؟', 'الاستهداف المكاني: أين يصعب الوصول إلى الخدمات؟', 'بؤر المخاطر: أين تتداخل الأخطار والضعف؟', 'MCDA: أي خيارات التدخل أفضل عند المقارنة؟'],
    },
    visual: {
      file: 'gis-intro-media/slide-10-demand-supply-gap.png',
      files: { en: 'gis-intro-media/slide-10-demand-supply-gap.png' },
      alt: {
        en: 'Original English training diagram showing demand points, a service-access catchment, and settlements outside the one-hour reach.',
        ar: 'المخطط العربي المكافئ يوضح طبقة الطلب ونطاق الوصول وفجوة الخدمة.',
      },
      caption: {
        en: 'Original training visual: map demand, add service supply, then read the remaining service-access gap.',
        ar: 'نسخة عربية مكافئة: عرض الطلب، ثم العرض الخدمي، ثم قراءة فجوة الوصول المتبقية.',
      },
    },
  },
  {
    id: 'gis-beginner-service-gap',
    eyebrow: { en: 'Section 00 · Guided Kassala example', ar: 'القسم 00 · مثال موجه من كسلا' },
    title: { en: 'Beginner Case: Find a Possible Service Gap', ar: 'حالة للمبتدئين: اكتشاف فجوة خدمة محتملة' },
    body: {
      en: [
        'Use the live Kassala application for the actual observations. The course page defines the workflow but does not invent a community name, population or travel time.',
        'A possible service gap appears when a location has demand but lies outside the accessible area of a functioning service. That map result is a question for verification, not a final project decision.',
      ],
      ar: [
        'استخدم تطبيق كسلا الحي لاستخلاص الملاحظات الفعلية. يوضح هذا القسم خطوات العمل، ولا يختلق أسماء مجتمعات أو أعداد سكان أو أزمنة وصول.',
        'تظهر فجوة خدمة محتملة عندما يوجد طلب في موقع يقع خارج منطقة الوصول إلى خدمة عاملة. وما يعرضه البرنامج يمثل حاجة للتحقق الميداني، ولا يمثل قراراً نهائياً لتنفيذ مشروع.',
      ],
    },
    steps: {
      en: [
        'Open a community profile and note the relevant population or need.',
        'Turn on the matching functioning service and accessibility layers.',
        'Compare the community location with the reachable service area.',
        'Record the live layer values, dates and definitions shown by the tool.',
        'State one possible interpretation, one limitation and one field-verification action.'],
      ar: [
        'افتح ملف مجتمع وسجل السكان أو الحاجة ذات الصلة.',
        'فعّل طبقة الخدمة العاملة وطبقة إمكانية الوصول المطابقتين.',
        'قارن موقع المجتمع مع نطاق الوصول إلى الخدمة.',
        'سجل قيم الطبقات الحية وتواريخها وتعريفاتها كما يعرضها النظام.',
        'اذكر تفسيراً محتملاً وقيداً واحداً وإجراء تحقق ميداني واحداً.'],
    },
    visual: {
      file: 'gis-intro-media/slide-20-service-gap-hotspot.png',
      files: { en: 'gis-intro-media/slide-20-service-gap-hotspot.png' },
      alt: {
        en: 'Original English training screenshot of the Kassala Service Gap Hotspot combining demand and supply into a bivariate map.',
        ar: 'المخطط العربي المكافئ يوضح دمج الطلب والعرض ضمن خطوات قراءة فجوة الخدمة.',
      },
      caption: {
        en: 'Original training screenshot: the Service Gap Hotspot combines demand and supply layers. Confirm live labels and definitions in the application.',
        ar: 'نسخة عربية مكافئة: دمج طبقتي الطلب والعرض مع التأكيد على القيم والتعريفات الحية في التطبيق.',
      },
    },
    dss: 'community',
  },
  {
    id: 'gis-beginner-to-decision',
    eyebrow: { en: 'Section 00 · From map to decision', ar: 'القسم 00 · من الخريطة إلى القرار' },
    title: { en: 'How GIS Supports a Planning Decision', ar: 'كيف تدعم نظم المعلومات الجغرافية قرار التخطيط؟' },
    body: {
      en: [
        'GIS supports decisions by making evidence visible and comparable. It helps screen conditions, define the geographic scope, compare options and later monitor whether conditions change.',
        'GIS does not replace local knowledge, consultation, site visits, legal checks or professional judgement. A responsible result always includes the source, date, assumption and limitation behind the map.',
      ],
      ar: [
        'تدعم GIS القرارات بجعل الأدلة مرئية وقابلة للمقارنة. فهي تساعد على فحص الظروف، وتحديد النطاق الجغرافي، ومقارنة الخيارات، ثم متابعة تغير الظروف لاحقاً.',
        'لا تستبدل GIS المعرفة المحلية أو المشاورات أو الزيارات الميدانية أو التحقق القانوني أو الحكم المهني. وتضم النتيجة المسؤولة دائماً المصدر والتاريخ والافتراض والقيد المرتبط بالخريطة.',
      ],
    },
    matrix: {
      columns: { en: ['Planning step', 'Beginner question', 'What GIS contributes'], ar: ['خطوة التخطيط', 'سؤال المبتدئ', 'مساهمة نظم المعلومات الجغرافية'] },
      rows: {
        en: [
          ['Assess', 'What is happening, and where?', 'A shared view of communities, services, access and hazards.'],
          ['Prioritize', 'Which locations deserve closer comparison?', 'Visible patterns and traceable layer selections.'],
          ['Decide', 'Which option should be considered, and why?', 'Comparable scenarios and explicit assumptions.'],
          ['Verify and monitor', 'What must be checked, and has the condition changed?', 'A repeatable evidence base for field verification and review.'],
        ],
        ar: [
          ['التقييم', 'ماذا يحدث، وأين؟', 'عرض مشترك للمجتمعات والخدمات والوصول والمخاطر.'],
          ['الترتيب', 'أي المواقع تستحق مقارنة أدق؟', 'أنماط مرئية واختيارات طبقات قابلة للتتبع.'],
          ['القرار', 'أي خيار ينبغي النظر فيه، ولماذا؟', 'سيناريوهات قابلة للمقارنة وافتراضات صريحة.'],
          ['التحقق والمتابعة', 'ما الذي يجب التحقق منه، وهل تغير الوضع؟', 'قاعدة أدلة قابلة للتكرار للتحقق الميداني والمراجعة.'],
        ],
      },
    },
  },
  {
    id: 'abd-potential',
    eyebrow: { en: 'Part Two · Potential benefits', ar: 'الجزء الثاني · الفوائد المحتملة' },
    title: { en: 'What Is the Potential?', ar: 'ما الإمكانات المتاحة؟' },
    body: {
      en: ['A shared geographic frame can make planning and resource allocation more focused, coordinated and defensible.'],
      ar: ['يمكن للإطار الجغرافي المشترك أن يجعل التخطيط وتخصيص الموارد أكثر تركيزاً وتنسيقاً وقابلية للدفاع.'],
    },
    points: {
      en: [
        'Focused, efficient allocation: clear geographic scope enables focused effort and resource allocation.',
        'Lower transaction costs: coordination and joint initiatives reduce the cost of working separately.',
        'Less duplication: working together reduces gaps, underserved needs and duplicated effort.',
        'Territorial budget visibility: local revenues and expenditure can be compared across neighbouring areas.',
        'Defensible allocations: criteria and weights are recorded and can be re-run when priorities change.',
        'Measurable follow-through: the evidence base that justified an allocation also evaluates whether it worked.',
      ],
      ar: [
        'تخصيص مركز وفعال: يتيح النطاق الجغرافي الواضح تركيز الجهود والموارد.',
        'خفض تكاليف المعاملات: يقلل التنسيق والمبادرات المشتركة كلفة العمل المنفصل.',
        'تقليل الازدواج: يخفض العمل المشترك الفجوات والاحتياجات غير المخدومة والجهد المكرر.',
        'وضوح الموازنة الإقليمية: يمكن مقارنة الإيرادات والإنفاق المحلي عبر المناطق المتجاورة.',
        'تخصيصات قابلة للدفاع: تسجل المعايير والأوزان ويمكن إعادة تشغيلها عند تغير الأولويات.',
        'متابعة قابلة للقياس: تقيم قاعدة الأدلة نفسها التي بررت التخصيص ما إذا كان قد حقق أثره.',
      ],
    },
  },
]

const gisIntroSections: Section[] = [
  {
    id: 'gis-introduction',
    eyebrow: { en: 'Part Three · UNDP–UNOSAT LRIP-DSS', ar: 'الجزء الثالث · LRIP-DSS من UNDP–UNOSAT' },
    title: { en: 'Role of GIS in Area-Based Development', ar: 'دور نظم المعلومات الجغرافية في التنمية القائمة على المناطق' },
    body: {
      en: ['Part Three introduces the role of Geographic Information Systems (GIS) in area-based development.'],
      ar: ['يقدم الجزء الثالث دور نظم المعلومات الجغرافية في التنمية القائمة على المناطق.'],
    },
  },
  {
    id: 'gis-data-and-layers',
    eyebrow: { en: 'Role of GIS · Development planning', ar: 'دور GIS · التخطيط التنموي' },
    title: { en: 'Development Planning and Location!', ar: 'التخطيط التنموي والموقع!' },
    body: {
      en: ['Location changes what planners can see. The same development decision looks different when hazard information is added to the map.'],
      ar: ['يغير الموقع ما يستطيع المخطط رؤيته. يبدو قرار التنمية نفسه مختلفاً عند إضافة معلومات الخطر إلى الخريطة.'],
    },
    points: {
      en: ['Plan without a flood-susceptibility map', 'Plan with a flood-susceptibility map'],
      ar: ['التخطيط دون خريطة لقابلية الفيضانات', 'التخطيط مع خريطة لقابلية الفيضانات'],
    },
  },
  {
    id: 'gis-map-reading',
    eyebrow: { en: 'Role of GIS · Demand and supply', ar: 'دور GIS · الطلب والعرض' },
    title: { en: 'Where Is the Need? How Far Do Services Reach?', ar: 'أين توجد الحاجة؟ وإلى أي مدى تصل الخدمات؟' },
    body: {
      en: ['Where are the people who need the service, and how far does the service reach them? The second question can only be answered on a map.'],
      ar: ['أين يعيش الأشخاص المحتاجون إلى الخدمة، وإلى أي مدى تصل الخدمة إليهم؟ لا يمكن الإجابة على السؤال الثاني إلا من خلال الخريطة.'],
    },
    points: {
      en: ['Demand: where people live, and how many of them there are.', 'Supply: how far a person can travel to the nearest facility in an hour, following real roads.', 'The gap: the settlements left outside. This is the list a planner needs.'],
      ar: ['الطلب: أين يعيش الناس وكم عددهم.', 'العرض: إلى أي مدى يستطيع الشخص السفر للوصول إلى أقرب مرفق خلال ساعة عبر الطرق الفعلية.', 'الفجوة: المستوطنات المتبقية خارج نطاق الخدمة. هذه هي القائمة التي يحتاجها المخطط.'],
    },
  },
  {
    id: 'gis-beginner-walkthrough',
    eyebrow: { en: 'Role of GIS · Multiple needs', ar: 'دور GIS · الاحتياجات المتعددة' },
    title: { en: 'What If There Is More Than One Need?', ar: 'ماذا لو وُجد أكثر من احتياج؟' },
    body: {
      en: [
        'A settlement out of reach of a clinic is usually out of reach of a market and a school as well. Each service draws its own catchment, and the catchments do not line up.',
        'GIS lets planners compare several service-access patterns on the same geographic area instead of treating each sector need as an unrelated problem.',
      ],
      ar: [
        'عادةً ما تكون المستوطنة الواقعة خارج نطاق الوصول إلى عيادة خارج نطاق الوصول إلى السوق والمدرسة أيضاً. ويرسم كل قطاع نطاق وصول مختلفاً، ولا تتطابق هذه النطاقات.',
        'يتيح GIS للمخططين مقارنة أنماط وصول لعدة خدمات في المنطقة الجغرافية نفسها بدلاً من معالجة احتياج كل قطاع كمشكلة منفصلة لا ترتبط بغيرها.',
      ],
    },
    points: {
      en: ['Clinic catchment', 'Market catchment', 'School catchment', 'Combined view of connected needs'],
      ar: ['نطاق الوصول إلى العيادة', 'نطاق الوصول إلى السوق', 'نطاق الوصول إلى المدرسة', 'عرض مشترك للاحتياجات المترابطة'],
    },
  },
  {
    id: 'gis-role-in-abd',
    eyebrow: { en: 'GIS and area-based development', ar: 'نظم المعلومات الجغرافية والتنمية القائمة على المناطق' },
    title: { en: 'Where Geospatial Information Changes the Work', ar: 'المجالات التي تغير فيها المعلومات الجغرافية المكانية العمل' },
    body: {
      en: [
        'Leverage digital tools to confirm or challenge biases that may arise from the experience and knowledge of staff or local actors. This reduces the risk of perpetuating detrimental patterns and employs digital tools such as GIS.',
        'GIS changes the work across the full planning cycle: from understanding the context, to comparing a portfolio of options, to monitoring and adjustment after implementation.',
      ],
      ar: [
        'استخدم الأدوات الرقمية لتأكيد أو تحدي التحيزات التي قد تنشأ من خبرة ومعرفة الموظفين أو الجهات المحلية. ويساعد ذلك على تقليل خطر استمرار الأنماط الضارة، ويستخدم أدوات رقمية مثل نظم المعلومات الجغرافية.',
        'يغير GIS العمل عبر دورة التخطيط كاملة: من فهم السياق، إلى مقارنة حافظة من الخيارات، ثم المتابعة والتعديل بعد التنفيذ.',
      ],
    },
    matrix: {
      columns: { en: ['Stage', 'Action', 'GIS contribution'], ar: ['المرحلة', 'الإجراء', 'مساهمة GIS'] },
      rows: {
        en: [
          ['Assess · Understand the context', 'Use a detailed map to identify borders, ecosystems, resources, stakeholder locations, infrastructure and connectivity. Incorporate multiple layers of available data.', 'Hotspot screening across hazard, displacement, vulnerability and service-access layers.'],
          ['Design · Choose and bundle', 'Define the geographical scope and design the portfolio, testing assumptions against the evidence base.', 'Multi-criteria analysis and the area-targeting tool: criteria and weights are explicit, and scenarios are comparable.'],
          ['Implement · Track and adjust', 'Set up a monitoring system for continuous assessment of progress and identification of areas needing adjustment.', 'The same layers are re-run: the baseline that justified the spend also evaluates it.'],
        ],
        ar: [
          ['التقييم · فهم السياق', 'استخدام خريطة تفصيلية للمنطقة لتحديد الحدود والنظم البيئية والموارد ومواقع الجهات المعنية والبنية التحتية والاتصال. ودمج طبقات متعددة من البيانات المتاحة.', 'فحص البؤر عبر طبقات الخطر والنزوح والضعف والوصول إلى الخدمات.'],
          ['التصميم · الاختيار والتجميع', 'تحديد النطاق الجغرافي وتصميم الحافظة، مع اختبار الافتراضات مقابل قاعدة الأدلة.', 'تحليل القرار متعدد المعايير وأداة الاستهداف المكاني: تكون المعايير والأوزان واضحة وتصبح السيناريوهات قابلة للمقارنة.'],
          ['التنفيذ · المتابعة والتعديل', 'إنشاء نظام متابعة يتيح التقييم المستمر للتقدم وتحديد المجالات التي تحتاج إلى تعديل.', 'إعادة تشغيل الطبقات نفسها: خط الأساس الذي برر الإنفاق يُستخدم أيضاً لتقييمه.'],
        ],
      },
    },
    dss: 'landing',
  },
]

const courseGoalBlocks: TotBlock[] = [
  { type: 'paragraph', text: {
    en: 'For context on the fundamentals of the Decision Support System (DSS), the primary focus is to introduce an Area-Based Planning and Budgeting Tool that UNDP has not previously developed in this form. The overall objective is to institutionalise evidence-based, multisectoral and participatory planning and budgeting at state and locality levels.',
    ar: 'فيما يخص أساسيات نظام دعم القرار، تتمثل الأولوية الأساسية في تقديم أداة تخطيط وموازنة قائمة على المناطق لم يطوّرها برنامج الأمم المتحدة الإنمائي بهذا الشكل من قبل. والهدف العام هو ترسيخ التخطيط والموازنة اللذين يقومان على الأدلة ويشملان تعدد القطاعات ومشاركة أصحاب المصلحة على مستوى الولايات والمحليات.',
  } },
  { type: 'paragraph', text: {
    en: 'While IOM uses its Community-Based Needs Assessment (CBNA), WFP uses its Vulnerability Analysis and Mapping (VAM), and FAO uses its Agricultural Livelihood Needs Assessment (ALNA), UNDP is introducing an Area-Based Tool that integrates existing multisectoral evidence into a common planning, prioritisation and investment framework.',
    ar: 'فبينما تستخدم منظمة الهجرة الدولية IOM تقييم الاحتياجات القائم على المجتمع (CBNA)، ويستخدم برنامج الغذاء العالمي WFP التحليل ورسم خرائط الضعف (VAM)، ويستخدم منظمة الأغذية والزراعة FAO تقييم احتياجات سبل العيش الزراعية (ALNA)، يقدّم برنامج الأمم المتحدة الإنمائي UNDP أداة قائمة على المناطق تدمج الأدلة القطاعية المتاحة في إطار مشترك للتخطيط وترتيب الأولويات والاستثمار.',
  } },
  { type: 'paragraph', text: {
    en: 'The focus should therefore be on bringing different sectors together rather than establishing another data collection mechanism. Primary data collection should not be UNDP’s responsibility at any level under this initiative.',
    ar: 'ينبغي إذن التركيز على جمع مختلف القطاعات، بدلاً من إنشاء آلية جديدة لجمع البيانات. ولا ينبغي أن يكون جمع البيانات الأولية مسؤولية UNDP على أي مستوى ضمن هذه المبادرة.',
  } },
  { type: 'paragraph', text: {
    en: 'It is equally important to clarify that the current initiative does not involve satellite imagery or remote sensing. The tool will integrate available open-source data and data collected manually by sector departments and made available through government planning departments. This will enable stakeholders to undertake multisectoral needs assessments, identify geographical disparities, assess service delivery gaps and determine area-specific development priorities.',
    ar: 'ومن المهم أيضاً توضيح أن المبادرة الحالية لا تتضمن صوراً فضائية أو استشعاراً عن بُعد. وستدمج الأداة البيانات المتاحة مفتوحة المصدر والبيانات التي تجمعها الإدارات القطاعية وتوفرها جهات التخطيط الحكومية. وسيتيح ذلك لأصحاب المصلحة إجراء تقييمات احتياجات متعددة القطاعات، وتحديد الفوارق الجغرافية، وتقييم فجوات تقديم الخدمات، وتحديد أولويات التنمية بحسب المناطق.',
  } },
  { type: 'paragraph', text: {
    en: 'The DSS is fundamentally different from the Crisis Risk Dashboard in purpose and functionality. It is primarily intended for external stakeholders, particularly government planning and budgeting departments, to facilitate participatory needs assessments, prioritisation, resource allocation and investment planning. It will provide a common platform for stakeholders to assess competing needs collectively and agree on investment priorities.',
    ar: 'يختلف DSS بصورة جوهرية عن لوحة مخاطر الأزمات من حيث الغرض والوظيفة. وهو موجّه أساساً إلى أطراف خارجية، ولا سيما إدارات التخطيط والموازنة الحكومية، لتمكين التقييمات التشاركية للاحتياجات وترتيب الأولويات وتخصيص الموارد وتخطيط الاستثمار. وسيوفر أيضاً منصة مشتركة لأصحاب المصلحة لتقييم الاحتياجات المتنافسة والاتفاق على أولويات الاستثمار بصورة جماعية.',
  } },
  { type: 'paragraph', text: {
    en: 'The DSS should by no means be positioned as a dashboard, data collection mechanism or information management platform. Its purpose is to introduce scientific reasoning, evidence-based analysis, objective prioritisation and participatory decision-making into decentralised planning and budgeting, while strengthening government ownership and institutional capacity.',
    ar: 'ولا ينبغي إطلاقاً وصف DSS بأنه لوحة بيانات أو آلية لجمع البيانات أو منصة لإدارة المعلومات. والغرض الأساسي إدخال المنطق العلمي والتحليل القائم على الأدلة وترتيب الأولويات الموضوعي وصنع القرار التشاركي في عمليات التخطيط والموازنة اللامركزية، مع تعزيز ملكية الحكومة والقدرات المؤسسية.',
  } },
  { type: 'paragraph', text: {
    en: 'Existing assessment tools primarily identify needs and vulnerabilities. UNDP’s Area-Based Tool should enable stakeholders to determine where to invest, what to invest in, why to invest and how much to invest, taking into account competing priorities, available resources and expected development outcomes.',
    ar: 'فبينما تحدد أدوات التقييم القائمة الاحتياجات وأوجه الضعف، ينبغي أن تمكّن أداة UNDP القائمة على المناطق أصحاب المصلحة من تحديد أين يستثمر وما يُستثمر فيه ولماذا يُستثمر وكم المبلغ المطلوب، مع مراعاة الأولويات المتنافسة والموارد المتاحة والنتائج التنموية المتوقعة.',
  } },
  { type: 'paragraph', text: {
    en: 'This represents UNDP’s distinct development mandate and comparative advantage: moving beyond needs identification towards informed planning, budgeting and investment decisions at state and locality levels.',
    ar: 'وهذا يمثل الولاية التنموية المميزة لUNDP وميزته النسبية: الانتقال من تحديد الاحتياجات إلى التخطيط والموازنة واتخاذ قرارات الاستثمار المستنيرة على مستوى الولايات والمحليات.',
  } },
  { type: 'paragraph', text: {
    en: 'By the end of the three-day workshop, participants are expected to achieve the following outcomes:',
    ar: 'بحلول نهاية ورشة الأيام الثلاثة، يُتوقع من المشاركين تحقيق النواتج التالية:',
  } },
  { type: 'bullet', text: {
    en: 'Explain how community evidence, spatial analysis, risk and MCDA support traceable area-based development decisions.',
    ar: 'شرح كيفية استخدام أدلة المجتمع والتحليل المكاني والمخاطر وMCDA لدعم قرارات التنمية القائمة على المناطق والقابلة للتتبع.',
  } },
  { type: 'bullet', text: {
    en: 'Retrieve and interpret community profiles, demographic evidence, service facilities and access constraints from the live DSS.',
    ar: 'استخراج وتفسير الملفات المجتمعية والأدلة الديمغرافية ومرافق الخدمات وقيود الوصول من نظام دعم القرار الحي.',
  } },
  { type: 'bullet', text: {
    en: 'Use spatial layers to identify service gaps, compare accessibility, and recognize the limitations of the data and classifications shown.',
    ar: 'استخدام الطبقات المكانية لتحديد فجوات الخدمات ومقارنة إمكانية الوصول، مع التعرف إلى قيود البيانات والتصنيفات المعروضة.',
  } },
  { type: 'bullet', text: {
    en: 'Interpret overlapping hazard, displacement and vulnerability patterns and formulate a proportionate planning response.',
    ar: 'تفسير تداخل أنماط الأخطار والنزوح والضعف وصياغة استجابة تخطيطية متناسبة.',
  } },
  { type: 'bullet', text: {
    en: 'Compare intervention options using MCDA criteria, weights and evidence, then document the reason for the preferred option.',
    ar: 'مقارنة بدائل التدخل باستخدام معايير وأوزان وأدلة MCDA، ثم توثيق سبب اختيار البديل المفضل.',
  } },
  { type: 'bullet', text: {
    en: 'Integrate gender-responsive budgeting considerations into a concise, evidence-grounded area-targeting proposal and present it to peers.',
    ar: 'دمج اعتبارات الموازنة المراعية للنوع الاجتماعي في مقترح موجز للاستهداف المكاني قائم على الأدلة وتقديمه للأقران.',
  } },
  { type: 'paragraph', text: {
    en: 'Assessment is practical: participants demonstrate navigation, evidence retrieval, interpretation, prioritization and explanation during the exercises. The final group exercise requires a recommendation that identifies the evidence used, the assumptions made, the limitations encountered and the next action.',
    ar: 'التقييم عملي: يُظهر المشاركون مهارات التنقل واسترجاع الأدلة والتفسير وترتيب الأولويات والشرح أثناء التمارين. ويتطلب التمرين الجماعي الختامي توصية تحدد الأدلة المستخدمة والافتراضات المتخذة والقيود المواجهة والخطوة التالية.',
  } },
]

const createSections = (config: ModuleConfig): Section[] => {
  const sourceSections = totCourseSections
  .slice(config.sectionStart, config.sectionEnd)
  .map((source, offset) => {
    const index = config.sectionStart + offset
    const isExercise = sectionIds[index] !== undefined
    const enrichment = index === 0 ? courseOverviewBlocks : index === 1 ? courseGoalBlocks : []
    const blocks = [...source.blocks, ...enrichment]
    return {
      id: sectionIds[index] ?? `${config.sectionPrefix}-${index}`,
      eyebrow: {
        en: source.level === 1 ? totCourseSections[config.sourceIndex].title.en : 'Course manual',
        ar: source.level === 1 ? totCourseSections[config.sourceIndex].title.ar : 'دليل الدورة',
      },
      title: source.title,
      body: {
        en: bodyText(blocks, 'en'),
        ar: bodyText(blocks, 'ar'),
      },
      blocks,
      ...(config.dss && (isExercise || offset === 0) ? { dss: dssTargets[config.dss] } : {}),
    }
  })
  return config.id === 'platform' ? [...abdIntroSections, ...gisIntroSections, ...sourceSections] : sourceSections
}

const moduleConfigs: ModuleConfig[] = [
  {
    id: 'foundations', number: 'PRE', minutes: 45,
    sourceIndex: 0, sectionStart: 0, sectionEnd: 3,
    descriptionIndex: 0, outcomesIndex: 1,
    required: { en: 'This manual is intended for training participants and may also be used after the training as a reference.', ar: 'أُعد هذا الدليل خصيصاً للمشاركين في التدريب، ويمكن استخدامه بعد التدريب كمرجع.' },
    sectionPrefix: 'foundations-source',
  },
  {
    id: 'platform', number: '00', minutes: 35,
    sourceIndex: 3, sectionStart: 4, sectionEnd: 11,
    descriptionIndex: 4, outcomesIndex: 10,
    required: { en: 'Any modern web browser; no software installation is required.', ar: 'أي متصفح ويب حديث؛ لا يلزم تثبيت أي برنامج.' },
    dss: 'platform', sectionPrefix: 'platform-source',
  },
  {
    id: 'community', number: '01', minutes: 65,
    sourceIndex: 11, sectionStart: 12, sectionEnd: 21,
    descriptionIndex: 12, outcomesIndex: 12,
    required: { en: 'Web browser and demo credentials provided in the source manual.', ar: 'متصفح ويب وبيانات الدخول التجريبية الواردة في الدليل المصدري.' },
    dss: 'community', sectionPrefix: 'community-source',
  },
  {
    id: 'targeting', number: '02', minutes: 75,
    sourceIndex: 21, sectionStart: 22, sectionEnd: 30,
    descriptionIndex: 22, outcomesIndex: 22,
    required: { en: 'Web browser and demo credentials provided in the source manual.', ar: 'متصفح ويب وبيانات الدخول التجريبية الواردة في الدليل المصدري.' },
    dss: 'targeting', sectionPrefix: 'targeting-source',
  },
  {
    id: 'risk', number: '03', minutes: 65,
    sourceIndex: 30, sectionStart: 31, sectionEnd: 43,
    descriptionIndex: 31, outcomesIndex: 31,
    required: { en: 'Web browser; the Hazard and Risk Tool is open-access.', ar: 'متصفح ويب؛ وأداة الأخطار والمخاطر مفتوحة الوصول.' },
    dss: 'risk', sectionPrefix: 'risk-source',
  },
  {
    id: 'mcda', number: '04', minutes: 75,
    sourceIndex: 43, sectionStart: 44, sectionEnd: 54,
    descriptionIndex: 44, outcomesIndex: 44,
    required: { en: 'Web browser; the MCDA Decision Tool is open-access.', ar: 'متصفح ويب؛ وأداة قرار MCDA مفتوحة الوصول.' },
    dss: 'mcda', sectionPrefix: 'mcda-source',
  },
]

const outcomes = (index: number, language: Language) => {
  const bullets = totCourseSections[index].blocks.flatMap(block => block.type === 'bullet' ? [block.text[language]] : [])
  return bullets.length > 0 ? bullets : [sourceText(index, language)]
}

export const lripSourceModules: CourseModule[] = moduleConfigs.map(config => ({
  id: config.id,
  number: config.number,
  minutes: config.minutes,
  title: totCourseSections[config.sourceIndex].title,
  shortTitle: config.id === 'foundations'
    ? totCourseSections[config.sourceIndex].title
    : {
        en: totCourseSections[config.sourceIndex].title.en.replace(/^Module \d+: /, '').replace('Working with ', ''),
        ar: totCourseSections[config.sourceIndex].title.ar.replace(/^الوحدة \d+: /, ''),
      },
  description: {
    en: sourceText(config.descriptionIndex, 'en'),
    ar: sourceText(config.descriptionIndex, 'ar'),
  },
  outcomes: {
    en: outcomes(config.outcomesIndex, 'en'),
    ar: outcomes(config.outcomesIndex, 'ar'),
  },
  required: config.required,
  source: {
    en: config.id === 'platform'
      ? 'ToT_Course_Module_09122026.docx, the verified GIS glossary and Kassala platform definitions, followed by source ABD/GIS material from UNDP-UNOSAT_LRIP-DSS.pptx.'
      : 'ToT_Course_Module_09122026.docx. Course text, tables, figures, exercises and key takeaways are reproduced in source order.',
    ar: config.id === 'platform'
      ? 'الملف ToT_Course_Module_09122026_AR.docx، ومفاهيم GIS المراجعة وتعريفات منصة كسلا، يليها محتوى مرجعي للتنمية القائمة على المناطق وGIS من عرض UNDP-UNOSAT_LRIP-DSS.'
      : 'الملف ToT_Course_Module_09122026_AR.docx. أُعيد عرض نص الدورة والجداول والأشكال والتمارين والنقاط الرئيسية بترتيب المصدر.',
  },
  sections: createSections(config),
}))
