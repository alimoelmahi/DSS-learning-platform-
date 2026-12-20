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
    en: 'Adapted Concept Note agenda: three half-day sessions, 22–24 December 2026, 09:00–13:00 each day. The time slots and breaks are retained; Day 3 Session 3 now uses the attached Gender-Responsive Budgeting case and Session 4 presents the integrated GRB/DSS outputs.',
    ar: 'جدول مكيف من المذكرة المفاهيمية: ثلاث جلسات نصف يومية خلال 22–24 ديسمبر 2026، من 09:00 إلى 13:00 يومياً. حُفظت الفترات الزمنية والاستراحات؛ وتستخدم الجلسة الثالثة من اليوم الثالث الحالة المرفقة للموازنة المراعية، ثم تعرض الجلسة الرابعة مخرجات GRB وDSS المتكاملة.',
  } },
  { type: 'table', rows: {
    en: [
      ['Day 1 · 22 Dec', 'Time', 'Session'],
      ['Opening and context', '09:00–10:00', 'Session 1 · Welcome remarks (UNDP Sudan and Ministry of Finance); introduction to the LRIP-DSS ToT Programme [PPT]'],
      ['Gender-responsive budgeting', '10:10–10:45', 'Session 2 · Introduction to Gender-Responsive Budgeting (GRB) [PPT]'],
      ['Break', '10:45–11:00', 'Break'],
      ['Module 1', '11:00–12:00', 'Session 3 · Working with the Community Baseline Information System [LAB]'],
      ['Module 1 continued', '12:00–13:00', 'Session 4 · Working with the Community Baseline Information System [LAB]'],
    ],
    ar: [
      ['اليوم الأول · 22 ديسمبر', 'الوقت', 'الجلسة'],
      ['الافتتاح والسياق', '09:00–10:00', 'الجلسة 1 · كلمات ترحيبية (برنامج الأمم المتحدة الإنمائي في السودان ووزارة المالية)؛ مقدمة إلى برنامج تدريب المدربين LRIP-DSS [عرض]'],
      ['الموازنة المراعية للنوع الاجتماعي', '10:10–10:45', 'الجلسة 2 · مقدمة إلى الموازنة المراعية للنوع الاجتماعي (GRB) [عرض]'],
      ['استراحة', '10:45–11:00', 'استراحة'],
      ['الوحدة 1', '11:00–12:00', 'الجلسة 3 · العمل باستخدام نظام معلومات خط الأساس المجتمعي [مختبر عملي]'],
      ['متابعة الوحدة 1', '12:00–13:00', 'الجلسة 4 · العمل باستخدام نظام معلومات خط الأساس المجتمعي [مختبر عملي]'],
    ],
  } },
  { type: 'table', rows: {
    en: [
      ['Day 2 · 23 Dec', 'Time', 'Session'],
      ['Module 2', '09:00–10:00', 'Session 1 · Introduction to Spatial Area Targeting [LAB]'],
      ['Module 2 continued', '10:10–10:45', 'Session 2 · Working with the Spatial Area Targeting Tool [LAB]'],
      ['Break', '10:45–11:00', 'Break'],
      ['Module 3', '11:00–12:00', 'Session 3 · Understanding and Working with Risk / Service-Gap Hotspot Analysis [LAB]'],
      ['Module 3 continued', '12:00–13:00', 'Session 4 · Understanding and Working with Risk / Service-Gap Hotspot Analysis [LAB]'],
    ],
    ar: [
      ['اليوم الثاني · 23 ديسمبر', 'الوقت', 'الجلسة'],
      ['الوحدة 2', '09:00–10:00', 'الجلسة 1 · مقدمة إلى الاستهداف المكاني للمناطق [مختبر عملي]'],
      ['متابعة الوحدة 2', '10:10–10:45', 'الجلسة 2 · العمل باستخدام أداة الاستهداف المكاني للمناطق [مختبر عملي]'],
      ['استراحة', '10:45–11:00', 'استراحة'],
      ['الوحدة 3', '11:00–12:00', 'الجلسة 3 · فهم وتحليل بؤر المخاطر وفجوات الخدمات والعمل بها [مختبر عملي]'],
      ['متابعة الوحدة 3', '12:00–13:00', 'الجلسة 4 · فهم وتحليل بؤر المخاطر وفجوات الخدمات والعمل بها [مختبر عملي]'],
    ],
  } },
  { type: 'table', rows: {
    en: [
      ['Day 3 · 24 Dec', 'Time', 'Session'],
      ['Module 4', '09:00–10:00', 'Session 1 · Understanding and Working with Multiple Criteria Decision Analysis (MCDA) [LAB]'],
      ['Module 4 continued', '10:10–10:45', 'Session 2 · Understanding and Working with MCDA, continued [LAB]'],
      ['Break', '10:45–11:00', 'Break'],
      ['GRB applied case', '11:00–12:00', 'Session 3 · Sudan Gender-Responsive Budgeting training case [Group workshop]'],
      ['Integrated presentations', '12:00–13:00', 'Session 4 · Present the GRB redesign with DSS evidence and decision rationale [Group presentation]'],
    ],
    ar: [
      ['اليوم الثالث · 24 ديسمبر', 'الوقت', 'الجلسة'],
      ['الوحدة 4', '09:00–10:00', 'الجلسة 1 · فهم تحليل القرار متعدد المعايير (MCDA) والعمل به [مختبر عملي]'],
      ['متابعة الوحدة 4', '10:10–10:45', 'الجلسة 2 · متابعة فهم العمل باستخدام MCDA [مختبر عملي]'],
      ['استراحة', '10:45–11:00', 'استراحة'],
      ['حالة تطبيقية للموازنة المراعية', '11:00–12:00', 'الجلسة 3 · الحالة التدريبية للموازنة المراعية للنوع الاجتماعي في السودان [ورشة جماعية]'],
      ['العروض المتكاملة', '12:00–13:00', 'الجلسة 4 · عرض إعادة تصميم الموازنة مع أدلة نظام دعم القرار ومبررات القرار [عرض جماعي]'],
    ],
  } },
  { type: 'paragraph', text: {
    en: 'Participants: national, state and locality officials, planners, sector specialists and partner practitioners. Delivery combines short explanations, live DSS demonstrations, guided exercises, group decisions and participant reflection. The course is designed as Training of Trainers, so participants should also be able to explain the workflow and mentor others after the workshop.',
    ar: 'المشاركون: مسؤولون على المستوى الوطني ومستوى الولايات والمحليات، ومخططون، ومتخصصون قطاعيون، وممارسون من الشركاء. يجمع التنفيذ بين شروح موجزة، وعروض حية لنظام دعم القرار، وتمارين موجهة، وقرارات جماعية، وتأملات المشاركين. وصُممت الدورة كتدريب للمدربين، بحيث يتمكن المشاركون أيضاً من شرح سير العمل وتوجيه الآخرين بعد الورشة.',
  } },
]

const gisIntroSections: Section[] = [
  {
    id: 'gis-introduction',
    eyebrow: { en: 'GIS foundations', ar: 'أساسيات نظم المعلومات الجغرافية' },
    title: { en: 'What Is a Geographic Information System?', ar: 'ما هو نظام المعلومات الجغرافية؟' },
    body: {
      en: [
        'Think of GIS as a map plus a spreadsheet. The map shows where something is; the linked data table tells us what it is, who or how many it represents, when the information was recorded and where the source came from.',
        'A Geographic Information System (GIS) stores, displays and analyses information connected to a location. It places related data layers on the same map so planners can examine patterns and relationships that may be difficult to see in a list or table alone.',
        'In the Kassala DSS, GIS can bring communities, population, functioning service facilities, roads, travel-time access, hazards and vulnerability into one planning view. A beginner does not need to create a map from scratch to use it; the first skill is to read a map carefully.',
        'The map is not the decision. It helps ask: where is the need, where is the service, what lies between them, and what evidence is missing? Local knowledge, consultation and field verification are still required.',
      ],
      ar: [
        'تخيّل GIS كخريطة مرتبطة بجدول بيانات. تُظهر الخريطة أين تقع الظاهرة، ويبين الجدول المرتبط ما هي، ومن تمثل وكم يبلغ عددها، ومتى سُجلت المعلومة ومن أي مصدر جاءت.',
        'نظام المعلومات الجغرافية (GIS) تقنية لتخزين المعلومات المرتبطة بموقع وعرضها وتحليلها. يضع طبقات البيانات ذات الصلة على الخريطة نفسها كي يفحص المخططون أنماطاً وعلاقات يصعب رؤيتها في قائمة أو جدول منفرد.',
        'في نظام دعم القرار لكسلا، يمكن لـ GIS جمع بيانات المجتمعات والسكان والمرافق العاملة والطرق وزمن الوصول والأخطار والضعف في عرض تخطيطي واحد. لا يحتاج المبتدئ إلى إنشاء خريطة من الصفر؛ فالمهارة الأولى هي قراءة الخريطة بعناية.',
        'الخريطة ليست القرار. تساعدنا على السؤال: أين توجد الحاجة، وأين توجد الخدمة، وما الذي يقع بينهما، وما الأدلة المفقودة؟ وتظل المعرفة المحلية والمشاورة والتحقق الميداني ضرورية.',
      ],
    },
    points: {
      en: ['Location: where is each feature?', 'Attributes: what information is attached to it?', 'Relationships: what is near, overlapping, connected or outside reach?', 'Decision: what should be checked, compared or prioritized?', 'Limits: what is the date, source, accuracy or missing information?'],
      ar: ['الموقع: أين تقع كل ظاهرة؟', 'البيانات الوصفية: ما المعلومات المرتبطة بها؟', 'العلاقات: ما القريب أو المتداخل أو المتصل أو خارج نطاق الوصول؟', 'القرار: ما الذي ينبغي التحقق منه أو مقارنته أو ترتيب أولوياته؟', 'الحدود: ما التاريخ والمصدر والدقة والمعلومات المفقودة؟'],
    },
    steps: {
      en: ['Choose one familiar place, such as a school or health facility.', 'Write one location fact, one attribute fact and one planning question about it.', 'Say what evidence you would verify before making a decision.'],
      ar: ['اختر مكاناً مألوفاً، مثل مدرسة أو مرفق صحي.', 'اكتب حقيقة عن الموقع وحقيقة وصفية وسؤال تخطيط واحداً يتعلق به.', 'اذكر الأدلة التي تتحقق منها قبل اتخاذ القرار.'],
    },
  },
  {
    id: 'gis-data-and-layers',
    eyebrow: { en: 'GIS foundations', ar: 'أساسيات نظم المعلومات الجغرافية' },
    title: { en: 'From Spatial Data to Map Layers', ar: 'من البيانات المكانية إلى طبقات الخريطة' },
    body: {
      en: [
        'GIS uses different shapes to represent different kinds of real-world information. A point marks a precise place, a line represents something that follows a route, an area represents a boundary, and a grid or image covers a surface with many small values.',
        'A coordinate reference system tells the software where those shapes sit on Earth. Beginners do not need to configure it, but they should recognize that distance and location calculations depend on consistent coordinates and projection.',
        'A map layer is one topic placed over a base map. Turning on communities adds the places; turning on health facilities adds the service points; turning on travel-time access shows the area that can reach a service under a stated threshold.',
        'Each layer must be read with its date, source, definition and limitations. A map can display a value accurately while still representing old or incomplete evidence.',
      ],
      ar: [
        'يستخدم GIS أشكالاً مختلفة لتمثيل معلومات العالم الحقيقي. تحدد النقطة مكاناً دقيقاً، ويمثل الخط شيئاً يسير على مسار، وتمثل المساحة حداً، وتغطي الشبكة أو الصورة سطحاً ذا قيم صغيرة متعددة.',
        'يوضح نظام الإحداثيات المرجعي للبرنامج مكان تلك الأشكال على الأرض. لا يحتاج المبتدئ إلى ضبطه بنفسه، لكنه ينبغي أن يدرك أن حساب المسافة والموقع يعتمد على اتساق الإحداثيات والإسقاط.',
        'طبقة الخريطة هي موضوع واحد يوضع فوق خريطة الأساس. إظهار المجتمعات يضيف الأماكن، وإظهار المرافق الصحية يضيف نقاط الخدمات، وإظهار نطاق زمن السفر يوضح المنطقة التي يمكنها الوصول إلى الخدمة ضمن عتبة معلنة.',
        'يجب قراءة كل طبقة مع تاريخها ومصدرها وتعريفها وحدودها. فقد تعرض الخريطة قيمة بصورة صحيحة، لكنها تظل تمثل بيانات قديمة أو ناقصة.',
      ],
    },
    matrix: {
      columns: { en: ['Spatial form', 'Kassala example', 'Planning question'], ar: ['الشكل المكاني', 'مثال من كسلا', 'سؤال التخطيط'] },
      rows: {
        en: [
          ['Point', 'Health facility, school, water point or community location', 'Where is the feature, and what is known about it?'],
          ['Line', 'Road or route', 'How are places connected, and what routes are available?'],
          ['Area', 'Locality or administrative boundary', 'Which population and services fall within the planning area?'],
          ['Raster / grid', 'Flood susceptibility or another continuous surface', 'Which locations fall in higher or lower hazard classes?'],
        ],
        ar: [
          ['نقطة', 'مرفق صحي أو مدرسة أو نقطة مياه أو موقع مجتمع', 'أين تقع الظاهرة وما المعلومات المعروفة عنها؟'],
          ['خط', 'طريق أو مسار', 'كيف ترتبط الأماكن وما المسارات المتاحة؟'],
          ['مساحة', 'محلية أو حد إداري', 'أي السكان والخدمات تقع ضمن منطقة التخطيط؟'],
          ['نقطية / شبكة', 'قابلية الفيضانات أو سطح مكاني متصل آخر', 'أي المواقع تقع في فئات أخطار أعلى أو أقل؟'],
        ],
      },
    },
    steps: {
      en: ['Start with the base map and locate the locality or community.', 'Switch on one point layer and one area or route layer.', 'Click a feature to read its attributes before making an interpretation.', 'Write the layer date, source and one limitation.'],
      ar: ['ابدأ بخريطة الأساس وحدد المحلية أو المجتمع.', 'فعّل طبقة نقاط واحدة وطبقة مساحة أو مسار واحدة.', 'انقر على ظاهرة لقراءة بياناتها الوصفية قبل تفسيرها.', 'اكتب تاريخ الطبقة ومصدرها وقيداً واحداً لها.'],
    },
  },
  {
    id: 'gis-map-reading',
    eyebrow: { en: 'GIS foundations · Reading a map', ar: 'أساسيات GIS · قراءة الخريطة' },
    title: { en: 'How to Read Any DSS Map', ar: 'كيف تقرأ أي خريطة في نظام دعم القرار؟' },
    body: {
      en: [
        'Begin with the legend, not the colors you prefer. The legend explains what each symbol, color and class means. A dark color is not automatically “bad”; it may mean higher value, lower access or simply a different category.',
        'Check the selected layers and filters before reading the pattern. Ask what is visible, what is hidden, which indicator is selected and whether the current map compares one layer or combines several.',
        'Read the scale and location controls next. Zooming in can reveal a local pattern, while zooming out can show whether the pattern is unusual across the wider locality. A nearby straight-line distance is not the same as travel time along a usable route.',
        'Finally, open a feature. Compare the popup or profile with the map symbol, and record the source, date, definition and limits before drawing a planning conclusion.',
      ],
      ar: [
        'ابدأ بمفتاح الخريطة، لا بالألوان التي تفضلها. يوضح المفتاح معنى كل رمز ولون وفئة. اللون الداكن لا يعني تلقائياً «سيئاً»؛ فقد يعني قيمة أعلى أو وصولاً أقل أو مجرد فئة مختلفة.',
        'تحقق من الطبقات والمرشحات المختارة قبل قراءة النمط. اسأل: ما الظاهر، وما المخفي، وأي مؤشر محدد، وهل تقارن الخريطة طبقة واحدة أم تجمع طبقات عدة.',
        'راجع بعد ذلك المقياس وأدوات الموقع. قد يكشف التكبير نمطاً محلياً، بينما يوضح التصغير ما إذا كان ذلك النمط مختلفاً في سائر المحلية. والمسافة القريبة بخط مستقيم ليست زمن السفر عبر مسار قابل للاستخدام.',
        'أخيراً، افتح الظاهرة. قارن النافذة أو الملف التعريفي بالرمز على الخريطة، وسجل المصدر والتاريخ والتعريف والحدود قبل استخلاص نتيجة تخطيطية.',
      ],
    },
    points: {
      en: ['1. Legend: what does each color or symbol mean?', '2. Layers: which evidence is switched on?', '3. Scale: local detail or broad pattern?', '4. Feature: what attributes appear when selected?', '5. Limits: what cannot be concluded?'],
      ar: ['1. المفتاح: ما معنى كل لون أو رمز؟', '2. الطبقات: ما الأدلة المفعلة؟', '3. المقياس: تفصيل محلي أم نمط عام؟', '4. الظاهرة: ما البيانات التي تظهر عند تحديدها؟', '5. الحدود: ما الذي لا يمكن استنتاجه؟'],
    },
    quiz: {
      question: { en: 'You see a dark map area. What should you check first?', ar: 'تظهر منطقة داكنة على الخريطة. ما أول شيء تتحقق منه؟' },
      options: {
        en: ['Assume it is the highest-priority area', 'Read the legend and selected layer definition', 'Choose a new color immediately', 'Use the color without checking the source'],
        ar: ['اعتبرها أعلى منطقة أولوية مباشرة', 'اقرأ مفتاح الخريطة وتعريف الطبقة المختارة', 'غيّر اللون فوراً', 'استخدم اللون دون مراجعة المصدر'],
      },
      correct: 1,
      feedback: { en: 'The legend and layer definition explain what the color represents. Color alone does not identify priority or risk.', ar: 'يشرح مفتاح الخريطة وتعريف الطبقة معنى اللون. اللون وحده لا يحدد الأولوية أو الخطر.' },
    },
  },
  {
    id: 'gis-beginner-walkthrough',
    eyebrow: { en: 'GIS foundations · Guided example', ar: 'أساسيات GIS · مثال موجه' },
    title: { en: 'Beginner Walk-through: Find a Possible Service Gap', ar: 'شرح للمبتدئين: كيف تكتشف فجوة خدمة محتملة؟' },
    body: {
      en: [
        'Use a simple sequence: locate the community, identify the people with a need, find the relevant functioning facility, compare access, then verify the gap. Do not jump from a red or dark color directly to a project decision.',
        'For example, a community may have school-age children but lie outside the reachable area of a functioning school. This is a possible service-access gap, not proof that a new school is the right or most feasible response.',
        'Before proposing action, check whether the facility status is current, whether roads or seasonal access are represented, and whether population and community consultation support the map pattern.',
      ],
      ar: [
        'استخدم تسلسلاً بسيطاً: حدد المجتمع، وحدد الأشخاص الذين لديهم حاجة، واعثر على المرفق العامل ذي الصلة، وقارن إمكانية الوصول، ثم تحقق من الفجوة. لا تنتقل مباشرة من اللون الأحمر أو الداكن إلى قرار مشروع.',
        'مثلاً، قد يضم مجتمع أطفالاً في سن المدرسة لكنه يقع خارج نطاق الوصول إلى مدرسة عاملة. هذه فجوة محتملة في الوصول إلى الخدمة، وليست دليلاً على أن إنشاء مدرسة جديدة هو الاستجابة الصحيحة أو الأكثر قابلية للتنفيذ.',
        'قبل اقتراح الإجراء، تحقق من حداثة حالة المرفق، وهل تمثل الطرق والوصول الموسمي، وهل تدعم بيانات السكان والمشاورات المجتمعية النمط الظاهر على الخريطة.',
      ],
    },
    steps: {
      en: ['Open the Community Baseline and select a community.', 'Open the relevant demand or population information.', 'Turn on the functioning service and accessibility layer.', 'Compare the service location and reachable area with the community.', 'Record one possible interpretation, one missing fact and one verification action.'],
      ar: ['افتح خط الأساس المجتمعي وحدد مجتمعاً.', 'افتح معلومات الطلب أو السكان ذات الصلة.', 'فعّل طبقة الخدمة العاملة وطبقة إمكانية الوصول.', 'قارن موقع الخدمة ونطاق الوصول بالمجتمع.', 'سجل تفسيراً محتملاً وحقيقة مفقودة وإجراء تحقق واحداً.'],
    },
    dss: 'community',
  },
  {
    id: 'gis-role-in-abd',
    eyebrow: { en: 'GIS and area-based development', ar: 'نظم المعلومات الجغرافية والتنمية القائمة على المناطق' },
    title: { en: 'The Role of GIS in Area-Based Development', ar: 'دور نظم المعلومات الجغرافية في التنمية القائمة على المناطق' },
    body: {
      en: [
        'The LRIP-DSS material uses GIS to help confirm or challenge assumptions arising from staff experience and local knowledge. It does not replace local knowledge or consultation; it provides a visible evidence base for discussing them.',
        'GIS supports the same planning cycle at three stages: assess the context, design and compare options, then implement and monitor progress.',
      ],
      ar: [
        'تستخدم مواد LRIP-DSS نظم المعلومات الجغرافية للمساعدة في تأكيد الافتراضات الناتجة عن خبرة الموظفين والمعرفة المحلية أو تحديها. وهي لا تستبدل المعرفة المحلية أو التشاور، بل توفر قاعدة أدلة مرئية لمناقشتها.',
        'تدعم نظم المعلومات الجغرافية دورة التخطيط نفسها في ثلاث مراحل: تقييم السياق، وتصميم البدائل ومقارنتها، ثم التنفيذ ومتابعة التقدم.',
      ],
    },
    matrix: {
      columns: { en: ['Planning stage', 'Spatial question', 'GIS use in this training'], ar: ['مرحلة التخطيط', 'السؤال المكاني', 'استخدام GIS في هذا التدريب'] },
      rows: {
        en: [
          ['Assess', 'What borders, communities, services, resources, hazards and vulnerabilities shape the area?', 'Combine layers, screen hotspots and verify the local context.'],
          ['Design', 'Which intervention or area should be prioritized, and under which criteria and weights?', 'Use spatial targeting and MCDA to compare transparent scenarios.'],
          ['Implement', 'Are the priority, service gap and risk patterns changing?', 'Re-run the same layers and indicators to monitor progress and adjust the response.'],
        ],
        ar: [
          ['التقييم', 'ما الحدود والمجتمعات والخدمات والموارد والأخطار وأوجه الضعف التي تشكل المنطقة؟', 'دمج الطبقات، وفحص البؤر، والتحقق من السياق المحلي.'],
          ['التصميم', 'أي تدخل أو منطقة ينبغي ترتيب أولوياتها، وبأي معايير وأوزان؟', 'استخدام الاستهداف المكاني وتحليل MCDA لمقارنة سيناريوهات شفافة.'],
          ['التنفيذ', 'هل تتغير أنماط الأولوية وفجوات الخدمات والمخاطر؟', 'إعادة تشغيل الطبقات والمؤشرات نفسها لمتابعة التقدم وتعديل الاستجابة.'],
        ],
      },
    },
    steps: {
      en: ['Before opening a map: state the planning question.', 'While reading the map: name the layers, indicators and visible limitation.', 'Before recommending action: say what local consultation or field verification is still needed.'],
      ar: ['قبل فتح الخريطة: حدد سؤال التخطيط.', 'أثناء قراءة الخريطة: سمّ الطبقات والمؤشرات والقيد الظاهر.', 'قبل التوصية بالإجراء: اذكر المشاورات المحلية أو التحقق الميداني الذي لا يزال مطلوباً.'],
    },
    dss: 'landing',
  },
]

const courseGoalBlocks: TotBlock[] = [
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
  return config.id === 'platform' ? [...gisIntroSections, ...sourceSections] : sourceSections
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
      ? 'ToT_Course_Module_09122026.docx plus the GIS role material in UNDP-UNOSAT_LRIP-DSS.pptx and the verified GIS glossary definitions.'
      : 'ToT_Course_Module_09122026.docx. Course text, tables, figures, exercises and key takeaways are reproduced in source order.',
    ar: config.id === 'platform'
      ? 'الملف ToT_Course_Module_09122026_AR.docx إضافة إلى مواد دور GIS في عرض UNDP-UNOSAT_LRIP-DSS وتعريفات المصطلحات الجغرافية المراجعة.'
      : 'الملف ToT_Course_Module_09122026_AR.docx. أُعيد عرض نص الدورة والجداول والأشكال والتمارين والنقاط الرئيسية بترتيب المصدر.',
  },
  sections: createSections(config),
}))
