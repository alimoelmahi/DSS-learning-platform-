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

const createSections = (config: ModuleConfig): Section[] => totCourseSections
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
    en: 'ToT_Course_Module_09122026.docx. Course text, tables, figures, exercises and key takeaways are reproduced in source order.',
    ar: 'الملف ToT_Course_Module_09122026_AR.docx. أُعيد عرض نص الدورة والجداول والأشكال والتمارين والنقاط الرئيسية بترتيب المصدر.',
  },
  sections: createSections(config),
}))
