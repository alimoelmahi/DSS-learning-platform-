import { describe, expect, it } from 'vitest'
import evaluation from '../public/training-evaluation.json'
import { dssLinks, modules } from './content'
import { scenarios } from './scenarios'
import { glossary } from './glossary'

describe('training content integrity', () => {
  it('provides the verified two-track learning journey', () => {
    expect(modules.map(module => module.id)).toEqual(['foundations', 'platform', 'community', 'targeting', 'risk', 'mcda', 'grb'])
  })

  it('has complete English and Arabic content for every section', () => {
    for (const module of modules) {
      expect(module.title.en).toBeTruthy()
      expect(module.title.ar).toBeTruthy()
      expect(module.outcomes.en.length).toBeGreaterThan(0)
      expect(module.outcomes.ar.length).toBeGreaterThan(0)
      for (const section of module.sections) {
        expect(section.title.en).toBeTruthy()
        expect(section.title.ar).toBeTruthy()
        expect(section.body.en.length).toBeGreaterThan(0)
        expect(section.body.ar.length).toBeGreaterThan(0)
      }
    }
  })

  it('uses unique section identifiers for progress and routes', () => {
    const ids = modules.flatMap(module => module.sections.map(section => section.id))
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('keeps every quiz answer within its option set', () => {
    for (const section of modules.flatMap(module => module.sections)) {
      if (section.quiz) {
        expect(section.quiz.correct).toBeGreaterThanOrEqual(0)
        expect(section.quiz.correct).toBeLessThan(section.quiz.options.en.length)
        expect(section.quiz.options.en).toHaveLength(section.quiz.options.ar.length)
      }
    }
  })

  it('uses secure live DSS destinations', () => {
    for (const link of Object.values(dssLinks)) {
      expect(link).toMatch(/^https:\/\/unosat-rm\.cern\.ch\/apps\/SDN\//)
    }
  })

  it('includes a separate bilingual EQUANOMICS and GRB workshop track', () => {
    const grb = modules.find(module => module.id === 'grb')
    expect(grb).toBeDefined()
    expect(grb?.sections).toHaveLength(56)
    expect(grb?.title.en).toContain('Gender-Responsive Budgeting')
    expect(grb?.title.ar).toContain('الموازنة المراعية للنوع الاجتماعي')
    const sourceText = JSON.stringify(grb)
    expect(sourceText).toContain('UNDP EQUANOMICS Pitch Sudan October 2026')
    expect(sourceText).toContain('UNDP EQUANOMICS Pitch Sudan October 2026')
    expect(sourceText).toContain('الزراعة والصحة')
    grb?.sections.forEach((section, index) => {
      expect(section.id).toBe(`grb-slide-${index + 1}`)
      expect(section.visual).toBeUndefined()
      expect(section.body.en.length).toBeGreaterThan(0)
      expect(section.body.ar.length).toBeGreaterThan(0)
      expect(section.body.ar.length, `slide ${index + 1} body alignment`).toBe(section.body.en.length)
    })
  })

  it('preserves the complete bilingual LRIP-DSS ToT course material', () => {
    const lripModules = modules.filter(module => module.id !== 'grb')
    expect(lripModules.map(module => module.sections.length)).toEqual([3, 18, 9, 8, 12, 10])
    expect(lripModules.flatMap(module => module.sections)).toHaveLength(60)
    expect(lripModules.find(module => module.id === 'platform')?.sections.slice(0, 5).map(section => section.id)).toEqual([
      'gis-beginner-what-is-gis',
      'gis-beginner-data-forms',
      'gis-beginner-kassala-map',
      'gis-beginner-service-gap',
      'gis-beginner-to-decision',
    ])
    const platformIntroSections = lripModules.find(module => module.id === 'platform')?.sections.slice(0, 5) ?? []
    const kassalaCase = platformIntroSections.find(section => section.id === 'gis-beginner-kassala-map')
    const foundationsModule = lripModules.find(module => module.id === 'foundations')
    const courseGoalCase = foundationsModule?.sections.find(section => section.id === 'foundations-source-1')
    expect(courseGoalCase?.body.en.join(' ')).toContain('not previously developed')
    expect(courseGoalCase?.body.en.join(' ')).toContain('does not involve satellite imagery')
    expect(courseGoalCase?.body.en.join(' ')).toContain('by no means be positioned as a dashboard')
    expect(courseGoalCase?.body.ar.join(' ')).toContain('لم يطوّرها')
    expect(courseGoalCase?.body.ar.join(' ')).toContain('لا تتضمن صوراً فضائية')
    expect(courseGoalCase?.body.ar.join(' ')).toContain('لا ينبغي إطلاقاً وصف DSS')
    const serviceGapCase = platformIntroSections.find(section => section.id === 'gis-beginner-service-gap')
    expect(kassalaCase?.title).toEqual({
      en: 'How GIS Organises the Kassala Case',
      ar: 'كيف تنظم نظم المعلومات الجغرافية حالة كسلا؟',
    })
    expect(kassalaCase?.body).toEqual({
      en: [
        'The Kassala platform starts from a shared reference: 93 baseline communities in Reifi Kassala. Each community can be read through demographic and sector information, then compared with mapped service and risk evidence.',
        'The tools connect four planning questions: who lives where, which services exist, which places are difficult to reach, and where risks or vulnerabilities overlap with those conditions.',
      ],
      ar: [
        'تنطلق منصة كسلا من مرجع مشترك يضم 93 مجتمعاً في خط الأساس بمحلية ريفي كسلا. يمكن قراءة كل مجتمع من خلال المعلومات الديموغرافية والقطاعية، ثم مقارنته بأدلة الخدمات والمخاطر المرسومة مكانياً.',
        'وتربط الأدوات أربعة أسئلة تخطيطية: من يعيش وأين؟ ما الخدمات المتاحة؟ أين يصعب الوصول إلى الخدمات؟ وأين تتداخل المخاطر أو أوجه الضعف مع هذه الظروف؟',
      ],
    })
    expect(kassalaCase?.points).toEqual({
      en: ['Community Baseline: who and what is there?', 'Spatial Targeting: where are services hard to reach?', 'Risk Hotspot: where do hazard and vulnerability overlap?', 'MCDA: which intervention options compare best?'],
      ar: ['خط الأساس المجتمعي: من يوجد وما الموجود؟', 'الاستهداف المكاني: أين يصعب الوصول إلى الخدمات؟', 'بؤر المخاطر: أين تتداخل الأخطار والضعف؟', 'MCDA: أي خيارات التدخل أفضل عند المقارنة؟'],
    })
    expect(kassalaCase?.visual?.files?.en).toBe('gis-intro-media/slide-10-demand-supply-gap.png')
    expect(kassalaCase?.visual?.files?.ar).toBeUndefined()
    expect(serviceGapCase?.visual?.files?.en).toBe('gis-intro-media/slide-20-service-gap-hotspot.png')
    expect(serviceGapCase?.visual?.files?.ar).toBeUndefined()
    for (const section of platformIntroSections) {
      expect(section.body.ar.length, `${section.id} body alignment`).toBe(section.body.en.length)
      expect(section.points?.ar.length ?? 0, `${section.id} points alignment`).toBe(section.points?.en.length ?? 0)
      expect(section.matrix?.columns.ar.length ?? 0, `${section.id} matrix columns alignment`).toBe(section.matrix?.columns.en.length ?? 0)
      expect(section.matrix?.rows.ar.length ?? 0, `${section.id} matrix rows alignment`).toBe(section.matrix?.rows.en.length ?? 0)
      expect(section.steps?.ar.length ?? 0, `${section.id} steps alignment`).toBe(section.steps?.en.length ?? 0)
      if (section.id === 'gis-beginner-kassala-map' || section.id === 'gis-beginner-service-gap') {
        expect(section.visual?.files?.en, `${section.id} English source visual`).toBeTruthy()
        expect(section.visual?.files?.ar, `${section.id} Arabic native equivalent`).toBeUndefined()
      } else {
        expect(section.visual, `${section.id} native beginner layout`).toBeUndefined()
      }
    }
    const firstFiveIds = lripModules.find(module => module.id === 'platform')?.sections
      .slice(0, 5)
      .map(section => section.id)
    expect(firstFiveIds).toEqual([
      'gis-beginner-what-is-gis',
      'gis-beginner-data-forms',
      'gis-beginner-kassala-map',
      'gis-beginner-service-gap',
      'gis-beginner-to-decision',
    ])
    expect(platformIntroSections.map(section => section.points?.en.length ?? 0)).toEqual([4, 0, 4, 0, 0])
    expect(platformIntroSections.map(section => section.points?.ar.length ?? 0)).toEqual([4, 0, 4, 0, 0])
    expect(platformIntroSections.map(section => section.matrix?.rows.en.length ?? 0)).toEqual([0, 4, 0, 0, 4])
    expect(platformIntroSections.map(section => section.matrix?.rows.ar.length ?? 0)).toEqual([0, 4, 0, 0, 4])
    expect(platformIntroSections.map(section => section.steps?.en.length ?? 0)).toEqual([0, 0, 0, 5, 0])
    expect(platformIntroSections.map(section => section.steps?.ar.length ?? 0)).toEqual([0, 0, 0, 5, 0])
    for (const section of lripModules.flatMap(module => module.sections)) {
      if (!section.id.startsWith('gis-') && !section.id.startsWith('abd-')) {
        expect(section.blocks).toBeDefined()
        expect(section.blocks!.length).toBeGreaterThan(0)
      }
      expect(section.body.en.length).toBeGreaterThan(0)
      expect(section.body.ar.length).toBeGreaterThan(0)
    }
    const sourceText = JSON.stringify(lripModules)
    for (const phrase of [
      'This training is part of the Localized Risk-Informed Planning and Decision Support System',
      'Learning Objectives',
      'Exporting and Printing a Community Profile',
      'Service Gap Hotspot Tab',
      'Worked Example 1: Flood Hazard and Total Population',
      'Worked Example: Siting a New Primary Health Care Facility',
      '09:00–09:20',
      '09:20–10:00',
      '10:45–11:30',
      '12:15–13:00',
      '11:30–12:40',
      '12:40–13:00',
    ]) expect(sourceText).toContain(phrase)
  })

  it('provides verified post-training evaluation totals', () => {
    expect(evaluation.metadata.responseCount).toBe(36)
    expect(evaluation.metadata.writtenCommentCount).toBe(19)
    expect(evaluation.profile.sector.reduce((sum: number, item: { count: number }) => sum + item.count, 0)).toBe(36)
    expect(evaluation.profile.gender.reduce((sum: number, item: { count: number }) => sum + item.count, 0)).toBe(36)
    expect(evaluation.writtenFeedback.comments).toHaveLength(19)
    expect(evaluation.writtenFeedback.themes.length).toBeGreaterThanOrEqual(8)
  })

  it('provides a complete bilingual technical glossary', () => {
    expect(glossary.length).toBeGreaterThanOrEqual(36)
    const ids = glossary.map(term => term.id)
    expect(new Set(ids).size).toBe(ids.length)
    expect(glossary.some(term => term.acronym === 'LRIP-DSS')).toBe(true)
    expect(glossary.some(term => term.acronym === 'GIS')).toBe(true)
    expect(glossary.find(term => term.acronym === 'CRS')?.term.ar).toBe('نظام الإحداثيات المرجعي')
    for (const term of glossary) {
      expect(term.term.en).toBeTruthy()
      expect(term.term.ar).toBeTruthy()
      expect(term.definition.en).toBeTruthy()
      expect(term.definition.ar).toBeTruthy()
      expect(term.example.en).toBeTruthy()
      expect(term.example.ar).toBeTruthy()
      for (const link of term.links) expect(link.url).toMatch(/^https:\/\//)
    }
  })

  it('includes the original ToT figures and tables in source order', () => {
    const lripSections = modules.filter(module => module.id !== 'grb').flatMap(module => module.sections)
    const images = lripSections.flatMap(section => section.blocks?.filter(block => block.type === 'image') ?? [])
    const tables = lripSections.flatMap(section => section.blocks?.filter(block => block.type === 'table') ?? [])
    expect(images).toHaveLength(36)
    expect(tables.length).toBeGreaterThanOrEqual(8)
    for (const image of images) {
      expect(image.type).toBe('image')
      if (image.type === 'image') expect(image.file).toMatch(/^tot-course-media\/image\d+\.(png|jpg|jpeg)$/)
    }
  })

  it('keeps Arabic translations aligned with source terminology', () => {
    const arabic = JSON.stringify(modules.map(module => ({
      title: module.title.ar,
      shortTitle: module.shortTitle.ar,
      description: module.description.ar,
      outcomes: module.outcomes.ar,
      sections: module.sections.map(section => ({
        title: section.title.ar,
        body: section.body.ar,
        points: section.points?.ar,
        steps: section.steps?.ar,
      })),
    })))
    expect(arabic).toContain('نظام معلومات خط الأساس المجتمعي')
    expect(arabic).not.toContain('ريفـي')
    expect(arabic).not.toContain('نظام المعلومات الأساسي للمجتمعات')
  })

  it('provides a realistic bilingual mission for every module', () => {
    expect(Object.keys(scenarios)).toEqual([
      'orientation-exercise',
      'community-exercise',
      'targeting-exercise',
      'risk-exercise',
      'mcda-exercise',
    ])
    for (const scenario of Object.values(scenarios)) {
      expect(scenario.mission.en).toBeTruthy()
      expect(scenario.mission.ar).toBeTruthy()
      expect(scenario.evidence.en.length).toBeGreaterThanOrEqual(3)
      expect(scenario.evidence.ar.length).toBe(scenario.evidence.en.length)
      expect(scenario.decisions).toHaveLength(3)
      for (const decision of scenario.decisions) {
        expect(decision.options.en).toHaveLength(decision.options.ar.length)
        expect(decision.correct).toBeGreaterThanOrEqual(0)
        expect(decision.correct).toBeLessThan(decision.options.en.length)
      }
    }
  })
})
