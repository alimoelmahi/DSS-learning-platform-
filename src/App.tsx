import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import {
  ArrowLeft, ArrowRight, BookOpen, Check, CheckCircle2, ChevronLeft, ChevronRight,
  Circle, Clock3, Download, ExternalLink, Expand, FileQuestion, Globe2, HelpCircle, Layers3,
  Mail, Menu, MonitorPlay, Play, Printer, Search, ShieldCheck,
  Target, X,
} from 'lucide-react'
import { dssLinks, modules, ui, type Language, type Section } from './content'
import { scenarios, type Scenario } from './scenarios'
import { glossary } from './glossary'
import type { TotBlock } from './totCourseContent'

const printCurrentPage = async () => {
  if ('fonts' in document && document.fonts?.ready) await document.fonts.ready
  requestAnimationFrame(() => window.print())
}

const progressKey = 'lrip-dss-progress-v1'
const languageKey = 'lrip-dss-language'
const positionKey = 'lrip-dss-position'

type View = 'home' | 'course' | 'module' | 'glossary' | 'support'
type Position = { moduleId: string; sectionId: string }
type SectionContentOverride = Record<string, string>
type EditableTextField = { key: string; label: string; value: string; multiline?: boolean }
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
  if (route === 'support') return { view: 'support', ...getStoredPosition() }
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
  if (route === 'support') return 'support'
  return 'home'
}

function App() {
  const [language, setLanguage] = useState<Language>(() => (localStorage.getItem(languageKey) === 'ar' ? 'ar' : 'en'))
  const [view, setViewState] = useState<View>(getInitialView)
  const [position, setPosition] = useState<Position>(getInitialPosition)
  const [completed, setCompleted] = useState<string[]>(getInitialProgress)
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [workspace, setWorkspace] = useState<keyof typeof dssLinks | null>(null)
  const [quizChoice, setQuizChoice] = useState<number | null>(null)
  const routeMounted = useRef(false)
  const t = ui[language]
  const dir = language === 'ar' ? 'rtl' : 'ltr'

  const activeModule = modules.find(module => module.id === position.moduleId) ?? modules[0]
  const activeSection = activeModule.sections.find(section => section.id === position.sectionId) ?? activeModule.sections[0]
  const slides = useMemo(() => modules.flatMap(module => module.sections.map(section => ({ module, section }))), [])
  const activeDeck = slides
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
    const hash = view === 'module' ? `#/module/${position.moduleId}/${position.sectionId}` : view === 'course' ? '#/modules' : view === 'glossary' ? '#/glossary' : view === 'support' ? '#/support' : '#/home'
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

  const markComplete = () => {
    setCompleted(current => current.includes(activeSection.id) ? current : [...current, activeSection.id])
  }

  const nextSection = () => {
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
    const currentIndex = activeModule.sections.findIndex(section => section.id === activeSection.id)
    if (currentIndex > 0) setPosition({ moduleId: activeModule.id, sectionId: activeModule.sections[currentIndex - 1].id })
    else moveSlide(-1)
  }

  const resetProgress = () => {
    if (window.confirm(t.resetConfirm)) setCompleted([])
  }

  const appShell = (
    <div className="app">
      <a href="#main-content" className="skip-link" onClick={event => { event.preventDefault(); document.getElementById('main-content')?.focus() }}>{t.jump}</a>
      <header className="topbar">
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
          <button onClick={() => { setView('support'); setMenuOpen(false) }}><HelpCircle size={16} />{language === 'ar' ? 'الدعم' : 'Support'}</button>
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
      </header>

      <main id="main-content" tabIndex={-1}>
        {view === 'home' && <Home language={language} progress={progress} completed={completed} openModule={openModule} setView={setView} setWorkspace={setWorkspace} />}
        {view === 'course' && <Course language={language} completed={completed} progress={progress} openModule={openModule} resetProgress={resetProgress} />}
        {view === 'glossary' && <Glossary language={language} />}
        {view === 'support' && <Support language={language} />}
        {view === 'module' && <ModuleView
          language={language} module={activeModule} section={activeSection} completed={completed}
          progress={progress} slideIndex={slideIndex}
          quizChoice={quizChoice} setQuizChoice={setQuizChoice}
          setView={setView} setWorkspace={setWorkspace} markComplete={markComplete}
          nextSection={nextSection} previousSection={previousSection} openModule={openModule}
        />}
      </main>

      <footer>
        <div className="footer-brand"><img src={`${import.meta.env.BASE_URL}undp-logo.svg`} alt="United Nations Development Programme" /><div><strong>{language === 'ar' ? 'برنامج الأمم المتحدة الإنمائي' : 'United Nations Development Programme'}</strong><span>{t.footer}</span></div></div>
        <button className="text-button" onClick={printCurrentPage}>{t.print}</button>
      </footer>

      {searchOpen && <SearchDialog language={language} onClose={() => setSearchOpen(false)} openModule={openModule} />}
      {workspace && <DssWorkspace language={language} type={workspace} onClose={() => setWorkspace(null)} />}
    </div>
  )

  return appShell
}

function Home({ language, progress, completed, openModule, setView, setWorkspace }: {
  language: Language; progress: number; completed: string[]; openModule: (id: string, sectionId?: string) => void
  setView: (view: View) => void; setWorkspace: (type: keyof typeof dssLinks) => void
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
          <button className="button text-light" onClick={() => setWorkspace('landing')}><ExternalLink size={18} />{t.openDss}</button>
        </div>
        <div className="hero-proof"><ShieldCheck size={17} />{t.verified}</div>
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
    <section className="course-materials">
      <div><span className="eyebrow">{language === 'ar' ? 'نهاية الدورة' : 'End of course'}</span><h2>{language === 'ar' ? 'مواد التدريب للتنزيل' : 'Downloadable training materials'}</h2><p>{language === 'ar' ? 'دليل الدورة الكامل الذي أعده معهد الأمم المتحدة للتدريب والبحث - مركز الأمم المتحدة للأقمار الصناعية (UNITAR-UNOSAT)، متاح للتنزيل والاستخدام كمرجع بعد الورشة.' : 'The full course manual developed by UNITAR-UNOSAT, available to download and keep as a reference after the workshop.'}</p></div>
      <div className="course-materials-links">
        <a className="button secondary" href={`${import.meta.env.BASE_URL}downloads/ToT_Course_Module_09122026.docx`} download><Download size={17} />{language === 'ar' ? 'الدليل (إنجليزي) .docx' : 'Course manual (English) .docx'}</a>
        <a className="button secondary" href={`${import.meta.env.BASE_URL}downloads/ToT_Course_Module_09122026_AR.docx`} download><Download size={17} />{language === 'ar' ? 'الدليل (عربي) .docx' : 'Course manual (Arabic) .docx'}</a>
      </div>
    </section>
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

const supportEmail = 'mohamed.omer@undp.org'

const supportFaqs: Array<{ question: Record<Language, string>; answer: Record<Language, string> }> = [
  {
    question: { en: 'I don\u2019t have the login for a DSS application. What do I use?', ar: '\u0644\u0627 \u0623\u0645\u0644\u0643 \u0628\u064a\u0627\u0646\u0627\u062a \u0627\u0644\u062f\u062e\u0648\u0644 \u0644\u0623\u062d\u062f \u062a\u0637\u0628\u064a\u0642\u0627\u062a \u0646\u0638\u0627\u0645 \u062f\u0639\u0645 \u0627\u0644\u0642\u0631\u0627\u0631. \u0645\u0627\u0630\u0627 \u0623\u0633\u062a\u062e\u062f\u0645\u061f' },
    answer: { en: 'The course intro (Background Information) lists the demo workshop credentials for the applications marked \u201cCredential required\u201d. The landing page, Hazard/Risk Tool and MCDA Tool are open-access and need no login. If the demo credentials do not work for you, contact support below.', ar: '\u062a\u062a\u0636\u0645\u0646 \u0645\u0642\u062f\u0645\u0629 \u0627\u0644\u062f\u0648\u0631\u0629 (\u0645\u0639\u0644\u0648\u0645\u0627\u062a \u0623\u0633\u0627\u0633\u064a\u0629) \u0628\u064a\u0627\u0646\u0627\u062a \u0627\u0644\u062f\u062e\u0648\u0644 \u0627\u0644\u062a\u062c\u0631\u064a\u0628\u064a\u0629 \u0644\u0644\u0648\u0631\u0634\u0629 \u0644\u0644\u062a\u0637\u0628\u064a\u0642\u0627\u062a \u0627\u0644\u0645\u0639\u0644\u0651\u0645\u0629 \u0628\u0640 \u201c\u064a\u062a\u0637\u0644\u0628 \u0628\u064a\u0627\u0646\u0627\u062a \u062f\u062e\u0648\u0644\u201d. \u0623\u0645\u0627 \u0627\u0644\u0635\u0641\u062d\u0629 \u0627\u0644\u0631\u0626\u064a\u0633\u064a\u0629 \u0648\u0623\u062f\u0627\u0629 \u0627\u0644\u0623\u062e\u0637\u0627\u0631/\u0627\u0644\u0645\u062e\u0627\u0637\u0631 \u0648\u0623\u062f\u0627\u0629 MCDA \u0641\u0647\u064a \u0645\u0641\u062a\u0648\u062d\u0629 \u0627\u0644\u0648\u0635\u0648\u0644 \u0648\u0644\u0627 \u062a\u062d\u062a\u0627\u062c \u0625\u0644\u0649 \u062a\u0633\u062c\u064a\u0644 \u062f\u062e\u0648\u0644. \u0625\u0646 \u0644\u0645 \u062a\u0646\u062c\u062d \u0628\u064a\u0627\u0646\u0627\u062a \u0627\u0644\u062f\u062e\u0648\u0644 \u0627\u0644\u062a\u062c\u0631\u064a\u0628\u064a\u0629 \u0645\u0639\u0643\u060c \u062a\u0648\u0627\u0635\u0644 \u0645\u0639 \u0627\u0644\u062f\u0639\u0645 \u0623\u062f\u0646\u0627\u0647.' },
  },
  {
    question: { en: 'A DSS application will not load or shows a blank page. What should I do?', ar: '\u0623\u062d\u062f \u062a\u0637\u0628\u064a\u0642\u0627\u062a \u0646\u0638\u0627\u0645 \u062f\u0639\u0645 \u0627\u0644\u0642\u0631\u0627\u0631 \u0644\u0627 \u064a\u0641\u062a\u062d \u0623\u0648 \u064a\u0638\u0647\u0631 \u0635\u0641\u062d\u0629 \u0641\u0627\u0631\u063a\u0629. \u0645\u0627\u0630\u0627 \u0623\u0641\u0639\u0644\u061f' },
    answer: { en: 'Use the \u201cOpen in new tab\u201d action instead of the embedded workspace \u2014 some networks block embedded views. If the application still does not load after that, contact support with the module/section name and a screenshot if possible.', ar: '\u0627\u0633\u062a\u062e\u062f\u0645 \u062e\u064a\u0627\u0631 \u201c\u0627\u0641\u062a\u062d \u0641\u064a \u062a\u0628\u0648\u064a\u0628 \u062c\u062f\u064a\u062f\u201d \u0628\u062f\u0644\u0627\u064b \u0645\u0646 \u0645\u0633\u0627\u062d\u0629 \u0627\u0644\u0639\u0645\u0644 \u0627\u0644\u0645\u0636\u0645\u0651\u0646\u0629 \u2014 \u0641\u0628\u0639\u0636 \u0627\u0644\u0634\u0628\u0643\u0627\u062a \u062a\u0645\u0646\u0639 \u0627\u0644\u0639\u0631\u0636 \u0627\u0644\u0645\u0636\u0645\u0651\u0646. \u0625\u0646 \u0628\u0642\u064a \u0627\u0644\u062a\u0637\u0628\u064a\u0642 \u0644\u0627 \u064a\u0641\u062a\u062d \u0628\u0639\u062f \u0630\u0644\u0643\u060c \u062a\u0648\u0627\u0635\u0644 \u0645\u0639 \u0627\u0644\u062f\u0639\u0645 \u0645\u0639 \u0630\u0643\u0631 \u0627\u0633\u0645 \u0627\u0644\u0648\u062d\u062f\u0629/\u0627\u0644\u0642\u0633\u0645 \u0648\u0644\u0642\u0637\u0629 \u0634\u0627\u0634\u0629 \u0625\u0646 \u0623\u0645\u0643\u0646.' },
  },
  {
    question: { en: 'Can I download the full course manual?', ar: '\u0647\u0644 \u064a\u0645\u0643\u0646\u0646\u064a \u062a\u0646\u0632\u064a\u0644 \u062f\u0644\u064a\u0644 \u0627\u0644\u062f\u0648\u0631\u0629 \u0627\u0644\u0643\u0627\u0645\u0644\u061f' },
    answer: { en: 'Yes. Open \u201cModules\u201d from the main menu and scroll to \u201cDownloadable training materials\u201d at the bottom of the page for the English and Arabic course manuals.', ar: '\u0646\u0639\u0645. \u0627\u0641\u062a\u062d \u201c\u0627\u0644\u0648\u062d\u062f\u0627\u062a\u201d \u0645\u0646 \u0627\u0644\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0631\u0626\u064a\u0633\u064a\u0629 \u0648\u0627\u0646\u062a\u0642\u0644 \u0625\u0644\u0649 \u201c\u0645\u0648\u0627\u062f \u0627\u0644\u062a\u062f\u0631\u064a\u0628 \u0644\u0644\u062a\u0646\u0632\u064a\u0644\u201d \u0623\u0633\u0641\u0644 \u0627\u0644\u0635\u0641\u062d\u0629 \u0644\u0644\u062d\u0635\u0648\u0644 \u0639\u0644\u0649 \u062f\u0644\u064a\u0644 \u0627\u0644\u062f\u0648\u0631\u0629 \u0628\u0627\u0644\u0644\u063a\u062a\u064a\u0646 \u0627\u0644\u0625\u0646\u062c\u0644\u064a\u0632\u064a\u0629 \u0648\u0627\u0644\u0639\u0631\u0628\u064a\u0629.' },
  },
  {
    question: { en: 'How do I reset my course progress?', ar: '\u0643\u064a\u0641 \u0623\u0639\u064a\u062f \u062a\u0639\u064a\u064a\u0646 \u062a\u0642\u062f\u0645\u064a \u0641\u064a \u0627\u0644\u062f\u0648\u0631\u0629\u061f' },
    answer: { en: 'Open \u201cModules\u201d and use \u201cReset progress\u201d at the bottom of the page. This clears completed sections stored in this browser only.', ar: '\u0627\u0641\u062a\u062d \u201c\u0627\u0644\u0648\u062d\u062f\u0627\u062a\u201d \u0648\u0627\u0633\u062a\u062e\u062f\u0645 \u201c\u0625\u0639\u0627\u062f\u0629 \u062a\u0639\u064a\u064a\u0646 \u0627\u0644\u062a\u0642\u062f\u0645\u201d \u0623\u0633\u0641\u0644 \u0627\u0644\u0635\u0641\u062d\u0629. \u064a\u0645\u0633\u062d \u0630\u0644\u0643 \u0627\u0644\u0623\u0642\u0633\u0627\u0645 \u0627\u0644\u0645\u0643\u062a\u0645\u0644\u0629 \u0627\u0644\u0645\u062e\u0632\u0651\u0646\u0629 \u0641\u064a \u0647\u0630\u0627 \u0627\u0644\u0645\u062a\u0635\u0641\u062d \u0641\u0642\u0637.' },
  },
  {
    question: { en: 'I found an error or outdated information in the course content.', ar: '\u0648\u062c\u062f\u062a \u062e\u0637\u0623\u064b \u0623\u0648 \u0645\u0639\u0644\u0648\u0645\u0627\u062a \u063a\u064a\u0631 \u0645\u062d\u062f\u0651\u062b\u0629 \u0641\u064a \u0645\u062d\u062a\u0648\u0649 \u0627\u0644\u062f\u0648\u0631\u0629.' },
    answer: { en: 'Please contact support with the module and section name (shown at the top of each lesson) so the content team can verify and correct it.', ar: '\u064a\u0631\u062c\u0649 \u0627\u0644\u062a\u0648\u0627\u0635\u0644 \u0645\u0639 \u0627\u0644\u062f\u0639\u0645 \u0645\u0639 \u0630\u0643\u0631 \u0627\u0633\u0645 \u0627\u0644\u0648\u062d\u062f\u0629 \u0648\u0627\u0644\u0642\u0633\u0645 (\u0627\u0644\u0645\u0648\u0636\u062d\u0627\u0646 \u0623\u0639\u0644\u0649 \u0643\u0644 \u062f\u0631\u0633) \u062d\u062a\u0649 \u064a\u062a\u0645\u0643\u0646 \u0641\u0631\u064a\u0642 \u0627\u0644\u0645\u062d\u062a\u0648\u0649 \u0645\u0646 \u0627\u0644\u062a\u062d\u0642\u0642 \u0648\u0627\u0644\u062a\u0635\u062d\u064a\u062d.' },
  },
]

function Support({ language }: { language: Language }) {
  const mailSubject = encodeURIComponent(language === 'ar' ? 'دعم منصة LRIP-DSS' : 'LRIP-DSS Learning Platform support')
  return <section className="section-block support-page">
    <div className="support-hero">
      <span className="eyebrow">{language === 'ar' ? 'المساعدة والدعم' : 'Help and support'}</span>
      <h1>{language === 'ar' ? 'الدعم' : 'Support'}</h1>
      <p>{language === 'ar' ? 'للأسئلة حول محتوى الدورة، أو مشكلات الوصول إلى تطبيقات نظام دعم القرار، أو ملاحظات حول المنصة، تواصل معنا عبر البريد الإلكتروني أدناه.' : 'For questions about course content, access issues with the DSS applications, or feedback on the platform, reach us by email below.'}</p>
    </div>
    <div className="support-contact">
      <div className="support-contact-icon"><Mail size={22} /></div>
      <div>
        <span>{language === 'ar' ? 'البريد الإلكتروني للدعم' : 'Support email'}</span>
        <strong dir="ltr">{supportEmail}</strong>
        <p>{language === 'ar' ? 'يرجى ذكر اسم الوحدة أو القسم ولغة الواجهة (عربي/إنجليزي) ووصف موجز للمشكلة لتسريع الرد.' : 'Please include the module/section name, your interface language (EN/AR) and a short description of the issue so we can respond faster.'}</p>
      </div>
      <a className="button primary" href={`mailto:${supportEmail}?subject=${mailSubject}`}><Mail size={17} />{language === 'ar' ? 'راسلنا عبر البريد' : 'Email support'}</a>
    </div>
    <div className="support-faq">
      <div className="support-faq-heading"><HelpCircle size={20} /><h2>{language === 'ar' ? 'الأسئلة الشائعة' : 'Frequently asked questions'}</h2></div>
      {supportFaqs.map(faq => <details className="support-faq-item" key={faq.question.en}>
        <summary>{faq.question[language]}</summary>
        <p>{faq.answer[language]}</p>
      </details>)}
    </div>
  </section>
}

function ModuleView({ language, module, section, completed, progress, slideIndex, quizChoice, setQuizChoice, setView, setWorkspace, markComplete, nextSection, previousSection, openModule }: {
  language: Language; module: typeof modules[number]; section: Section; completed: string[]; progress: number
  slideIndex: number; quizChoice: number | null
  setQuizChoice: (choice: number | null) => void
  setView: (view: View) => void; setWorkspace: (type: keyof typeof dssLinks) => void
  markComplete: () => void; nextSection: () => void; previousSection: () => void; openModule: (id: string, sectionId?: string) => void
}) {
  const t = ui[language]
  const sourceVisualFile = section.visual?.files?.[language]
  const isSourceVisualSlide = Boolean(section.visual?.sourceSlide && sourceVisualFile)
  const sectionIndex = module.sections.findIndex(item => item.id === section.id)
  const isComplete = completed.includes(section.id)

  return <div className="learning-layout">
    <aside className="module-sidebar">
      <button className="back-button" onClick={() => setView('course')}><ChevronLeft size={17} />{t.modules}</button>
      <div className="module-progress"><span>{t.progress}</span><strong>{progress}%</strong><div className="mini-progress"><span style={{ width: `${progress}%` }} /></div></div>
      <div className="section-nav">
        {modules.map((item, index) => <div key={item.id}>
          {(index === 0 || item.id === 'grb') && <div className="sidebar-track-label">{language === 'ar' ? index === 0 ? 'المسار الأول · LRIP-DSS' : 'المسار الثاني · EQUANOMICS' : index === 0 ? 'Track 1 · LRIP-DSS' : 'Track 2 · EQUANOMICS'}</div>}
          <button className={item.id === module.id ? 'module-nav-title active' : 'module-nav-title'} onClick={() => openModule(item.id)}><span>{item.number}</span>{item.shortTitle[language]}</button>
          {item.id === module.id && <div className="section-links">{item.sections.map((itemSection, index) => <button key={itemSection.id} className={itemSection.id === section.id ? 'active' : ''} onClick={() => openModule(item.id, itemSection.id)}>{completed.includes(itemSection.id) ? <CheckCircle2 size={15} /> : <Circle size={15} />}<span>{index + 1}. {itemSection.title[language]}</span></button>)}</div>}
        </div>)}
      </div>
    </aside>

    <article className={`lesson editorial-lesson${module.id === 'grb' ? ' grb-lesson' : ' lrip-lesson'}${module.id === 'platform' ? ' gis-intro-lesson' : ''}`}>
      <div className="lesson-topline">
        <span>{module.number} / {sectionIndex + 1} / {module.sections.length}</span>
      </div>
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

        <div className="source-strip"><ShieldCheck size={17} /><span>{t.source}: {module.source[language]}</span></div>
      </div>
      <div className="lesson-footer">
        <button className="button ghost" onClick={previousSection} disabled={slideIndex === 0}><ChevronLeft size={17} />{t.previous}</button>
        <button className={isComplete ? 'button complete' : 'button secondary'} onClick={markComplete}><Check size={17} />{isComplete ? t.completedSection : t.markComplete}</button>
        <button className="button primary" onClick={nextSection}>{t.next}<ChevronRight size={17} /></button>
      </div>
    </article>

    <aside className="context-panel">
      <span className="eyebrow">{t.outcomes}</span><ul>{module.outcomes[language].map(outcome => <li key={outcome}><Check size={15} />{outcome}</li>)}</ul>
      <div className="context-item"><Clock3 /><span>{module.minutes} {t.mins}</span></div>
      <div className="context-copy"><strong>{t.required}</strong><p>{module.required[language]}</p></div>
      <div className="context-copy caveat"><strong>{t.sourceCaveat}</strong></div>
      <button className="glossary-shortcut" onClick={() => setView('glossary')}><BookOpen size={16} />{language === 'ar' ? 'فتح المصطلحات الفنية' : 'Open technical glossary'}</button>
    </aside>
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
