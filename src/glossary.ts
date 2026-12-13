import type { Language } from './content'

export type GlossaryTerm = {
  id: string
  category: Record<Language, string>
  term: Record<Language, string>
  acronym?: string
  definition: Record<Language, string>
  example: Record<Language, string>
  related: string[]
  links: Array<{ label: Record<Language, string>; url: string }>
}

export const glossary: GlossaryTerm[] = [
  {
    id: 'lrip-dss', category: { en: 'Programme and systems', ar: 'البرنامج والنظم' },
    term: { en: 'Localized Risk-Informed Planning and Decision Support System', ar: 'نظام التخطيط المحلي المستنير بالمخاطر ودعم القرار' }, acronym: 'LRIP-DSS',
    definition: { en: 'A localized system that combines geographic, social, economic and risk information to help state and locality planners compare needs and intervention options.', ar: 'نظام محلي يجمع المعلومات الجغرافية والاجتماعية والاقتصادية ومعلومات المخاطر لمساعدة المخططين على مستوى الولاية والمحلية في مقارنة الاحتياجات وخيارات التدخل.' },
    example: { en: 'In Kassala, LRIP-DSS connects community evidence, service gaps, hazard overlap and MCDA prioritization in one planning sequence.', ar: 'في كسلا، يربط النظام أدلة المجتمعات، وفجوات الخدمات، وتداخل الأخطار والهشاشة، وترتيب الأولويات بتحليل القرار متعدد المعايير في مسار تخطيطي واحد.' },
    related: ['DSS', 'GR-DSS', 'ABD'], links: [{ label: { en: 'Kassala Area-Based Planning Platform', ar: 'منصة كسلا للتخطيط القائم على المناطق' }, url: 'https://unosat-rm.cern.ch/apps/SDN/Kassala/' }],
  },
  {
    id: 'gr-dss', category: { en: 'Programme and systems', ar: 'البرنامج والنظم' },
    term: { en: 'Gender-Responsive, Risk-Informed Decision Support System', ar: 'نظام دعم القرار المراعي للنوع الاجتماعي والمستنير بالمخاطر' }, acronym: 'GR-DSS',
    definition: { en: 'The LRIP-DSS approach that uses risk evidence and gender-disaggregated context to support more inclusive planning and budgeting.', ar: 'نهج ضمن LRIP-DSS يستخدم أدلة المخاطر والسياق المفصل حسب النوع الاجتماعي لدعم تخطيط وموازنة أشمل.' },
    example: { en: 'Comparing female population or women aged 15–49 with service accessibility helps frame an inclusive planning question, but does not replace a full gender assessment.', ar: 'تساعد مقارنة السكان من الإناث أو النساء في سن 15–49 بإمكانية الوصول إلى الخدمات في صياغة سؤال تخطيطي أشمل، لكنها لا تستبدل تقييماً كاملاً للنوع الاجتماعي.' },
    related: ['LRIP-DSS', 'GRB', 'Indicator'], links: [{ label: { en: 'UNDP gender equality', ar: 'المساواة بين الجنسين في برنامج الأمم المتحدة الإنمائي' }, url: 'https://www.undp.org/our-focus/gender-equality' }],
  },
  {
    id: 'abd', category: { en: 'Planning approaches', ar: 'مناهج التخطيط' },
    term: { en: 'Area-Based Development', ar: 'التنمية القائمة على المناطق' }, acronym: 'ABD',
    definition: { en: 'A geographic framework that plans integrated action around the connected needs, actors and systems of a defined area.', ar: 'إطار جغرافي يخطط عملاً متكاملاً حول الاحتياجات والجهات والأنظمة المترابطة في منطقة محددة.' },
    example: { en: 'A locality can coordinate water, health, roads and livelihoods around the same communities rather than using disconnected sector plans.', ar: 'يمكن للمحلية تنسيق المياه والصحة والطرق وسبل العيش حول المجتمعات نفسها بدلاً من خطط قطاعية منفصلة.' },
    related: ['Spatial targeting', 'Baseline', 'GIS'], links: [{ label: { en: 'UNDP area-based development resources', ar: 'موارد التنمية القائمة على المناطق من برنامج الأمم المتحدة الإنمائي' }, url: 'https://www.undp.org/search?search_api_fulltext=area-based%20development' }],
  },
  {
    id: 'gis', category: { en: 'Geospatial foundations', ar: 'أساسيات جغرافية مكانية' },
    term: { en: 'Geographic Information System', ar: 'نظام المعلومات الجغرافية' }, acronym: 'GIS',
    definition: { en: 'Technology for storing, displaying and analysing information connected to a location. GIS places related data layers on the same map so spatial relationships can be examined.', ar: 'تقنية لتخزين المعلومات المرتبطة بموقع وعرضها وتحليلها. تضع نظم المعلومات الجغرافية طبقات البيانات ذات الصلة على الخريطة نفسها لفحص العلاقات المكانية.' },
    example: { en: 'Overlay communities, functioning health facilities and travel-time catchments to see which settlements lack reachable services.', ar: 'ادمج المجتمعات والمرافق الصحية العاملة ونطاقات زمن السفر لمعرفة المستوطنات التي لا تصل إلى خدمات متاحة.' },
    related: ['Layer', 'Geospatial data', 'Catchment'], links: [{ label: { en: 'USGS: What is GIS?', ar: 'هيئة المسح الجيولوجي الأمريكية: ما نظم المعلومات الجغرافية؟' }, url: 'https://www.usgs.gov/faqs/what-geographic-information-system-gis' }, { label: { en: 'Esri GIS overview', ar: 'مقدمة Esri إلى نظم المعلومات الجغرافية' }, url: 'https://www.esri.com/en-us/what-is-gis/overview' }],
  },
  {
    id: 'geospatial-data', category: { en: 'Geospatial foundations', ar: 'أساسيات جغرافية مكانية' },
    term: { en: 'Geospatial data', ar: 'البيانات الجغرافية المكانية' },
    definition: { en: 'Information linked to a place, represented as points, lines, areas, images or grid cells, with a coordinate reference system.', ar: 'معلومات مرتبطة بمكان، وتمثل كنقاط أو خطوط أو مساحات أو صور أو خلايا شبكية ضمن نظام إحداثيات مرجعي.' },
    example: { en: 'A school is a point, a road is a line, a locality is an area, and flood susceptibility can be a grid of cells.', ar: 'المدرسة نقطة، والطريق خط، والمحلية مساحة، ويمكن تمثيل قابلية الفيضانات في شبكة من الخلايا.' },
    related: ['GIS', 'Layer', 'Coordinate system'], links: [{ label: { en: 'OGC geospatial basics', ar: 'أساسيات البيانات الجغرافية المكانية من OGC' }, url: 'https://www.ogc.org/standards/' }],
  },
  {
    id: 'layer', category: { en: 'Geospatial foundations', ar: 'أساسيات جغرافية مكانية' },
    term: { en: 'Map layer', ar: 'طبقة الخريطة' },
    definition: { en: 'One thematic dataset displayed over a shared map, such as population, schools, roads, water sources or flood hazard.', ar: 'مجموعة بيانات موضوعية واحدة تُعرض فوق خريطة مشتركة، مثل السكان أو المدارس أو الطرق أو مصادر المياه أو خطر الفيضان.' },
    example: { en: 'Turning on health facilities and communities together lets the planner compare services with the people who need them.', ar: 'تفعيل المرافق الصحية والمجتمعات معاً يتيح للمخطط مقارنة الخدمات بالسكان المحتاجين إليها.' },
    related: ['GIS', 'Overlay', 'Indicator'], links: [{ label: { en: 'USGS GIS data basics', ar: 'أساسيات بيانات نظم المعلومات الجغرافية من USGS' }, url: 'https://www.usgs.gov/media/files/what-gis' }],
  },
  {
    id: 'overlay', category: { en: 'Geospatial analysis', ar: 'التحليل الجغرافي المكاني' },
    term: { en: 'Overlay', ar: 'التراكب' },
    definition: { en: 'Comparing or combining two or more spatial layers in one analysis to identify relationships between them.', ar: 'مقارنة طبقتين مكانيتين أو أكثر أو دمجهما في تحليل واحد لتحديد العلاقات فيما بينها.' },
    example: { en: 'Overlaying demand with a service catchment identifies need that lies outside reachable supply.', ar: 'يكشف تراكب الطلب مع نطاق الخدمة الاحتياج الواقع خارج العرض المتاح.' },
    related: ['Layer', 'Spatial targeting', 'Weighted overlay'], links: [{ label: { en: 'GIS overlay concepts', ar: 'مفاهيم التراكب في نظم المعلومات الجغرافية' }, url: 'https://desktop.arcgis.com/en/arcmap/latest/tools/spatial-analyst-toolbox/overlay-analysis.htm' }],
  },
  {
    id: 'coordinate-system', category: { en: 'Geospatial foundations', ar: 'أساسيات جغرافية مكانية' },
    term: { en: 'Coordinate reference system', ar: 'نظام الإحداثيات المرجعي' }, acronym: 'CRS',
    definition: { en: 'The rules used to locate data on Earth, including its coordinate system, datum and projection.', ar: 'القواعد المستخدمة لتحديد موقع البيانات على الأرض، بما في ذلك نظام الإحداثيات والمرجع الجيوديسي والإسقاط.' },
    example: { en: 'Longitude and latitude can locate a Kassala facility point, while a projected CRS is often used to calculate distances.', ar: 'يمكن لخط الطول وخط العرض تحديد نقطة مرفق في كسلا، بينما يستخدم نظام مرجعي مسقط غالباً لحساب المسافات.' },
    related: ['Geospatial data', 'Distance'], links: [{ label: { en: 'UN-GGIM geospatial reference', ar: 'المرجع الجغرافي المكاني من UN-GGIM' }, url: 'https://ggim.un.org/' }],
  },
  {
    id: 'baseline', category: { en: 'Evidence and data', ar: 'الأدلة والبيانات' },
    term: { en: 'Community baseline', ar: 'خط الأساس المجتمعي' },
    definition: { en: 'A reference description of communities and their conditions at a specified time, used to compare needs, plan action and later track change.', ar: 'وصف مرجعي للمجتمعات وظروفها في وقت محدد، يستخدم لمقارنة الاحتياجات وتخطيط العمل وتتبع التغير لاحقاً.' },
    example: { en: 'The Kassala baseline provides searchable community profiles with demographic and sector information.', ar: 'يوفر خط الأساس في كسلا ملفات مجتمعية قابلة للبحث تتضمن معلومات ديموغرافية وقطاعية.' },
    related: ['Indicator', 'Community profile', 'Data quality'], links: [{ label: { en: 'Community Baseline application', ar: 'تطبيق خط الأساس المجتمعي' }, url: 'https://unosat-rm.cern.ch/apps/SDN/Community-Profile' }],
  },
  {
    id: 'indicator', category: { en: 'Evidence and data', ar: 'الأدلة والبيانات' },
    term: { en: 'Indicator', ar: 'المؤشر' },
    definition: { en: 'A defined measure used to represent a condition, such as population, hunger, health vulnerability or access to a functioning facility.', ar: 'مقياس محدد يستخدم لتمثيل حالة، مثل السكان أو الجوع أو هشاشة الصحة أو الوصول إلى مرفق عامل.' },
    example: { en: '“Hunger” can be selected as a vulnerability indicator and “100-year flood” as a hazard indicator.', ar: 'يمكن اختيار «الجوع» مؤشراً للهشاشة و«فيضان المئة عام» مؤشراً للخطر.' },
    related: ['Hazard', 'Vulnerability', 'Criterion'], links: [{ label: { en: 'UN data glossary', ar: 'مسرد الأمم المتحدة للبيانات' }, url: 'https://unstats.un.org/unsd/statcom/' }],
  },
  {
    id: 'data-quality', category: { en: 'Evidence and data', ar: 'الأدلة والبيانات' },
    term: { en: 'Data quality and limitations', ar: 'جودة البيانات وحدودها' },
    definition: { en: 'The completeness, accuracy, timeliness, consistency and fitness-for-purpose of data, together with known limitations that must accompany any result.', ar: 'اكتمال البيانات ودقتها وحداثتها واتساقها وملاءمتها للغرض، مع القيود المعروفة التي يجب أن ترافق أي نتيجة.' },
    example: { en: 'A missing coordinate may mean a facility was not reported; modeled demographic values and uncertain survey dates also require caution.', ar: 'قد يعني غياب الإحداثي أن المرفق لم يُبلغ عنه؛ كما تتطلب القيم الديموغرافية المنمذجة وعدم التأكد من تاريخ المسح الحذر.' },
    related: ['Indicator', 'Baseline', 'Uncertainty'], links: [{ label: { en: 'UN data quality principles', ar: 'مبادئ جودة البيانات لدى الأمم المتحدة' }, url: 'https://unstats.un.org/unsd/methodology/dataquality/' }],
  },
  {
    id: 'dss', category: { en: 'Programme and systems', ar: 'البرنامج والنظم' },
    term: { en: 'Decision Support System', ar: 'نظام دعم القرار' }, acronym: 'DSS',
    definition: { en: 'A tool or system that organizes complex information to help users compare alternatives and explain a decision; it supports human judgement rather than replacing it.', ar: 'أداة أو نظام ينظم المعلومات المعقدة لمساعدة المستخدمين على مقارنة البدائل وتفسير القرار؛ وهو يدعم الحكم البشري ولا يستبدله.' },
    example: { en: 'The LRIP-DSS shows patterns and suitability options, but site visits, consultation, legal checks and approval remain necessary.', ar: 'يعرض LRIP-DSS الأنماط وخيارات الملاءمة، لكن الزيارات الميدانية والمشاركة والتحقق القانوني والموافقة تظل ضرورية.' },
    related: ['LRIP-DSS', 'MCDA', 'Suitability'], links: [{ label: { en: 'Kassala live DSS', ar: 'نظام دعم القرار الحي في كسلا' }, url: 'https://unosat-rm.cern.ch/apps/SDN/Kassala/' }],
  },
  {
    id: 'demand', category: { en: 'Service planning', ar: 'تخطيط الخدمات' },
    term: { en: 'Demand', ar: 'الطلب' },
    definition: { en: 'A population or service need at a location, such as school-age children, women of reproductive age or people without adequate water.', ar: 'حاجة سكانية أو خدمية في موقع ما، مثل الأطفال في سن المدرسة أو النساء في سن الإنجاب أو السكان الذين لا يحصلون على مياه كافية.' },
    example: { en: 'A demand layer identifies where a need is concentrated before it is compared with accessible supply.', ar: 'تحدد طبقة الطلب مكان تركز الحاجة قبل مقارنتها بالعرض المتاح.' },
    related: ['Supply', 'Service gap', 'Catchment'], links: [],
  },
  {
    id: 'supply', category: { en: 'Service planning', ar: 'تخطيط الخدمات' },
    term: { en: 'Supply', ar: 'العرض' },
    definition: { en: 'The service capacity or accessibility available to meet demand, such as functioning facilities and the areas reachable within a travel-time threshold.', ar: 'الطاقة الخدمية أو إمكانية الوصول المتاحة لتلبية الطلب، مثل المرافق العاملة والمناطق التي يمكن الوصول إليها ضمن عتبة زمن سفر.' },
    example: { en: 'A functioning-water-source accessibility layer represents where water supply can be reached.', ar: 'تمثل طبقة إمكانية الوصول إلى مصدر مياه عامل الأماكن التي يمكن فيها الوصول إلى عرض المياه.' },
    related: ['Demand', 'Accessibility', 'Service gap'], links: [],
  },
  {
    id: 'accessibility', category: { en: 'Service planning', ar: 'تخطيط الخدمات' },
    term: { en: 'Accessibility and travel time', ar: 'إمكانية الوصول وزمن السفر' },
    definition: { en: 'How feasible it is for a person or household to reach a service, often represented by one-way travel time following a real route.', ar: 'مدى قدرة الشخص أو الأسرة على الوصول إلى خدمة، وغالباً ما تمثل بزمن سفر في اتجاه واحد عبر مسار فعلي.' },
    example: { en: 'The maternal and child-health manual example uses a 15-minute one-way threshold as a 30-minute round trip; the live configuration still must be confirmed.', ar: 'يستخدم مثال صحة الأم والطفل في الدليل عتبة 15 دقيقة في اتجاه واحد كرحلة مدتها 30 دقيقة ذهاباً وإياباً؛ ويجب تأكيد إعداد الأداة الحية.' },
    related: ['Catchment', 'Threshold', 'Service gap'], links: [{ label: { en: 'World Bank transport accessibility overview', ar: 'نظرة البنك الدولي على إمكانية الوصول والنقل' }, url: 'https://www.worldbank.org/en/topic/transport' }],
  },
  {
    id: 'catchment', category: { en: 'Service planning', ar: 'تخطيط الخدمات' },
    term: { en: 'Service catchment', ar: 'نطاق الخدمة' },
    definition: { en: 'The geographic area from which a service can reasonably be reached within a selected distance or travel-time threshold.', ar: 'المنطقة الجغرافية التي يمكن الوصول فيها إلى خدمة بصورة معقولة ضمن مسافة أو عتبة زمن سفر مختارة.' },
    example: { en: 'A health-facility catchment may show 0–5, 5–10 and 10–15 minute one-way travel zones.', ar: 'قد يوضح نطاق مرفق صحي مناطق سفر في اتجاه واحد من 0–5 و5–10 و10–15 دقيقة.' },
    related: ['Accessibility', 'Threshold', 'Supply'], links: [],
  },
  {
    id: 'threshold', category: { en: 'Service planning', ar: 'تخطيط الخدمات' },
    term: { en: 'Threshold', ar: 'العتبة' },
    definition: { en: 'A stated cut-off used to classify or interpret a result, such as a travel time, score or vulnerability range.', ar: 'حد معلن يستخدم لتصنيف النتيجة أو تفسيرها، مثل زمن السفر أو الدرجة أو نطاق الهشاشة.' },
    example: { en: 'The appropriate threshold depends on the population, journey and purpose; it is not universal.', ar: 'تعتمد العتبة المناسبة على السكان والرحلة والغرض؛ ولا توجد عتبة عالمية واحدة.' },
    related: ['Accessibility', 'Catchment', 'Classification'], links: [],
  },
  {
    id: 'service-gap', category: { en: 'Service planning', ar: 'تخطيط الخدمات' },
    term: { en: 'Service gap / underserved area', ar: 'فجوة الخدمة / منطقة ناقصة الخدمة' },
    definition: { en: 'A location where demonstrated demand is not matched by accessible, functioning supply within the selected threshold.', ar: 'موقع لا يقابَل فيه طلب مثبت بعرض عامل يمكن الوصول إليه ضمن العتبة المختارة.' },
    example: { en: 'A water-demand point outside the functioning-water catchment is a candidate for field assessment, not an automatic construction decision.', ar: 'نقطة طلب مياه خارج نطاق المياه العاملة مرشحة للتقييم الميداني، وليست قراراً تلقائياً بالبناء.' },
    related: ['Demand', 'Supply', 'Spatial targeting'], links: [{ label: { en: 'Spatial Area Targeting tool', ar: 'أداة الاستهداف المكاني للمناطق' }, url: 'https://unosat-rm.cern.ch/apps/SDN/GIS-Planning' }],
  },
  {
    id: 'bivariate', category: { en: 'Geospatial analysis', ar: 'التحليل الجغرافي المكاني' },
    term: { en: 'Bivariate map', ar: 'الخريطة ثنائية المتغير' },
    definition: { en: 'A map that represents two variables together, so each location is classified by its combination of values from both.', ar: 'خريطة تمثل متغيرين معاً، بحيث يصنف كل موقع حسب تركيبه من قيمتي المتغيرين.' },
    example: { en: 'The Risk Hotspot tool combines a selected hazard with a selected vulnerability indicator.', ar: 'تجمع أداة بؤر المخاطر خطراً مختاراً مع مؤشر هشاشة مختار.' },
    related: ['Hazard', 'Vulnerability', 'Service gap'], links: [{ label: { en: 'Risk Hotspot application', ar: 'تطبيق بؤر المخاطر' }, url: 'https://unosat-rm.cern.ch/apps/SDN/Hazard-Risk/' }],
  },
  {
    id: 'spatial-targeting', category: { en: 'Geospatial analysis', ar: 'التحليل الجغرافي المكاني' },
    term: { en: 'Spatial area targeting', ar: 'الاستهداف المكاني للمناطق' },
    definition: { en: 'Using location-based evidence to narrow where interventions or further assessment should be considered.', ar: 'استخدام الأدلة المرتبطة بالموقع لتضييق المواضع التي ينبغي النظر فيها للتدخل أو إجراء تقييم إضافي.' },
    example: { en: 'Overlaying population need and functioning-service accessibility identifies communities that may require a new or rehabilitated service.', ar: 'يحدد تراكب الحاجة السكانية وإمكانية الوصول إلى الخدمة العاملة المجتمعات التي قد تحتاج إلى خدمة جديدة أو معاد تأهيلها.' },
    related: ['ABD', 'Demand', 'Supply', 'Service gap'], links: [{ label: { en: 'Spatial Area Targeting application', ar: 'تطبيق الاستهداف المكاني للمناطق' }, url: 'https://unosat-rm.cern.ch/apps/SDN/GIS-Planning' }],
  },
  {
    id: 'hazard', category: { en: 'Risk', ar: 'المخاطر' },
    term: { en: 'Hazard', ar: 'الخطر' },
    definition: { en: 'A process, event or condition that can cause harm, loss or disruption, such as a flood, drought or violence.', ar: 'عملية أو حدث أو حالة يمكن أن تسبب ضرراً أو خسارة أو اضطراباً، مثل الفيضان أو الجفاف أو العنف.' },
    example: { en: 'The 100-year flood layer is a rare-event hazard indicator, not a forecast of the date of a flood.', ar: 'طبقة فيضان المئة عام مؤشر خطر لحدث نادر، وليست توقعاً لتاريخ الفيضان.' },
    related: ['Risk', 'Vulnerability', 'Exposure'], links: [{ label: { en: 'UNDRR terminology', ar: 'مصطلحات مكتب الأمم المتحدة للحد من مخاطر الكوارث' }, url: 'https://www.undrr.org/terminology' }],
  },
  {
    id: 'exposure', category: { en: 'Risk', ar: 'المخاطر' },
    term: { en: 'Exposure', ar: 'التعرض' },
    definition: { en: 'People, facilities, systems or assets located in places where a hazard can affect them.', ar: 'الأشخاص أو المرافق أو النظم أو الأصول الواقعة في أماكن يمكن أن يؤثر فيها الخطر.' },
    example: { en: 'A populated settlement within a flood-hazard area is exposed to that hazard.', ar: 'تكون مستوطنة مأهولة تقع ضمن منطقة خطر فيضان معرضة لذلك الخطر.' },
    related: ['Hazard', 'Vulnerability', 'Risk'], links: [{ label: { en: 'UNDRR terminology', ar: 'مصطلحات UNDRR' }, url: 'https://www.undrr.org/terminology' }],
  },
  {
    id: 'vulnerability', category: { en: 'Risk', ar: 'المخاطر' },
    term: { en: 'Vulnerability', ar: 'الهشاشة' },
    definition: { en: 'Characteristics of people, services or places that increase likely harm and reduce the ability to cope or recover.', ar: 'خصائص الأشخاص أو الخدمات أو الأماكن التي تزيد الضرر المحتمل وتقلل القدرة على التكيّف أو التعافي.' },
    example: { en: 'Hunger, economic deprivation, weak institutions or displacement can be selected as vulnerability indicators, depending on the question.', ar: 'يمكن اختيار الجوع أو الحرمان الاقتصادي أو ضعف المؤسسات أو النزوح مؤشرات للهشاشة، بحسب السؤال.' },
    related: ['Hazard', 'Exposure', 'Risk'], links: [{ label: { en: 'UNDRR terminology', ar: 'مصطلحات UNDRR' }, url: 'https://www.undrr.org/terminology' }],
  },
  {
    id: 'risk', category: { en: 'Risk', ar: 'المخاطر' },
    term: { en: 'Risk', ar: 'المخاطر' },
    definition: { en: 'The interaction of hazard, exposure and vulnerability in a place and time. The Kassala Risk Hotspot tool visualizes hazard-vulnerability overlap rather than producing one exact risk score.', ar: 'تفاعل الخطر والتعرض والهشاشة في مكان وزمن محددين. تعرض أداة بؤر المخاطر في كسلا تداخل الخطر والهشاشة بدلاً من إنتاج درجة مخاطر دقيقة واحدة.' },
    example: { en: 'A high hazard in an unpopulated place is different from the same hazard affecting a population with high hunger or limited services.', ar: 'يختلف الخطر المرتفع في مكان غير مأهول عن الخطر نفسه حين يؤثر في سكان يعانون من الجوع أو محدودية الخدمات.' },
    related: ['Hazard', 'Exposure', 'Vulnerability', 'Bivariate map'], links: [{ label: { en: 'UNDRR terminology', ar: 'مصطلحات UNDRR' }, url: 'https://www.undrr.org/terminology' }],
  },
  {
    id: 'mcda', category: { en: 'Prioritization', ar: 'ترتيب الأولويات' },
    term: { en: 'Multiple Criteria Decision Analysis', ar: 'تحليل القرار متعدد المعايير' }, acronym: 'MCDA',
    definition: { en: 'A transparent decision-support method that compares options using several criteria, class scores and weights.', ar: 'منهج شفاف لدعم القرار يقارن الخيارات باستخدام عدة معايير ودرجات فئات وأوزان.' },
    example: { en: 'School siting can combine population, distance from existing schools, flood hazard and road access.', ar: 'يمكن أن يجمع اختيار موقع مدرسة بين السكان والمسافة من المدارس القائمة وخطر الفيضان والوصول إلى الطرق.' },
    related: ['Criterion', 'Weight', 'Weighted overlay', 'Suitability'], links: [{ label: { en: 'MCDA application', ar: 'تطبيق تحليل القرار متعدد المعايير' }, url: 'https://unosat-rm.cern.ch/apps/SDN/MCDA/' }],
  },
  {
    id: 'criterion', category: { en: 'Prioritization', ar: 'ترتيب الأولويات' },
    term: { en: 'Criterion', ar: 'المعيار' },
    definition: { en: 'A factor selected because it matters to a decision, usually represented by a spatial layer.', ar: 'عامل مختار لأن له أهمية في القرار، ويمثل عادة بطبقة مكانية.' },
    example: { en: 'Population, service accessibility, flood hazard and road access can each be criteria in a siting model.', ar: 'يمكن أن يكون السكان والوصول إلى الخدمة وخطر الفيضان والوصول إلى الطريق معياراً في نموذج اختيار موقع.' },
    related: ['MCDA', 'Classification', 'Weight'], links: [],
  },
  {
    id: 'classification', category: { en: 'Prioritization', ar: 'ترتيب الأولويات' },
    term: { en: 'Class and suitability score', ar: 'الفئة ودرجة الملاءمة' },
    definition: { en: 'A range within a criterion, such as low/medium/high hazard, assigned a value that reflects suitability for the decision.', ar: 'نطاق داخل معيار، مثل خطر منخفض أو متوسط أو مرتفع، يسند إليه قيمة تعكس ملاءمته للقرار.' },
    example: { en: 'For flood hazard, lower-hazard classes should normally receive higher suitability scores for a facility that must remain functional.', ar: 'في خطر الفيضان، ينبغي عادة أن تحصل فئات الخطر الأدنى على درجات ملاءمة أعلى لمرفق يجب أن يظل عاملاً.' },
    related: ['Criterion', 'MCDA', 'Suitability'], links: [],
  },
  {
    id: 'weight', category: { en: 'Prioritization', ar: 'ترتيب الأولويات' },
    term: { en: 'Weight', ar: 'الوزن' },
    definition: { en: 'A percentage expressing the relative importance of one criterion compared with the others. In the LRIP MCDA tool, selected layer weights must total 100.', ar: 'نسبة مئوية تعبر عن الأهمية النسبية لمعيار مقارنة بالمعايير الأخرى. في أداة التحليل، يجب أن يبلغ مجموع أوزان الطبقات المختارة 100.' },
    example: { en: 'The manual example assigns 35% to population, 30% to health accessibility, 20% to flood hazard and 15% to road access.', ar: 'يسند مثال الدليل 35% للسكان، و30% للوصول إلى الصحة، و20% لخطر الفيضان، و15% للوصول إلى الطرق.' },
    related: ['Criterion', 'MCDA', 'Sensitivity'], links: [],
  },
  {
    id: 'weighted-overlay', category: { en: 'Prioritization', ar: 'ترتيب الأولويات' },
    term: { en: 'Weighted overlay', ar: 'التراكب الموزون' },
    definition: { en: 'A calculation that multiplies each criterion’s class score by its weight and adds the weighted values for every location.', ar: 'عملية حساب تضرب درجة فئة كل معيار في وزنه وتجمع القيم الموزونة لكل موقع.' },
    example: { en: 'Locations with stronger weighted totals appear as more suitable areas in the result surface.', ar: 'تظهر المواقع ذات المجاميع الموزونة الأعلى كمناطق أكثر ملاءمة في سطح النتائج.' },
    related: ['Overlay', 'MCDA', 'Weight', 'Suitability'], links: [],
  },
  {
    id: 'suitability', category: { en: 'Prioritization', ar: 'ترتيب الأولويات' },
    term: { en: 'Suitability', ar: 'الملاءمة' },
    definition: { en: 'How well a location meets the criteria and class values chosen for a specific decision. It is model-dependent, not a universal property of the place.', ar: 'مدى تلبية موقع للمعايير وقيم الفئات المختارة لقرار محدد. وهي مرتبطة بالنموذج وليست خاصية عالمية للمكان.' },
    example: { en: 'A place suitable for a school under one set of criteria may score differently under another set or purpose.', ar: 'قد يحصل مكان ملائم لمدرسة وفق مجموعة معايير على درجة مختلفة وفق مجموعة أخرى أو لغرض آخر.' },
    related: ['MCDA', 'Weighted overlay', 'Sensitivity'], links: [],
  },
  {
    id: 'sensitivity', category: { en: 'Prioritization', ar: 'ترتيب الأولويات' },
    term: { en: 'Sensitivity analysis', ar: 'تحليل الحساسية' },
    definition: { en: 'Testing how much a result changes when a weight or assumption changes, to understand which conclusions are robust.', ar: 'اختبار مقدار تغير النتيجة عندما يتغير وزن أو افتراض، لفهم الاستنتاجات التي تبقى مستقرة نسبياً.' },
    example: { en: 'Shift ten percentage points between two weights, rerun the model and identify zones that remain highly suitable.', ar: 'انقل عشر نقاط مئوية بين وزنين، وأعد تشغيل النموذج، وحدد المناطق التي تبقى عالية الملاءمة.' },
    related: ['Weight', 'MCDA', 'Suitability'], links: [],
  },
]
