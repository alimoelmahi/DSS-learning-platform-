import type { Language } from './content'

export type ScenarioDecision = {
  prompt: Record<Language, string>
  options: Record<Language, string[]>
  correct: number
  feedback: Record<Language, string>
}

export type Scenario = {
  mission: Record<Language, string>
  role: Record<Language, string>
  brief: Record<Language, string>
  objective: Record<Language, string>
  evidence: Record<Language, string[]>
  decisions: ScenarioDecision[]
  debrief: Record<Language, string>
}

export const scenarios: Record<string, Scenario> = {
  'orientation-exercise': {
    mission: { en: 'Mission 0: Build the planning route', ar: 'المهمة 0: بناء مسار التخطيط' },
    role: { en: 'You are briefing a Kassala state planning team.', ar: 'أنت تقدم إحاطة لفريق التخطيط بولاية كسلا.' },
    brief: {
      en: 'A sector director needs a defensible starting point for an area-based planning request. Your team has four DSS applications but must explain how they connect before assigning work.',
      ar: 'يحتاج مدير قطاع إلى نقطة بداية قابلة للدفاع عنها لطلب تخطيط قائم على المناطق. لدى فريقك أربعة تطبيقات، وعليه شرح الصلة بينها قبل توزيع العمل.',
    },
    objective: { en: 'Select the correct analytical route and state the evidence limitations.', ar: 'اختر المسار التحليلي الصحيح واذكر حدود الأدلة.' },
    evidence: {
      en: ['Open the live Kassala landing page.', 'Identify the two credentialed applications and the two open tools.', 'Record one data limitation that must travel with any result.'],
      ar: ['افتح صفحة كسلا الحية.', 'حدد التطبيقين اللذين يتطلبان بيانات دخول والأداتين المفتوحتين.', 'سجّل قيداً واحداً للبيانات يجب أن يرافق أي نتيجة.'],
    },
    decisions: [
      {
        prompt: { en: 'Which first step gives the team a shared planning context?', ar: 'ما الخطوة الأولى التي تمنح الفريق سياقاً تخطيطياً مشتركاً؟' },
        options: { en: ['Run an MCDA model immediately.', 'Open the Story Map and platform overview.', 'Choose the darkest area on any map.'], ar: ['تشغيل نموذج تحليل القرار فوراً.', 'فتح الخريطة القصصية ونظرة المنصة العامة.', 'اختيار أغمق منطقة في أي خريطة.'] },
        correct: 1,
        feedback: { en: 'The Story Map and landing page establish context before specialist analysis.', ar: 'تؤسس الخريطة القصصية وصفحة الوصول السياق قبل التحليل المتخصص.' },
      },
      {
        prompt: { en: 'What is the strongest complete sequence?', ar: 'ما التسلسل الكامل الأقوى؟' },
        options: { en: ['Community evidence → service gaps → risk overlap → MCDA.', 'Risk map → budget approval → community evidence.', 'MCDA → facility layer → no local verification.'], ar: ['أدلة المجتمع ← فجوات الخدمات ← تداخل المخاطر ← تحليل القرار.', 'خريطة المخاطر ← اعتماد الموازنة ← أدلة المجتمع.', 'تحليل القرار ← طبقة المرافق ← دون تحقق محلي.'] },
        correct: 0,
        feedback: { en: 'The verified sequence moves from known conditions to diagnosis and then prioritization.', ar: 'ينتقل التسلسل الموثق من الظروف المعروفة إلى التشخيص ثم ترتيب الأولويات.' },
      },
      {
        prompt: { en: 'A facility coordinate is missing. What belongs in the briefing?', ar: 'إحداثي مرفق مفقود. ماذا يجب أن يتضمن الإحاطة؟' },
        options: { en: ['The facility definitely does not exist.', 'The data may be incomplete and the point requires verification.', 'Ignore the issue because the map is authoritative.'], ar: ['المرفق غير موجود بالتأكيد.', 'قد تكون البيانات ناقصة والنقطة تحتاج إلى تحقق.', 'تجاهل المشكلة لأن الخريطة مرجع نهائي.'] },
        correct: 1,
        feedback: { en: 'A missing coordinate can reflect reporting and must not be converted into a confirmed absence.', ar: 'قد يعكس غياب الإحداثي نقص الإبلاغ ولا يجوز تحويله إلى غياب مؤكد.' },
      },
    ],
    debrief: { en: 'Deliver a 30-second briefing: the question, the tool sequence, and one limitation.', ar: 'قدم إحاطة لمدة 30 ثانية: السؤال، وتسلسل الأدوات، وقيد واحد.' },
  },
  'community-exercise': {
    mission: { en: 'Mission 1: Prepare an outreach evidence brief', ar: 'المهمة 1: إعداد موجز أدلة للتوعية' },
    role: { en: 'You are the data officer for a Reifi Kassala maternal and child-health outreach request.', ar: 'أنت مسؤول البيانات لطلب توعية بشأن صحة الأم والطفل في ريفي كسلا.' },
    brief: {
      en: 'A limited outreach team must select one community for further assessment. The live DSS, not this scenario, will provide the community name and figures. Your task is to prove why the selected community merits review.',
      ar: 'يجب أن يختار فريق توعية محدود مجتمعاً واحداً لمزيد من التقييم. سيقدم النظام الحي اسم المجتمع وأرقامه، لا هذا السيناريو. مهمتك إثبات سبب استحقاق المجتمع للمراجعة.',
    },
    objective: { en: 'Build a traceable community brief for a health-planning discussion.', ar: 'أنشئ موجزاً قابلاً للتتبع لمجتمع في مناقشة التخطيط الصحي.' },
    evidence: {
      en: ['In the live Community Baseline, combine Communities with health layers.', 'Select a higher-population community in the specified vulnerable-population range.', 'Open Gender, Health and Education; export or print the profile.'],
      ar: ['في خط الأساس المجتمعي الحي، ادمج طبقة المجتمعات المحلية مع طبقات الصحة.', 'اختر مجتمعاً ذا عدد سكان أعلى ضمن نطاق الهشاشة المحدد.', 'افتح تبويبات النوع الاجتماعي والصحة والتعليم؛ صدّر الملف التعريفي أو اطبعه.'],
    },
    decisions: [
      {
        prompt: { en: 'Which evidence gives the strongest reason to open a community profile?', ar: 'ما الدليل الأقوى لفتح ملف مجتمع تعريفي؟' },
        options: { en: ['A community symbol matching population and vulnerability criteria.', 'The color that looks most urgent to you.', 'The nearest point to the center of the screen.'], ar: ['رمز مجتمع يطابق معايير السكان والهشاشة.', 'اللون الذي يبدو أكثر إلحاحاً لك.', 'أقرب نقطة إلى وسط الشاشة.'] },
        correct: 0,
        feedback: { en: 'Use the legend and stated criteria, not visual intuition alone.', ar: 'استخدم مفتاح الرموز والمعايير المحددة، لا الانطباع البصري وحده.' },
      },
      {
        prompt: { en: 'What makes the Gender tab useful in this mission?', ar: 'ما الذي يجعل تبويب النوع الاجتماعي مفيداً في هذه المهمة؟' },
        options: { en: ['It proves the full level of gender inequality.', 'It provides sex-disaggregated context to pair with service evidence.', 'It replaces field verification.'], ar: ['يثبت المستوى الكامل لعدم المساواة بين الجنسين.', 'يوفر سياقاً مفصلاً حسب الجنس لاقترانه بأدلة الخدمة.', 'يستبدل التحقق الميداني.'] },
        correct: 1,
        feedback: { en: 'The indicators support a more inclusive planning question but are not a full gender assessment.', ar: 'تدعم المؤشرات سؤالاً تخطيطياً أشمل لكنها ليست تقييماً كاملاً للنوع الاجتماعي.' },
      },
      {
        prompt: { en: 'The profile suggests a possible health or education gap. What is your next action?', ar: 'يشير الملف إلى فجوة محتملة في الصحة أو التعليم. ما خطوتك التالية؟' },
        options: { en: ['Publish a final allocation decision.', 'Record the observation and verify it with the spatial targeting tool.', 'Delete the profile because one gap is uncertain.'], ar: ['نشر قرار تخصيص نهائي.', 'تسجيل الملاحظة والتحقق منها بأداة الاستهداف المكاني.', 'حذف الملف لأن فجوة واحدة غير مؤكدة.'] },
        correct: 1,
        feedback: { en: 'The profile establishes context; demand and accessibility must be compared next.', ar: 'يؤسس الملف السياق؛ ويجب مقارنة الطلب والوصول بعد ذلك.' },
      },
    ],
    debrief: { en: 'Brief the team using three live fields from the profile, one service concern, and one item to verify.', ar: 'قدّم للفريق ثلاث حقول حية من الملف، ومشكلة خدمة واحدة، وبنداً واحداً للتحقق.' },
  },
  'targeting-exercise': {
    mission: { en: 'Mission 2: Restore access to safe water', ar: 'المهمة 2: استعادة الوصول إلى المياه الآمنة' },
    role: { en: 'You are prioritizing a mobile water-rehabilitation assessment in Reifi Kassala.', ar: 'أنت ترتب أولوية تقييم متحرك لإعادة تأهيل المياه في ريفي كسلا.' },
    brief: {
      en: 'Households need a functioning water source, but distance affects feasibility and burden. Use the live demand and accessibility layers to nominate communities for field assessment.',
      ar: 'تحتاج الأسر إلى مصدر مياه عامل، لكن المسافة تؤثر في الجدوى والعبء. استخدم طبقتي الطلب والوصول الحيتين لترشيح مجتمعات للتقييم الميداني.',
    },
    objective: { en: 'Identify two or three demand locations outside the accessibility catchment and justify a field check.', ar: 'حدد موقعين أو ثلاثة لطلب خارج نطاق الوصول وبرر الفحص الميداني.' },
    evidence: {
      en: ['Enable Population without adequate water.', 'Enable Access to functioning water sources.', 'Set and explain a household travel-time threshold before nominating locations.'],
      ar: ['فعّل طبقة السكان الذين لا يحصلون على مياه كافية.', 'فعّل طبقة الوصول إلى مصادر المياه العاملة.', 'حدد عتبة زمن سفر للأسر واشرحها قبل ترشيح المواقع.'],
    },
    decisions: [
      {
        prompt: { en: 'Which layer pair answers the first question?', ar: 'أي زوج من الطبقات يجيب عن السؤال الأول؟' },
        options: { en: ['Water demand plus functioning-water accessibility.', 'Road access plus livestock concentration.', 'Population only, because more people always means priority.'], ar: ['طلب المياه مع الوصول إلى المياه العاملة.', 'الوصول للطرق مع تركز الثروة الحيوانية.', 'السكان فقط، لأن عدد السكان الأكبر يعني دائماً الأولوية.'] },
        correct: 0,
        feedback: { en: 'A service gap requires need and accessible supply in the same view.', ar: 'يتطلب رصد فجوة الخدمة عرض الطلب والخدمة المتاحة في منظور واحد.' },
      },
      {
        prompt: { en: 'How should a household travel-time threshold be chosen?', ar: 'كيف ينبغي اختيار عتبة زمن سفر الأسرة؟' },
        options: { en: ['Copy the maternal-health threshold without discussion.', 'Choose a realistic threshold for water collection and state why.', 'Use the largest threshold so no gaps appear.'], ar: ['انسخ عتبة صحة الأم دون نقاش.', 'اختر عتبة واقعية لجلب المياه واذكر السبب.', 'استخدم أكبر عتبة حتى تختفي الفجوات.'] },
        correct: 1,
        feedback: { en: 'The threshold must reflect the journey being assessed and be transparent.', ar: 'يجب أن تعكس العتبة الرحلة محل التقييم وأن تكون شفافة.' },
      },
      {
        prompt: { en: 'A demand point lies outside the catchment. What is the correct planning conclusion?', ar: 'تقع نقطة طلب خارج نطاق الوصول. ما الاستنتاج التخطيطي الصحيح؟' },
        options: { en: ['Build a source immediately at that coordinate.', 'Nominate it for popup review, field verification and service assessment.', 'Treat all other needs as resolved.'], ar: ['ابنِ مصدراً فوراً عند ذلك الإحداثي.', 'رشّح الموقع لمراجعة النافذة المنبثقة والتحقق الميداني وتقييم الخدمة.', 'اعتبر كل الاحتياجات الأخرى ملباة.'] },
        correct: 1,
        feedback: { en: 'Map evidence identifies where to investigate; it does not replace site feasibility and community engagement.', ar: 'تحدد الخريطة أين نحقق؛ ولا تستبدل جدوى الموقع ومشاركة المجتمع.' },
      },
    ],
    debrief: { en: 'Pitch your top field-assessment location using the live popup evidence, the chosen threshold, and one unknown to verify.', ar: 'اعرض موقع التقييم الأول باستخدام أدلة النافذة الحية والعتبة المختارة ومعلومة مجهولة للتحقق.' },
  },
  'risk-exercise': {
    mission: { en: 'Mission 3: Screen flood-season vulnerabilities', ar: 'المهمة 3: رصد مواطن الهشاشة في موسم الفيضان' },
    role: { en: 'You are preparing a pre-rainy-season protection and preparedness scan for eastern Sudan.', ar: 'أنت تعدّ مسحاً للحماية والاستعداد قبل موسم الأمطار في شرق السودان.' },
    brief: {
      en: 'The planning committee needs places for deeper review where a flood hazard overlaps with communities already facing deprivation. The tool supports screening, not a forecast or final ranking.',
      ar: 'تحتاج لجنة التخطيط إلى أماكن لمراجعتها أعمق حيث يتداخل خطر الفيضان مع مجتمعات تواجه الحرمان. تدعم الأداة المسح وليست توقعاً أو ترتيباً نهائياً.',
    },
    objective: { en: 'Find areas that remain concerning across several hazard-vulnerability combinations.', ar: 'حدد المناطق التي تظل مثيرة للقلق عبر عدة تركيبات للخطر والهشاشة.' },
    evidence: {
      en: ['Select Flood 100 year return periods and Hunger.', 'Repeat with Economic deprivation and Health vulnerability.', 'Record the locations that remain dark across combinations, then plan verification.'],
      ar: ['اختر خطر الفيضان بفترة عودة 100 عام ومؤشر الجوع.', 'كرر التحليل مع الحرمان الاقتصادي وهشاشة الصحة.', 'سجّل المواقع التي تظل داكنة عبر التركيبات ثم ضع خطة للتحقق.'],
    },
    decisions: [
      {
        prompt: { en: 'What does the 100-year flood indicator mean?', ar: 'ماذا يعني مؤشر فيضان المئة عام؟' },
        options: { en: ['A forecast that a flood will happen next year.', 'A rare-event hazard indicator with a 1% annual chance reference.', 'A measure of current household flood damage.'], ar: ['توقع بأن الفيضان سيحدث العام القادم.', 'مؤشر خطر لحدث نادر مرجعه احتمال سنوي 1%.', 'مقياس لأضرار الفيضان المنزلية الحالية.'] },
        correct: 1,
        feedback: { en: 'The indicator describes hazard from a rare event, not its forecast date.', ar: 'يصف المؤشر خطر حدث نادر وليس تاريخ توقعه.' },
      },
      {
        prompt: { en: 'Which pattern deserves the fastest deeper review?', ar: 'أي نمط يستحق أسرع مراجعة متعمقة؟' },
        options: { en: ['Dark brown where the selected hazard and vulnerability are both high.', 'Dark red alone, regardless of the question.', 'The palest color with no comparison.'], ar: ['البني الأغمق حيث يكون الخطر والهشاشة المختاران مرتفعين.', 'الأحمر الأغمق وحده مهما كان السؤال.', 'أفتح لون دون مقارنة.'] },
        correct: 0,
        feedback: { en: 'Dark brown indicates the combined high-high pattern for the selected indicators.', ar: 'يشير البني الداكن إلى نمط مرتفع-مرتفع للمؤشرين المختارين.' },
      },
      {
        prompt: { en: 'One area stays dark across all three combinations. What do you recommend?', ar: 'تبقى منطقة داكنة عبر التركيبات الثلاث. ماذا توصي؟' },
        options: { en: ['Declare exact local risk levels from the map.', 'Prioritize verification with community and service-gap evidence.', 'Ignore it because results are relative.'], ar: ['إعلان مستويات خطر محلية دقيقة من الخريطة.', 'إعطاء أولوية للتحقق بأدلة المجتمع وفجوات الخدمات.', 'تجاهلها لأن النتائج نسبية.'] },
        correct: 1,
        feedback: { en: 'A repeated relative pattern is useful for investigation, followed by local and sector evidence.', ar: 'يفيد النمط النسبي المتكرر في التحقيق، يليه الدليل المحلي والقطاعي.' },
      },
    ],
    debrief: { en: 'Give a two-part recommendation: where to investigate and which live evidence must confirm the screen.', ar: 'قدم توصية من جزأين: أين يتم التحقيق وما الأدلة الحية التي تؤكد المسح.' },
  },
  'grb-exercise': {
    mission: { en: 'Mission GRB: Rebuild a budget scenario', ar: 'مهمة الموازنة المراعية للنوع الاجتماعي: إعادة بناء سيناريو موازنة' },
    role: { en: 'You are a joint planning and finance team reviewing agriculture and health allocations for eastern Sudan.', ar: 'أنت فريق مشترك للتخطيط والمالية يراجع تخصيصات الزراعة والصحة في شرق السودان.' },
    brief: {
      en: 'Use the actual 2026 agriculture and health budget documents supplied to the workshop. Your task is to show how the allocations respond, or fail to respond, to gender-differentiated needs and barriers.',
      ar: 'استخدم وثائق موازنة الزراعة والصحة الفعلية لعام 2026 التي ستوفر للورشة. مهمتك إظهار كيف تستجيب التخصيصات، أو لا تستجيب، للاحتياجات والحواجز المختلفة حسب النوع الاجتماعي.',
    },
    objective: { en: 'Build an evidence-based gender-responsive budget scenario and monitoring proposal.', ar: 'أنشئ سيناريو موازنة قائماً على الأدلة ومراعياً للنوع الاجتماعي مع مقترح للمتابعة.' },
    evidence: {
      en: ['Obtain the 2026 sector budget tables and record source, date and coverage.', 'Bring available sex-disaggregated evidence and LRIP-DSS findings relevant to each sector.', 'Identify one unresolved data gap before proposing any revised allocation.'],
      ar: ['احصل على جداول موازنة القطاع لعام 2026 وسجل المصدر والتاريخ ونطاق التغطية.', 'أحضر الأدلة المتاحة المصنفة حسب النوع الاجتماعي ونتائج LRIP-DSS ذات الصلة بكل قطاع.', 'حدد فجوة بيانات واحدة غير محسومة قبل اقتراح أي تخصيص معدل.'],
    },
    decisions: [
      {
        prompt: { en: 'The 2026 budget table is not available to the group. What do you do?', ar: 'لا تتوفر للمجموعة جداول موازنة 2026. ماذا تفعل؟' },
        options: { en: ['Treat the missing values as zero.', 'Record the document gap and request the actual source before completing the allocation analysis.', 'Invent an illustrative amount.'], ar: ['تعامل مع القيم المفقودة كصفر.', 'سجل فجوة الوثيقة واطلب المصدر الفعلي قبل إكمال تحليل التخصيص.', 'تخترع مبلغاً توضيحياً.'] },
        correct: 1,
        feedback: { en: 'Missing evidence is a gap, not a zero or an invitation to invent observations.', ar: 'غياب الدليل فجوة بيانات، وليس صفراً ولا مبرراً لاختلاق ملاحظات.' },
      },
      {
        prompt: { en: 'What is the strongest interpretation of a gender-responsive allocation?', ar: 'ما أقوى تفسير لتخصيص مراعٍ للنوع الاجتماعي؟' },
        options: { en: ['Allocate exactly 50% to women and 50% to men.', 'Use evidence on different needs and constraints to change objectives, activities and resources where needed.', 'Create a separate budget with no link to sector planning.'], ar: ['تخصيص 50% للنساء و50% للرجال دائماً.', 'استخدام الأدلة على اختلاف الاحتياجات والقيود لتغيير الأهداف والأنشطة والموارد عند الحاجة.', 'إنشاء موازنة منفصلة بلا صلة بالتخطيط القطاعي.'] },
        correct: 1,
        feedback: { en: 'GRB is evidence-based redesign of policy and resource allocation, not a fixed equal split.', ar: 'الموازنة المراعية للنوع الاجتماعي إعادة تصميم قائمة على الأدلة للسياسة وتخصيص الموارد، وليست تقسيمًا متساوياً ثابتاً.' },
      },
      {
        prompt: { en: 'Which proposal is ready to present to the budget committee?', ar: 'أي مقترح جاهز للعرض على لجنة الموازنة؟' },
        options: { en: ['A map only, with no budget line or indicator.', 'A traced chain from need to LRIP-DSS evidence, objective, allocation, responsible institution and monitoring indicator.', 'A statement that the DSS automatically approves the budget.'], ar: ['خريطة فقط، بلا بند موازنة أو مؤشر.', 'سلسلة قابلة للتتبع من الحاجة إلى دليل LRIP-DSS، ثم الهدف والتخصيص والجهة المسؤولة ومؤشر المتابعة.', 'القول إن النظام يوافق على الموازنة تلقائياً.'] },
        correct: 1,
        feedback: { en: 'A defensible proposal connects spatial evidence to policy, resources, responsibility and follow-up.', ar: 'يربط المقترح القابل للدفاع الدليل المكاني بالسياسة والموارد والمسؤولية والمتابعة.' },
      },
    ],
    debrief: { en: 'Present the actual source, one verified need, the proposed allocation change, the expected gender equality result, and the indicator for monitoring.', ar: 'اعرض المصدر الفعلي، وحاجة واحدة متحققة، وتغيير التخصيص المقترح، والنتيجة المتوقعة للمساواة، ومؤشر المتابعة.' },
  },
  'mcda-exercise': {
    mission: { en: 'Mission 4: Site a primary school that stays resilient', ar: 'المهمة 4: اختيار موقع مدرسة ابتدائية مرنة' },
    role: { en: 'You are advising a Kassala locality education and finance team.', ar: 'أنت تقدم المشورة لفريق التعليم والمالية بإحدى محليات كسلا.' },
    brief: {
      en: 'The locality needs a transparent shortlist for a new primary school. The site must respond to population need, existing school access, flood exposure, roads and the differentiated access needs of children and caregivers.',
      ar: 'تحتاج المحلية إلى قائمة مختصرة شفافة لمدرسة ابتدائية جديدة. يجب أن يراعي الموقع الحاجة السكانية، والوصول إلى المدارس الحالية، والتعرض للفيضانات، والطرق، والاحتياجات المختلفة للأطفال ومقدمي الرعاية.',
    },
    objective: { en: 'Build and stress-test a weighted model totaling 100, then identify checks before approval.', ar: 'ابنِ نموذجاً موزوناً يبلغ 100 واختبر حساسيته، ثم حدد الفحوص قبل الاعتماد.' },
    evidence: {
      en: ['Choose three or four available live layers relevant to school siting.', 'Record each weight and reason; make the class direction produce higher suitability.', 'Run, chart, change one weight by ten points, and rerun.'],
      ar: ['اختر ثلاث أو أربع طبقات حية ذات صلة بموقع المدرسة.', 'سجّل كل وزن وسببه؛ واضبط اتجاه الفئات بحيث تحصل الفئات الأكثر ملاءمة على درجات أعلى.', 'شغّل النموذج وأنشئ نسب الرسم البياني، وغيّر وزناً بعشر نقاط، ثم أعد التشغيل.'],
    },
    decisions: [
      {
        prompt: { en: 'Which set of weights is ready to run?', ar: 'أي مجموعة أوزان جاهزة للتشغيل؟' },
        options: { en: ['35 + 30 + 20 + 15 = 100.', '35 + 30 + 30 + 15 = 110.', 'One weight only: 100.'], ar: ['35 + 30 + 20 + 15 = 100.', '35 + 30 + 30 + 15 = 110.', 'وزن واحد فقط: 100.'] },
        correct: 0,
        feedback: { en: 'Selected layer weights must total exactly 100 before the model can run.', ar: 'يجب أن يبلغ مجموع أوزان الطبقات المختارة 100 بالضبط قبل التشغيل.' },
      },
      {
        prompt: { en: 'Two locations remain highly suitable after a sensitivity run. What does this suggest?', ar: 'يبقى موقعان عاليي الملاءمة بعد اختبار الحساسية. ماذا يعني ذلك؟' },
        options: { en: ['They are robust to that tested weight change.', 'They require no site visits.', 'The model can replace local approval.'], ar: ['أنهما مرنان نسبياً أمام تغير الوزن المختبر.', 'لا يحتاجان إلى زيارات ميدانية.', 'يمكن للنموذج أن يحل محل الموافقة المحلية.'] },
        correct: 0,
        feedback: { en: 'Stable zones across scenarios are stronger shortlist candidates, but still require validation.', ar: 'المناطق الثابتة عبر السيناريوهات مرشحة أقوى، لكنها لا تزال تحتاج إلى تحقق.' },
      },
      {
        prompt: { en: 'What completes a responsible final recommendation?', ar: 'ما الذي يكمل التوصية النهائية المسؤولة؟' },
        options: { en: ['The map score only.', 'Weights, reasons, sensitivity result, gender considerations and verification steps.', 'A statement that the MCDA result is automatic policy.'], ar: ['درجة الخريطة فقط.', 'الأوزان وأسبابها ونتيجة الحساسية واعتبارات النوع الاجتماعي وخطوات التحقق.', 'قول إن نتيجة التحليل سياسة تلقائية.'] },
        correct: 1,
        feedback: { en: 'A defensible recommendation makes judgments visible and records the checks still required.', ar: 'تجعل التوصية القابلة للدفاع الأحكام واضحة وتسجل الفحوص اللازمة.' },
      },
    ],
    debrief: { en: 'Present a one-minute shortlist: model choices, one sensitive assumption, gender/access consideration, and approval checks.', ar: 'قدم قائمة مختصرة دقيقة: اختيارات النموذج، وافتراض حساس، واعتبار النوع الاجتماعي والوصول، وفحوص الاعتماد.' },
  },
}
