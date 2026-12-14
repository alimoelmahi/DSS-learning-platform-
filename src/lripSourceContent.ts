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

const createSections = (config: ModuleConfig): Section[] => totCourseSections
  .slice(config.sectionStart, config.sectionEnd)
  .map((source, offset) => {
    const index = config.sectionStart + offset
    const isExercise = sectionIds[index] !== undefined
    return {
      id: sectionIds[index] ?? `${config.sectionPrefix}-${index}`,
      eyebrow: {
        en: source.level === 1 ? totCourseSections[config.sourceIndex].title.en : 'Course manual',
        ar: source.level === 1 ? totCourseSections[config.sourceIndex].title.ar : 'دليل الدورة',
      },
      title: source.title,
      body: {
        en: bodyText(source.blocks, 'en'),
        ar: bodyText(source.blocks, 'ar'),
      },
      blocks: source.blocks,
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
