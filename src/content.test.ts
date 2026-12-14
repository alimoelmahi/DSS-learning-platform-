import { describe, expect, it } from 'vitest'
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
    expect(grb?.sections).toHaveLength(51)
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
      if (index !== 1) expect(section.body.ar.length).toBeGreaterThan(0)
    })
  })

  it('includes verified bilingual onboarding foundations', () => {
    const foundations = modules.find(module => module.id === 'foundations')
    expect(foundations).toBeDefined()
    expect(foundations?.title.en).toContain('ABD, GIS and DSS')
    expect(foundations?.title.ar).toContain('نظم المعلومات الجغرافية')
    expect(foundations?.sections).toHaveLength(6)
    const onboardingText = JSON.stringify(foundations)
    for (const concept of ['Area-Based Development', 'Geographic Information System', 'Decision Support System']) {
      expect(onboardingText).toContain(concept)
    }
    expect(onboardingText).toContain('التنمية القائمة على المناطق')
    expect(onboardingText).toContain('نظام دعم القرار')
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

  it('provides bilingual metadata for each onboarding slide visual', () => {
    const foundationVisuals = modules.find(module => module.id === 'foundations')?.sections.filter(section => section.visual) ?? []
    expect(foundationVisuals).toHaveLength(5)
    for (const section of foundationVisuals) {
      expect(section.visual?.file).toMatch(/^slide-.*\.png$/)
      expect(section.visual?.alt.en).toBeTruthy()
      expect(section.visual?.alt.ar).toBeTruthy()
      expect(section.visual?.caption.en).toContain('slide')
      expect(section.visual?.caption.ar).toContain('الشريحة')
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
