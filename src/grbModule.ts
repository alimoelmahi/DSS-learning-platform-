import type { CourseModule } from './content'

export const grbModule: CourseModule = {
  id: 'grb', number: 'GRB', minutes: 150,
  title: {
    en: 'EQUANOMICS: Gender-Responsive Budgeting',
    ar: 'اقتصاديات المساواة: الموازنة المراعية للنوع الاجتماعي',
  },
  shortTitle: { en: 'EQUANOMICS and GRB', ar: 'اقتصاديات المساواة والموازنة المراعية للنوع الاجتماعي' },
  description: {
    en: 'Connect public finance, development planning and gender analysis so budgets respond to the different needs and access constraints of women, men, girls and boys.',
    ar: 'اربط المالية العامة والتخطيط التنموي والتحليل القائم على النوع الاجتماعي كي تستجيب الموازنات للاحتياجات وقيود الوصول المختلفة للنساء والرجال والفتيات والفتيان.',
  },
  outcomes: {
    en: ['Explain the relationship between public policy, fiscal policy, growth and development.', 'Describe the budget, its main components and budget cycle.', 'Distinguish Gender-Responsive Budgeting from separate or equal budgets.', 'Use expenditure, revenue and beneficiary perspectives in GRB analysis.', 'Connect LRIP-DSS evidence to gender-responsive resource allocation.'],
    ar: ['شرح العلاقة بين السياسة العامة والسياسة المالية والنمو والتنمية.', 'وصف الموازنة ومكوناتها الرئيسية ودورتها.', 'التمييز بين الموازنة المراعية للنوع الاجتماعي والموازنة المنفصلة أو المتساوية.', 'استخدام مناظير النفقات والإيرادات والمستفيدين في التحليل المراعي للنوع الاجتماعي.', 'ربط أدلة LRIP-DSS بتخصيص الموارد المراعي للنوع الاجتماعي.'],
  },
  required: {
    en: 'Basic familiarity with government programmes and budgets; no public-finance expertise is required.',
    ar: 'إلمام أساسي بالبرامج والموازنات الحكومية؛ ولا تتطلب خبرة متخصصة في المالية العامة.',
  },
  source: {
    en: 'UNDP EQUANOMICS Pitch Sudan October 2026, with English explanations translated from the supplied Arabic deck and aligned to the LRIP-DSS workshop terminology.',
    ar: 'عرض UNDP EQUANOMICS Pitch Sudan October 2026، مع مواءمة المصطلحات مع لغة ورشة LRIP-DSS العربية.',
  },
  sections: [
    {
      id: 'grb-public-policy', eyebrow: { en: 'Start with development', ar: 'ابدأ بالتنمية' },
      title: { en: 'Public policy, growth and development', ar: 'السياسة العامة والنمو والتنمية' },
      body: {
        en: ['Public policies are shaped by a country’s economic model and political system. The deck groups major economic policies into trade, monetary, labour and social protection, private-investment promotion, and fiscal policy.', 'Economic growth is necessary but not sufficient for development. Development depends on how benefits, services, employment, protection and public resources are distributed across society. A fiscal decision is therefore also a social decision.'],
        ar: ['تتشكل السياسات العامة حسب النموذج الاقتصادي والنظام السياسي للدولة. ويجمع العرض السياسات الاقتصادية العامة الرئيسية في السياسة التجارية، والسياسة النقدية، وسياسة العمل والحماية الاجتماعية، وسياسة تشجيع الاستثمار الخاص، والسياسة المالية.', 'النمو الاقتصادي شرط ضروري لكنه غير كافٍ للتنمية. فالتنمية تعتمد على كيفية توزيع المنافع والخدمات وفرص العمل والحماية والموارد العامة داخل المجتمع. لذلك فإن القرار المالي قرار اجتماعي أيضاً.'],
      },
      points: {
        en: ['Growth asks whether output is increasing.', 'Development asks who benefits, who is left behind, and what quality of life changes.', 'Fiscal policy connects public revenues and spending to these distributional choices.'],
        ar: ['يسأل النمو هل يزداد الناتج.', 'وتسأل التنمية من يستفيد، ومن يتخلف، وكيف تتغير جودة الحياة.', 'وتربط السياسة المالية الإيرادات العامة والإنفاق بهذه الخيارات التوزيعية.'],
      },
      note: {
        en: 'Invite participants to distinguish a headline growth figure from a development outcome affecting households and services.',
        ar: 'اطلب من المشاركين التمييز بين رقم نمو إجمالي وبين نتيجة تنموية تؤثر في الأسر والخدمات.',
      },
    },
    {
      id: 'grb-fiscal-policy', eyebrow: { en: 'Public finance foundation', ar: 'أساسيات المالية العامة' },
      title: { en: 'Fiscal policy: revenues and expenditure', ar: 'السياسة المالية: الإيرادات والنفقات' },
      body: {
        en: ['Fiscal policy has two connected sides: tax policy and administration, and public expenditure policy. Tax design reflects choices about who contributes and how much; the size and structure of expenditure show whose needs and priorities government seeks to address.', 'The public budget is the numerical expression of annual plans and policy priorities. It also becomes an instrument of transparency, oversight and accountability after implementation.'],
        ar: ['تتكون السياسة المالية من جانبين مترابطين: السياسة الضريبية وتشريعاتها وإدارتها، وسياسة الإنفاق العام. يعكس تصميم الضرائب اختيارات تتعلق بمن يساهم وبأي مقدار؛ ويعكس حجم وهيكل النفقات ودرجة استجابة الحكومة لاحتياجات الفئات وأولوياتها التنموية.', 'الموازنة العامة هي التعبير الرقمي للخطة السنوية وأولويات السياسات. كما تصبح أداة للشفافية والرقابة والمساءلة بعد التنفيذ.'],
      },
      points: {
        en: ['Revenues: tax and non-tax income, with borrowing or grants where a deficit is financed.', 'Current expenditure: operating and transfer spending.', 'Capital and development expenditure: assets, infrastructure and strategic projects.'],
        ar: ['الإيرادات: موارد ضريبية وغير ضريبية، مع الدين العام أو المساعدات والمنح لتمويل العجز عند الحاجة.', 'النفقات الجارية: نفقات تشغيلية وتحويلية.', 'النفقات الرأسمالية والتطويرية: أصول وبنية تحتية ومشاريع استراتيجية.'],
      },
      quiz: {
        question: { en: 'Why is a budget more than a list of numbers?', ar: 'لماذا الموازنة أكثر من قائمة أرقام؟' },
        options: {
          en: ['It records government priorities and provides a basis for control and accountability.', 'It replaces policy planning.', 'It measures only revenue collection.'],
          ar: ['لأنها تسجل أولويات الحكومة وتوفر أساساً للرقابة والمساءلة.', 'لأنها تستبدل التخطيط السياساتي.', 'لأنها تقيس تحصيل الإيرادات فقط.'],
        },
        correct: 0,
        feedback: {
          en: 'The budget translates policy and plans into resources and later becomes a record against which execution can be assessed.',
          ar: 'تحوّل الموازنة السياسات والخطط إلى موارد ثم تصبح سجلاً يمكن مقارنة التنفيذ الفعلي به.',
        },
      },
    },
    {
      id: 'grb-planning-budget', eyebrow: { en: 'Plan before allocation', ar: 'خطط قبل التخصيص' },
      title: { en: 'Development planning before budgeting', ar: 'التخطيط التنموي قبل الموازنة' },
      body: {
        en: ['Good planning starts with analysis of the political, economic, social and environmental context. It defines objectives, formulates policies and programmes, mobilizes resources, and ends with performance assessment against predetermined indicators.', 'Strategic planning establishes the medium- and long-term direction. Annual operational plans turn that direction into programmes and activities. A fair and responsive budget depends on plans that already consider the rights, needs and constraints of different groups.'],
        ar: ['يبدأ التخطيط الجيد بتحليل الواقع بأبعاده السياسية والاقتصادية والاجتماعية والبيئية. ثم يحدد الأهداف، ويصوغ السياسات والبرامج، ويحشد الموارد، وينتهي بتقييم الأداء استناداً إلى مؤشرات محددة مسبقاً.', 'يحدد التخطيط الاستراتيجي الاتجاه المتوسط والطويل الأجل، وتحول الخطط التشغيلية السنوية هذا الاتجاه إلى برامج وأنشطة. وتعتمد الموازنة العادلة والمستجيبة على خطط تراعي مسبقاً حقوق واحتياجات وقيود الفئات المختلفة.'],
      },
      points: {
        en: ['A gender-neutral plan is a weak starting point for a gender-responsive budget.', 'Annual operating plans should reflect differentiated needs, not only headline sector totals.', 'Performance indicators should show who benefits and who remains underserved.'],
        ar: ['الخطة المحايدة تجاه النوع الاجتماعي نقطة بداية ضعيفة لموازنة مستجيبة له.', 'ينبغي أن تعكس الخطط التشغيلية السنوية الاحتياجات المختلفة، لا إجماليات القطاعات فقط.', 'ينبغي أن توضح مؤشرات الأداء من يستفيد ومن لا تزال احتياجاته غير ملباة.'],
      },
    },
    {
      id: 'grb-budget-cycle', eyebrow: { en: 'Budget governance', ar: 'حوكمة الموازنة' },
      title: { en: 'The budget cycle and accountability', ar: 'دورة الموازنة والمساءلة' },
      body: {
        en: ['The deck presents the cycle as preparation, approval, implementation, and oversight. The executive prepares the medium-term framework and budget proposal, the legislature reviews and approves it, institutions execute it, and finance, audit, legislative and civil-society actors monitor performance.', 'Gender responsiveness matters at every stage, not only when a final allocation is written. Participation, information, transparency and follow-through determine whether the approved priorities are real.'],
        ar: ['يعرض الدليل دورة الموازنة في مراحل الإعداد، والإقرار، والتنفيذ، والرقابة. تعد السلطة التنفيذية الإطار المالي متوسط الأجل والمقترح، وتراجع السلطة التشريعية الموازنة وتقرها، وتنفذها مؤسسات الدولة، وتراقب المالية ومؤسسات التدقيق والسلطة التشريعية والمجتمع المدني الأداء.', 'تؤثر المراعاة للنوع الاجتماعي في كل مرحلة، لا عند كتابة التخصيص النهائي فقط. وتحدد المشاركة والمعلومات والشفافية والمتابعة ما إذا كانت الأولويات المعتمدة حقيقية.'],
      },
      points: {
        en: ['Preparation: policy, ceilings and institutional proposals.', 'Approval: legislative scrutiny, hearings and participation.', 'Execution: responsible institutions deliver according to the approved plan.', 'Oversight: compare actual expenditure with allocations and outcomes.'],
        ar: ['الإعداد: السياسات وسقوف الإنفاق ومقترحات المؤسسات.', 'الإقرار: المراجعة التشريعية وجلسات الاستماع والمشاركة.', 'التنفيذ: تنفذ المؤسسات المسؤولة وفق الخطة المعتمدة.', 'الرقابة: مقارنة الإنفاق الفعلي بالتخصيصات والنتائج.'],
      },
    },
    {
      id: 'grb-tax-equity', eyebrow: { en: 'Revenue with equity', ar: 'إيرادات عادلة' },
      title: { en: 'Tax fairness and distribution', ar: 'العدالة الضريبية والتوزيع' },
      body: {
        en: ['Taxes finance public services and influence economic behaviour. The deck distinguishes direct taxes on income and wealth from indirect taxes on consumption, including value-added tax, sales taxes, customs and fuel or stamp charges.', 'Tax justice requires attention to progressivity, differentiated treatment in consumption taxes, coverage of income from labour and capital, and a balance between direct and indirect revenue. A tax system can affect women and men differently because incomes, assets, employment forms and consumption responsibilities differ.'],
        ar: ['تمول الضرائب الخدمات العامة وتؤثر في السلوك الاقتصادي. ويميز العرض بين الضرائب المباشرة على الدخل والثروة والضرائب غير المباشرة على الاستهلاك، ومنها القيمة المضافة والمبيعات والجمارك ورسوم الوقود والدمغة.', 'تتطلب العدالة الضريبية الانتباه إلى التصاعدية، والتمييز في ضرائب الاستهلاك، وشمول دخل العمل وأرباح رأس المال والثروة، والتوازن بين الإيرادات المباشرة وغير المباشرة. وقد يؤثر النظام الضريبي في النساء والرجال بصورة مختلفة بسبب اختلاف الدخل والأصول وأشكال العمل ومسؤوليات الاستهلاك.'],
      },
      points: {
        en: ['Direct taxes can be designed around ability to pay.', 'Indirect taxes can weigh more heavily on low-income households if basic goods are not treated carefully.', 'Revenue choices and expenditure choices should be assessed together.'],
        ar: ['يمكن تصميم الضرائب المباشرة وفق القدرة على الدفع.', 'قد تثقل الضرائب غير المباشرة كاهل الأسر منخفضة الدخل إذا لم تُراعَ السلع الأساسية.', 'ينبغي تقييم خيارات الإيرادات وخيارات الإنفاق معاً.'],
      },
    },
    {
      id: 'grb-meaning', eyebrow: { en: 'Gender-responsive budgeting', ar: 'الموازنة المراعية للنوع الاجتماعي' },
      title: { en: 'What GRB is and is not', ar: 'ما هي الموازنة المراعية للنوع الاجتماعي، وما ليست هي' },
      body: {
        en: ['Gender-Responsive Budgeting means identifying and understanding the needs of different groups, designing policies and programmes that respond to those needs, and distributing available financial resources fairly. It reorganizes priorities and tests whether expenditure and revenue decisions reduce gender inequalities.', 'It is not a separate women’s budget, a second budget for men, a rule to divide every allocation 50/50, or a rule that all resources must target women. The correct allocation depends on the evidence, the barrier, and the expected result.'],
        ar: ['تعني الموازنة المراعية للنوع الاجتماعي تحديد احتياجات الفئات المختلفة وفهمها، ووضع خطط وسياسات وبرامج تستجيب لهذه الاحتياجات، وتوزيع الموارد المالية المتاحة بعدالة. وهي تعيد ترتيب الأولويات وتختبر ما إذا كانت قرارات الإنفاق والإيراد تقلل أوجه عدم المساواة بين الجنسين.', 'لا تعني موازنة منفصلة للنساء وأخرى للرجال، ولا تقسيماً متساوياً بنسبة 50% و50% لكل مورد، ولا توجيه كل الموارد للنساء. يعتمد التخصيص الصحيح على الأدلة، والحاجز القائم، والنتيجة المتوقعة.'],
      },
      quiz: {
        question: { en: 'Which statement correctly describes a gender-responsive budget?', ar: 'أي عبارة تصف الموازنة المراعية للنوع الاجتماعي بصورة صحيحة؟' },
        options: {
          en: ['It is a separate budget only for women.', 'It allocates equally to women and men by default.', 'It uses gender analysis to change plans, priorities and resource allocation where evidence shows different needs.'],
          ar: ['هي موازنة منفصلة للنساء فقط.', 'توزع الموارد بالتساوي بين النساء والرجال دائماً.', 'تستخدم تحليل النوع الاجتماعي لتغيير الخطط والأولويات وتخصيص الموارد عندما تظهر الأدلة اختلاف الاحتياجات.'],
        },
        correct: 2,
        feedback: {
          en: 'GRB changes analysis and allocation logic; it is not a separate or automatic equal-split budget.',
          ar: 'تغير الموازنة المراعية للنوع الاجتماعي منطق التحليل والتخصيص؛ وليست موازنة منفصلة أو تقسيمًا متساوياً تلقائياً.',
        },
      },
    },
    {
      id: 'grb-benefits-barriers', eyebrow: { en: 'Why it matters', ar: 'لماذا تهم' },
      title: { en: 'Benefits, barriers and data needs', ar: 'المنافع والمعوقات واحتياجات البيانات' },
      body: {
        en: ['The deck links GRB to wider participation, poverty reduction, fairer distribution, implementation of gender-equality commitments, and stronger integrity, transparency and accountability.', 'Common barriers include discriminatory norms, weak institutional arrangements, limited technical capacity, weak links between planning and budgeting, budget formats that do not support useful classification, limited sex-disaggregated data, and weak participation in preparation and oversight.'],
        ar: ['يربط العرض الموازنة المراعية للنوع الاجتماعي بمشاركة أوسع، ومكافحة الفقر، وتوزيع أكثر عدلاً، وتنفيذ الالتزامات بالمساواة، وتعزيز النزاهة والشفافية والمساءلة.', 'تشمل المعوقات الشائعة الثقافة والتقاليد المتحيزة، وضعف الترتيبات المؤسسية، ومحدودية الخبرة الفنية، وضعف الربط بين التخطيط والموازنة، ونماذج لا تدعم تصنيفاً مفيداً، ونقص البيانات المصنفة حسب الجنس، وضعف المشاركة في الإعداد والرقابة.'],
      },
      points: {
        en: ['Budget classifications should reveal gender-responsive objectives and activities.', 'Sex-disaggregated data should be paired with gender analysis, not treated as analysis by itself.', 'A gender team or focal point needs a real role in planning and budget decisions.'],
        ar: ['ينبغي أن تكشف تصنيفات الموازنة الأهداف والأنشطة المراعية للنوع الاجتماعي.', 'ينبغي إقران البيانات المفصلة حسب الجنس بتحليل النوع الاجتماعي، لا اعتبار البيانات تحليلًا بذاتها.', 'ينبغي أن يكون لفريق النوع الاجتماعي أو منسق الوحدة دور فعلي في التخطيط وقرارات الموازنة.'],
      },
    },
    {
      id: 'grb-analysis-approaches', eyebrow: { en: 'Practical analysis', ar: 'التحليل العملي' },
      title: { en: 'Three entry points for GRB analysis', ar: 'ثلاثة مداخل لتحليل الموازنة' },
      body: {
        en: ['The deck identifies three practical entry points: expenditure analysis, revenue analysis, and analysis of whether users benefit from government services. Together they ask how resources are raised, allocated and experienced.', 'Within expenditure, begin by reviewing plans and programmes, because a gender-responsive budget cannot be built from gender-neutral or traditional plans. Then assess budget lines by sensitivity and flexibility, including staffing, transfers, development projects and operating costs.'],
        ar: ['يحدد العرض ثلاثة مداخل عملية: تحليل النفقات، وتحليل الإيرادات، وتحليل استفادة المنتفعين من الخدمات الحكومية. وتسأل هذه المداخل معاً كيف تُجمع الموارد وكيف تُخصص وكيف يعيش الناس آثارها.', 'عند تحليل الإنفاق، ابدأ بمراجعة السياسات والخطط والبرامج؛ إذ يصعب إعداد موازنة مراعية للنوع الاجتماعي من خطط أو برامج محايدة أو تقليدية. ثم قيّم بنود الإنفاق وفق حساسيتها ومرونتها، ومنها الوظائف والتحويلات والمشاريع التطويرية والتكاليف التشغيلية.'],
      },
      points: {
        en: ['Expenditure: allocations, beneficiary groups, gender-sensitive activities and indicators.', 'Revenue: direct and indirect taxes, exemptions, subsidies and distributional effects.', 'Beneficiary assessment: services, access, satisfaction and actual use by women and men.'],
        ar: ['الإنفاق: التخصيصات والفئات المستفيدة والأنشطة والمؤشرات المراعية للنوع الاجتماعي.', 'الإيرادات: الضرائب المباشرة وغير المباشرة والإعفاءات والدعم وآثارها التوزيعية.', 'تقييم المستفيدين: الخدمات والوصول والرضا والاستخدام الفعلي من النساء والرجال.'],
      },
    },
    {
      id: 'grb-lrip-integration', eyebrow: { en: 'EQUANOMICS + LRIP-DSS', ar: 'اقتصاديات المساواة + LRIP-DSS' },
      title: { en: 'From spatial priority to gender-responsive spending', ar: 'من الأولوية المكانية إلى الإنفاق المراعي للنوع الاجتماعي' },
      body: {
        en: ['The deck assigns a complementary role to LRIP-DSS and GRB. LRIP-DSS helps identify what and where to prioritize; GRB helps determine how resources should be allocated so those priorities reduce gender inequalities and strengthen resilience.', 'Risk screening should include sex-disaggregated socioeconomic data and gender analysis. MCDA should involve consultation when choosing critical indicators and weights. Spatial targeting should identify how needs differ for women and men, and local project design should connect those findings to gender-responsive objectives, activities, indicators and budget codes.'],
        ar: ['يمنح العرض دوراً متكاملاً لـ LRIP-DSS والموازنة المراعية للنوع الاجتماعي. يساعد LRIP-DSS في تحديد ما ينبغي منحه الأولوية وأين؛ بينما تساعد الموازنة في تحديد كيفية تخصيص الموارد كي تقلل الأولويات عدم المساواة وتعزز القدرة على الصمود.', 'ينبغي أن يشمل مسح المخاطر بيانات اجتماعية واقتصادية مصنفة حسب الجنس وتحليلاً للنوع الاجتماعي. وينبغي أن يشمل تحليل القرار متعدد المعايير تشاوراً عند اختيار المؤشرات والأوزان. كما ينبغي أن يحدد الاستهداف المكاني اختلاف الاحتياجات بين النساء والرجال، وأن يربط تصميم المشاريع المحلية هذه النتائج بأهداف وأنشطة ومؤشرات ورموز موازنة تراعي النوع الاجتماعي.'],
      },
      points: {
        en: ['Risk and community evidence: how do risks and service gaps affect groups differently?', 'Priority setting: are women’s organizations and marginalized groups represented in consultation?', 'Budget allocation: do objectives, activities, indicators and resources answer the identified gender gaps?', 'Monitoring: who benefits from the investment and what changes for them?'],
        ar: ['أدلة المخاطر والمجتمع: كيف تؤثر المخاطر وفجوات الخدمات في الفئات بصورة مختلفة؟', 'تحديد الأولويات: هل يمثل التشاور المنظمات النسائية والفئات المهمشة؟', 'تخصيص الموازنة: هل تجيب الأهداف والأنشطة والمؤشرات والموارد عن فجوات النوع الاجتماعي المحددة؟', 'المتابعة: من يستفيد من الاستثمار، وما الذي تغير بالنسبة إليه؟'],
      },
      quiz: {
        question: { en: 'How do GRB and LRIP-DSS complement each other?', ar: 'كيف تتكامل الموازنة المراعية للنوع الاجتماعي مع LRIP-DSS؟' },
        options: {
          en: ['LRIP-DSS selects the budget amount automatically and GRB approves it.', 'LRIP-DSS helps identify and prioritize spatial needs; GRB helps design resource allocation and implementation that respond fairly.', 'GRB replaces the need for community evidence.'],
          ar: ['يختار LRIP-DSS مقدار الموازنة تلقائياً وتوافق عليه الموازنة المراعية للنوع الاجتماعي.', 'يساعد LRIP-DSS في تحديد الاحتياجات والأولويات المكانية، وتساعد الموازنة في تصميم تخصيص وتنفيذ منصف للموارد.', 'تستبدل الموازنة المراعية للنوع الاجتماعي الحاجة إلى أدلة المجتمع.'],
        },
        correct: 1,
        feedback: {
          en: 'The two approaches connect spatial evidence with equitable financing choices, while retaining human judgement and accountability.',
          ar: 'يربط النهجان الأدلة المكانية بخيارات تمويل منصفة، مع الإبقاء على الحكم البشري والمساءلة.',
        },
      },
      dss: 'landing',
    },
    {
      id: 'grb-exercise', eyebrow: { en: 'Group exercise', ar: 'تمرين جماعي' },
      title: { en: 'Rebuild an agriculture and health budget scenario', ar: 'إعادة بناء سيناريو لموازنَتي الزراعة والصحة' },
      body: {
        en: ['The deck asks participants to review the 2026 agriculture and health budgets and then reconstruct them to respond to gender-differentiated needs. This training page does not supply or invent those budget figures.', 'For the workshop, use the actual 2026 sector budget documents provided to the group. If they are unavailable, identify the missing fields and treat the analysis as a documented data gap.'],
        ar: ['يطلب العرض من المشاركين مراجعة موازنتي الزراعة والصحة لعام 2026 ثم إعادة بنائهما لتستجيبا للاحتياجات المختلفة حسب النوع الاجتماعي. لا توفر صفحة التدريب هذه الأرقام ولا تختلقها.', 'استخدم في الورشة وثائق موازنات القطاعين الفعلية لعام 2026 التي توفر للمجموعة. وإذا لم تكن متاحة، حدد الحقول المفقودة وعامل التحليل كفجوة بيانات موثقة.'],
      },
      steps: {
        en: ['Obtain the actual 2026 agriculture and health budget documents and record their source and coverage.', 'Use available sex-disaggregated evidence to identify needs, constraints and priority outcomes in each sector.', 'Classify selected expenditure lines by purpose, beneficiary group and level of gender responsiveness.', 'Propose a revised allocation scenario and explain how it changes expected access or outcomes.', 'Define at least two indicators, the responsible institution and the monitoring point in the budget cycle.'],
        ar: ['احصل على وثيقتي موازنة الزراعة والصحة لعام 2026 وسجل مصدرهما ونطاق تغطيتهما.', 'استخدم الأدلة المتاحة المصنفة حسب النوع الاجتماعي لتحديد الاحتياجات والقيود والنتائج ذات الأولوية في كل قطاع.', 'صنف بنود الإنفاق المختارة حسب الغرض والفئة المستفيدة ومستوى الاستجابة للنوع الاجتماعي.', 'اقترح سيناريو تخصيص معدل واشرح كيف يغير الوصول أو النتائج المتوقعة.', 'حدد مؤشرين على الأقل والجهة المسؤولة ونقطة المتابعة في دورة الموازنة.'],
      },
      note: {
        en: 'Do not mark missing budget tables as zero. Require actual source documents and record unresolved data needs before any allocation recommendation.',
        ar: 'لا تعامل جداول الموازنة المفقودة كقيم صفرية. اطلب وثائق المصدر الفعلية وسجل احتياجات البيانات غير المحسومة قبل أي توصية تخصيص.',
      },
    },
  ],
}
