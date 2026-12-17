import type { CourseModule, Section } from './content'
import { grbAlignedArabic } from './grbAlignedArabic'
import { grbArabicSlides } from './grbArabicSlides'
import { grbUseCaseSections } from './grbUseCase'

type SlideText = {
  slide: number
  arTitle: string
  enTitle: string
  enBody: string[]
}

const slideTexts: SlideText[] = [
  { slide: 1, arTitle: 'موازنة النوع الاجتماعي: الأساسيات النظرية والتطبيقات العملية', enTitle: 'Gender Budgeting: Theoretical Foundations and Practical Applications', enBody: ['Introduction to a Training of Trainers workshop with senior staff from ministries in Sudan.', 'Organized by the United Nations Development Programme. October 2026.'] },
  { slide: 2, arTitle: 'الجزء الأول - الإطار العام للتنمية', enTitle: 'Part One - The General Framework for Development', enBody: ['Part One introduces the general development framework.'] },
  { slide: 3, arTitle: 'السياق السياسي والاقتصادي للسياسات العامة', enTitle: 'Political and Economic Context of Public Policies', enBody: ['Public economic policies are shaped by the economic model adopted in the state and by the relationship between the public and private sectors.', 'The political context, including democratic space and political pluralism, also affects economic systems and their responsiveness to different social groups.'] },
  { slide: 4, arTitle: 'السياسة الاقتصادية العامة والنموذج الاقتصادي', enTitle: 'Public Economic Policy and the Economic Model', enBody: ['The slide explains how the economic policy framework reflects the state’s adopted model and the interaction of public policy with private-sector activity.', 'It also links policy choices with governance principles including participation, integrity, transparency and accountability.'] },
  { slide: 5, arTitle: 'السياسات الاقتصادية العامة بين النمو والتنمية', enTitle: 'Public Economic Policies Between Growth and Development', enBody: ['The main macroeconomic policies are trade policy, monetary policy, labour and social protection policy, policy to encourage private investment, and fiscal policy.', 'The nature and balance of these policies shape the development condition of the state, ranging from negative growth, growth without development, or developmental growth.'] },
  { slide: 6, arTitle: 'النمو شرط ضروري لكنه غير كاف للتنمية', enTitle: 'Growth Is Necessary but Not Sufficient for Development', enBody: ['Growth may be led by the private sector, while development requires fair and balanced state policies and interventions.', 'The state is responsible for protecting the rights and interests of disadvantaged groups and moderating the private sector’s natural tendency toward profit maximization and wealth concentration.'] },
  { slide: 7, arTitle: 'النمو غير التنموي والنمو الاشتمالي', enTitle: 'Growth Without Development and Inclusive Growth', enBody: ['Growth without development may show nominal output growth while real wages stagnate or prices rise, basic services deteriorate, unemployment increases, the middle class shrinks and poverty and wealth concentration expand.', 'Inclusive growth is real, regular and sustainable growth distributed fairly, with decent work and social protection reaching the widest possible segment of citizens.'] },
  { slide: 8, arTitle: 'الجزء الثاني - السياسة المالية بشقيها الضرائب والانفاق: أساسيات ومقاربات', enTitle: 'Part Two - Fiscal Policy Through Taxation and Expenditure: Foundations and Approaches', enBody: ['Part Two introduces taxation and public spending as the two sides of fiscal policy.'] },
  { slide: 9, arTitle: 'مدخل عام: السياسة المالية والتنمية', enTitle: 'General Introduction: Fiscal Policy and Development', enBody: ['Fiscal policy is closely connected to the economic path and the social contract between the state and citizens.', 'It comprises tax legislation and administration on one side and public expenditure policy on the other. Tax policy reflects competing economic interests, while expenditure scale and structure reflect government responsiveness to development needs and priorities.'] },
  { slide: 10, arTitle: 'الموازنة العامة تعبر عن السياسة المالية للدولة', enTitle: 'The Public Budget Expresses the State’s Fiscal Policy', enBody: ['The public budget is the expression of the state’s fiscal policy derived from its adopted economic approach or model.', 'Fiscal policy plays a central role in inclusive, sustainable and fair development through its multiple and interconnected objectives.'] },
  { slide: 11, arTitle: 'الجزء الثالث - أساسيات في الموازنة العامة', enTitle: 'Part Three - Fundamentals of the Public Budget', enBody: ['Part Three introduces the meaning, components, planning and cycle of the public budget.'] },
  { slide: 12, arTitle: 'أولاً: ما هي الموازنة؟', enTitle: 'First: What Is a Budget?', enBody: ['The budget is a principal legal document adopted and implemented by government institutions and a numerical translation of annual plans, policies and programmes.', 'Reading the budget helps reveal future development directions. Because resources are limited, the budget should reflect the priorities of different social groups fairly and also serve as an instrument of post-implementation monitoring and accountability.'] },
  { slide: 13, arTitle: 'ثانياً: ما هي عناصر الموازنة؟', enTitle: 'Second: What Are the Components of a Budget?', enBody: ['The budget contains revenues and expenditure. Revenues include tax and non-tax revenue. A deficit may be financed through public debt and/or aid and grants.', 'Expenditure includes current operating and transfer expenditure, ordinary capital expenditure, development expenditure and strategic infrastructure projects.'] },
  { slide: 14, arTitle: 'ثالثاً: التخطيط الجيد مقدمة للموازنة التنموية', enTitle: 'Third: Good Planning Is a Precondition for a Development Budget', enBody: ['Planning is creative thinking about the future. It begins with analysis of political, economic, social and environmental conditions, identifies goals, formulates policies and programmes, mobilizes resources, and evaluates performance through predetermined indicators.', 'Strategic planning is long term and forms the basis for short-term operational planning.'] },
  { slide: 15, arTitle: 'قواعد ذهبية للتخطيط والموازنة', enTitle: 'Golden Rules for Planning and Budgeting', enBody: ['Strategic development planning should produce operational plans that respond fairly to the aspirations and needs of different social groups.', 'Responsive annual operational plans are the basis of a fair budget. Preparing a gender-responsive budget must therefore follow planning that is also based on gender analysis.'] },
  { slide: 16, arTitle: 'حوار مفتوح مع المشاركين', enTitle: 'Open Discussion With Participants', enBody: ['How closely are Sudan’s national and sector plans linked with the public budget?', 'Do these plans take gender needs and priorities into account? The discussion should use at least one real plan, such as a health plan developed in Sudan.'] },
  { slide: 17, arTitle: 'رابعاً: ما هي دورة الموازنة؟', enTitle: 'Fourth: What Is the Budget Cycle?', enBody: ['The cycle begins with a medium-term fiscal framework and initial preparation and discussion by the executive at each spending-responsibility centre.', 'It starts from a budget call prepared by the Ministry of Finance based on approved plans and policies, followed by the work of budget teams and final executive preparation represented by the Ministry of Finance and Council of Ministers.'] },
  { slide: 18, arTitle: 'الإقرار والمصادقة والتنفيذ', enTitle: 'Approval and Implementation', enBody: ['Approval is the responsibility of the legislature and civil society through the budget committee and hearings.', 'Execution is the responsibility of the executive through its spending-responsibility centres under a unified and centralized financial-management system.'] },
  { slide: 19, arTitle: 'الرقابة على التنفيذ', enTitle: 'Oversight of Budget Execution', enBody: ['Oversight involves the Ministry of Finance, financial-control bodies, the legislature through periodic reports, the audit institution through inspection and annual reporting, and civil society.', 'A principal tool is analysis of deviations between actual expenditure and budget allocations, together with performance evaluation.'] },
  { slide: 20, arTitle: 'حالة نقاشية: دورة الموازنة في السودان', enTitle: 'Discussion Case: Sudan’s Budget Cycle', enBody: ['Present and analyse Sudan’s budget cycle.', 'Does the cycle respond to participation, transparency and accountability standards? The analysis should be based on Sudan’s public-budget management law and instructions.'] },
  { slide: 21, arTitle: 'خامساً: كيف تطورت الموازنة العامة؟', enTitle: 'Fifth: How Has the Public Budget Developed?', enBody: ['Budgeting evolved from numerical, blind or neutral line items and zero-base budgeting to programme and performance budgeting and budgets responsive to people’s rights and the needs of males and females, meaning gender-responsive budgeting.', 'The deck notes that Palestine adopted gender budgeting in 2009 and shifted to programme and performance budgeting in 2010.'] },
  { slide: 22, arTitle: 'سادساً: أهم قضايا تقييم أي موازنة', enTitle: 'Sixth: Key Issues When Reviewing Any Budget', enBody: ['A budget can be assessed by financial sustainability, efficiency and effectiveness of public spending, transparency and accountability in public-finance management and governance quality.', 'It can also be assessed by the level of economic and social justice reflected in the distribution of tax burdens and public expenditure.'] },
  { slide: 23, arTitle: 'سؤال للنقاش: مدى توافق الموازنة العامة للسودان مع المعايير', enTitle: 'Discussion Question: How Closely Does Sudan’s Public Budget Meet These Criteria?', enBody: ['How closely does Sudan’s public budget meet the evaluation criteria on the previous slide?', 'This discussion is intended to use Sudan’s actual 2026 budget.'] },
  { slide: 24, arTitle: 'سابعاً: الضرائب تحت المجهر', enTitle: 'Seventh: Taxation Under the Microscope', enBody: ['A tax is a monetary amount legally deducted, directly or indirectly, from the income or wealth of economically active persons or companies, permanently and without a direct individual benefit, to finance public expenditure.', 'Tax objectives include fiscal resource mobilization and economic influence on local performance, structure and growth.'] },
  { slide: 25, arTitle: 'الهدف الاجتماعي وخصائص الضريبة', enTitle: 'Social Objective and Characteristics of Tax', enBody: ['A social objective of taxation is economic and social justice through redistribution of income and wealth among groups.', 'A tax is a monetary obligation within the social contract, a compulsory deduction under law, permanent and non-refundable, and intended for public benefit rather than a direct personal benefit.'] },
  { slide: 26, arTitle: 'أنواع الضريبة: الضرائب المباشرة', enTitle: 'Types of Tax: Direct Taxes', enBody: ['Direct taxes on income and wealth include personal income tax on wages and salaries, company income tax, property tax, inheritance tax and capital-gains tax.'] },
  { slide: 27, arTitle: 'الضرائب غير المباشرة', enTitle: 'Indirect Taxes', enBody: ['Indirect taxes on consumption of goods and services include value-added or sales tax, customs duties, purchase taxes, stamp duties on selected goods such as cigarettes and tobacco, and fuel taxes.', 'The relative structure of taxation provides an indicator of tax-policy equity.'] },
  { slide: 28, arTitle: 'عدالة الضريبة وعدالة الإنفاق العام', enTitle: 'Tax Equity and Public-Expenditure Equity', enBody: ['Tax justice provides sufficient revenue through fair taxation of the income and wealth of economically active individuals and businesses.', 'Expenditure justice distributes public revenue fairly across spending areas to reduce social gaps and guarantee a decent life. The slide notes that inequality worsened in many countries after structural adjustment and liberal-economic reform, and refers to the Gini coefficient.'] },
  { slide: 29, arTitle: 'أسس تحقيق العدالة الضريبية', enTitle: 'Foundations of Tax Justice', enBody: ['The slide identifies four foundations: progressivity in income and wealth taxes; differentiated consumption taxes; coverage of labour income, capital gains and wealth; and balance in the tax structure between direct and indirect taxes.', 'Together these foundations make the contribution of economic actors to development more aligned with their capacity and circumstances.'] },
  { slide: 30, arTitle: 'الجزء الرابع - الموازنة العامة المستجيبة للنوع الاجتماعي', enTitle: 'Part Four - Gender-Responsive Public Budgeting', enBody: ['Part Four introduces Gender-Responsive Budgeting.'] },
  { slide: 31, arTitle: 'موازنة النوع الاجتماعي وموازنة النساء', enTitle: 'Gender Budget and Women’s Budget: Conceptual Introduction', enBody: ['Countries using the Gender and Development approach, such as the Philippines, tend to use “Gender Budget,” while countries following Women in Development, such as Australia and South Africa, may use “Women’s Budget.”', 'The distinction reflects whether the framework addresses gender relations broadly or particularly emphasizes women’s disadvantaged position.'] },
  { slide: 32, arTitle: 'ثانياً: ما هي موازنة النوع الاجتماعي؟', enTitle: 'Second: What Is Gender-Responsive Budgeting?', enBody: ['It means identifying and understanding the needs of each gender group, setting plans, policies and programmes that respond to those needs, and achieving fair distribution of available financial resources according to needs, expectations and aspirations.', 'Priorities in expenditure are reorganized to move toward equality and equity between women and men.'] },
  { slide: 33, arTitle: 'لكن موازنات النوع الاجتماعي لا تعني', enTitle: 'What Gender Budgets Do Not Mean', enBody: ['A gender budget does not mean a separate budget for women and another for men.', 'It does not mean an automatic 50%–50% split, and it does not mean that resources are directed only to women except in some cases.'] },
  { slide: 34, arTitle: 'ثالثاً: لماذا موازنة النوع الاجتماعي؟', enTitle: 'Third: Why Gender-Responsive Budgeting?', enBody: ['Broader participation in budget preparation, approval and evaluation can advance sustainable and equitable development while reducing its cost.', 'It can increase the effectiveness of poverty-reduction strategies.'] },
  { slide: 35, arTitle: 'منافع الموازنة المراعية للنوع الاجتماعي', enTitle: 'Benefits of Gender-Responsive Budgeting', enBody: ['It can help remove economic injustice, particularly for poor people and female-headed households.', 'It is a method for implementing international commitments on women’s status, and gender-budgeting can strengthen good-governance practices including integrity, transparency and accountability.'] },
  { slide: 36, arTitle: 'رابعاً: معيقات الوصول إلى موازنة النوع الاجتماعي', enTitle: 'Fourth: Barriers to Gender-Responsive Budgeting', enBody: ['Barriers include discriminatory cultures and traditions, weak institutional budget structures, limited technical expertise among budget preparers and oversight institutions, and weak links between planning and current and development budgeting.'] },
  { slide: 37, arTitle: 'معيقات البيانات والتصنيف والمشاركة', enTitle: 'Barriers in Data, Classification and Participation', enBody: ['Budget formats may lack the detail and classifications needed for useful gender analysis.', 'Sex-disaggregated economic, social, sectoral, programme and project data may be unavailable, and community and legislative participation in preparation and implementation oversight may be weak.'] },
  { slide: 38, arTitle: 'الجزء الخامس - إعداد موازنة مستجيبة للنوع الاجتماعي', enTitle: 'Part Five - Preparing a Gender-Responsive Budget', enBody: ['Part Five presents practical entry points and implementation steps for preparing a gender-responsive budget.'] },
  { slide: 39, arTitle: 'أولاً: ما هي مداخل إعداد الموازنة من منظور النوع الاجتماعي؟', enTitle: 'First: What Are the Entry Points for Gender-Responsive Budget Analysis?', enBody: ['The most common entry point is public expenditure. A second is public revenue, although no country has yet applied it comprehensively.', 'A third is beneficiary assessment: surveys and analysis of the views of women and men who are current or potential users of government services, to determine how responsive the programmes are to their needs and priorities.'] },
  { slide: 40, arTitle: 'ثانياً: تحليل النفقات من منظور النوع الاجتماعي', enTitle: 'Second: Expenditure Analysis from a Gender Perspective', enBody: ['Begin by reviewing policies, plans and programmes to verify gender integration; a gender budget is difficult to discuss when plans remain neutral or traditional.', 'Analyse each budget allocation for responsiveness to gender-differentiated needs. Not all expenditure lines have the same sensitivity or flexibility. Salaries and employment benefits, for example, are highly sensitive to equal recruitment and promotion opportunities.'] },
  { slide: 41, arTitle: 'حساسية بنود النفقات ومساراتها', enTitle: 'Sensitivity and Beneficiaries of Expenditure Lines', enBody: ['Transfer expenditure comes next in sensitivity, including targeting poor households or female-headed households. Development expenditure follows, through projects aligned to group priorities and potentially affirmative action for women.', 'Some operating costs are difficult to target by gender, such as rent and utilities. Internal expenditure benefits public employees through salaries and benefits, while external expenditure provides services to citizens.'] },
  { slide: 42, arTitle: 'عرض حالة: حصة وهيكل قطاعي الزراعة والصحة في الموازنة العامة لعام 2026', enTitle: 'Case Presentation: Agriculture and Health in Sudan’s 2026 Public Budget', enBody: ['Review the share and structure of the agriculture and health sectors in Sudan’s 2026 public budget and the extent of their gender responsiveness.', 'Participants must provide the actual sector budgets. First analyse needs by gender using available statistics, then reconstruct the budgets so they respond to gender-differentiated needs.'] },
  { slide: 43, arTitle: 'ثالثاً: تحليل الإيرادات من منظور النوع الاجتماعي', enTitle: 'Third: Revenue Analysis from a Gender Perspective', enBody: ['Directing and analysing revenue by gender is generally harder than expenditure analysis.', 'A central tool is tax policy: understanding direct taxes such as income and property taxes, and indirect taxes such as VAT and customs. Direct taxes may offer greater scope for gender-responsive treatment.'] },
  { slide: 44, arTitle: 'خيارات ميسرة ضريبياً ودعم الاستهلاك', enTitle: 'Tax Benefits and Consumption Support Options', enBody: ['Tax benefits may be granted to income from activities commonly carried out by women, such as cooperative agriculture, crafts and entrepreneurship, and larger exemptions may support low-income or female-headed households.', 'For VAT and customs, targeted subsidies for essential goods in the consumer basket may be considered where differentiated rates are not feasible, as in the cited Palestinian customs context.'] },
  { slide: 45, arTitle: 'حالة عملية: تشخيص وتحليل النظام الضريبي في السودان', enTitle: 'Practical Case: Diagnose and Analyse Sudan’s Tax System', enBody: ['What are the characteristics and direct or implicit biases against women in Sudan’s tax system?', 'What changes can remove those biases where possible?'] },
  { slide: 46, arTitle: 'رابعاً: إجراءات تمهيدية لإعداد موازنة النوع الاجتماعي', enTitle: 'Fourth: Preparatory Steps for a Gender-Responsive Budget', enBody: ['The Ministry of Finance should amend budget calls and forms so they support gender integration.', 'It should formally establish or activate a gender team or unit and place its coordinator in the budget committee, issue clear instructions for gender integration in strategic and annual plans, and develop a sex-disaggregated database.'] },
  { slide: 47, arTitle: 'خامساً: إجراءات تنفيذية لإعداد موازنة مستجيبة للنوع الاجتماعي', enTitle: 'Fifth: Operational Steps for a Gender-Responsive Budget', enBody: ['From April each year, the gender team or unit prepares a document covering ministry developments, principles and priorities from a gender perspective.', 'After ministerial approval, the document is submitted to the budget committee by the end of June. When the budget call arrives, expenditure ceilings are distributed to programmes and projects according to that document.'] },
  { slide: 48, arTitle: 'سادساً: ترابط الموازنة مع نظام دعم القرار للتخطيط القائم على المنطقة', enTitle: 'Sixth: Connecting Budgets with the Area-Based Planning Decision Support System', enBody: ['LRIP-DSS identifies what should be prioritized; GRB complements it by helping determine how resources should be allocated so priorities reduce gender inequality and strengthen resilience.', 'Risk hotspot indicators should include sex-disaggregated socioeconomic data and gender analysis. MCDA should use stakeholder consultation to select indicators and weights. Spatial targeting should identify community needs that differ for women and men.'] },
  { slide: 49, arTitle: 'سابعاً: دمج الموازنات المراعية للنوع الاجتماعي في عملية LRIP-DSS', enTitle: 'Seventh: Integrating Gender-Responsive Budgeting Into the LRIP-DSS Process', enBody: ['From risk-informed planning to gender-responsive spending: use sex-disaggregated data and gender analysis in risk assessment; include women and marginalized groups in local priority setting; include gender-responsive objectives, activities and indicators in project design.', 'Apply gender-responsive criteria in intervention prioritization, gender-budget tools and tagging in budget allocation, and sex-disaggregated indicators in monitoring and review.'] },
  { slide: 50, arTitle: 'تطبيق نموذج LRIP-DSS وGRB في كسلا - مثال توضيحي', enTitle: 'Applying the LRIP-DSS and GRB Model in Kassala - Illustrative Example', enBody: ['The expected result is that local budgets become instruments for reducing gender-based vulnerability while strengthening resilience, social cohesion and inclusive local development in Kassala.'] },
  { slide: 51, arTitle: 'تمرين جماعي: تطبيق نموذج دعم القرار القائم على التخطيط المناطقي في قطاعي الزراعة والصحة في شرق السودان', enTitle: 'Group Exercise: Apply the Area-Based Decision-Support Model to Agriculture and Health in Eastern Sudan', enBody: ['Use the source budget documents and available evidence to review and redesign agriculture and health budget scenarios for gender-responsive planning in eastern Sudan.'] },
]

const partForSlide = (slide: number) => {
  if (slide <= 1) return { en: 'Course opening', ar: 'افتتاح الدورة' }
  if (slide <= 7) return { en: 'Part One · Development framework', ar: 'الجزء الأول · الإطار العام للتنمية' }
  if (slide <= 10) return { en: 'Part Two · Fiscal policy', ar: 'الجزء الثاني · السياسة المالية' }
  if (slide <= 29) return { en: 'Part Three · Public budget fundamentals', ar: 'الجزء الثالث · أساسيات الموازنة العامة' }
  if (slide <= 37) return { en: 'Part Four · Gender-responsive public budgeting', ar: 'الجزء الرابع · الموازنة العامة المراعية للنوع الاجتماعي' }
  return { en: 'Part Five · Preparing a gender-responsive budget', ar: 'الجزء الخامس · إعداد موازنة مستجيبة للنوع الاجتماعي' }
}

const sections: Section[] = slideTexts.map(({ slide, arTitle, enTitle, enBody }) => {
  const part = partForSlide(slide)
  const sourceParagraphs = grbArabicSlides[String(slide)] ?? []
  const arBody = grbAlignedArabic[slide] ?? (slide === 1
    ? [sourceParagraphs[0]?.replace(arTitle, '').trim()].filter(Boolean)
    : sourceParagraphs.slice(1))
  return {
    id: `grb-slide-${slide}`,
    eyebrow: part,
    title: { en: enTitle, ar: arTitle },
    body: { en: enBody, ar: arBody },
    ...(slide === 13 ? {
      points: {
        en: ['Revenue', 'Tax revenue', 'Non-tax revenue', 'Deficit financing through debt and/or aid and grants', 'Current expenditure', 'Capital and development expenditure'],
        ar: ['ايرادات', 'ايرادات ضريبية', 'ايرادات غير ضريبية', 'تمويل العجز بالدين العام و/أو المساعدات والمنح', 'نفقات جارية: تشغيلية وتحويلية', 'نفقات رأسمالية وتطويرية'],
      },
    } : {}),
    ...(slide === 49 ? {
      matrix: {
        columns: {
          en: ['GRB request', 'Gender lens', 'LRIP-DSS step'],
          ar: ['طلب GRB', 'منظور النوع الاجتماعي', 'خطوة LRIP-DSS'],
        },
        rows: {
          en: [
            ['Use sex-disaggregated data and gender analysis', 'How do risk experiences differ between women, men, girls and boys?', 'Risk and vulnerability assessment'],
            ['Ensure that consultations include women, women’s groups and marginalized groups', 'Are women’s priorities reflected in local development priorities?', 'Local priority setting'],
            ['Include gender-responsive objectives, activities and indicators', 'Do proposed interventions address the identified social gaps?', 'Local planning and project design'],
            ['Apply gender-responsive prioritization criteria', 'Which investments deliver the greatest benefits for women and men?', 'Intervention prioritization'],
            ['Apply gender-budget tools, gender tagging and budget analysis', 'Do resources align with gender-equality results?', 'Budget preparation and resource allocation'],
            ['Track results through sex-disaggregated indicators', 'Who benefits from the investments?', 'Monitoring and review'],
          ],
          ar: [
            ['استخدم البيانات المصنفة حسب النوع الاجتماعي وتحليل النوع الاجتماعي', 'كيف تختلف تجربة المخاطر بين النساء والرجال والفتيات والفتيان؟', 'تقييم المخاطر ونقاط الضعف'],
            ['يجب ضمان شمول المشاورات للنساء، والجماعات النسائية، والفئات المهمشة.', 'هل تنعكس أولويات المرأة في أولويات التنمية المحلية؟', 'تحديد الأولويات المحلية'],
            ['أدرج أهدافاً وأنشطة ومؤشرات تراعي الفوارق حسب النوع الاجتماعي', 'هل تعالج التدخلات المقترحة الفجوات الاجتماعية التي تم تحديدها؟', 'التخطيط المحلي وتصميم المشاريع'],
            ['تطبيق معايير تحديد الأولويات المراعية للنوع الاجتماعي', 'ما هي الاستثمارات التي تحقق أكبر الفوائد للنساء والرجال؟', 'تحديد أولويات التدخلات'],
            ['تطبيق أدوات الميزانيات المراعية للنوع الاجتماعي، وعلامات النوع الاجتماعي، وتحليل الميزانية', 'هل تتوافق الموارد مع نتائج المساواة في النوع الاجتماعي؟', 'إعداد الميزانية وتخصيص الموارد'],
            ['تتبع النتائج من خلال مؤشرات مصنفة حسب النوع الاجتماعي', 'من يستفيد من الاستثمارات؟', 'المراقبة والمراجعة'],
          ],
        },
      },
      dss: 'landing' as const,
    } : {}),
    ...(slide === 48 ? { dss: 'landing' as const } : {}),
  }
})

const allSections = [...sections, ...grbUseCaseSections]

export const grbModule: CourseModule = {
  id: 'grb', number: 'GRB', minutes: 300,
  title: {
    en: 'EQUANOMICS: Gender-Responsive Budgeting',
    ar: 'اقتصاديات المساواة: الموازنة المراعية للنوع الاجتماعي',
  },
  shortTitle: { en: 'EQUANOMICS and GRB', ar: 'اقتصاديات المساواة والموازنة المراعية للنوع الاجتماعي' },
  description: {
    en: 'All 51 EQUANOMICS source slides, followed by five bilingual sections for the Sudan gender-responsive budgeting training case.',
    ar: 'جميع شرائح اقتصاديات المساواة المصدرية وعددها 51، يليها خمسة أقسام ثنائية اللغة للحالة التدريبية للموازنة المراعية للنوع الاجتماعي في السودان.',
  },
  outcomes: {
    en: ['Follow the original EQUANOMICS slide sequence.', 'Review public-policy, fiscal, budget and taxation foundations.', 'Understand the purpose and limits of Gender-Responsive Budgeting.', 'Connect GRB analysis and LRIP-DSS spatial evidence.'],
    ar: ['اتباع التسلسل الأصلي لعرض اقتصاديات المساواة.', 'مراجعة أسس السياسة العامة والسياسة المالية والموازنة والضرائب.', 'فهم الغرض من الموازنة المراعية للنوع الاجتماعي وحدودها.', 'ربط تحليل الموازنة بأدلة LRIP-DSS المكانية.'],
  },
  required: {
    en: 'Basic familiarity with government programmes and budgets; no public-finance expertise is required.',
    ar: 'إلمام أساسي بالبرامج والموازنات الحكومية؛ ولا تتطلب خبرة متخصصة في المالية العامة.',
  },
  source: {
    en: 'UNDP EQUANOMICS Pitch Sudan October 2026 plus حالة_تدريبية_موازنة_النوع_الاجتماعي_السودان.docx. The 51 original slides retain their order; the attached training case is added as five aligned bilingual practical sections.',
    ar: 'عرض UNDP EQUANOMICS Pitch Sudan October 2026 إضافة إلى حالة_تدريبية_موازنة_النوع_الاجتماعي_السودان.docx. احتُفظ بترتيب الشرائح الأصلية وعددها 51، وأضيفت الحالة التدريبية في خمسة أقسام عملية عربية وإنجليزية متطابقة.',
  },
  sections: allSections,
}
