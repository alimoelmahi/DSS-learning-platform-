import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import {
  ArrowLeft, ArrowRight, BookOpen, CalendarDays, Check, CheckCircle2, ChevronLeft, ChevronRight,
  Circle, Clock3, ExternalLink, Expand, FileQuestion, Globe2, Layers3,
  Maximize2, Menu, Minimize2, MonitorPlay, Pencil, Play, Presentation, Printer, Search, Share2, ShieldCheck,
  Target, X,
} from 'lucide-react'
import { dssLinks, modules, ui, type Language, type Mode, type Section } from './content'
import { scenarios, type Scenario } from './scenarios'
import { glossary } from './glossary'
import type { TotBlock } from './totCourseContent'

const printCurrentPage = async () => {
  if ('fonts' in document && document.fonts?.ready) await document.fonts.ready
  requestAnimationFrame(() => window.print())
}
import { TrainingEvaluation } from './trainingEvaluation'

const progressKey = 'lrip-dss-progress-v1'
const languageKey = 'lrip-dss-language'
const positionKey = 'lrip-dss-position'
const presenterKey = 'lrip-dss-presenter-session'
const presenterUsername = 'nogud'
const presenterPassword = 'nogud-demo'

type View = 'home' | 'course' | 'module' | 'glossary' | 'presenter' | 'schedule' | 'evaluation'
type Position = { moduleId: string; sectionId: string }
type SectionContentOverride = Record<string, string>
type EditableTextField = { key: string; label: string; value: string; multiline?: boolean }
type TimetableSlot = {
  id: string
  day: number
  date: Record<Language, string>
  time: string
  session: number
  title: Record<Language, string>
  ranges: Array<{ moduleId: string; start: number; end: number }>
  breakAfter?: boolean
  lunchAfter?: boolean
  closingRemarks?: boolean
}

const timetableSlots: TimetableSlot[] = [
  { id: 'd1-opening', day: 1, date: { en: '22 Dec 2026', ar: '22 ديسمبر 2026' }, time: '09:00–09:20', session: 1, title: { en: 'Opening remarks', ar: 'كلمات الافتتاح' }, ranges: [{ moduleId: 'foundations', start: 0, end: 1 }] },
  { id: 'd1-dss-intro', day: 1, date: { en: '22 Dec 2026', ar: '22 ديسمبر 2026' }, time: '09:20–10:00', session: 2, title: { en: 'Introduction to DSS', ar: 'مقدمة إلى نظام دعم القرار' }, ranges: [{ moduleId: 'foundations', start: 1, end: 3 }, { moduleId: 'platform', start: 0, end: 18 }], breakAfter: true },
  { id: 'd1-grb', day: 1, date: { en: '22 Dec 2026', ar: '22 ديسمبر 2026' }, time: '10:15–10:45', session: 3, title: { en: 'Introduction to Gender-Responsive Budgeting', ar: 'مقدمة إلى الموازنة المراعية للنوع الاجتماعي' }, ranges: [{ moduleId: 'grb', start: 29, end: 37 }], lunchAfter: true },
  { id: 'd1-s3', day: 1, date: { en: '22 Dec 2026', ar: '22 ديسمبر 2026' }, time: '11:30–12:15', session: 4, title: { en: 'Module 1 · Community Baseline Information System', ar: 'الوحدة 1 · نظام معلومات خط الأساس المجتمعي' }, ranges: [{ moduleId: 'community', start: 0, end: 5 }] },
  { id: 'd1-s4', day: 1, date: { en: '22 Dec 2026', ar: '22 ديسمبر 2026' }, time: '12:15–13:00', session: 5, title: { en: 'Module 1 · Guided practice', ar: 'الوحدة 1 · التطبيق الموجه' }, ranges: [{ moduleId: 'community', start: 5, end: 9 }] },
  { id: 'd2-s1', day: 2, date: { en: '23 Dec 2026', ar: '23 ديسمبر 2026' }, time: '09:00–10:00', session: 1, title: { en: 'Module 2 · Introduction to Spatial Area Targeting', ar: 'الوحدة 2 · مقدمة إلى الاستهداف المكاني' }, ranges: [{ moduleId: 'targeting', start: 0, end: 4 }], breakAfter: true },
  { id: 'd2-s2', day: 2, date: { en: '23 Dec 2026', ar: '23 ديسمبر 2026' }, time: '10:15–10:45', session: 2, title: { en: 'Module 2 · Spatial Area Targeting practice', ar: 'الوحدة 2 · التطبيق في أداة الاستهداف المكاني' }, ranges: [{ moduleId: 'targeting', start: 4, end: 8 }], lunchAfter: true },
  { id: 'd2-s3', day: 2, date: { en: '23 Dec 2026', ar: '23 ديسمبر 2026' }, time: '11:30–12:15', session: 3, title: { en: 'Module 3 · Risk / Service-Gap Hotspot', ar: 'الوحدة 3 · بؤر المخاطر وفجوات الخدمات' }, ranges: [{ moduleId: 'risk', start: 0, end: 6 }] },
  { id: 'd2-s4', day: 2, date: { en: '23 Dec 2026', ar: '23 ديسمبر 2026' }, time: '12:15–13:00', session: 4, title: { en: 'Module 3 · Risk interpretation and practice', ar: 'الوحدة 3 · تفسير المخاطر والتطبيق' }, ranges: [{ moduleId: 'risk', start: 6, end: 12 }] },
  { id: 'd3-s1', day: 3, date: { en: '24 Dec 2026', ar: '24 ديسمبر 2026' }, time: '09:00–10:00', session: 1, title: { en: 'Module 4 · Multiple Criteria Decision Analysis', ar: 'الوحدة 4 · تحليل القرار متعدد المعايير' }, ranges: [{ moduleId: 'mcda', start: 0, end: 4 }], breakAfter: true },
  { id: 'd3-s2', day: 3, date: { en: '24 Dec 2026', ar: '24 ديسمبر 2026' }, time: '10:15–10:45', session: 2, title: { en: 'Module 4 · MCDA model practice', ar: 'الوحدة 4 · تطبيق نموذج MCDA' }, ranges: [{ moduleId: 'mcda', start: 4, end: 8 }], lunchAfter: true },
  { id: 'd3-s3', day: 3, date: { en: '24 Dec 2026', ar: '24 ديسمبر 2026' }, time: '11:30–12:40', session: 3, title: { en: 'GRB applied case · Sudan gender-responsive budget workshop', ar: 'حالة تطبيقية للموازنة المراعية للنوع الاجتماعي في السودان' }, ranges: [{ moduleId: 'grb', start: 51, end: 55 }] },
  { id: 'd3-closing', day: 3, date: { en: '24 Dec 2026', ar: '24 ديسمبر 2026' }, time: '12:40–13:00', session: 4, title: { en: 'Closing remarks', ar: 'الكلمات الختامية' }, ranges: [], closingRemarks: true },
]

const presenterSchedule = timetableSlots.flatMap(slot => slot.ranges.flatMap(range => {
  const module = modules.find(item => item.id === range.moduleId)
  if (!module) return []
  return module.sections.slice(range.start, range.end).map((section, index) => ({ module, section, slot, index, slotLength: range.end - range.start }))
}))

function getScheduleContext(sectionId: string) {
  const entries = presenterSchedule.filter(entry => entry.slot.ranges.some(range => range.moduleId === entry.module.id))
  const slotIndex = entries.findIndex(entry => entry.section.id === sectionId)
  if (slotIndex < 0) return undefined
  const entry = entries[slotIndex]
  const slotEntries = presenterSchedule.filter(item => item.slot.id === entry.slot.id)
  return { entry, index: slotEntries.findIndex(item => item.section.id === sectionId), count: slotEntries.length }
}

function getEditableTextFields(section: Section, language: Language): EditableTextField[] {
  const contentLabel = language === 'ar' ? 'المحتوى' : 'Content'
  const fields: EditableTextField[] = [
    { key: 'title', label: language === 'ar' ? 'عنوان الشريحة' : 'Slide title', value: section.title[language] },
    { key: 'eyebrow', label: language === 'ar' ? 'تصنيف الشريحة' : 'Slide label', value: section.eyebrow[language] },
  ]

  if (section.blocks) {
    section.blocks.forEach((block, blockIndex) => {
      if (block.type === 'paragraph' || block.type === 'bullet') fields.push({ key: `blocks.${blockIndex}.text`, label: `${block.type === 'bullet' ? (language === 'ar' ? 'نقطة' : 'Bullet') : contentLabel} ${blockIndex + 1}`, value: block.text[language], multiline: true })
      if (block.type === 'table') block.rows[language].forEach((row, rowIndex) => row.forEach((cell, cellIndex) => fields.push({ key: `blocks.${blockIndex}.rows.${rowIndex}.${cellIndex}`, label: `${language === 'ar' ? 'جدول' : 'Table'} ${blockIndex + 1} · ${language === 'ar' ? 'صف' : 'Row'} ${rowIndex + 1} · ${language === 'ar' ? 'عمود' : 'Column'} ${cellIndex + 1}`, value: cell, multiline: cell.length > 60 })))
    })
  } else {
    section.body[language].forEach((text, index) => fields.push({ key: `body.${index}`, label: `${contentLabel} ${index + 1}`, value: text, multiline: true }))
  }

  section.points?.[language].forEach((text, index) => fields.push({ key: `points.${index}`, label: `${language === 'ar' ? 'بطاقة نقطة' : 'Point card'} ${index + 1}`, value: text, multiline: true }))
  section.steps?.[language].forEach((text, index) => fields.push({ key: `steps.${index}`, label: `${language === 'ar' ? 'خطوة التمرين' : 'Exercise step'} ${index + 1}`, value: text, multiline: true }))
  section.matrix?.columns[language].forEach((text, index) => fields.push({ key: `matrix.columns.${index}`, label: `${language === 'ar' ? 'عمود الجدول' : 'Matrix column'} ${index + 1}`, value: text }))
  section.matrix?.rows[language].forEach((row, rowIndex) => row.forEach((text, cellIndex) => fields.push({ key: `matrix.rows.${rowIndex}.${cellIndex}`, label: `${language === 'ar' ? 'صف المصفوفة' : 'Matrix row'} ${rowIndex + 1} · ${cellIndex + 1}`, value: text, multiline: true })))
  if (section.visual) {
    fields.push({ key: 'visual.caption', label: language === 'ar' ? 'تعليق الصورة' : 'Figure caption', value: section.visual.caption[language], multiline: true })
    fields.push({ key: 'visual.alt', label: language === 'ar' ? 'وصف الصورة' : 'Figure description', value: section.visual.alt[language], multiline: true })
  }
  if (section.quiz) {
    fields.push({ key: 'quiz.question', label: language === 'ar' ? 'سؤال الاختبار' : 'Quiz question', value: section.quiz.question[language], multiline: true })
    section.quiz.options[language].forEach((text, index) => fields.push({ key: `quiz.options.${index}`, label: `${language === 'ar' ? 'خيار الاختبار' : 'Quiz option'} ${index + 1}`, value: text }))
    fields.push({ key: 'quiz.feedback', label: language === 'ar' ? 'تعليق الإجابة' : 'Answer feedback', value: section.quiz.feedback[language], multiline: true })
  }
  return fields
}

function applySectionContentOverride(section: Section, language: Language, override: SectionContentOverride): Section {
  if (Object.keys(override).length === 0) return section
  const edited: Section = {
    ...section,
    title: { ...section.title, [language]: override.title ?? section.title[language] },
    eyebrow: { ...section.eyebrow, [language]: override.eyebrow ?? section.eyebrow[language] },
    body: { ...section.body, [language]: section.body[language].map((text, index) => override[`body.${index}`] ?? text) },
    blocks: section.blocks?.map((block, blockIndex) => {
      if (block.type === 'paragraph' || block.type === 'bullet') return { ...block, text: { ...block.text, [language]: override[`blocks.${blockIndex}.text`] ?? block.text[language] } }
      if (block.type === 'table') return { ...block, rows: { ...block.rows, [language]: block.rows[language].map((row, rowIndex) => row.map((cell, cellIndex) => override[`blocks.${blockIndex}.rows.${rowIndex}.${cellIndex}`] ?? cell)) } }
      return block
    }),
    points: section.points ? { ...section.points, [language]: section.points[language].map((text, index) => override[`points.${index}`] ?? text) } : undefined,
    steps: section.steps ? { ...section.steps, [language]: section.steps[language].map((text, index) => override[`steps.${index}`] ?? text) } : undefined,
    matrix: section.matrix ? {
      columns: { ...section.matrix.columns, [language]: section.matrix.columns[language].map((text, index) => override[`matrix.columns.${index}`] ?? text) },
      rows: { ...section.matrix.rows, [language]: section.matrix.rows[language].map((row, rowIndex) => row.map((text, cellIndex) => override[`matrix.rows.${rowIndex}.${cellIndex}`] ?? text)) },
    } : undefined,
    visual: section.visual ? { ...section.visual, caption: { ...section.visual.caption, [language]: override['visual.caption'] ?? section.visual.caption[language] }, alt: { ...section.visual.alt, [language]: override['visual.alt'] ?? section.visual.alt[language] } } : undefined,
    quiz: section.quiz ? {
      ...section.quiz,
      question: { ...section.quiz.question, [language]: override['quiz.question'] ?? section.quiz.question[language] },
      options: { ...section.quiz.options, [language]: section.quiz.options[language].map((text, index) => override[`quiz.options.${index}`] ?? text) },
      feedback: { ...section.quiz.feedback, [language]: override['quiz.feedback'] ?? section.quiz.feedback[language] },
    } : undefined,
  }
  return edited
}

const editorialTerms = [
  'Area-Based Development', 'Geographic Information System', 'Decision Support System', 'spatial targeting',
  'Community Baseline', 'Risk Hotspot', 'MCDA', 'GIS', 'DSS', 'LRIP-DSS', 'weighted overlay',
  'Gender-Responsive Budgeting', 'gender-responsive', 'gender analysis', 'sex-disaggregated data',
  'public expenditure', 'public revenue', 'tax policy', 'risk',
  'التنمية القائمة على المناطق', 'نظم المعلومات الجغرافية', 'نظام المعلومات الجغرافية', 'نظام دعم القرار',
  'الاستهداف المكاني', 'خط أساس المجتمع', 'بؤر المخاطر', 'تحليل القرار متعدد المعايير', 'التراكب الموزون',
  'الموازنة المراعية للنوع الاجتماعي', 'الموازنات المراعية للنوع الاجتماعي', 'منظور النوع الاجتماعي',
  'تحليل النوع الاجتماعي', 'البيانات المصنفة حسب النوع الاجتماعي', 'الإنفاق العام', 'الإيرادات العامة',
  'السياسة الضريبية', 'تقييم المخاطر', 'المشاركة', 'الشفافية', 'المساءلة',
]
const editorialTermPattern = new RegExp(`(${editorialTerms.map(term => term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'giu')

function EditorialEmphasis({ text }: { text: string }) {
  const parts = text.split(editorialTermPattern)
  return <>{parts.map((part, index) => {
    const isTerm = editorialTerms.some(term => term.toLocaleLowerCase() === part.toLocaleLowerCase())
    const isLatinTerm = /^[A-Za-z0-9][A-Za-z0-9 /-]*$/u.test(part)
    return isTerm ? <strong className={isLatinTerm ? 'term-emphasis term-latin' : 'term-emphasis'} dir={isLatinTerm ? 'ltr' : undefined} key={`${part}-${index}`}>{part}</strong> : part
  })}</>
}

function SourceBlocks({ blocks, language }: { blocks: TotBlock[]; language: Language }) {
  const output: ReactNode[] = []

  for (let index = 0; index < blocks.length; index++) {
    const block = blocks[index]
    if (block.type === 'bullet') {
      const bullets = [block]
      while (blocks[index + 1]?.type === 'bullet') bullets.push(blocks[++index] as Extract<TotBlock, { type: 'bullet' }>)
      output.push(<ul className="undp-bullet-list source-bullets" key={`bullets-${index}`}>{bullets.map((item, itemIndex) => <li key={`${item.text[language]}-${itemIndex}`}><EditorialEmphasis text={item.text[language]} /></li>)}</ul>)
      continue
    }
    if (block.type === 'table') {
      const [header = [], ...rows] = block.rows[language]
      output.push(<div className="source-table-wrap" key={`table-${index}`}><table className="source-table"><thead><tr>{header.map((cell, cellIndex) => <th key={`${cell}-${cellIndex}`} scope="col">{cell}</th>)}</tr></thead><tbody>{rows.map((row, rowIndex) => <tr key={`row-${rowIndex}`}>{row.map((cell, cellIndex) => <td key={`${cell}-${cellIndex}`}>{cell}</td>)}</tr>)}</tbody></table></div>)
      continue
    }
    if (block.type === 'image') {
      output.push(<figure className="source-manual-figure" key={block.file}><img src={`${import.meta.env.BASE_URL}${block.file}`} alt={language === 'en' ? 'Figure from the LRIP-DSS training manual' : 'شكل من دليل تدريب LRIP-DSS'} loading="lazy" /></figure>)
      continue
    }
    const text = block.text[language]
    const isCaption = /^(Figure|الشكل)/u.test(text)
    const isLabel = text.length <= 52 && !/[.!؟?؛]$/u.test(text)
    output.push(<p className={isCaption ? 'source-caption' : isLabel ? 'source-label' : 'lead source-paragraph'} key={`${text}-${index}`}><EditorialEmphasis text={text} /></p>)
  }
  return <div className="source-content">{output}</div>
}

function getInitialProgress(): string[] {
  try { return JSON.parse(localStorage.getItem(progressKey) || '[]') as string[] } catch { return [] }
}

function getInitialPosition(): Position {
  const route = readRoute()
  if (route?.moduleId) return route
  try { return JSON.parse(localStorage.getItem(positionKey) || '{"moduleId":"foundations","sectionId":"foundations-welcome"}') as Position } catch { return { moduleId: 'foundations', sectionId: 'foundations-welcome' } }
}

function readRoute(): Position & { view: View } | undefined {
  const [route, moduleId, sectionId] = window.location.hash.replace(/^#\/?/, '').split('/')
  if (route === 'module' && modules.some(module => module.id === moduleId && (!sectionId || module.sections.some(section => section.id === sectionId)))) {
    const module = modules.find(module => module.id === moduleId)!
    return { view: 'module', moduleId, sectionId: sectionId ?? module.sections[0].id }
  }
  if (route === 'modules') return { view: 'course', ...getStoredPosition() }
  if (route === 'glossary') return { view: 'glossary', ...getStoredPosition() }
  if (route === 'presenter') return { view: 'presenter', ...getStoredPosition() }
  if (route === 'schedule') return { view: 'schedule', ...getStoredPosition() }
  if (route === 'evaluation') return { view: 'evaluation', ...getStoredPosition() }
  if (route === 'home' || !route) return undefined
  return undefined
}

function getStoredPosition(): Position {
  try { return JSON.parse(localStorage.getItem(positionKey) || '{"moduleId":"foundations","sectionId":"foundations-welcome"}') as Position } catch { return { moduleId: 'foundations', sectionId: 'foundations-welcome' } }
}

function getInitialView(): View {
  const route = window.location.hash.replace(/^#\/?/, '').split('/')[0]
  if (route === 'glossary') return 'glossary'
  if (route === 'modules') return 'course'
  if (route === 'module') return 'module'
  if (route === 'presenter') return 'presenter'
  if (route === 'schedule') return 'schedule'
  if (route === 'evaluation') return 'evaluation'
  return 'home'
}

function App() {
  const [language, setLanguage] = useState<Language>(() => (localStorage.getItem(languageKey) === 'ar' ? 'ar' : 'en'))
  const [view, setViewState] = useState<View>(getInitialView)
  const [mode, setMode] = useState<Mode>('participant')
  const [position, setPosition] = useState<Position>(getInitialPosition)
  const [completed, setCompleted] = useState<string[]>(getInitialProgress)
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [workspace, setWorkspace] = useState<keyof typeof dssLinks | null>(null)
  const [trainerNotes, setTrainerNotes] = useState(false)
  const [fullscreen, setFullscreen] = useState(false)
  const [loginOpen, setLoginOpen] = useState(false)
  const [presenterAuthenticated, setPresenterAuthenticated] = useState(() => sessionStorage.getItem(presenterKey) === 'true')
  const [quizChoice, setQuizChoice] = useState<number | null>(null)
  const routeMounted = useRef(false)
  const t = ui[language]
  const dir = language === 'ar' ? 'rtl' : 'ltr'

  const activeModule = modules.find(module => module.id === position.moduleId) ?? modules[0]
  const activeSection = activeModule.sections.find(section => section.id === position.sectionId) ?? activeModule.sections[0]
  const slides = useMemo(() => modules.flatMap(module => module.sections.map(section => ({ module, section }))), [])
  const activeDeck = mode === 'trainer' && presenterSchedule.some(slide => slide.section.id === activeSection.id) ? presenterSchedule : slides
  const slideIndex = activeDeck.findIndex(slide => slide.section.id === activeSection.id)
  const totalSections = modules.reduce((sum, module) => sum + module.sections.length, 0)
  const progress = Math.round((completed.length / totalSections) * 100)

  useEffect(() => {
    document.documentElement.lang = language
    document.documentElement.dir = dir
    localStorage.setItem(languageKey, language)
  }, [language, dir])

  useEffect(() => {
    localStorage.setItem(progressKey, JSON.stringify(completed))
  }, [completed])

  useEffect(() => {
    localStorage.setItem(positionKey, JSON.stringify(position))
    if (!routeMounted.current) {
      routeMounted.current = true
      return
    }
    const hash = view === 'module' ? `#/module/${position.moduleId}/${position.sectionId}` : view === 'course' ? '#/modules' : view === 'glossary' ? '#/glossary' : view === 'presenter' ? '#/presenter' : view === 'schedule' ? '#/schedule' : view === 'evaluation' ? '#/evaluation' : '#/home'
    if (window.location.hash !== hash) window.history.replaceState(null, '', hash)
  }, [position, view])

  useEffect(() => {
    const onHashChange = () => {
      const route = readRoute()
      setViewState(route?.view ?? 'home')
      if (route?.moduleId) setPosition({ moduleId: route.moduleId, sectionId: route.sectionId })
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  useEffect(() => {
    setQuizChoice(null)
  }, [activeSection.id])

  useEffect(() => {
    if (view === 'presenter' && !presenterAuthenticated) {
      setViewState('home')
      setLoginOpen(true)
    }
  }, [view, presenterAuthenticated])

  useEffect(() => {
    const onFullscreenChange = () => {
      if (!document.fullscreenElement) setFullscreen(false)
    }
    document.addEventListener('fullscreenchange', onFullscreenChange)
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange)
  }, [])

  useEffect(() => {
    if (mode !== 'trainer') return
    const onKey = (event: KeyboardEvent) => {
      if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) return
      if (event.key === 'ArrowRight' || event.key === 'PageDown') { event.preventDefault(); moveSlide(language === 'ar' ? -1 : 1) }
      if (event.key === 'ArrowLeft' || event.key === 'PageUp') { event.preventDefault(); moveSlide(language === 'ar' ? 1 : -1) }
      if (event.key === 'Escape') setFullscreen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  const setView = (nextView: View) => setViewState(nextView)

  const openModule = (moduleId: string, sectionId?: string) => {
    const selected = modules.find(module => module.id === moduleId) ?? modules[0]
    setPosition({ moduleId: selected.id, sectionId: sectionId ?? selected.sections[0].id })
    setView('module')
    setMenuOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const moveSlide = (amount: number) => {
    const next = Math.max(0, Math.min(activeDeck.length - 1, slideIndex + amount))
    const target = activeDeck[next]
    setPosition({ moduleId: target.module.id, sectionId: target.section.id })
  }

  const selectMode = (nextMode: Mode) => {
    if (nextMode === 'trainer' && !presenterAuthenticated) {
      setLoginOpen(true)
      return
    }
    setMode(nextMode)
    if (nextMode === 'trainer') setView('module')
    else setFullscreen(false)
  }

  const openPresenter = () => {
    if (presenterAuthenticated) setView('presenter')
    else setLoginOpen(true)
  }

  const signInPresenter = () => {
    sessionStorage.setItem(presenterKey, 'true')
    setPresenterAuthenticated(true)
    setLoginOpen(false)
    setView('presenter')
  }

  const signOutPresenter = () => {
    sessionStorage.removeItem(presenterKey)
    setPresenterAuthenticated(false)
    setMode('participant')
    setFullscreen(false)
    setView('home')
  }

  const markComplete = () => {
    setCompleted(current => current.includes(activeSection.id) ? current : [...current, activeSection.id])
  }

  const nextSection = () => {
    if (mode === 'trainer') {
      moveSlide(1)
      return
    }
    const currentIndex = activeModule.sections.findIndex(section => section.id === activeSection.id)
    if (currentIndex < activeModule.sections.length - 1) {
      setPosition({ moduleId: activeModule.id, sectionId: activeModule.sections[currentIndex + 1].id })
    } else {
      const nextModule = modules[modules.findIndex(module => module.id === activeModule.id) + 1]
      if (nextModule) setPosition({ moduleId: nextModule.id, sectionId: nextModule.sections[0].id })
      else setView('course')
    }
  }

  const previousSection = () => {
    if (mode === 'trainer') {
      moveSlide(-1)
      return
    }
    const currentIndex = activeModule.sections.findIndex(section => section.id === activeSection.id)
    if (currentIndex > 0) setPosition({ moduleId: activeModule.id, sectionId: activeModule.sections[currentIndex - 1].id })
    else moveSlide(-1)
  }

  const resetProgress = () => {
    if (window.confirm(t.resetConfirm)) setCompleted([])
  }

  const appShell = (
    <div className={fullscreen ? 'app is-fullscreen' : 'app'}>
      <a href="#main-content" className="skip-link" onClick={event => { event.preventDefault(); document.getElementById('main-content')?.focus() }}>{t.jump}</a>
      {!fullscreen && <header className="topbar">
        <button className="brand" onClick={() => setView('home')} aria-label={t.home}>
          <img className="undp-logo" src={`${import.meta.env.BASE_URL}undp-logo.svg`} alt="United Nations Development Programme" />
          <span className="brand-copy">
            <strong>{language === 'ar' ? 'برنامج الأمم المتحدة الإنمائي' : 'United Nations Development Programme'}</strong>
            <small>{t.brand}</small>
          </span>
        </button>
        <nav className={menuOpen ? 'nav nav-open' : 'nav'} aria-label={language === 'ar' ? 'التنقل الرئيسي' : 'Main navigation'}>
          <button onClick={() => { setView('home'); setMenuOpen(false) }}>{t.home}</button>
          <button onClick={() => { setView('course'); setMenuOpen(false) }}>{t.modules}</button>
          <button onClick={() => { setView('glossary'); setMenuOpen(false) }}>{language === 'ar' ? 'المصطلحات' : 'Glossary'}</button>
          <button onClick={() => { setView('schedule'); setMenuOpen(false) }}><CalendarDays size={16} />{language === 'ar' ? 'الجدول' : 'Schedule'}</button>
          <button onClick={() => { setView('evaluation'); setMenuOpen(false) }}><CheckCircle2 size={16} />{language === 'ar' ? 'التقييم' : 'Evaluation'}</button>
          <button onClick={() => { openPresenter(); setMenuOpen(false) }}><Presentation size={16} />{language === 'ar' ? 'المقدّم' : 'Presenter'}</button>
          <button onClick={() => setSearchOpen(true)}><Search size={16} />{t.search}</button>
          <a href={dssLinks.landing} target="_blank" rel="noreferrer"><ExternalLink size={16} />{t.dss}</a>
        </nav>
        <div className="header-actions">
          <div className="language-switch" aria-label={t.language}>
            <button className={language === 'en' ? 'active' : ''} onClick={() => setLanguage('en')}>EN</button>
            <button className={language === 'ar' ? 'active' : ''} onClick={() => setLanguage('ar')}>العربية</button>
          </div>
          <button className="icon-button mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label={language === 'ar' ? 'القائمة' : 'Menu'}><Menu /></button>
        </div>
      </header>}

      <main id="main-content" tabIndex={-1}>
        {view === 'home' && <Home language={language} progress={progress} completed={completed} openModule={openModule} setView={setView} selectMode={selectMode} setWorkspace={setWorkspace} />}
        {view === 'course' && <Course language={language} completed={completed} progress={progress} openModule={openModule} resetProgress={resetProgress} />}
        {view === 'glossary' && <Glossary language={language} />}
        {view === 'schedule' && <ScheduleView language={language} />}
        {view === 'evaluation' && <TrainingEvaluation language={language} />}
        {view === 'presenter' && presenterAuthenticated && <PresenterHub language={language} openModule={openModule} setTrainerMode={() => { setMode('trainer'); setView('module'); setTrainerNotes(true) }} signOut={signOutPresenter} />}
        {view === 'module' && <ModuleView
          language={language} module={activeModule} section={activeSection} mode={mode} completed={completed}
          progress={progress} slideIndex={slideIndex} slideTotal={activeDeck.length} trainerNotes={trainerNotes}
          quizChoice={quizChoice} setQuizChoice={setQuizChoice} setTrainerNotes={setTrainerNotes}
          setView={setView} setMode={selectMode} setWorkspace={setWorkspace} markComplete={markComplete}
          nextSection={nextSection} previousSection={previousSection} openModule={openModule} setFullscreen={setFullscreen}
          fullscreen={fullscreen}
        />}
      </main>

      {!fullscreen && <footer>
        <div className="footer-brand"><img src={`${import.meta.env.BASE_URL}undp-logo.svg`} alt="United Nations Development Programme" /><div><strong>{language === 'ar' ? 'برنامج الأمم المتحدة الإنمائي' : 'United Nations Development Programme'}</strong><span>{t.footer}</span></div></div>
        <button className="text-button" onClick={printCurrentPage}>{t.print}</button>
      </footer>}

      {searchOpen && <SearchDialog language={language} onClose={() => setSearchOpen(false)} openModule={openModule} />}
      {loginOpen && <PresenterLogin language={language} onClose={() => setLoginOpen(false)} onAuthenticated={signInPresenter} />}
      {workspace && <DssWorkspace language={language} type={workspace} onClose={() => setWorkspace(null)} />}
    </div>
  )

  return appShell
}

function Home({ language, progress, completed, openModule, setView, selectMode, setWorkspace }: {
  language: Language; progress: number; completed: string[]; openModule: (id: string, sectionId?: string) => void
  setView: (view: View) => void; selectMode: (mode: Mode) => void; setWorkspace: (type: keyof typeof dssLinks) => void
}) {
  const t = ui[language]
  const lripModules = modules.filter(module => module.id !== 'grb')
  const grbModules = modules.filter(module => module.id === 'grb')
  const renderModuleCard = (module: typeof modules[number]) => {
    const moduleDone = module.sections.filter(section => completed.includes(section.id)).length
    const iconSet = [BookOpen, Globe2, BookOpen, Target, Layers3, MonitorPlay, ShieldCheck]
    const Icon = iconSet[modules.findIndex(item => item.id === module.id)] ?? BookOpen
    const kind = language === 'en'
      ? module.id === 'grb' ? 'Workshop Track 2' : module.number === 'PRE' ? 'Pre-course' : module.number === '00' ? 'Orientation' : `Module ${module.number}`
      : module.id === 'grb' ? 'المسار الثاني' : module.number === 'PRE' ? 'قبل الدورة' : module.number === '00' ? 'تمهيد' : `الوحدة ${module.number}`
    return <button className="module-card" key={module.id} onClick={() => openModule(module.id)}>
      <div className="module-card-top"><span className="module-number">{module.number}</span><Icon /></div>
      <span className="module-kind">{kind}</span>
      <h3>{module.title[language]}</h3><p>{module.description[language]}</p>
      <div className="module-meta"><span><Clock3 size={15} />{module.minutes} {t.mins}</span><span>{moduleDone}/{module.sections.length}</span></div>
      <div className="mini-progress"><span style={{ width: `${(moduleDone / module.sections.length) * 100}%` }} /></div>
    </button>
  }
  return <>
    <section className="hero">
      <div className="hero-image" role="img" aria-label={language === 'en' ? 'Satellite view of the Al Taka Mountains and Kassala city' : 'صورة قمر صناعي لجبال التاكا ومدينة كسلا'} />
      <div className="hero-map-overlay" aria-hidden="true"><span className="map-ring ring-one" /><span className="map-ring ring-two" /><span className="map-label">KASSALA</span><div className="hero-coordinate">15.45° N · 36.40° E</div></div>
      <a className="hero-credit" href="https://commons.wikimedia.org/wiki/File:Al_Taka_Mountains,_Kassala,_Sudan_by_Planet_Labs.jpg" target="_blank" rel="noreferrer">
        {language === 'en' ? 'Kassala aerial image: Planet Labs, CC BY-SA 4.0' : 'صورة جوية لكسلا: Planet Labs، CC BY-SA 4.0'}
      </a>
      <div className="hero-content">
        <span className="eyebrow light">{t.heroKicker}</span>
        <h1>{t.heroTitle}</h1>
        <p>{t.heroText}</p>
        <div className="hero-actions">
          <button className="button primary" onClick={() => openModule('foundations')}><Play size={18} />{t.start}</button>
          <button className="button secondary light-button" onClick={() => selectMode('trainer')}><Presentation size={18} />{t.trainer}</button>
          <button className="button text-light" onClick={() => setWorkspace('landing')}><ExternalLink size={18} />{t.openDss}</button>
        </div>
        <div className="hero-proof"><ShieldCheck size={17} />{t.verified}<span>·</span>{t.workshop}</div>
      </div>
    </section>

    <section className="stats-band" aria-label={language === 'ar' ? 'حقائق الورشة' : 'Workshop facts'}>
      <div><strong>04</strong><span>{language === 'en' ? 'core DSS tools' : 'أدوات أساسية في نظام دعم القرار'}</span></div>
      <div><strong>93</strong><span>{language === 'en' ? 'communities in the baseline' : 'مجتمعاً محلياً في خط الأساس'}</span></div>
      <div><strong>70%</strong><span>{language === 'en' ? 'practical learning' : 'تعلم عملي'}</span></div>
      <div><strong>{progress}%</strong><span>{t.progress}</span></div>
    </section>

    <section className="section-block path-section">
      <div className="section-heading">
        <div><span className="eyebrow">{t.coursePath}</span><h2>{t.allModules}</h2></div>
        <button className="text-button" onClick={() => setView('course')}>{t.modules}<ArrowRight size={17} /></button>
      </div>
      <div className="workshop-track">
        <div className="track-heading"><span>{language === 'ar' ? 'المسار الأول' : 'Workshop Track 1'}</span><div><h3>{language === 'ar' ? 'LRIP-DSS والتخطيط المكاني' : 'LRIP-DSS and spatial planning'}</h3><p>{language === 'ar' ? 'من معرفة المجتمع إلى فجوات الخدمات والمخاطر وترتيب الأولويات المكانية.' : 'From community evidence to service gaps, overlapping risk and spatial prioritization.'}</p></div></div>
        <div className="module-grid">{lripModules.map(renderModuleCard)}</div>
      </div>
      <div className="workshop-track grb-track">
        <div className="track-heading"><span>{language === 'ar' ? 'المسار الثاني' : 'Workshop Track 2'}</span><div><h3>{language === 'ar' ? 'EQUANOMICS والموازنة المراعية للنوع الاجتماعي' : 'EQUANOMICS and Gender-Responsive Budgeting'}</h3><p>{language === 'ar' ? 'من التخطيط والمالية العامة إلى تحليل الموازنة وتخصيص الموارد المراعي للنوع الاجتماعي.' : 'From public finance and planning to gender-responsive budget analysis and resource allocation.'}</p></div></div>
        <div className="module-grid grb-module-grid">{grbModules.map(renderModuleCard)}</div>
      </div>
    </section>

    <section className="capstone-band">
      <div className="capstone-visual" role="img" aria-label={language === 'en' ? 'Khatmiyah Mosque and the Taka Mountains in Kassala' : 'مسجد الختمية وجبال التاكا في كسلا'}>
        <a className="capstone-credit" href="https://commons.wikimedia.org/wiki/File:Kathmiyah_Mosque_and_Taka_Mountains_in_Kassala,_Sudan.jpg" target="_blank" rel="noreferrer">Fabian Lambeck · CC BY-SA 4.0</a>
      </div>
      <div><span className="eyebrow light">{t.capstone}</span><h2>{t.capstoneText}</h2><button className="button light-button" onClick={() => openModule('mcda', 'mcda-capstone')}><ArrowRight size={18} />{t.start}</button></div>
    </section>
  </>
}

function Course({ language, completed, progress, openModule, resetProgress }: {
  language: Language; completed: string[]; progress: number; openModule: (id: string) => void; resetProgress: () => void
}) {
  const t = ui[language]
  return <section className="section-block course-page">
    <div className="course-head"><div><span className="eyebrow">{t.coursePath}</span><h1>{t.allModules}</h1><p>{t.heroText}</p></div><div className="course-progress"><strong>{progress}%</strong><span>{t.progress}</span><div className="mini-progress"><span style={{ width: `${progress}%` }} /></div></div></div>
    <div className="course-list">
      {modules.map((module, index) => {
        const done = module.sections.filter(section => completed.includes(section.id)).length
        return <div key={module.id}>
          {(index === 0 || module.id === 'grb') && <div className="course-track-heading"><span>{language === 'ar' ? index === 0 ? 'المسار الأول' : 'المسار الثاني' : index === 0 ? 'Workshop Track 1' : 'Workshop Track 2'}</span><strong>{language === 'ar' ? module.id === 'grb' ? 'EQUANOMICS والموازنة المراعية للنوع الاجتماعي' : 'LRIP-DSS والتخطيط المكاني' : module.id === 'grb' ? 'EQUANOMICS and Gender-Responsive Budgeting' : 'LRIP-DSS and Spatial Planning'}</strong></div>}
          <article className="course-row">
            <div className="course-index">{module.number}</div><div className="course-row-body"><h2>{module.title[language]}</h2><p>{module.description[language]}</p><ul>{module.outcomes[language].map(outcome => <li key={outcome}><CheckCircle2 size={15} />{outcome}</li>)}</ul></div>
            <div className="course-row-action"><span><Clock3 size={15} />{module.minutes} {t.mins}</span><span>{done}/{module.sections.length} {t.completed}</span><button className="button primary" onClick={() => openModule(module.id)}>{t.start}<ArrowRight size={17} /></button></div>
          </article>
        </div>
      })}
    </div>
    <button className="text-button danger" onClick={resetProgress}>{t.reset}</button>
  </section>
}

function Glossary({ language }: { language: Language }) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('all')
  const categories = Array.from(new Set(glossary.map(term => term.category[language])))
  const normalizedQuery = query.trim().toLocaleLowerCase(language)
  const results = glossary.filter(term => {
    const searchable = `${term.term[language]} ${term.acronym ?? ''} ${term.definition[language]} ${term.example[language]} ${term.related.join(' ')}`.toLocaleLowerCase(language)
    return (category === 'all' || term.category[language] === category) && (!normalizedQuery || searchable.includes(normalizedQuery))
  })
  const findRelated = (related: string) => glossary.find(item => item.acronym === related || item.term.en === related || item.term.ar === related || item.id === related.toLowerCase().replaceAll(' ', '-'))
  const jumpToTerm = (targetId: string) => {
    setCategory('all')
    setQuery('')
    window.setTimeout(() => document.getElementById(`term-${targetId}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 0)
  }

  return <section className="section-block glossary-page">
    <div className="glossary-hero">
      <span className="eyebrow">{language === 'ar' ? 'مرجع تعلّم مزدوج اللغة' : 'Bilingual learning reference'}</span>
      <h1>{language === 'ar' ? 'المصطلحات الفنية' : 'Technical glossary'}</h1>
      <p>{language === 'ar' ? 'تعاريف مبسطة للمفاهيم المستخدمة في التخطيط القائم على المناطق، ونظم المعلومات الجغرافية، وتحليل المخاطر، ودعم القرار. كل مثال يوضح كيف يظهر المصطلح في تجربة كسلا.' : 'Plain-language definitions for area-based planning, GIS, risk analysis and decision support. Each example shows how the term appears in the Kassala pilot.'}</p>
    </div>
    <div className="glossary-tools">
      <label className="glossary-search"><Search size={18} /><span className="sr-only">{language === 'ar' ? 'ابحث في المصطلحات' : 'Search glossary'}</span><input value={query} onChange={event => setQuery(event.target.value)} placeholder={language === 'ar' ? 'ابحث عن مصطلح أو اختصار أو مفهوم…' : 'Search a term, acronym or concept…'} /></label>
      <div className="glossary-categories" role="group" aria-label={language === 'ar' ? 'فئات المصطلحات' : 'Glossary categories'}><button className={category === 'all' ? 'active' : ''} onClick={() => setCategory('all')}>{language === 'ar' ? 'الكل' : 'All'}</button>{categories.map(item => <button className={category === item ? 'active' : ''} key={item} onClick={() => setCategory(item)}>{item}</button>)}</div>
    </div>
    <div className="glossary-count">{results.length} {language === 'ar' ? 'مصطلح' : 'terms'}</div>
    <div className="glossary-list">
      {results.map(term => <article className="term-card" id={`term-${term.id}`} key={term.id}>
        <div className="term-heading"><div><span>{term.category[language]}</span><h2>{term.term[language]}</h2></div>{term.acronym && <strong dir="ltr">{term.acronym}</strong>}</div>
        <p className="term-definition">{term.definition[language]}</p>
        <div className="term-example"><span>{language === 'ar' ? 'في سياق كسلا' : 'In the Kassala context'}</span><p>{term.example[language]}</p></div>
        {term.related.length > 0 && <div className="term-related"><span>{language === 'ar' ? 'مصطلحات مرتبطة' : 'Related terms'}</span>{term.related.map(related => { const target = findRelated(related); return <button key={related} onClick={() => target ? jumpToTerm(target.id) : setQuery(related)}>{target ? target.term[language] : related}</button> })}</div>}
        {term.links.length > 0 && <div className="term-links">{term.links.map(link => <a key={link.url} href={link.url} target="_blank" rel="noreferrer">{link.label[language]}<ExternalLink size={15} /></a>)}</div>}
      </article>)}
      {results.length === 0 && <p className="glossary-empty">{language === 'ar' ? 'لم يتم العثور على مصطلحات مطابقة.' : 'No matching terms found.'}</p>}
    </div>
    <div className="glossary-source-note"><ShieldCheck size={18} /><p>{language === 'ar' ? 'تساعد الروابط الخارجية على التعلّم، ولا تستبدل تعريفات الدليل أو إعداد الأداة الحية. تحقق دائماً من فترة البيانات ومصدرها وحدودها قبل اتخاذ قرار.' : 'External links support learning and do not replace the training manual or live-tool configuration. Always verify data period, source and limitations before making a decision.'}</p></div>
  </section>
}

function ModuleView({ language, module, section: sourceSection, mode, completed, progress, slideIndex, slideTotal, trainerNotes, quizChoice, setQuizChoice, setTrainerNotes, setView, setMode, setWorkspace, markComplete, nextSection, previousSection, openModule, setFullscreen, fullscreen }: {
  language: Language; module: typeof modules[number]; section: Section; mode: Mode; completed: string[]; progress: number
  slideIndex: number; slideTotal: number; trainerNotes: boolean; quizChoice: number | null
  setQuizChoice: (choice: number | null) => void; setTrainerNotes: (show: boolean) => void
  setView: (view: View) => void; setMode: (mode: Mode) => void; setWorkspace: (type: keyof typeof dssLinks) => void
  markComplete: () => void; nextSection: () => void; previousSection: () => void; openModule: (id: string, sectionId?: string) => void
  setFullscreen: (value: boolean) => void; fullscreen: boolean
}) {
  const t = ui[language]
  const contentStorageKey = `lrip-dss-slide-content-v1-${sourceSection.id}-${language}`
  const [contentOverride, setContentOverride] = useState<SectionContentOverride>({})
  const [contentEditing, setContentEditing] = useState(false)
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(contentStorageKey) || '{}') as unknown
      setContentOverride(saved && typeof saved === 'object' && !Array.isArray(saved) ? saved as SectionContentOverride : {})
    } catch {
      setContentOverride({})
    }
    setContentEditing(false)
  }, [contentStorageKey])
  const isTrainer = mode === 'trainer'
  const section = isTrainer ? applySectionContentOverride(sourceSection, language, contentOverride) : sourceSection
  const sourceVisualFile = section.visual?.files?.[language]
  const isSourceVisualSlide = Boolean(section.visual?.sourceSlide && sourceVisualFile)
  const sectionIndex = module.sections.findIndex(item => item.id === section.id)
  const isComplete = completed.includes(section.id)
  const scheduleContext = isTrainer ? getScheduleContext(section.id) : undefined
  const atSessionEnd = Boolean(scheduleContext && scheduleContext.index === scheduleContext.count - 1)
  const breakFollows = Boolean(atSessionEnd && scheduleContext?.entry.slot.breakAfter)

  return <div className={isTrainer ? 'learning-layout trainer-layout' : 'learning-layout'}>
    {!fullscreen && <aside className="module-sidebar">
      <button className="back-button" onClick={() => setView('course')}><ChevronLeft size={17} />{t.modules}</button>
      <span className="eyebrow">{t.modeLabel}</span>
      <div className="mode-switch"><button className={!isTrainer ? 'active' : ''} onClick={() => setMode('participant')}><BookOpen size={16} />{t.learn}</button><button className={isTrainer ? 'active' : ''} onClick={() => setMode('trainer')}><Presentation size={16} />{t.trainer}</button></div>
      <div className="module-progress"><span>{t.progress}</span><strong>{progress}%</strong><div className="mini-progress"><span style={{ width: `${progress}%` }} /></div></div>
      <div className="section-nav">
        {modules.map((item, index) => <div key={item.id}>
          {(index === 0 || item.id === 'grb') && <div className="sidebar-track-label">{language === 'ar' ? index === 0 ? 'المسار الأول · LRIP-DSS' : 'المسار الثاني · EQUANOMICS' : index === 0 ? 'Track 1 · LRIP-DSS' : 'Track 2 · EQUANOMICS'}</div>}
          <button className={item.id === module.id ? 'module-nav-title active' : 'module-nav-title'} onClick={() => openModule(item.id)}><span>{item.number}</span>{item.shortTitle[language]}</button>
          {item.id === module.id && <div className="section-links">{item.sections.map((itemSection, index) => <button key={itemSection.id} className={itemSection.id === section.id ? 'active' : ''} onClick={() => openModule(item.id, itemSection.id)}>{completed.includes(itemSection.id) ? <CheckCircle2 size={15} /> : <Circle size={15} />}<span>{index + 1}. {itemSection.title[language]}</span></button>)}</div>}
        </div>)}
      </div>
    </aside>}

    <article className={`${fullscreen ? 'lesson lesson-fullscreen' : 'lesson'} editorial-lesson${module.id === 'grb' ? ' grb-lesson' : ' lrip-lesson'}${module.id === 'platform' ? ' gis-intro-lesson' : ''}`}>
      <div className="lesson-topline">
        <span>{module.number} / {isTrainer ? `${slideIndex + 1} / ${slideTotal}` : `${sectionIndex + 1} / ${module.sections.length}`}</span>
        <div>{isTrainer && <button className="icon-button" onClick={() => setContentEditing(true)} title={language === 'ar' ? 'تعديل محتوى الشريحة' : 'Edit slide content'}><Pencil /></button>}{isTrainer && <button className="icon-button" onClick={() => setTrainerNotes(!trainerNotes)} title={trainerNotes ? t.hideNotes : t.showNotes}><FileQuestion /></button>}{isTrainer && <button className="icon-button" onClick={() => {
          const next = !fullscreen
          setFullscreen(next)
          if (next) void document.documentElement.requestFullscreen?.()
          else void document.exitFullscreen?.()
        }} title={fullscreen ? t.exit : t.present}>{fullscreen ? <Minimize2 /> : <Maximize2 />}</button>}</div>
      </div>
      {scheduleContext && <PresenterScheduleBar context={scheduleContext} language={language} />}
      <div className="lesson-body">
        {!isSourceVisualSlide && <span className="eyebrow">{section.eyebrow[language]}</span>}
        {isSourceVisualSlide ? <h1 className="sr-only">{section.title[language]}</h1> : <h1>{section.title[language]}</h1>}
        {!isSourceVisualSlide && (section.blocks
          ? <SourceBlocks blocks={section.blocks} language={language} />
          : <div className="lesson-copy editorial-copy">
              {section.body[language].map((paragraph, index) => {
                if (index === 0) return <p className="lead lead-intro" key={paragraph}><EditorialEmphasis text={paragraph} /></p>
                return index === 1 ? <ul className="undp-bullet-list" key="undp-bullets">{section.body[language].slice(1).map(item => <li key={item}><EditorialEmphasis text={item} /></li>)}</ul> : null
              })}
            </div>)}

        {section.visual && (sourceVisualFile || !section.visual.files) && <figure className={isSourceVisualSlide ? 'lesson-visual source-slide-visual' : 'lesson-visual'}><img src={`${import.meta.env.BASE_URL}${sourceVisualFile ?? section.visual.file}`} alt={section.visual.alt[language]} loading="lazy" /><figcaption>{section.visual.caption[language]}</figcaption></figure>}

        {!isSourceVisualSlide && section.matrix && <div className="grb-matrix" role="table" aria-label={section.title[language]}>
          <div className="grb-matrix-head" role="row">{section.matrix.columns[language].map(column => <strong role="columnheader" key={column}>{column}</strong>)}</div>
          {section.matrix.rows[language].map((row, rowIndex) => <div className="grb-matrix-row" role="row" key={`${rowIndex}-${row[0]}`}>
            {row.map((cell, cellIndex) => <div className={cellIndex === 2 ? 'grb-matrix-step' : ''} role="cell" data-label={section.matrix!.columns[language][cellIndex]} key={cell}>
              {cellIndex === 2 && <span>{String(rowIndex + 1).padStart(2, '0')}</span>}
              <p><EditorialEmphasis text={cell} /></p>
            </div>)}
          </div>)}
        </div>}

        {!isSourceVisualSlide && section.points && <div className="point-grid">{section.points[language].map((point, index) => <div key={point}><span>{String(index + 1).padStart(2, '0')}</span><p><EditorialEmphasis text={point} /></p></div>)}</div>}

        {section.id === 'gis-beginner-kassala-map' && language === 'ar' && <GisLayerIllustration />}
        {section.id === 'gis-beginner-service-gap' && language === 'ar' && <ServiceGapIllustration />}

        {scenarios[section.id] && <ScenarioExercise key={section.id} sectionId={section.id} scenario={scenarios[section.id]} language={language} />}
        {section.steps && !scenarios[section.id] && <div className="exercise-panel"><div className="panel-label"><Target size={19} />{t.exercise}</div><ol>{section.steps[language].map((step, index) => <li key={step}><span>{index + 1}</span><p><EditorialEmphasis text={step} /></p></li>)}</ol></div>}

        {section.quiz && <Quiz section={section} language={language} choice={quizChoice} setChoice={setQuizChoice} />}

        {section.dss && <div className="dss-callout"><div><span>{t.dssLink}</span><strong>{section.dss === 'community' || section.dss === 'targeting' ? t.credentials : t.open}</strong></div><button className="button secondary" onClick={() => setWorkspace(section.dss!)}><Expand size={17} />{t.openWorkspace}</button><a className="button primary" href={dssLinks[section.dss]} target="_blank" rel="noreferrer">{t.open}<ExternalLink size={17} /></a></div>}

        {!isTrainer && <div className="source-strip"><ShieldCheck size={17} /><span>{t.source}: {module.source[language]}</span></div>}
        {isTrainer && trainerNotes && <SpeakerNotes key={`${section.id}-${language}`} module={module} section={section} language={language} />}
      </div>
      <div className="lesson-footer">
        <button className="button ghost" onClick={previousSection} disabled={slideIndex === 0}><ChevronLeft size={17} />{t.previous}</button>
        {!isTrainer && <button className={isComplete ? 'button complete' : 'button secondary'} onClick={markComplete}><Check size={17} />{isComplete ? t.completedSection : t.markComplete}</button>}
        <button className="button primary" onClick={nextSection}>{breakFollows ? (language === 'ar' ? 'ابدأ الاستراحة · 15 دقيقة' : 'Start break · 15 min') : atSessionEnd ? (language === 'ar' ? 'التالي: الجلسة التالية' : 'Next scheduled session') : t.next}<ChevronRight size={17} /></button>
      </div>
      {isTrainer && <div className="shortcut-hint">{t.trainerShortcut}</div>}
    </article>

    {contentEditing && <PresenterContentEditor section={sourceSection} language={language} existing={contentOverride} onClose={() => setContentEditing(false)} onSave={next => {
      localStorage.setItem(contentStorageKey, JSON.stringify(next))
      setContentOverride(next)
      setContentEditing(false)
    }} onRestore={() => {
      localStorage.removeItem(contentStorageKey)
      setContentOverride({})
      setContentEditing(false)
    }} />}

    {!fullscreen && <aside className="context-panel">
      <span className="eyebrow">{t.outcomes}</span><ul>{module.outcomes[language].map(outcome => <li key={outcome}><Check size={15} />{outcome}</li>)}</ul>
      <div className="context-item"><Clock3 /><span>{module.minutes} {t.mins}</span></div>
      <div className="context-copy"><strong>{t.required}</strong><p>{module.required[language]}</p></div>
      <div className="context-copy caveat"><strong>{t.sourceCaveat}</strong></div>
      <button className="glossary-shortcut" onClick={() => setView('glossary')}><BookOpen size={16} />{language === 'ar' ? 'فتح المصطلحات الفنية' : 'Open technical glossary'}</button>
    </aside>}
  </div>
}

function PresenterContentEditor({ section, language, existing, onClose, onSave, onRestore }: {
  section: Section; language: Language; existing: SectionContentOverride; onClose: () => void
  onSave: (override: SectionContentOverride) => void; onRestore: () => void
}) {
  const fields = getEditableTextFields(section, language)
  const [draft, setDraft] = useState<SectionContentOverride>(() => Object.fromEntries(fields.map(field => [field.key, existing[field.key] ?? field.value])))

  const save = () => {
    const normalized = Object.fromEntries(fields.map(field => [field.key, (draft[field.key] ?? '').trim()]).filter(([, value]) => value))
    onSave(normalized)
  }

  return <div className="modal-backdrop presenter-content-backdrop" role="presentation" onMouseDown={event => { if (event.target === event.currentTarget) onClose() }}>
    <section className="presenter-content-editor" role="dialog" aria-modal="true" aria-labelledby="presenter-content-editor-title">
      <div className="content-editor-head">
        <div><span className="eyebrow">{language === 'ar' ? 'محرر المقدم' : 'Presenter editor'}</span><h2 id="presenter-content-editor-title">{language === 'ar' ? 'تعديل محتوى الشريحة' : 'Edit slide content'}</h2><p>{section.title[language]}</p></div>
        <button className="icon-button" onClick={onClose} aria-label={language === 'ar' ? 'إغلاق' : 'Close'}><X /></button>
      </div>
      <div className="content-editor-fields">
        {fields.map(field => <label className={field.multiline ? 'content-editor-field is-multiline' : 'content-editor-field'} key={field.key}>
          <span>{field.label}</span>
          {field.multiline
            ? <textarea rows={Math.min(8, Math.max(3, Math.ceil(field.value.length / 110)))} value={draft[field.key] ?? ''} onChange={event => setDraft(current => ({ ...current, [field.key]: event.target.value }))} />
            : <input value={draft[field.key] ?? ''} onChange={event => setDraft(current => ({ ...current, [field.key]: event.target.value }))} />}
        </label>)}
      </div>
      <div className="content-editor-footer">
        <button type="button" className="text-button danger" onClick={onRestore}>{language === 'ar' ? 'استعادة المحتوى الأصلي' : 'Restore original content'}</button>
        <p>{language === 'ar' ? 'التغييرات محفوظة على هذا المتصفح فقط ولن تظهر للمشاركين على الأجهزة الأخرى.' : 'Changes are saved in this browser only and do not appear on other participants’ devices.'}</p>
        <div><button type="button" className="button ghost" onClick={onClose}>{language === 'ar' ? 'إلغاء' : 'Cancel'}</button><button type="button" className="button primary" onClick={save}><Check size={16} />{language === 'ar' ? 'حفظ المحتوى' : 'Save content'}</button></div>
      </div>
    </section>
  </div>
}

function ServiceGapIllustration() {
  const stages = [
    ['اختيار طبقة الطلب', 'مثال: السكان أو الفئات السكانية التي تحتاج إلى خدمة'],
    ['اختيار طبقة العرض', 'مثال: نطاق الوصول إلى مرفق عامل بحسب زمن السفر'],
    ['دمج الطلب والعرض', 'تصنف الخريطة كل موقع وفق الطلب والوصول معاً'],
    ['قراءة النتيجة', 'التصنيف يوجه إلى تحقق أعمق ولا يمثل قراراً نهائياً بمفرده'],
  ]

  return <figure className="service-gap-ar" aria-labelledby="service-gap-ar-title">
    <figcaption id="service-gap-ar-title">كيف تدمج أداة فجوات الخدمات طبقتي الطلب والعرض</figcaption>
    <div className="service-gap-ar-grid">
      {stages.map(([name, detail], index) => <div className={index === 3 ? 'service-gap-ar-result' : ''} key={name}>
        <span>{String(index + 1).padStart(2, '0')}</span><strong>{name}</strong><p>{detail}</p>
      </div>)}
    </div>
  </figure>
}

function GisLayerIllustration() {
  const dots = [
    [12, 25], [18, 42], [26, 16], [31, 34], [44, 54], [49, 20],
    [58, 37], [63, 62], [72, 26], [76, 48], [86, 18], [90, 64],
  ]
  const serviceDots = [[12, 28], [20, 48], [29, 18], [38, 62], [48, 34], [55, 72], [70, 24], [82, 55], [88, 18]]
  const gapDots = dots.map(([left, top]) => [left, top] as [number, number])

  return <figure className="gis-layer-chart gis-gap-chart" aria-labelledby="gis-layer-title">
    <figcaption id="gis-layer-title">أين توجد الحاجة؟ وما مدى وصول الخدمات؟</figcaption>
    <p className="gis-layer-question">أين يعيش الأشخاص الذين يحتاجون إلى الخدمة؟ وما مدى وصولها إليهم؟ لا يمكن الإجابة عن السؤال الثاني إلا باستخدام الخريطة.</p>
    <div className="gis-map-compare-grid" dir="rtl">
      <div className="gis-map-panel">
        <h3><span>01.</span> أين يعيش الأشخاص</h3>
        <div className="gis-map-canvas gis-map-demand">
          {dots.map(([left, top], index) => <span className="gis-map-dot gis-map-dot-demand" style={{ left: `${left}%`, top: `${top}%` }} key={index} />)}
        </div>
      </div>
      <div className="gis-map-panel">
        <h3><span>02.</span> مدى وصول الخدمة</h3>
        <div className="gis-map-canvas gis-map-supply">
          {serviceDots.map(([left, top], index) => <span className="gis-map-dot gis-map-dot-supply" style={{ left: `${left}%`, top: `${top}%` }} key={index} />)}
          <span className="gis-service-ring gis-service-ring-outer" />
          <span className="gis-service-ring gis-service-ring-inner" />
          <span className="gis-service-facility" aria-hidden="true"><i /></span>
          <span className="gis-access-label">ساعة واحدة بالطريق</span>
        </div>
      </div>
      <div className="gis-map-panel">
        <h3><span>03.</span> الفجوة</h3>
        <div className="gis-map-canvas gis-map-gap">
          {gapDots.map(([left, top], index) => <span className="gis-map-dot gis-map-dot-gap" style={{ left: `${left}%`, top: `${top}%` }} key={index} />)}
          <span className="gis-service-ring gis-service-ring-outer" />
          <span className="gis-service-ring gis-service-ring-inner" />
          <span className="gis-service-facility" aria-hidden="true"><i /></span>
        </div>
        <strong className="gis-gap-count">21 من أصل 26 مستوطنة تقع خارج نطاق الساعة</strong>
      </div>
    </div>
    <div className="gis-gap-cards" dir="rtl">
      <div className="gis-gap-card"><strong>الطلب</strong><p>أين يعيش السكان وما عددهم؟</p></div>
      <div className="gis-gap-card"><strong>العرض</strong><p>ما مدى وصول الشخص إلى أقرب مرفق عامل خلال ساعة باتباع الطرق الفعلية؟</p></div>
      <div className="gis-gap-card gis-gap-card-highlight"><strong>الفجوة</strong><p>المستوطنات الواقعة خارج النطاق هي قائمة الاحتياجات التي يحتاج المخطط إلى مراجعتها.</p></div>
    </div>
  </figure>
}

function PresenterScheduleBar({ context, language }: { context: NonNullable<ReturnType<typeof getScheduleContext>>; language: Language }) {
  const { entry, index, count } = context
  const atSessionEnd = index === count - 1
  return <div className={`presenter-schedule-bar${atSessionEnd ? ' session-ending' : ''}`}>
    <div className="schedule-current">
      <span>{language === 'ar' ? `اليوم ${entry.slot.day}` : `Day ${entry.slot.day}`} · {entry.slot.date[language]}</span>
      <strong>{language === 'ar' ? `الجلسة ${entry.slot.session}` : `Session ${entry.slot.session}`} · {entry.slot.time}</strong>
      <b>{entry.slot.title[language]}</b>
    </div>
    <div className="schedule-position"><span>{index + 1}/{count}</span><div><i style={{ width: `${((index + 1) / count) * 100}%` }} /></div></div>
    {atSessionEnd && <div className={entry.slot.breakAfter ? 'schedule-stop break-stop' : entry.slot.lunchAfter ? 'schedule-stop lunch-stop' : entry.slot.closingRemarks ? 'schedule-stop closing-stop' : 'schedule-stop'}>
      <strong>{language === 'ar' ? 'أوقف العرض هنا' : 'Stop presenting here'}</strong>
      <span>{entry.slot.breakAfter ? (language === 'ar' ? 'استراحة 10:00–10:15 · 15 دقيقة' : 'Break 10:00–10:15 · 15 minutes') : entry.slot.lunchAfter ? (language === 'ar' ? 'استراحة 10:45–11:30 · 45 دقيقة' : 'Break 10:45–11:30 · 45 minutes') : entry.slot.closingRemarks ? (language === 'ar' ? 'الكلمات الختامية 12:40–13:00 · 20 دقيقة' : 'Closing remarks 12:40–13:00 · 20 minutes') : (language === 'ar' ? 'انتهى وقت هذه الجلسة وانتقل إلى الجلسة التالية' : 'This session time has ended; move to the next session')}</span>
    </div>}
  </div>
}

function optionLabel(language: Language, index: number) {
  return language === 'ar' ? ['أ', 'ب', 'ج', 'د'][index] : String.fromCharCode(65 + index)
}

function ScenarioExercise({ sectionId, scenario, language }: { sectionId: string; scenario: Scenario; language: Language }) {
  const storageKey = `lrip-scenario-${sectionId}`
  const [answers, setAnswers] = useState<(number | null)[]>(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || '[]') as (number | null)[]
      return scenario.decisions.map((_, index) => saved[index] ?? null)
    } catch {
      return scenario.decisions.map(() => null)
    }
  })
  const correctCount = answers.reduce<number>((total, answer, index) => total + (answer === scenario.decisions[index].correct ? 1 : 0), 0)
  const answeredCount = answers.filter(answer => answer !== null).length
  const allAnswered = answeredCount === scenario.decisions.length
  const score = Math.round((correctCount / scenario.decisions.length) * 100)

  const answer = (decisionIndex: number, optionIndex: number) => {
    setAnswers(current => {
      const next = current.map((value, index) => index === decisionIndex ? optionIndex : value)
      localStorage.setItem(storageKey, JSON.stringify(next))
      return next
    })
  }

  const reset = () => {
    const empty = scenario.decisions.map(() => null)
    setAnswers(empty)
    localStorage.removeItem(storageKey)
  }

  return <section className="scenario-panel" aria-label={scenario.mission[language]}>
    <div className="scenario-mission-head">
      <div><span className="scenario-label">{scenario.mission[language]}</span><span className="scenario-role">{scenario.role[language]}</span></div>
      <div className="scenario-score"><strong>{score}</strong><span>{language === 'en' ? 'mission points' : 'نقاط المهمة'}</span></div>
    </div>
    <p className="scenario-brief">{scenario.brief[language]}</p>
    <div className="scenario-objective"><Target size={21} /><div><strong>{language === 'en' ? 'Mission objective' : 'هدف المهمة'}</strong><p>{scenario.objective[language]}</p></div></div>
    <div className="scenario-evidence"><strong>{language === 'en' ? 'Evidence to retrieve from the live DSS' : 'الأدلة المطلوب استخراجها من النظام الحي'}</strong><ul>{scenario.evidence[language].map(item => <li key={item}><CheckCircle2 size={16} />{item}</li>)}</ul><span>{language === 'en' ? 'Role-play only: names and figures must come from your live DSS investigation, not this page.' : 'هذه محاكاة دور فقط: يجب أن تأتي أسماء المجتمعات والأرقام من تحقيقك في النظام الحي، لا من هذه الصفحة.'}</span></div>
    <div className="scenario-progress"><span>{answeredCount}/{scenario.decisions.length}</span><div><span style={{ width: `${(answeredCount / scenario.decisions.length) * 100}%` }} /></div><strong>{language === 'en' ? 'decisions' : 'قرارات'}</strong></div>
    <div className="scenario-decisions">
      {scenario.decisions.map((decision, decisionIndex) => {
        const selected = answers[decisionIndex]
        const isCorrect = selected === decision.correct
        return <article className="scenario-decision" key={decision.prompt.en}>
          <div className="decision-number">{String(decisionIndex + 1).padStart(2, '0')}</div>
          <div className="decision-body"><h3>{decision.prompt[language]}</h3><div className="decision-options">{decision.options[language].map((option, optionIndex) => <button key={option} className={selected === optionIndex ? isCorrect ? 'correct' : 'incorrect' : ''} onClick={() => answer(decisionIndex, optionIndex)}><span>{optionLabel(language, optionIndex)}</span>{option}</button>)}</div>{selected !== null && <p className={isCorrect ? 'decision-feedback correct' : 'decision-feedback incorrect'}>{isCorrect ? <CheckCircle2 size={17} /> : <Circle size={17} />}<span><strong>{isCorrect ? (language === 'en' ? 'Good call.' : 'قرار صائب.') : (language === 'en' ? 'Reconsider.' : 'أعد النظر.')}</strong> {decision.feedback[language]}</span></p>}</div>
        </article>
      })}
    </div>
    {allAnswered && <div className="mission-debrief"><div><span>{language === 'en' ? 'Mission debrief' : 'ملخص المهمة'}</span><strong>{score >= 80 ? (language === 'en' ? 'Decision-ready' : 'جاهز للقرار') : (language === 'en' ? 'Review and retry' : 'راجع وأعد المحاولة')}</strong></div><p>{scenario.debrief[language]}</p></div>}
    <button className="scenario-reset" onClick={reset}>{language === 'en' ? 'Replay mission' : 'إعادة المهمة'}</button>
  </section>
}

function Quiz({ section, language, choice, setChoice }: { section: Section; language: Language; choice: number | null; setChoice: (choice: number | null) => void }) {
  const t = ui[language]
  const quiz = section.quiz!
  return <div className="quiz"><div className="panel-label"><FileQuestion size={19} />{language === 'en' ? 'Knowledge check' : 'تحقّق من الفهم'}</div><h3>{quiz.question[language]}</h3><div className="quiz-options">{quiz.options[language].map((option, index) => <button key={option} className={choice === index ? index === quiz.correct ? 'selected correct' : 'selected incorrect' : ''} onClick={() => setChoice(index)}>{optionLabel(language, index)}<span>{option}</span></button>)}</div>{choice !== null && <p className={choice === quiz.correct ? 'quiz-feedback success' : 'quiz-feedback'}><strong>{choice === quiz.correct ? t.correct : t.review}</strong> {choice === quiz.correct ? quiz.feedback[language] : language === 'en' ? 'Choose the evidence-based option and check the concept again.' : 'اختر الخيار المبني على الأدلة وراجع المفهوم مرة أخرى.'}</p>}</div>
}

function PresenterLogin({ language, onClose, onAuthenticated }: { language: Language; onClose: () => void; onAuthenticated: () => void }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(false)
  const usernameInput = useRef<HTMLInputElement>(null)

  useEffect(() => { usernameInput.current?.focus() }, [])

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (username === presenterUsername && password === presenterPassword) onAuthenticated()
    else setError(true)
  }

  return <div className="modal-backdrop presenter-login-backdrop" role="presentation" onMouseDown={event => { if (event.target === event.currentTarget) onClose() }}>
    <section className="presenter-login" role="dialog" aria-modal="true" aria-labelledby="presenter-login-title">
      <button className="icon-button login-close" onClick={onClose} aria-label={language === 'ar' ? 'إغلاق' : 'Close'}><X /></button>
      <span className="eyebrow">{language === 'ar' ? 'مساحة خاصة بالمدرب' : 'Presenter access'}</span>
      <h2 id="presenter-login-title">{language === 'ar' ? 'الدخول إلى وضع العرض' : 'Open the presentation workspace'}</h2>
      <p>{language === 'ar' ? 'أدخل بيانات العرض التجريبية للوصول إلى الشرائح وملاحظات المتحدث.' : 'Use the demo credentials to access the slideshow and speaker notes.'}</p>
      <form onSubmit={submit}>
        <label>{language === 'ar' ? 'اسم المستخدم' : 'Username'}<input ref={usernameInput} value={username} onChange={event => { setUsername(event.target.value); setError(false) }} autoComplete="username" required /></label>
        <label>{language === 'ar' ? 'كلمة المرور' : 'Password'}<input type="password" value={password} onChange={event => { setPassword(event.target.value); setError(false) }} autoComplete="current-password" required /></label>
        {error && <p className="login-error" role="alert">{language === 'ar' ? 'بيانات الدخول غير صحيحة.' : 'The username or password is incorrect.'}</p>}
        <button className="button primary" type="submit"><Presentation size={17} />{language === 'ar' ? 'فتح مساحة العرض' : 'Open presenter workspace'}</button>
      </form>
      <p className="login-security-note">{language === 'ar' ? 'هذه حماية عرض داخل المتصفح وليست نظام توثيق خلفياً.' : 'This browser presenter gate is not server-side authentication.'}</p>
    </section>
  </div>
}

function ScheduleView({ language }: { language: Language }) {
  const [shareStatus, setShareStatus] = useState('')

  const shareSchedule = async () => {
    const url = `${window.location.origin}${window.location.pathname}#/schedule`
    const title = language === 'ar' ? 'جدول ورشة LRIP-DSS' : 'LRIP-DSS Workshop Schedule'
    const text = language === 'ar'
      ? 'جدول ورشة LRIP-DSS خلال 22–24 ديسمبر 2026.'
      : 'LRIP-DSS workshop schedule for 22–24 December 2026.'

    try {
      if (navigator.share) {
        await navigator.share({ title, text, url })
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(url)
        setShareStatus(language === 'ar' ? 'تم نسخ رابط الجدول' : 'Schedule link copied')
      } else {
        setShareStatus(url)
      }
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') return
      setShareStatus(url)
    }
  }

  return <section className="schedule-page">
    <div className="schedule-hero">
      <div className="schedule-brand-lockup">
        <img src={`${import.meta.env.BASE_URL}undp-logo.svg`} alt="United Nations Development Programme" />
        <div><strong>{language === 'ar' ? 'برنامج الأمم المتحدة الإنمائي' : 'United Nations Development Programme'}</strong><span>{language === 'ar' ? 'يونيتار-يونوسات · سودان' : 'UNITAR-UNOSAT · Sudan'}</span></div>
        <img className="schedule-partner-logo" src={`${import.meta.env.BASE_URL}unitar-unosat-logo.png`} alt="UNITAR and UNOSAT" dir="ltr" />
      </div>
      <div className="schedule-hero-copy">
        <span className="eyebrow light">{language === 'ar' ? 'جدول الورشة' : 'Workshop timetable'}</span>
        <h1>{language === 'ar' ? 'جدول الورشة التدريبية' : 'LRIP-DSS and GRB workshop schedule'}</h1>
        <p>{language === 'ar' ? '22–24 ديسمبر 2026 · من 09:00 إلى 13:00 يومياً' : '22–24 December 2026 · 09:00–13:00 each day'}</p>
      </div>
      <div className="schedule-actions" aria-label={language === 'ar' ? 'إجراءات الجدول' : 'Schedule actions'}>
        <button className="button schedule-share" onClick={shareSchedule}><Share2 size={17} />{shareStatus || (language === 'ar' ? 'مشاركة الجدول' : 'Share schedule')}</button>
        <button className="button schedule-print" onClick={async () => { if ('fonts' in document && document.fonts?.ready) await document.fonts.ready; requestAnimationFrame(() => window.print()) }}><Printer size={17} />{language === 'ar' ? 'طباعة' : 'Print'}</button>
      </div>
    </div>

    <div className="schedule-content">
      <div className="schedule-summary">
        <div><CalendarDays size={20} /><span>{language === 'ar' ? 'المدة' : 'Duration'}</span><strong>{language === 'ar' ? 'ثلاثة أيام' : 'Three days'}</strong></div>
        <div><Clock3 size={20} /><span>{language === 'ar' ? 'ساعات العمل' : 'Workshop hours'}</span><strong>{language === 'ar' ? '09:00–13:00' : '09:00–13:00'}</strong></div>
        <div><CheckCircle2 size={20} /><span>{language === 'ar' ? 'تاريخ الورشة' : 'Workshop dates'}</span><strong>22–24 {language === 'ar' ? 'ديسمبر 2026' : 'Dec 2026'}</strong></div>
      </div>

      <div className="schedule-grid">
        {[1, 2, 3].map(day => {
          const slots = timetableSlots.filter(slot => slot.day === day)
          return <section className="schedule-day" key={day}>
            <header className="schedule-day-heading">
              <div><span>{language === 'ar' ? `اليوم ${day === 1 ? 'الأول' : day === 2 ? 'الثاني' : 'الثالث'}` : `Day ${day}`}</span><strong>{timetableSlots.find(slot => slot.day === day)?.date[language]}</strong></div>
              <b>0{day}</b>
            </header>
            <div className="schedule-timeline">
              {slots.map(slot => <div key={slot.id}>
                {slot.ranges.length > 0 && <article className="schedule-session">
                  <time>{slot.time}</time>
                  <div><span>{language === 'ar' ? `الجلسة ${slot.session}` : `Session ${slot.session}`}</span><strong>{slot.title[language]}</strong></div>
                </article>}
                {slot.breakAfter && <div className="schedule-interlude schedule-break"><span>{language === 'ar' ? 'استراحة' : 'Break'}</span><strong>10:00–10:15 · 15 {language === 'ar' ? 'دقيقة' : 'min'}</strong></div>}
                {slot.lunchAfter && <div className="schedule-interlude schedule-lunch"><span>{language === 'ar' ? 'استراحة' : 'Break'}</span><strong>10:45–11:30 · 45 {language === 'ar' ? 'دقيقة' : 'min'}</strong></div>}
                {slot.closingRemarks && <article className="schedule-session schedule-closing">
                  <time>{slot.time}</time>
                  <div><span>{language === 'ar' ? 'ختام' : 'Closing'}</span><strong>{slot.title[language]}</strong></div>
                </article>}
              </div>)}
            </div>
          </section>
        })}
      </div>

      <div className="schedule-footer-note">
        <img src={`${import.meta.env.BASE_URL}undp-logo.svg`} alt="" />
        <p>{language === 'ar' ? 'برنامج الأمم المتحدة الإنمائي · يونيتار-يونوسات · منصة LRIP-DSS التجريبية في كسلا' : 'United Nations Development Programme · UNITAR-UNOSAT · LRIP-DSS Kassala pilot platform'}</p>
      </div>
    </div>
  </section>
}

function PresenterHub({ language, openModule, setTrainerMode, signOut }: {
  language: Language; openModule: (id: string, sectionId?: string) => void; setTrainerMode: () => void; signOut: () => void
}) {
  const slideCount = presenterSchedule.length
  const launch = (moduleId: string, sectionId?: string) => {
    openModule(moduleId, sectionId)
    setTrainerMode()
  }

  return <section className="presenter-page">
    <div className="presenter-hero">
      <div className="presenter-hero-copy">
        <span className="eyebrow light">{language === 'ar' ? 'لوحة مقدم الورشة' : 'Workshop presenter console'}</span>
        <h1>{language === 'ar' ? 'العرض الجاهز لكسلا' : 'Kassala presentation deck'}</h1>
        <p>{language === 'ar' ? 'انتقل من الأدلة المكانية إلى نقاش قرار قابل للتتبع، مع شرائح ملء الشاشة وملاحظات خاصة بكل قسم.' : 'Move from spatial evidence to a traceable decision discussion, with fullscreen slides and section-specific speaking notes.'}</p>
        <div className="presenter-actions"><button className="button primary" onClick={() => launch(modules[0].id)}><MonitorPlay size={18} />{language === 'ar' ? 'بدء العرض الكامل' : 'Start full presentation'}</button><button className="button light-button" onClick={signOut}>{language === 'ar' ? 'تسجيل الخروج' : 'Sign out'}</button></div>
      </div>
      <div className="presenter-deck-meta"><span>{language === 'ar' ? 'الشرائح الجاهزة' : 'Slides ready'}</span><strong>{slideCount}</strong><small>{language === 'ar' ? 'استخدم مفاتيح الأسهم للتنقل' : 'Use arrow keys to navigate'}</small></div>
    </div>

    <div className="presenter-source-band" aria-label={language === 'ar' ? 'حقائق منصة كسلا' : 'Kassala platform facts'}>
      <div><strong>04</strong><span>{language === 'ar' ? 'تطبيقات جغرافية مكانية' : 'geospatial applications'}</span></div>
      <div><strong>93</strong><span>{language === 'ar' ? 'مجتمعاً في خط الأساس' : 'baseline communities'}</span></div>
      <div><strong>07</strong><span>{language === 'ar' ? 'مجموعات طبقات للاستهداف' : 'spatial layer groups'}</span></div>
      <a href={dssLinks.landing} target="_blank" rel="noreferrer">{language === 'ar' ? 'فتح مصدر منصة كسلا' : 'Open Kassala source platform'}<ExternalLink size={16} /></a>
    </div>

    <div className="presenter-content">
      <div className="presenter-section-heading"><span className="eyebrow">{language === 'ar' ? 'تسلسل العرض' : 'Presentation sequence'}</span><h2>{language === 'ar' ? 'اتبع جدول الورشة' : 'Follow the workshop timetable'}</h2><p>{language === 'ar' ? 'يعرض كل زر بداية جلسة محددة في المذكرة المفاهيمية. أثناء العرض، يظهر الوقت الحالي، نهاية الجلسة، وموعد الاستراحة تلقائياً.' : 'Each control starts a CN session at its exact agenda position. During presentation, the current time slot, session end and break cue appear automatically.'}</p></div>
      <div className="presenter-agenda">
        {[1, 2, 3].map(day => <section className="presenter-agenda-day" key={day}>
          <div className="presenter-day-heading"><strong>{language === 'ar' ? `اليوم ${day === 1 ? 'الأول' : day === 2 ? 'الثاني' : 'الثالث'}` : `Day ${day}`}</strong><span>{timetableSlots.find(slot => slot.day === day)?.date[language]}</span></div>
          {timetableSlots.filter(slot => slot.day === day).map(slot => {
            const firstSlide = presenterSchedule.find(item => item.slot.id === slot.id)
            return <div className="presenter-agenda-entry" key={slot.id}>
              <button onClick={() => firstSlide && launch(firstSlide.module.id, firstSlide.section.id)}><Clock3 size={17} /><span>{slot.time}</span><strong>{language === 'ar' ? `الجلسة ${slot.session}` : `Session ${slot.session}`}</strong><b>{slot.title[language]}</b><ArrowRight size={16} /></button>
              {slot.breakAfter && <div className="presenter-break"><span>{language === 'ar' ? 'استراحة' : 'Break'}</span><strong>10:00–10:15 · 15 {language === 'ar' ? 'دقيقة' : 'min'}</strong></div>}
              {slot.lunchAfter && <div className="presenter-lunch"><span>{language === 'ar' ? 'استراحة' : 'Break'}</span><strong>10:45–11:30 · 45 {language === 'ar' ? 'دقيقة' : 'min'}</strong></div>}
              {slot.closingRemarks && <div className="presenter-closing"><span>{language === 'ar' ? 'ختام' : 'Closing'}</span><strong>12:40–13:00 · 20 {language === 'ar' ? 'دقيقة' : 'min'}</strong></div>}
            </div>
          })}
        </section>)}
      </div>
      <div className="presenter-library-heading"><h2>{language === 'ar' ? 'مكتبة المحتوى' : 'Content library'}</h2><p>{language === 'ar' ? 'استخدم الوحدات لفتح أي محتوى خارج التسلسل المباشر. تتضمن جلسة اليوم الثالث الحالة التدريبية المضافة، بينما تظل مادة EQUANOMICS الكاملة متاحة كمرجع إضافي.' : 'Use the modules to open any content outside the live sequence. The Day 3 session includes the attached training case, while the full EQUANOMICS deck remains available as supplemental reference.'}</p></div>
      <div className="presenter-module-list">
        {modules.map(module => <article className="presenter-module" key={module.id}>
          <div className="presenter-module-number">{module.number}</div>
          <div><h3>{module.title[language]}</h3><p>{module.description[language]}</p><span>{module.sections.length} {language === 'ar' ? 'شريحة' : 'slides'} · {module.minutes} {language === 'ar' ? 'دقيقة' : 'min'}</span></div>
          <button className="button secondary" onClick={() => launch(module.id)}>{language === 'ar' ? 'بدء الوحدة' : 'Start module'}<Play size={17} /></button>
        </article>)}
      </div>
      <div className="presenter-platform-grid">
        <article><span>01</span><h3>{language === 'ar' ? 'بؤر المخاطر' : 'Risk Hotspot'}</h3><p>{language === 'ar' ? 'اظهر تداخل مخاطر الفيضانات والنزوح والضعف لتحديد المناطق التي تحتاج إلى تنسيق أولوية.' : 'Show where flood hazard, displacement and vulnerability overlap to identify where coordinated action is most urgent.'}</p></article>
        <article><span>02</span><h3>{language === 'ar' ? 'أداة MCDA للقرار' : 'MCDA Decision Tool'}</h3><p>{language === 'ar' ? 'قارن البدائل باستخدام السكان وفجوات الخدمات والوصول لدعم ترتيب شفافية للأولويات.' : 'Compare options using population, service gaps and accessibility to support transparent prioritization.'}</p></article>
        <article><span>03</span><h3>{language === 'ar' ? 'خط أساس المجتمع' : 'Community Baseline'}</h3><p>{language === 'ar' ? 'استعرض معلومات 93 مجتمعاً تشمل التركيبة السكانية وقيود الوصول وسبل العيش والمرافق.' : 'Explore survey information for 93 communities, including demographics, access constraints, livelihoods and facilities.'}</p></article>
        <article><span>04</span><h3>{language === 'ar' ? 'الاستهداف المكاني' : 'Spatial Area Targeting'}</h3><p>{language === 'ar' ? 'اجمع الوصول والبنية التحتية والسكان والمخاطر في سبع مجموعات طبقات لمحلية ريفي كسلا.' : 'Combine accessibility, infrastructure, population and hazards in seven layer groups for Reifi Kassala locality.'}</p></article>
      </div>
    </div>
  </section>
}

function getSpeakerNotes(module: typeof modules[number], section: Section, language: Language) {
  const authored = section.note?.[language]
  const sourceParagraph = section.blocks?.find(block => block.type === 'paragraph')
  const sourceText = sourceParagraph?.type === 'paragraph' ? sourceParagraph.text[language] : undefined
  const focusText = section.points?.[language]?.[0]
    ?? section.steps?.[language]?.[0]
    ?? section.body[language][0]
    ?? sourceText
    ?? section.title[language]

  if (language === 'ar') return [
    `ابدأ بتوضيح سبب ورود "${section.title[language]}" ضمن ${module.title[language]}.`,
    authored ?? `أبرز الفكرة الأساسية: ${focusText}`,
    section.quiz ? 'اطلب من المشاركين التصويت قبل إظهار الإجابة، ثم اربط التعليل بالأدلة.' : section.steps ? 'اطلب من المشاركين تطبيق الخطوة الأولى على الأداة الحية بصوت مسموع.' : 'اطلب مثالاً واحداً من واقع العمل في كسلا يبيّن كيف يمكن استخدام هذه المعلومة.',
    'تحقق من تاريخ البيانات وتعريف الطبقة والقيود المعروضة في الأداة الحية قبل الانتقال إلى القسم التالي.',
  ]

  return [
    `Open by explaining why “${section.title.en}” belongs in ${module.title.en}.`,
    authored ?? `Emphasize the core message: ${focusText}`,
    section.quiz ? 'Ask participants to vote before revealing the answer, then connect the explanation back to evidence.' : section.steps ? 'Invite participants to perform the first step in the live DSS and narrate what they find.' : 'Ask for one Kassala work example that shows how this information could affect a decision.',
    'Before moving on, verify the live data date, layer definition and limitations shown in the DSS.',
  ]
}

function SpeakerNotes({ module, section, language }: { module: typeof modules[number]; section: Section; language: Language }) {
  const defaultNotes = getSpeakerNotes(module, section, language)
  const storageKey = `lrip-dss-speaker-notes-v1-${section.id}-${language}`
  const [notes, setNotes] = useState<string[]>(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || 'null') as unknown
      return Array.isArray(saved) && saved.every(note => typeof note === 'string') && saved.length > 0 ? saved : defaultNotes
    } catch {
      return defaultNotes
    }
  })
  const [draft, setDraft] = useState(notes)
  const [editing, setEditing] = useState(false)

  const save = () => {
    const nextNotes = draft.map(note => note.trim()).filter(Boolean)
    if (nextNotes.length === 0) return
    localStorage.setItem(storageKey, JSON.stringify(nextNotes))
    setNotes(nextNotes)
    setDraft(nextNotes)
    setEditing(false)
  }

  const cancel = () => {
    setDraft(notes)
    setEditing(false)
  }

  const restoreDefaults = () => {
    localStorage.removeItem(storageKey)
    setNotes(defaultNotes)
    setDraft(defaultNotes)
    setEditing(false)
  }

  return <aside className={`trainer-notes${editing ? ' is-editing' : ''}`} aria-label={language === 'ar' ? 'ملاحظات المتحدث' : 'Speaker notes'}>
    <div className="speaker-notes-head">
      <strong>{language === 'ar' ? 'ملاحظات المتحدث' : 'Speaker notes'}</strong>
      {!editing && <button type="button" className="speaker-note-action" onClick={() => { setDraft(notes); setEditing(true) }}>{language === 'ar' ? 'تعديل الملاحظات' : 'Edit notes'}</button>}
    </div>
    {editing ? <div className="speaker-notes-editor">
      {draft.map((note, index) => <div className="speaker-note-field" key={index}>
        <label htmlFor={`${storageKey}-${index}`}>{language === 'ar' ? `ملاحظة ${index + 1}` : `Note ${index + 1}`}</label>
        <textarea id={`${storageKey}-${index}`} value={note} rows={3} onChange={event => setDraft(current => current.map((item, itemIndex) => itemIndex === index ? event.target.value : item))} />
        <button type="button" className="speaker-note-remove" onClick={() => setDraft(current => current.filter((_, itemIndex) => itemIndex !== index))} disabled={draft.length === 1} aria-label={language === 'ar' ? `حذف الملاحظة ${index + 1}` : `Remove note ${index + 1}`}><X size={15} /></button>
      </div>)}
      <div className="speaker-note-editor-actions">
        <button type="button" className="button ghost" onClick={() => setDraft(current => [...current, ''])}>{language === 'ar' ? 'إضافة ملاحظة' : 'Add note'}</button>
        <button type="button" className="text-button danger" onClick={restoreDefaults}>{language === 'ar' ? 'استعادة الافتراضي' : 'Restore defaults'}</button>
      </div>
      <div className="speaker-note-save-actions">
        <button type="button" className="button ghost" onClick={cancel}>{language === 'ar' ? 'إلغاء' : 'Cancel'}</button>
        <button type="button" className="button primary" onClick={save} disabled={draft.every(note => !note.trim())}><Check size={16} />{language === 'ar' ? 'حفظ الملاحظات' : 'Save notes'}</button>
      </div>
      <p className="speaker-note-storage">{language === 'ar' ? 'يتم حفظ التغييرات على هذا المتصفح والجهاز فقط.' : 'Changes are saved only in this browser on this device.'}</p>
    </div> : <ol>{notes.map((note, index) => <li key={`${index}-${note}`}>{note}</li>)}</ol>}
  </aside>
}

function SearchDialog({ language, onClose, openModule }: { language: Language; onClose: () => void; openModule: (id: string, sectionId?: string) => void }) {
  const [query, setQuery] = useState('')
  const input = useRef<HTMLInputElement>(null)
  const t = ui[language]
  useEffect(() => { input.current?.focus() }, [])
  const results = modules.flatMap(module => module.sections.map(section => ({ module, section }))).filter(({ module, section }) => `${module.title[language]} ${section.title[language]} ${section.body[language].join(' ')} ${(section.steps?.[language] ?? []).join(' ')}`.toLocaleLowerCase(language).includes(query.toLocaleLowerCase(language)))
  return <div className="modal-backdrop" role="presentation" onMouseDown={event => { if (event.target === event.currentTarget) onClose() }}><div className="search-modal" role="dialog" aria-modal="true" aria-label={t.search}><div className="modal-head"><Search /><input ref={input} value={query} onChange={event => setQuery(event.target.value)} placeholder={t.searchPlaceholder} /><button className="icon-button" onClick={onClose} aria-label={t.close}><X /></button></div><div className="search-results">{query && results.length === 0 && <p>{t.noResults}</p>}{results.slice(0, 10).map(({ module, section }) => <button key={section.id} onClick={() => { openModule(module.id, section.id); onClose() }}><span>{module.shortTitle[language]}</span><strong>{section.title[language]}</strong><ArrowRight size={17} /></button>)}</div></div></div>
}

function DssWorkspace({ language, type, onClose }: { language: Language; type: keyof typeof dssLinks; onClose: () => void }) {
  const t = ui[language]
  return <div className="modal-backdrop workspace-backdrop"><section className="workspace" role="dialog" aria-modal="true" aria-label={t.workspaceTitle}><div className="workspace-head"><div><span className="eyebrow">{t.workspaceTitle}</span><strong>{dssLinks[type]}</strong></div><div><a className="button secondary" href={dssLinks[type]} target="_blank" rel="noreferrer">{t.newTab}<ExternalLink size={16} /></a><button className="icon-button" onClick={onClose} aria-label={t.close}><X /></button></div></div><div className="embed-frame"><iframe src={dssLinks[type]} title={t.workspaceTitle} loading="lazy" referrerPolicy="strict-origin-when-cross-origin" /><div className="embed-fallback"><ShieldCheck size={18} /><span>{t.workspaceHelp}</span><a href={dssLinks[type]} target="_blank" rel="noreferrer">{t.newTab}</a></div></div></section></div>
}

export default App
