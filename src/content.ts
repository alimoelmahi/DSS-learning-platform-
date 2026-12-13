export type Language = 'en' | 'ar'
export type Mode = 'participant' | 'trainer'

export type Section = {
  id: string
  eyebrow: Record<Language, string>
  title: Record<Language, string>
  body: Record<Language, string[]>
  points?: Record<Language, string[]>
  steps?: Record<Language, string[]>
  note?: Record<Language, string>
  visual?: {
    file: string
    alt: Record<Language, string>
    caption: Record<Language, string>
  }
  quiz?: {
    question: Record<Language, string>
    options: Record<Language, string[]>
    correct: number
    feedback: Record<Language, string>
  }
  dss?: 'landing' | 'community' | 'targeting' | 'risk' | 'mcda'
}

export type CourseModule = {
  id: string
  number: string
  title: Record<Language, string>
  shortTitle: Record<Language, string>
  description: Record<Language, string>
  outcomes: Record<Language, string[]>
  minutes: number
  required: Record<Language, string>
  source: Record<Language, string>
  sections: Section[]
}

export const dssLinks = {
  landing: 'https://unosat-rm.cern.ch/apps/SDN/Kassala/',
  community: 'https://unosat-rm.cern.ch/apps/SDN/Community-Profile',
  targeting: 'https://unosat-rm.cern.ch/apps/SDN/GIS-Planning',
  risk: 'https://unosat-rm.cern.ch/apps/SDN/Hazard-Risk/',
  mcda: 'https://unosat-rm.cern.ch/apps/SDN/MCDA/',
} as const

const en = (value: string) => ({ en: value, ar: value })

export const modules: CourseModule[] = [
  {
    id: 'foundations', number: 'PRE', minutes: 45,
    title: { en: 'Foundations: ABD, GIS and DSS', ar: 'الأساسيات: التنمية القائمة على المناطق ونظم المعلومات الجغرافية ودعم القرار' },
    shortTitle: { en: 'Course foundations', ar: 'أساسيات الدورة' },
    description: {
      en: 'Understand the planning problem, why location matters, and how the LRIP-DSS turns evidence into explainable options.',
      ar: 'افهم المشكلة التخطيطية، ولماذا يهم الموقع، وكيف يحوّل نظام LRIP-DSS الأدلة إلى خيارات قابلة للتفسير.',
    },
    outcomes: {
      en: ['Explain Area-Based Development in plain language.', 'Describe GIS as layered information about places.', 'Explain how a Decision Support System supports, rather than replaces, judgement.', 'Follow the LRIP-DSS workflow from screening to prioritization.'],
      ar: ['شرح التنمية القائمة على المناطق بلغة مبسطة.', 'وصف نظم المعلومات الجغرافية كطبقات من المعلومات المرتبطة بالأماكن.', 'شرح أن نظام دعم القرار يدعم الحكم ولا يستبدله.', 'اتباع مسار LRIP-DSS من المسح إلى ترتيب الأولويات.'],
    },
    required: { en: 'No previous GIS or DSS experience required.', ar: 'لا تتطلب خبرة سابقة في نظم المعلومات الجغرافية أو نظم دعم القرار.' },
    source: { en: 'Verified concepts and figures from UNDP-UNOSAT_LRIP-DSS.pptx, cross-checked with the English and Arabic manuals.', ar: 'مفاهيم وأشكال موثقة من عرض UNDP-UNOSAT_LRIP-DSS، مع مقارنتها بدليلي التدريب العربي والإنجليزي.' },
    sections: [
      {
        id: 'foundations-welcome', eyebrow: { en: 'Welcome to the course', ar: 'مرحباً بك في الدورة' }, title: { en: 'Why this course starts with place', ar: 'لماذا تبدأ الدورة بالمكان' },
        body: {
          en: ['In Sudan, a community may face several connected needs at once: limited access to health, water, education, roads, markets or protection. Sector systems can record those needs separately, while people experience them in the same place.', 'This course builds one practical skill set: connect evidence about a place, compare needs and services, examine risk, and make prioritization transparent. No previous GIS experience is required.'],
          ar: ['في السودان، قد يواجه المجتمع عدة احتياجات مترابطة في الوقت نفسه: محدودية الوصول إلى الصحة أو المياه أو التعليم أو الطرق أو الأسواق أو الحماية. وقد تسجل الأنظمة القطاعية هذه الاحتياجات بصورة منفصلة، بينما يعانيها السكان في المكان نفسه.', 'تبني هذه الدورة مهارة عملية واحدة: ربط الأدلة عن المكان، ومقارنة الاحتياجات بالخدمات، وفحص المخاطر، وجعل ترتيب الأولويات شفافاً. ولا تتطلب خبرة سابقة في نظم المعلومات الجغرافية.'],
        },
        points: {
          en: ['Think about where the need occurs.', 'Think about whether services can be reached.', 'Think about what should be done first, and why.'],
          ar: ['فكّر أين تقع الحاجة.', 'وفكّر في إمكانية الوصول إلى الخدمات.', 'ثم فكّر فيما ينبغي عمله أولاً، ولماذا.'],
        },
        note: { en: 'Invite participants to name one locality where several service needs overlap. Do not require a map or technical terminology yet.', ar: 'اطلب من المشاركين تسمية محلية تتداخل فيها عدة احتياجات خدمية. لا تتطلب خريطة أو مصطلحات تقنية بعد.' },
        visual: { file: 'slide-abd-territory.png', alt: { en: 'A shared territory connected by roads, service centers and settlements', ar: 'منطقة مشتركة تربطها الطرق ومراكز الخدمة والمستوطنات' }, caption: { en: 'Connected communities often share needs, systems and development possibilities. Source: UNDP-UNOSAT LRIP-DSS deck, slide 3.', ar: 'غالباً ما تتشارك المجتمعات المتصلة الاحتياجات والأنظمة وإمكانات التنمية. المصدر: عرض UNDP-UNOSAT LRIP-DSS، الشريحة 3.' } },
      },
      {
        id: 'foundations-abd', eyebrow: { en: 'Planning lens', ar: 'عدسة التخطيط' }, title: { en: 'What is Area-Based Development?', ar: 'ما التنمية القائمة على المناطق؟' },
        body: {
          en: ['Area-Based Development (ABD) uses a clearly defined geographic area as the frame for planning. Instead of treating each sector as a separate island, it brings sectors, institutions and communities together around shared conditions and needs.', 'The deck identifies four principles: work within a defined area, integrate programming, include and involve local actors, and adapt when new evidence appears.'],
          ar: ['تستخدم التنمية القائمة على المناطق نطاقاً جغرافياً محدداً بوضوح إطاراً للتخطيط. وبدلاً من التعامل مع كل قطاع كجزيرة منفصلة، تجمع القطاعات والمؤسسات والمجتمعات حول الظروف والاحتياجات المشتركة.', 'يحدد العرض أربعة مبادئ: العمل داخل منطقة محددة، وتكامل البرمجة، وإشراك الجهات المحلية، والتكيّف عند ظهور أدلة جديدة.'],
        },
        points: {
          en: ['Area-based: understand the whole place, not one symbol in isolation.', 'Integrated: coordinate sectors to reduce duplication and gaps.', 'Participatory: involve local actors and reflect different needs.', 'Adaptive: update choices as evidence and conditions change.'],
          ar: ['قائمة على المنطقة: افهم المكان كله، لا رمزاً منفصلاً.', 'متكاملة: نسّق القطاعات لتقليل الازدواج والفجوات.', 'تشاركية: أشرك الجهات المحلية واعكس الاحتياجات المختلفة.', 'مرنة: حدّث الاختيارات مع تغير الأدلة والظروف.'],
        },
        visual: { file: 'slide-abd-integration.png', alt: { en: 'Separate health, water and roads layers combined into one area plan', ar: 'طبقات منفصلة للصحة والمياه والطرق مدمجة في خطة واحدة للمنطقة' }, caption: { en: 'ABD brings sector plans and partner inputs into one shared geographic picture. Source: slide 6.', ar: 'تجمع التنمية القائمة على المناطق خطط القطاعات ومدخلات الشركاء في صورة جغرافية مشتركة. المصدر: الشريحة 6.' } },
        quiz: {
          question: { en: 'What is the main unit of planning in Area-Based Development?', ar: 'ما الوحدة الأساسية للتخطيط في التنمية القائمة على المناطق؟' },
          options: { en: ['A single sector budget, wherever it appears.', 'A clearly defined geographic area and its connected needs.', 'A single map color.'], ar: ['موازنة قطاع واحد، أينما وجدت.', 'منطقة جغرافية محددة بوضوح واحتياجاتها المترابطة.', 'لون واحد في الخريطة.'] },
          correct: 1,
          feedback: { en: 'ABD connects the evidence and actors around a shared geographic area.', ar: 'تربط التنمية القائمة على المناطق الأدلة والجهات الفاعلة حول منطقة جغرافية مشتركة.' },
        },
      },
      {
        id: 'foundations-gis', eyebrow: { en: 'Location becomes evidence', ar: 'يتحوّل الموقع إلى دليل' }, title: { en: 'What does GIS add?', ar: 'ماذا تضيف نظم المعلومات الجغرافية؟' },
        body: {
          en: ['A Geographic Information System (GIS) connects information to location. Think of transparent layers placed over the same map: communities, roads, facilities, population, hazards and travel time.', 'One layer answers a narrow question. Combined layers show relationships. For example, population identifies demand, a functioning facility and its travel-time catchment show supply, and their overlap reveals where the gap remains.'],
          ar: ['يربط نظام المعلومات الجغرافية المعلومات بالموقع. تخيله طبقات شفافة فوق الخريطة نفسها: مجتمعات، وطرق، ومرافق، وسكان، وأخطار، وأزمنة سفر.', 'تجيب طبقة واحدة عن سؤال محدود. أما دمج الطبقات فيُظهر العلاقات. فعدد السكان يوضح الطلب، ويوضح المرفق العامل ونطاق زمن الوصول إليه العرض، ويكشف تداخل الطبقات الموضع الذي تبقى فيه الفجوة.'],
        },
        points: {
          en: ['Where are people and facilities?', 'How far can people travel?', 'Which needs remain outside reachable supply?', 'Where do several constraints overlap?'],
          ar: ['أين الناس والمرافق؟', 'كم يمكن للناس أن يسافروا؟', 'ما الاحتياجات التي تبقى خارج نطاق العرض المتاح؟', 'أين تتداخل عدة قيود؟'],
        },
        visual: { file: 'slide-gis-demand-gap.png', alt: { en: 'People, service catchments and the gap outside reachable service', ar: 'السكان ونطاقات الخدمة والفجوة خارج الخدمة المتاحة' }, caption: { en: 'GIS reveals demand, reachable supply and the settlements left outside. Source: slide 10.', ar: 'تكشف نظم المعلومات الجغرافية الطلب والعرض المتاح والمستوطنات الواقعة خارج النطاق. المصدر: الشريحة 10.' } },
        quiz: {
          question: { en: 'Why are multiple GIS layers useful for planning?', ar: 'لماذا تفيد الطبقات المتعددة في نظم المعلومات الجغرافية للتخطيط؟' },
          options: { en: ['They make relationships between location-based needs and services visible.', 'They guarantee every dataset is complete.', 'They replace community consultation.'], ar: ['لأنها تجعل العلاقات بين الاحتياجات والخدمات المرتبطة بالموقع مرئية.', 'لأنها تضمن اكتمال كل مجموعة بيانات.', 'لأنها تستبدل مشاركة المجتمع.'] },
          correct: 0,
          feedback: { en: 'Layers can reveal spatial relationships, but data quality and local verification still matter.', ar: 'قد تكشف الطبقات علاقات مكانية، لكن جودة البيانات والتحقق المحلي يظلان ضروريين.' },
        },
      },
      {
        id: 'foundations-dss', eyebrow: { en: 'From information to options', ar: 'من المعلومات إلى الخيارات' }, title: { en: 'What is a Decision Support System?', ar: 'ما نظام دعم القرار؟' },
        body: {
          en: ['A Decision Support System (DSS) organizes complex information so people can compare options and make decisions with reasons. It turns many data layers into understandable views, ranked alternatives or priority areas.', 'A DSS does not decide on behalf of government or communities. The result can guide where to look and what to compare, but responsible decisions still require judgement, consultation, field checks, legal verification and approval.'],
          ar: ['ينظم نظام دعم القرار المعلومات المعقدة كي يتمكن الناس من مقارنة الخيارات واتخاذ قرارات مسببة. فهو يحوّل طبقات البيانات المتعددة إلى عروض مفهومة، أو بدائل مرتبة، أو مناطق ذات أولوية.', 'لا يتخذ نظام دعم القرار القرار نيابة عن الحكومة أو المجتمع. قد ترشد النتيجة إلى أماكن الفحص وما ينبغي مقارنته، لكن القرار المسؤول يظل بحاجة إلى الحكم، والمشاركة، والتحقق الميداني والقانوني، والموافقة.'],
        },
        points: {
          en: ['Information in: data and definitions.', 'Analysis: layers, comparisons and explicit criteria.', 'Decision support out: understandable options with reasons.', 'Human accountability remains: verify and decide.'],
          ar: ['مدخل المعلومات: بيانات وتعريفات.', 'التحليل: طبقات ومقارنات ومعايير واضحة.', 'مخرج دعم القرار: خيارات مفهومة وأسبابها.', 'تبقى المسؤولية البشرية: تحقق ثم اتخذ القرار.'],
        },
        visual: { file: 'slide-dss-priority.png', alt: { en: 'Spatial priority scores mapped across an area for comparison', ar: 'درجات أولوية مكانية ممثلة على خريطة للمقارنة' }, caption: { en: 'A DSS turns complex spatial information into comparable, explainable priority surfaces. Source: slide 13.', ar: 'يحوّل نظام دعم القرار المعلومات المكانية المعقدة إلى أسطح أولوية قابلة للمقارنة والتفسير. المصدر: الشريحة 13.' } },
        quiz: {
          question: { en: 'What should a DSS provide?', ar: 'ماذا ينبغي أن يقدم نظام دعم القرار؟' },
          options: { en: ['An unexplained automatic final decision.', 'Ranked or structured options with reasons for comparison.', 'A guarantee that no local checks are needed.'], ar: ['قراراً نهائياً تلقائياً بلا تفسير.', 'خيارات مرتبة أو منظمة وأسباب تتيح مقارنتها.', 'ضماناً بعدم الحاجة إلى تحقق محلي.'] },
          correct: 1,
          feedback: { en: 'The value of DSS is decision support: a transparent route from evidence to an explainable option.', ar: 'قيمة نظام دعم القرار هي مساندة القرار: مسار شفاف من الأدلة إلى خيار قابل للتفسير.' },
        },
      },
      {
        id: 'foundations-workflow', eyebrow: { en: 'The Kassala workflow', ar: 'مسار عمل كسلا' }, title: { en: 'Screen, target, then prioritize', ar: 'مسح، ثم استهداف، ثم ترتيب الأولويات' },
        body: {
          en: ['The LRIP-DSS Kassala pilot gives the same decision question a sequence. First build a shared picture of communities. Then identify where need exists without reachable service. Next examine where hazards overlap with vulnerability. Finally compare alternative interventions through explicit criteria and weights.', 'This sequence narrows a broad planning question from “what is happening?” to “where is the gap?” and “where should action be considered first?”'],
          ar: ['يمنح نموذج LRIP-DSS في كسلا سؤال القرار الواحد تسلسلاً واضحاً. ابدأ ببناء صورة مشتركة للمجتمعات. ثم حدد مواضع وجود الحاجة دون خدمة يمكن الوصول إليها. وافحص بعد ذلك تداخل الأخطار مع الهشاشة. وأخيراً قارن بدائل التدخل بمعايير وأوزان واضحة.', 'يضيق هذا التسلسل سؤال التخطيط الواسع من «ماذا يحدث؟» إلى «أين توجد الفجوة؟» ثم «أين ينبغي النظر في العمل أولاً؟».'],
        },
        points: {
          en: ['Screen: what evidence describes the community?', 'Target: where is demand outside reachable supply?', 'Assess overlap: where do hazards meet vulnerability?', 'Prioritize: which options perform well under explicit criteria and weights?'],
          ar: ['المسح: ما الأدلة التي تصف المجتمع؟', 'الاستهداف: أين يقع الطلب خارج نطاق الخدمة المتاحة؟', 'تقييم التداخل: أين تلتقي الأخطار بالهشاشة؟', 'ترتيب الأولويات: ما الخيارات الأفضل وفق معايير وأوزان واضحة؟'],
        },
        visual: { file: 'slide-kassala-localities.png', alt: { en: 'Map of Kassala localities with Reifi Kassala highlighted', ar: 'خريطة محليات كسلا مع إبراز محلية ريفي كسلا' }, caption: { en: 'The Kassala pilot connects a defined geographic scope to a shared planning workflow. Source: slide 16.', ar: 'تربط تجربة كسلا نطاقاً جغرافياً محدداً بمسار تخطيط مشترك. المصدر: الشريحة 16.' } },
        quiz: {
          question: { en: 'Where should MCDA appear in the Kassala workflow?', ar: 'أين يأتي تحليل القرار متعدد المعايير في مسار عمل كسلا؟' },
          options: { en: ['After community, service-gap and risk evidence has framed the decision.', 'Before any evidence is reviewed.', 'As a replacement for field checks.'], ar: ['بعد أن تؤطر أدلة المجتمع وفجوات الخدمات والمخاطر القرار.', 'قبل مراجعة أي دليل.', 'باعتباره بديلاً للفحوص الميدانية.'] },
          correct: 0,
          feedback: { en: 'MCDA helps compare what to do and where after the earlier tools have established the evidence base.', ar: 'يساعد تحليل القرار متعدد المعايير على مقارنة ما ينبغي فعله وأين، بعد أن تبني الأدوات السابقة قاعدة الأدلة.' },
        },
        dss: 'landing',
      },
      {
        id: 'foundations-exercise', eyebrow: { en: 'Beginner challenge', ar: 'تحدٍ للمبتدئين' }, title: { en: 'Name the planning question', ar: 'سمّ سؤال التخطيط' },
        body: {
          en: ['A planner in a Sudanese locality says: “We need better services.” Before opening a tool, turn that broad statement into questions the platform can support. This is not yet a site selection or a budget decision.'],
          ar: ['يقول مخطط في إحدى محليات السودان: «نحتاج إلى خدمات أفضل». قبل فتح أي أداة، حوّل هذه العبارة الواسعة إلى أسئلة يمكن للمنصة دعمها. هذه ليست بعد اختيار موقع أو قرار موازنة.'],
        },
        steps: {
          en: ['Name the communities and the service sector in scope.', 'Ask which households cannot reach a functioning service.', 'Ask which hazard and vulnerability indicators matter for that question.', 'List one live DSS tool for each step and one limitation to verify.'],
          ar: ['سمّ المجتمعات والقطاع الخدمي في نطاق السؤال.', 'اسأل أي الأسر لا تستطيع الوصول إلى خدمة عاملة.', 'اسأل أي مؤشرات للخطر والهشاشة تهم هذا السؤال.', 'اذكر أداة حية لكل خطوة وقيداً واحداً يجب التحقق منه.'],
        },
        note: { en: 'Use this as a verbal warm-up. The useful outcome is a clear question and sequence, not a guessed community or invented number.', ar: 'استخدم هذا النشاط كإحماء شفهي. النتيجة المفيدة هي سؤال وتسلسل واضحان، لا اسم مجتمع متخمن أو رقم مختلق.' },
        dss: 'landing',
      },
    ],
  },
  {
    id: 'platform', number: '00', minutes: 35,
    title: { en: 'The Kassala Pilot Platform', ar: 'منصة تجربة كسلا التجريبية' },
    shortTitle: { en: 'Platform orientation', ar: 'التعريف بالمنصة' },
    description: {
      en: 'Begin with the shared planning context and see how all four tools form one decision journey.',
      ar: 'ابدأ بالسياق التخطيطي المشترك وتعرّف كيف تشكّل الأدوات الأربع رحلة قرار واحدة.',
    },
    outcomes: {
      en: ['Explain the purpose of the LRIP-DSS.', 'Describe the sequence from community evidence to prioritization.', 'Recognize open and credentialed applications.', 'Apply the published data limitations.'],
      ar: ['شرح الغرض من نظام LRIP-DSS.', 'وصف التسلسل من أدلة المجتمعات إلى ترتيب الأولويات.', 'تمييز التطبيقات المفتوحة وتلك التي تتطلب بيانات دخول.', 'تطبيق قيود البيانات المنشورة.'],
    },
    required: { en: 'A web browser; no GIS experience required.', ar: 'متصفح ويب؛ لا تتطلب خبرة سابقة في نظم المعلومات الجغرافية.' },
    source: { en: 'Introduction and landing-page guidance from the English and Arabic training manuals.', ar: 'المقدمة وإرشادات صفحة الوصول في دليلي التدريب العربي والإنجليزي.' },
    sections: [
      {
        id: 'orientation-welcome', eyebrow: { en: 'Start here', ar: 'ابدأ من هنا' }, title: { en: 'Evidence before intervention', ar: 'الدليل قبل التدخل' },
        body: {
          en: ['The Kassala pilot connects community information, spatial analysis and risk evidence to support area-based planning in Eastern Sudan.', 'The platform is not a map gallery. It is a sequence that moves from understanding where people and services are, to seeing gaps and exposure, and then comparing possible responses.'],
          ar: ['تربط تجربة كسلا بيانات المجتمعات والتحليل المكاني وأدلة المخاطر لدعم التخطيط القائم على المناطق في شرق السودان.', 'المنصة ليست معرضاً للخرائط، بل تسلسل يبدأ بفهم أماكن السكان والخدمات، ثم رصد الفجوات والتعرض، ثم مقارنة الاستجابات الممكنة.'],
        },
        points: {
          en: ['93 communities in the Reifi Kassala baseline.', 'Four geospatial applications.', 'Seven spatial-targeting layer groups.'],
          ar: ['93 مجتمعاً محلياً في خط الأساس لمحلية ريفي كسلا.', 'أربعة تطبيقات جغرافية مكانية.', 'سبع مجموعات من طبقات الاستهداف المكاني.'],
        },
        note: { en: 'Frame the day as a planning sequence, not as four disconnected tools.', ar: 'قدّم اليوم كتسلسل تخطيطي، لا كأربع أدوات منفصلة.' },
        dss: 'landing',
      },
      {
        id: 'orientation-sequence', eyebrow: { en: 'Planning sequence', ar: 'تسلسل التخطيط' }, title: { en: 'One connected decision journey', ar: 'رحلة قرار واحدة مترابطة' },
        body: {
          en: ['Set the context with the Story Map, know the communities through the baseline, identify unmet demand through spatial targeting, locate hazard and vulnerability overlap, then test priorities through MCDA.'],
          ar: ['اضبط السياق باستخدام الخريطة القصصية، وتعرّف المجتمعات من خط الأساس، وحدد الطلب غير الملبّى بالاستهداف المكاني، ثم رصد تداخل الأخطار والهشاشة، واختبر الأولويات بتحليل القرار متعدد المعايير.'],
        },
        points: {
          en: ['Community Baseline: what exists in each community?', 'Spatial Area Targeting: who cannot reach a service?', 'Risk Hotspot: where do hazards meet vulnerability?', 'MCDA: where should we act first?'],
          ar: ['خط أساس المجتمع: ماذا يوجد في كل مجتمع؟', 'الاستهداف المكاني: من لا يستطيع الوصول إلى الخدمة؟', 'بؤر المخاطر: أين تلتقي الأخطار بالهشاشة؟', 'تحليل القرار متعدد المعايير: أين نعمل أولاً؟'],
        },
        dss: 'landing',
      },
      {
        id: 'orientation-limitations', eyebrow: { en: 'Responsible use', ar: 'الاستخدام المسؤول' }, title: { en: 'Read every result with its limits', ar: 'اقرأ كل نتيجة مع حدودها' },
        body: {
          en: ['The landing page publishes important limitations that apply across the platform. A missing facility coordinate may mean it was not reported, some demographic values are modeled estimates, household figures may need review, and the survey date is not confirmed.', 'Gender indicators provide context only. Boundaries and names do not imply United Nations endorsement.'],
          ar: ['تنشر صفحة الوصول قيوداً مهمة تنطبق على المنصة كلها. قد يعني غياب إحداثي مرفق عدم الإبلاغ عنه، وبعض القيم الديموغرافية تقديرات نمذجية، وقد تحتاج قيم الأسر إلى مراجعة، ولم يُؤكد تاريخ المسح.', 'توفر مؤشرات النوع الاجتماعي سياقاً فقط، ولا تعني الحدود والأسماء موافقة الأمم المتحدة عليها.'],
        },
        quiz: {
          question: { en: 'What should you conclude from a missing facility coordinate?', ar: 'ماذا ينبغي أن تستنتج من غياب إحداثي مرفق؟' },
          options: { en: ['The facility never exists.', 'It may not have been reported; verify before publication.', 'The entire dataset is unusable.'], ar: ['المرفق غير موجود إطلاقاً.', 'قد لا يكون المرفق قد أُبلغ عنه؛ تحقق قبل النشر.', 'مجموعة البيانات كلها غير قابلة للاستخدام.'] },
          correct: 1,
          feedback: { en: 'Absence of a coordinate can reflect reporting, not the confirmed absence of a facility.', ar: 'قد يعكس غياب الإحداثيات نقص الإبلاغ، وليس الغياب المؤكد للمرفق.' },
        },
      },
      {
        id: 'orientation-exercise', eyebrow: { en: 'Your turn', ar: 'دورك الآن' }, title: { en: 'Open the platform', ar: 'افتح المنصة' },
        body: { en: ['Use the live landing page to make the analytical sequence visible before entering a specialist application.'], ar: ['استخدم صفحة الوصول الحية لتوضيح التسلسل التحليلي قبل الدخول إلى تطبيق متخصص.'] },
        steps: {
          en: ['Open the landing page and note the three headline figures.', 'Identify which applications require credentials.', 'Open the Story Map and identify the planning context.', 'Return and name the platform pillars.'],
          ar: ['افتح صفحة الوصول وسجّل الأرقام الثلاثة الرئيسية.', 'حدد التطبيقات التي تتطلب بيانات دخول.', 'افتح الخريطة القصصية وحدد السياق التخطيطي.', 'ارجع واذكر ركائز المنصة.'],
        },
        dss: 'landing',
      },
    ],
  },
  {
    id: 'community', number: '01', minutes: 65,
    title: { en: 'Community Baseline Information System', ar: 'نظام معلومات خط الأساس المجتمعي' },
    shortTitle: { en: 'Know the community', ar: 'تعرّف على المجتمع' },
    description: { en: 'Build a shared baseline from population, gender, health, education, water and livelihoods evidence.', ar: 'كوّن خط أساس مشتركاً من أدلة السكان والنوع الاجتماعي والصحة والتعليم والمياه وسبل العيش.' },
    outcomes: { en: ['Navigate the map and combine layers.', 'Search, select and inspect a community profile.', 'Interpret population and vulnerability symbols.', 'Export CSV and print a profile.'], ar: ['التنقل في الخريطة ودمج الطبقات.', 'البحث عن مجتمع واختياره وفحص ملفه التعريفي.', 'تفسير رموز السكان والهشاشة.', 'تصدير البيانات بصيغة CSV وطباعة الملف التعريفي.'] },
    required: { en: 'Demo sign-in supplied for the supervised workshop exercise.', ar: 'بيانات دخول تجريبية للتمرين الخاضع للإشراف في الورشة.' },
    source: { en: 'Module 1 of the English and Arabic training manuals.', ar: 'الوحدة 1 من دليلي التدريب العربي والإنجليزي.' },
    sections: [
      {
        id: 'community-map', eyebrow: { en: 'Understand the interface', ar: 'افهم الواجهة' }, title: { en: 'Three areas, one map', ar: 'ثلاث مناطق وخريطة واحدة' },
        body: { en: ['After sign-in, work across the top bar, the left control panel and the map canvas.', 'The control panel contains community search, filters, layers and a legend. The map combines communities, administrative boundary, facilities, water sources and livestock information.'], ar: ['بعد تسجيل الدخول، استخدم الشريط العلوي ولوحة التحكم اليسرى ومساحة الخريطة.', 'تحتوي لوحة التحكم على بحث المجتمعات وعوامل التصفية والطبقات ومفتاح الرموز. وتجمع الخريطة المجتمعات والحدود الإدارية والمرافق ومصادر المياه والثروة الحيوانية.'] },
        points: { en: ['Circle size shows population category.', 'Circle color groups vulnerable population.', 'The dashed line marks the Reifi Kassala locality boundary.'], ar: ['يعكس حجم الدائرة فئة السكان.', 'يعكس لون الدائرة نطاق الأشخاص الأكثر هشاشة.', 'يمثل الخط المتقطع حدود محلية ريفي كسلا.'] },
        note: { en: 'Demonstrate layer combination with communities plus one service layer. Keep terminology tied to the live labels visible on screen.', ar: 'اعرض دمج المجتمعات مع طبقة خدمة واحدة. اربط المصطلحات بتسميات الواجهة الحية الظاهرة.' },
        dss: 'community',
      },
      {
        id: 'community-profile', eyebrow: { en: 'Read the profile', ar: 'اقرأ الملف' }, title: { en: 'From a map point to sector evidence', ar: 'من نقطة على الخريطة إلى أدلة قطاعية' },
        body: { en: ['Selecting a community opens a profile with Overview, Demographics, Gender, Health, Education, Water and Livelihoods tabs.', 'The Gender tab supports gender-responsive planning by presenting sex-disaggregated indicators, but those figures are context, not a complete assessment of inequality or service access.'], ar: ['يؤدي اختيار المجتمع إلى فتح ملف تعريفي يضم تبويبات: نظرة عامة، والديموغرافيا، والنوع الاجتماعي، والصحة، والتعليم، والمياه، وسبل العيش.', 'يدعم تبويب النوع الاجتماعي التخطيط المراعي للنوع الاجتماعي بعرض مؤشرات مفصلة حسب الجنس، لكنها توفر سياقاً فقط ولا تمثل تقييماً كاملاً لعدم المساواة أو الوصول إلى الخدمات.'] },
        quiz: { question: { en: 'Where should you go for sex-disaggregated planning indicators?', ar: 'إلى أين تذهب لمؤشرات التخطيط المفصلة حسب الجنس؟' }, options: { en: ['Gender tab', 'Basemap menu', 'Print dialog'], ar: ['تبويب النوع الاجتماعي', 'قائمة الخريطة الأساسية', 'نافذة الطباعة'] }, correct: 0, feedback: { en: 'The Gender tab consolidates female population, women aged 15-49 and female-headed household indicators.', ar: 'يجمع تبويب النوع الاجتماعي سكان الإناث والنساء في سن 15-49 والأسر التي ترأسها امرأة.' } },
        dss: 'community',
      },
      {
        id: 'community-exercise', eyebrow: { en: 'Guided lab', ar: 'تطبيق عملي موجه' }, title: { en: 'Build a community evidence brief', ar: 'أنشئ موجز أدلة لمجتمع' },
        body: { en: ['Work in pairs. Use evidence from one community rather than relying on map appearance alone.'], ar: ['اعملوا في أزواج. استخدموا أدلة مجتمع واحد بدلاً من الاعتماد على مظهر الخريطة وحده.'] },
        steps: { en: ['Sign in and enable Communities plus health-facility layers.', 'Find one higher-population community in a vulnerable-population range of 1,000-1,999 or above.', 'Record total population and female population share.', 'Inspect Health and Education and note one service gap.', 'Export the CSV and print the full profile.'], ar: ['سجّل الدخول وفعّل طبقة المجتمعات المحلية وطبقات المرافق الصحية.', 'اعثر على مجتمع ذي عدد سكان مرتفع ونطاق هشاشة بين 1,000 و1,999 أو أكثر.', 'سجّل إجمالي السكان ونسبة السكان من الإناث.', 'افحص تبويبي الصحة والتعليم وسجّل فجوة خدمة واحدة.', 'صدّر ملف CSV واطبع الملف التعريفي الكامل.'] },
        note: { en: 'The manual includes demo credentials. Use them only in the supervised training context and never imply that the application is public.', ar: 'يتضمن الدليل بيانات دخول تجريبية. استخدمها فقط في سياق التدريب الخاضع للإشراف ولا توحي بأن التطبيق مفتوح للجميع.' },
        dss: 'community',
      },
      {
        id: 'community-summary', eyebrow: { en: 'Module checkpoint', ar: 'ملخص الوحدة' }, title: { en: 'Community evidence becomes the reference layer', ar: 'تصبح أدلة المجتمع الطبقة المرجعية' },
        body: { en: ['The Community Baseline is the authoritative community-level reference in the Kassala pilot. Its value is not the profile alone, but the ability to trace later targeting and prioritization decisions back to community evidence.'], ar: ['خط أساس المجتمع هو المرجع الموثوق على مستوى المجتمع في تجربة كسلا. لا تكمن قيمته في الملف وحده، بل في إمكانية ربط قرارات الاستهداف وترتيب الأولويات اللاحقة بأدلة المجتمع.'] },
        points: { en: ['Combine layers to build context.', 'Use profile tabs to avoid relying on a single map symbol.', 'Export evidence for offline review and budget discussion.'], ar: ['ادمج الطبقات لبناء السياق.', 'استخدم تبويبات الملف لتفادي الاعتماد على رمز خريطة واحد.', 'صدّر الأدلة للمراجعة غير المتصلة ومناقشات الموازنة.'] },
      },
    ],
  },
  {
    id: 'targeting', number: '02', minutes: 75,
    title: { en: 'Spatial Area Targeting Tool', ar: 'أداة الاستهداف المكاني للمناطق' },
    shortTitle: { en: 'Locate service gaps', ar: 'حدد فجوات الخدمات' },
    description: { en: 'Compare demand with accessible supply and turn two layers into an evidence-based service gap.', ar: 'قارن الطلب بالعرض الذي يمكن الوصول إليه وحوّل طبقتين إلى فجوة خدمة قائمة على الأدلة.' },
    outcomes: { en: ['Pair demand and accessibility layers.', 'Apply a context-appropriate travel-time threshold.', 'Inspect demand-point evidence.', 'Use the Service Gap Hotspot view.'], ar: ['إقران طبقات الطلب والوصول.', 'تطبيق عتبة زمن سفر مناسبة للسياق.', 'فحص أدلة نقطة الطلب.', 'استخدام عرض بؤرة فجوة الخدمة.'] },
    required: { en: 'Module 1 concepts: community, demand and service evidence.', ar: 'مفاهيم الوحدة 1: المجتمع والطلب وأدلة الخدمة.' },
    source: { en: 'Module 2 of the English and Arabic training manuals.', ar: 'الوحدة 2 من دليلي التدريب العربي والإنجليزي.' },
    sections: [
      {
        id: 'targeting-overlay', eyebrow: { en: 'Core comparison', ar: 'المقارنة الأساسية' }, title: { en: 'Demand outside supply', ar: 'طلب خارج نطاق العرض' },
        body: { en: ['The Spatial Area Targeting Tool organizes layers by sector. Each sector combines a demand layer showing need with an accessibility layer showing reach to functioning facilities.', 'Turning on both layers reveals the gap: demand points outside the relevant accessibility catchment represent need that is not currently met within the chosen travel time.'], ar: ['تنظم أداة الاستهداف المكاني الطبقات حسب القطاع. يجمع كل قطاع طبقة طلب تُظهر الحاجة مع طبقة وصول تُظهر القدرة على الوصول إلى مرافق عاملة.', 'يكشف تشغيل الطبقتين الفجوة: تمثل نقاط الطلب الواقعة خارج نطاق الوصول ذي الصلة احتياجاً لا يُلبّى حالياً ضمن زمن السفر المختار.'] },
        note: { en: 'Demand plus supply is the minimum analytical pair. Ask participants what changes if only one layer is switched on.', ar: 'الطلب مع العرض هو الحد الأدنى للزوج التحليلي. اسأل المشاركين ماذا يتغير لو فُعّلت طبقة واحدة.' },
        dss: 'targeting',
      },
      {
        id: 'targeting-thresholds', eyebrow: { en: 'Travel time', ar: 'زمن السفر' }, title: { en: 'Thresholds depend on the journey', ar: 'تتغير العتبات بحسب الرحلة' },
        body: { en: ['For maternal and child health, the manual uses 15 minutes one way as a 30-minute round-trip planning threshold. A daily school journey is different and may use a longer one-way threshold; the exact live-tool threshold should be confirmed.', 'The defensible threshold depends on who travels, how often, and the nature of the journey. It is not a universal map legend.'], ar: ['لصحة الأم والطفل يستخدم الدليل 15 دقيقة في اتجاه واحد كعتبة تخطيط ذهاباً وإياباً لمدة 30 دقيقة. تختلف الرحلة اليومية للمدرسة وقد تستخدم عتبة أطول؛ ينبغي تأكيد العتبة الحية للأداة.', 'تعتمد العتبة المبررة على من يسافر وعدد مرات السفر وطبيعة الرحلة. وهي ليست تسمية عالمية ثابتة للخريطة.'] },
        quiz: { question: { en: 'Why can a 15-minute one-way health threshold represent a 30-minute journey?', ar: 'لماذا قد تمثل عتبة صحية 15 دقيقة في اتجاه واحد رحلة مدتها 30 دقيقة؟' }, options: { en: ['It assumes a round trip.', 'It changes every map unit.', 'It includes population growth.'], ar: ['لأنها تفترض رحلة ذهاباً وإياباً.', 'لأنها تغير وحدة كل خريطة.', 'لأنها تتضمن النمو السكاني.'] }, correct: 0, feedback: { en: 'The manual frames 15 minutes each way as a 30-minute total journey for the selected population group.', ar: 'يضع الدليل 15 دقيقة في كل اتجاه كرحلة إجمالية مدتها 30 دقيقة للفئة المختارة.' } },
      },
      {
        id: 'targeting-hotspots', eyebrow: { en: 'Bivariate view', ar: 'العرض ثنائي المتغير' }, title: { en: 'Ask demand and supply at once', ar: 'اسأل عن الطلب والعرض معاً' },
        body: { en: ['The Service Gap Hotspot tab generalizes the same comparison by selecting any demand layer and any supply layer.', 'The manual describes maroon-only areas as high-demand locations with effectively no matching supply. Confirm the live class breaks, labels and color ramp before presenting them as fixed.'], ar: ['يعمّم تبويب بؤر فجوات الخدمات المقارنة نفسها باختيار أي طبقة طلب وأي طبقة عرض.', 'يصف الدليل المناطق القرمزية بأنها مواقع طلب مرتفع مع عدم وجود عرض مماثل فعلياً. أكد فواصل الفئات والتسميات وتدرج الألوان الحي قبل عرضه كثابت.'] },
        dss: 'targeting',
      },
      {
        id: 'targeting-exercise', eyebrow: { en: 'Your turn: Water', ar: 'دورك: المياه' }, title: { en: 'Find unmet household water demand', ar: 'حدد الطلب غير الملبّى للمياه المنزلية' },
        body: { en: ['Use the same demand-versus-accessibility method in Water and Sanitation. State the threshold before selecting a community.'], ar: ['استخدم منهج الطلب مقابل الوصول نفسه في المياه والصرف الصحي. حدّد العتبة قبل اختيار المجتمع.'] },
        steps: { en: ['Enable Population without adequate water.', 'Enable Access to functioning water sources.', 'Choose and justify a household travel-time threshold.', 'Identify two or three demand points outside the catchment.', 'Record the popup figures and justify which location should be prioritized.'], ar: ['فعّل طبقة السكان الذين لا يحصلون على مياه كافية.', 'فعّل طبقة الوصول إلى مصادر المياه العاملة.', 'اختر عتبة زمن سفر للأسرة وفسّرها.', 'حدد نقطتي أو ثلاث نقاط طلب خارج نطاق الوصول.', 'سجّل القيم الظاهرة في النافذة المنبثقة وبرّر الموقع الذي ينبغي منحه الأولوية.'] },
        dss: 'targeting',
      },
    ],
  },
  {
    id: 'risk', number: '03', minutes: 70,
    title: { en: 'Hazard and Risk Tool', ar: 'أداة الأخطار والمخاطر' },
    shortTitle: { en: 'See overlapping risk', ar: 'رصد تداخل الأخطار والهشاشة' },
    description: { en: 'Combine one hazard and one vulnerability indicator to locate where coordinated action is most urgent.', ar: 'ادمج خطراً واحداً ومؤشر هشاشة واحداً لتحديد المواضع التي يكون فيها العمل المنسق أكثر إلحاحاً.' },
    outcomes: { en: ['Distinguish hazard, vulnerability and risk.', 'Select one indicator from each dropdown.', 'Read the bivariate hexagon map.', 'Compare alternatives and verify results responsibly.'], ar: ['التمييز بين الخطر والهشاشة والمخاطر.', 'اختيار مؤشر من كل قائمة.', 'قراءة الخريطة السداسية ثنائية المتغير.', 'مقارنة البدائل والتحقق من النتائج بمسؤولية.'] },
    required: { en: 'Module 2 service-gap evidence and basic map-reading skills.', ar: 'أدلة فجوات الخدمات من الوحدة 2 ومهارات أساسية لقراءة الخرائط.' },
    source: { en: 'Module 3 of the English and Arabic training manuals.', ar: 'الوحدة 3 من دليلي التدريب العربي والإنجليزي.' },
    sections: [
      {
        id: 'risk-concepts', eyebrow: { en: 'Foundations', ar: 'المفاهيم الأساسية' }, title: { en: 'Hazard meets vulnerability', ar: 'حيث يلتقي الخطر بالهشاشة' },
        body: { en: ['A hazard is an event or process that may cause harm. Vulnerability describes characteristics that increase harm and reduce the ability to recover. Risk emerges where the two coincide.', 'The tool does not calculate one final risk score. It combines two selected indicators into a bivariate map so planners can inspect the overlap.'], ar: ['الخطر حدث أو عملية قد تسبب ضرراً. وتصف الهشاشة الخصائص التي تزيد الضرر وتقلل القدرة على التعافي. تنشأ المخاطر عندما يتزامن الخطر والهشاشة.', 'لا تحسب الأداة درجة مخاطر نهائية واحدة. بل تدمج مؤشرين مختارين في خريطة ثنائية المتغير كي يتمكن المخططون من فحص مناطق التداخل.'] },
        quiz: { question: { en: 'Does the Risk Hotspot tool produce a single automatic risk score?', ar: 'هل تنتج أداة بؤر المخاطر درجة مخاطر تلقائية واحدة؟' }, options: { en: ['Yes, one final score.', 'No, it displays the overlap of two selected indicators.'], ar: ['نعم، درجة نهائية واحدة.', 'لا، تعرض تداخل مؤشرين مختارين.'] }, correct: 1, feedback: { en: 'Use the bivariate result to locate patterns, then verify it with other evidence.', ar: 'استخدم النتيجة الثنائية لتحديد الأنماط، ثم تحقق منها بأدلة أخرى.' } },
        dss: 'risk',
      },
      {
        id: 'risk-read-map', eyebrow: { en: 'Read the map', ar: 'اقرأ الخريطة' }, title: { en: 'Three colors, three questions', ar: 'ثلاثة ألوان وثلاثة أسئلة' },
        body: { en: ['Dark brown marks high values for both selected indicators. Dark red marks high hazard with lower vulnerability for the selected indicator. Dark green marks higher vulnerability with lower hazard.', 'The guide wording and meanings follow the selected variables. Confirm the live guide because it is written in population terms while the vulnerability dropdown supports many indicators.'], ar: ['يشير اللون البني الأغمق إلى قيم مرتفعة لكل من المؤشرين المختارين. ويدل الأحمر الأغمق على خطر مرتفع وهشاشة أقل وفق المؤشر المختار. أما الأخضر الأغمق فيشير إلى هشاشة أعلى وخطر أقل.', 'تتبع صياغة دليل القراءة ومعانيه المتغيرين المختارين. أكّد دليل القراءة في الأداة الحية، إذ قد تكون صياغته مرتبطة بالسكان بينما توفر قائمة الهشاشة مؤشرات متعددة.'] },
        points: { en: ['Brown: both high.', 'Red: hazard high, selected vulnerability lower.', 'Green: selected vulnerability high, hazard lower.'], ar: ['البني: كلا المؤشرين مرتفع.', 'الأحمر: الخطر مرتفع والهشاشة المختارة أقل.', 'الأخضر: الهشاشة المختارة مرتفعة والخطر أقل.'] },
        dss: 'risk',
      },
      {
        id: 'risk-examples', eyebrow: { en: 'Worked examples', ar: 'أمثلة محلولة' }, title: { en: 'Change the question, not the tool', ar: 'غيّر السؤال لا الأداة' },
        body: { en: ['Flood plus Total population asks where many people could be affected. Conflict intensity plus Uprooted people asks where violence and displacement coincide.', 'Switching to Female population asks a different planning question and helps identify whether the same locations stand out for women and girls.'], ar: ['يسأل فيضان مضافاً إلى إجمالي السكان أين يمكن أن يتأثر أشخاص كثيرون. ويسأل شدة النزاع مضافاً إلى النازحين أين يتزامن العنف والنزوح.', 'الانتقال إلى السكان الإناث يطرح سؤالاً تخطيطياً مختلفاً ويساعد على معرفة ما إذا كانت المواقع نفسها تبرز للنساء والفتيات.'] },
        dss: 'risk',
      },
      {
        id: 'risk-exercise', eyebrow: { en: 'Your turn', ar: 'دورك الآن' }, title: { en: 'Where could flooding deepen food insecurity?', ar: 'أين قد يزيد الفيضان انعدام الأمن الغذائي؟' },
        body: { en: ['Use multiple vulnerability indicators to test whether the same areas remain priorities.'], ar: ['استخدم عدة مؤشرات هشاشة لاختبار ما إذا كانت المناطق نفسها تظل أولويات.'] },
        steps: { en: ['Choose Flood 100 year return periods.', 'Choose Hunger and identify two or three dark-brown areas.', 'Repeat with Economic deprivation and Health vulnerability.', 'Identify locations that remain dark across combinations.', 'Name what should be checked on the ground or in the community profile.'], ar: ['اختر مؤشر الفيضان بفترة عودة 100 عام.', 'اختر الجوع وحدد منطقتين أو ثلاث مناطق بلون بني أغمق.', 'كرر التحليل مع الحرمان الاقتصادي وهشاشة الصحة.', 'حدد المواقع التي تظل داكنة عبر التركيبات.', 'اذكر ما ينبغي التحقق منه ميدانياً أو في الملف التعريفي للمجتمع.'] },
        dss: 'risk',
      },
      {
        id: 'risk-summary', eyebrow: { en: 'Use responsibly', ar: 'استخدم النتائج بمسؤولية' }, title: { en: 'A map that tells you where to look', ar: 'خريطة تخبرك أين تنظر' },
        body: { en: ['The map shows relative patterns, not exact risk levels. The 100-year flood is a rare-event hazard indicator, not a forecast of when a flood will occur.', 'Note the source and period of each selected layer, then verify hotspots with community profiles and service-gap evidence.'], ar: ['تُظهر الخريطة أنماطاً نسبية لا مستويات مخاطر دقيقة. مؤشر فيضان المئة عام خطر لحدث نادر وليس توقعاً بموعد حدوث الفيضان.', 'دوّن مصدر كل طبقة مختارة وفترتها، ثم تحقق من البؤر بملفات المجتمعات وأدلة فجوات الخدمات.'] },
      },
    ],
  },
  {
    id: 'mcda', number: '04', minutes: 85,
    title: { en: 'Multiple Criteria Decision Analysis', ar: 'تحليل القرار متعدد المعايير' },
    shortTitle: { en: 'Compare priorities', ar: 'قارن الأولويات' },
    description: { en: 'Make a prioritization transparent, repeatable and open to alternatives by combining weighted criteria.', ar: 'اجعل ترتيب الأولويات شفافاً وقابلاً للتكرار ومفتوحاً للبدائل من خلال دمج معايير موزونة.' },
    outcomes: { en: ['Choose a short set of decision criteria.', 'Assign weights totaling 100.', 'Check class direction and run the model.', 'Test sensitivity and document a defensible shortlist.'], ar: ['اختيار مجموعة قصيرة من معايير القرار.', 'إسناد أوزان يبلغ مجموعها 100.', 'التحقق من اتجاه الفئات وتشغيل النموذج.', 'اختبار الحساسية وتوثيق قائمة مختصرة قابلة للدفاع.'] },
    required: { en: 'Community, service-gap and hazard evidence from Modules 1-3.', ar: 'أدلة المجتمع وفجوات الخدمات والأخطار من الوحدات 1-3.' },
    source: { en: 'Module 4 of the English and Arabic training manuals.', ar: 'الوحدة 4 من دليلي التدريب العربي والإنجليزي.' },
    sections: [
      {
        id: 'mcda-model', eyebrow: { en: 'Decision logic', ar: 'منطق القرار' }, title: { en: 'Four ideas make the model legible', ar: 'أربع أفكار تجعل النموذج مفهوماً' },
        body: { en: ['MCDA combines criteria, classes and scores, weights, and a weighted overlay. The user decides what matters and how much it matters; the tool then combines values into a suitability surface.', 'The model supports a decision. It does not replace stakeholder judgement, site visits, community engagement, legal verification or responsible approval.'], ar: ['يجمع تحليل القرار متعدد المعايير بين المعايير والفئات والدرجات والأوزان والتراكب الموزون. يقرر المستخدم ما يهم ومدى أهميته، ثم تجمع الأداة القيم في سطح ملاءمة.', 'يدعم النموذج القرار ولا يستبدل حكم أصحاب المصلحة أو الزيارات الميدانية أو مشاركة المجتمع أو التحقق القانوني أو الموافقة المسؤولة.'] },
        points: { en: ['Criteria: layers that matter.', 'Classes and scores: suitability within each layer.', 'Weights: relative importance, totaling 100.', 'Weighted overlay: weighted class values added by location.'], ar: ['المعايير: الطبقات المهمة.', 'الفئات والدرجات: الملاءمة داخل كل طبقة.', 'الأوزان: الأهمية النسبية ويبلغ مجموعها 100.', 'التراكب الموزون: جمع قيم الفئات الموزونة في كل موقع.'] },
        dss: 'mcda',
      },
      {
        id: 'mcda-steps', eyebrow: { en: 'Four steps', ar: 'أربع خطوات' }, title: { en: 'Select, weight, run, explain', ar: 'اختر وازن وشغّل واشرح' },
        body: { en: ['Select three to five criteria, assign weights in the Design Model panel, confirm class values point toward suitability, and run the model only when the weights total 100.', 'Create charting percentages to show the share of area in each result class. Then change a weight, keep the total at 100 and compare the new result.'], ar: ['اختر من ثلاثة إلى خمسة معايير، وأسند الأوزان في لوحة تصميم النموذج، وتأكد من أن قيم الفئات تتجه نحو الملاءمة، ولا تشغّل النموذج إلا إذا كان المجموع 100.', 'أنشئ نسب المخطط لعرض حصة المساحة في كل فئة نتيجة. ثم غيّر وزناً واحفظ المجموع عند 100 وقارن النتيجة الجديدة.'] },
        quiz: { question: { en: 'When can the model be run?', ar: 'متى يمكن تشغيل النموذج؟' }, options: { en: ['Whenever one layer is selected.', 'When the assigned weights add to exactly 100.', 'Only after a site visit.'], ar: ['عند اختيار طبقة واحدة.', 'عندما يبلغ مجموع الأوزان 100 بالضبط.', 'بعد الزيارة الميدانية فقط.'] }, correct: 1, feedback: { en: 'Weights must total exactly 100, and class directions must be checked before trusting the output.', ar: 'يجب أن يبلغ مجموع الأوزان 100 بالضبط، وأن تُفحص اتجاهات الفئات قبل الوثوق بالناتج.' } },
        dss: 'mcda',
      },
      {
        id: 'mcda-example', eyebrow: { en: 'Worked example', ar: 'مثال محلول' }, title: { en: 'Siting a primary health facility', ar: 'اختيار موقع مرفق رعاية صحية أولية' },
        body: { en: ['The manual demonstrates a 100-point model: Population 35, accessibility to health 30, flood hazard 20, and road accessibility 15.', 'High population and greater unmet health-service need score toward suitability. Lower flood hazard and closer road access make the site more suitable. Final zones still require local verification.'], ar: ['يعرض الدليل نموذجاً من 100 نقطة: السكان 35، والوصول إلى الصحة 30، وخطر الفيضان 20، والوصول إلى الطريق 15.', 'يزيد ارتفاع السكان وزيادة الحاجة غير الملباة للخدمة الصحية من الملاءمة. يزيد انخفاض خطر الفيضان وقرب الطريق من الملاءمة. تبقى المناطق النهائية بحاجة إلى تحقق محلي.'] },
        note: { en: 'Confirm the live layer names, classification scales and exclusions before using the worked weights in delivery.', ar: 'أكد أسماء الطبقات الحية ومقاييس التصنيف والاستثناءات قبل استخدام الأوزان في التقديم.' },
        dss: 'mcda',
      },
      {
        id: 'mcda-exercise', eyebrow: { en: 'Capstone lab', ar: 'تطبيق ختامي' }, title: { en: 'Choose a school-priority scenario', ar: 'اختر سيناريو أولوية لمدرسة' },
        body: { en: ['Create a model for a new primary school. The most useful result is not just a map; it is an explainable sequence of evidence and choices.'], ar: ['أنشئ نموذجاً لمدرسة ابتدائية جديدة. ليست النتيجة الأكثر فائدة خريطة فقط، بل تسلسل قابل للشرح من الأدلة والاختيارات.'] },
        steps: { en: ['Choose three or four available layers relevant to school siting.', 'Assign weights totaling exactly 100 and write the reason for each.', 'Check that more suitable classes score higher.', 'Run and chart the model; record the most suitable share.', 'Change one weight by ten points, adjust another, and rerun.', 'Identify zones that remain suitable and name the checks required before approval.'], ar: ['اختر ثلاث أو أربع طبقات متاحة تتصل بموقع المدرسة.', 'أسند أوزاناً يبلغ مجموعها 100 واكتب سبب كل وزن.', 'تحقق من أن الفئات الأكثر ملاءمة تحصل على درجات أعلى.', 'شغّل النموذج وارسم النتائج وسجّل حصة الأكثر ملاءمة.', 'غيّر وزناً بعشر نقاط وعدّل وزناً آخر ثم أعد التشغيل.', 'حدد المناطق التي تبقى ملائمة واذكر الفحوص اللازمة قبل الموافقة.'] },
        dss: 'mcda',
      },
      {
        id: 'mcda-capstone', eyebrow: { en: 'Group presentation', ar: 'عرض المجموعة' }, title: { en: 'Turn the evidence chain into a budget discussion', ar: 'حوّل سلسلة الأدلة إلى مناقشة للموازنة' },
        body: { en: ['Present the community evidence, service gap, risk overlap, MCDA scenario and gender implications as one traceable chain. Explain the assumptions and the verification still needed.', 'The concept note does not provide a detailed grading rubric, so the platform uses an evidence checklist rather than invented scores.'], ar: ['اعرض أدلة المجتمع، وفجوة الخدمات، وتداخل الخطر والهشاشة، وسيناريو تحليل القرار، والآثار المتعلقة بالنوع الاجتماعي كسلسلة واحدة قابلة للتتبع. اشرح الافتراضات وما يزال مطلوباً من تحقق.', 'لا تقدم المذكرة المفاهيمية أداة تقييم تفصيلية؛ لذلك تستخدم المنصة قائمة تحقق للأدلة بدلاً من درجات مختلقة.'] },
        points: { en: ['What community evidence supports the need?', 'What demand is outside accessible supply?', 'What risk overlap matters?', 'Which MCDA weights were chosen and why?', 'What would a gender-responsive response change?', 'What must be verified before a budget or site decision?'], ar: ['ما أدلة المجتمع التي تدعم الحاجة؟', 'ما الطلب الواقع خارج نطاق الخدمة المتاحة؟', 'ما تداخل الخطر والهشاشة الذي يهمنا؟', 'ما الأوزان المختارة في تحليل القرار ولماذا؟', 'ماذا تغيّر الاستجابة المراعية للنوع الاجتماعي؟', 'ما الذي يجب التحقق منه قبل اتخاذ قرار بالموازنة أو الموقع؟'] },
      },
    ],
  },
]

export const ui = {
  en: {
    brand: 'LRIP-DSS Learning Platform', brandSub: 'Kassala Training of Trainers', home: 'Home', modules: 'Modules', about: 'Course', dss: 'Open DSS', learn: 'Participant mode', trainer: 'Trainer mode', start: 'Start learning', openDss: 'Open DSS application', search: 'Search training', language: 'Language', progress: 'Course progress', completed: 'completed', mins: 'min', required: 'Required knowledge', source: 'Content source', outcomes: 'Learning outcomes', module: 'Module', section: 'Section', next: 'Next section', previous: 'Previous', markComplete: 'Mark section complete', completedSection: 'Section completed', continue: 'Continue to next module', keyPoints: 'Key points', exercise: 'Guided exercise', trainerNote: 'Trainer note', showNotes: 'Show trainer notes', hideNotes: 'Hide trainer notes', present: 'Full screen', exit: 'Exit trainer mode', openWorkspace: 'Try embedded workspace', newTab: 'Open in new tab', workspaceTitle: 'Live DSS workspace', workspaceHelp: 'If the DSS does not appear, its server may block embedded views. Your learning position is preserved; use the new-tab action instead.', sourceCaveat: 'Live interface labels and layer definitions should be confirmed before delivery.', check: 'Check answer', correct: 'Correct', review: 'Review the explanation and try again.', coursePath: 'Your learning path', workshop: '3 days · 12 live hours · practical ToT', heroKicker: 'Interactive Training of Trainers', heroTitle: 'Move from spatial evidence to informed action.', heroText: 'A bilingual, hands-on workshop environment for understanding communities, locating service gaps, reading overlapping risks, and comparing priorities.', searchPlaceholder: 'Search modules, exercises and concepts…', allModules: 'Explore the workshop modules', capstone: 'Final group exercise', capstoneText: 'Connect community evidence, service access, risk and MCDA into a traceable area-targeting proposal.', noResults: 'No matching training content.', close: 'Close', credentials: 'Credential required', open: 'Open application', print: 'Print page', reset: 'Reset progress', resetConfirm: 'Reset all local progress?', verified: 'Source-grounded content', footer: 'UNDP Sudan · UNITAR-UNOSAT · LRIP-DSS Kassala pilot', modeLabel: 'Learning mode', jump: 'Jump to content', dssLink: 'Live DSS link', external: 'Opens in a new tab', embedNotice: 'Embedded view may be unavailable', trainerShortcut: 'Use ← and → to move. Press Esc to leave full screen.', evidenceGap: 'Editorial gap recorded: no detailed GRB activity or capstone rubric was defined in the source materials.',
  },
  ar: {
    brand: 'منصة تعلّم LRIP-DSS', brandSub: 'تدريب المدربين في كسلا', home: 'الرئيسية', modules: 'الوحدات', about: 'عن الدورة', dss: 'افتح نظام دعم القرار', learn: 'وضع المشارك', trainer: 'وضع المدرب', start: 'ابدأ التعلّم', openDss: 'افتح تطبيق نظام دعم القرار', search: 'ابحث في التدريب', language: 'اللغة', progress: 'تقدّم الدورة', completed: 'مكتمل', mins: 'دقيقة', required: 'المتطلبات السابقة', source: 'مصدر المحتوى', outcomes: 'نواتج التعلّم', module: 'الوحدة', section: 'القسم', next: 'القسم التالي', previous: 'السابق', markComplete: 'وضع علامة اكتمال القسم', completedSection: 'اكتمل القسم', continue: 'انتقل إلى الوحدة التالية', keyPoints: 'النقاط الرئيسية', exercise: 'تمرين موجه', trainerNote: 'ملاحظة للمدرب', showNotes: 'إظهار ملاحظات المدرب', hideNotes: 'إخفاء ملاحظات المدرب', present: 'ملء الشاشة', exit: 'الخروج من وضع المدرب', openWorkspace: 'جرّب مساحة العمل المضمّنة', newTab: 'افتح في تبويب جديد', workspaceTitle: 'مساحة العمل الحية لنظام دعم القرار', workspaceHelp: 'إذا لم يظهر النظام، فقد يمنع الخادم عرضه داخل الصفحة. يبقى موضعك في التدريب محفوظاً؛ استخدم خيار فتحه في تبويب جديد.', sourceCaveat: 'يجب تأكيد تسميات الواجهة الحية وتعريفات الطبقات قبل تقديم التدريب.', check: 'تحقق من الإجابة', correct: 'صحيح', review: 'راجع الشرح وحاول مرة أخرى.', coursePath: 'مسار التعلّم', workshop: '3 أيام · 12 ساعة تدريبية · تدريب عملي للمدربين', heroKicker: 'تدريب تفاعلي للمدربين', heroTitle: 'من الأدلة المكانية إلى عمل مدروس.', heroText: 'بيئة ورشة ثنائية اللغة وعملية لفهم المجتمعات وتحديد فجوات الخدمات وقراءة تداخل المخاطر ومقارنة الأولويات.', searchPlaceholder: 'ابحث في الوحدات والتمارين والمفاهيم…', allModules: 'استكشف وحدات الورشة', capstone: 'التمرين الجماعي الختامي', capstoneText: 'اربط أدلة المجتمع والوصول إلى الخدمات والمخاطر وتحليل القرار في مقترح استهداف مكاني قابل للتتبع.', noResults: 'لا توجد محتويات مطابقة.', close: 'إغلاق', credentials: 'يتطلب بيانات دخول', open: 'افتح التطبيق', print: 'اطبع الصفحة', reset: 'إعادة تعيين التقدّم', resetConfirm: 'هل تريد إعادة تعيين كل التقدّم المحفوظ محلياً؟', verified: 'محتوى مستند إلى المصادر', footer: 'برنامج الأمم المتحدة الإنمائي · يونيتار/يونوسات · تجربة LRIP-DSS في كسلا', modeLabel: 'وضع التعلّم', jump: 'انتقل إلى المحتوى', dssLink: 'رابط نظام دعم القرار الحي', external: 'يفتح في تبويب جديد', embedNotice: 'قد لا يتاح العرض المضمّن', trainerShortcut: 'استخدم السهم الأيسر للانتقال إلى التالي والسهم الأيمن للعودة. اضغط Esc للخروج من ملء الشاشة.', evidenceGap: 'فجوة تحريرية موثقة: لم تحدد المصادر نشاطاً تفصيلياً للموازنة المراعية للنوع الاجتماعي أو أداة تقييم للتمرين الختامي.',
  },
} as const
