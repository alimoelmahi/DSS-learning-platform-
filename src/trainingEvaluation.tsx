import { useEffect, useState } from 'react'
import { CalendarDays, Printer, Share2 } from 'lucide-react'
import type { Language } from './content'

 type DistributionItem = {
  count: number
  percent: number
}

type Measure = {
  key: string
  label: Record<Language, string>
  distribution: Record<string, DistributionItem>
  mean: number
  positiveCount: number
  positivePercent: number
  respondentCount?: number
  respondentEquivalent?: number
}

type ProfileItem = {
  label: Record<Language, string>
  count: number
  percent: number
}

type WrittenFeedback = {
  themes: Array<{
    key: string
    label: Record<Language, string>
    count: number
    percentOfComments: number
  }>
  comments: Array<{ index: number; text: string }>
}

type EvaluationData = {
  methodology?: Record<Language, string>
  metadata: {
    title: Record<Language, string>
    subtitle: Record<Language, string>
    sourceFile: string
    responseCount: number
    writtenCommentCount: number
    analysisDate: string
    anonymityNote: Record<Language, string>
  }
  profile: {
    sector: ProfileItem[]
    gender: ProfileItem[]
    surveyDurationMinutes: {
      median: number
      mean: number
      minimum: number
      maximum: number
    }
  }
  proficiency: Measure[]
  learningOutcomes: Measure[]
  overallExperience: Measure[]
  facilitation: Measure[]
  writtenFeedback: WrittenFeedback
}

const scoreColors: Record<string, string> = {
  '1': '#ed1b2e',
  '2': '#f28c28',
  '3': '#ffb511',
  '4': '#00b5d8',
  '5': '#006eb5',
}

const scoreLabels: Record<Language, Record<string, string>> = {
  en: { '1': '1', '2': '2', '3': '3', '4': '4', '5': '5' },
  ar: { '1': '١', '2': '٢', '3': '٣', '4': '٤', '5': '٥' },
}

function LikertStack({ measure, language }: { measure: Measure; language: Language }) {
  const positive = Number((measure.distribution['4'].percent + measure.distribution['5'].percent).toFixed(1))
  const negative = Number((measure.distribution['1'].percent + measure.distribution['2'].percent).toFixed(1))
  const neutral = Number(measure.distribution['3'].percent.toFixed(1))

  return <article className="evaluation-likert-row">
    <div className="evaluation-likert-label">
      <h3>{measure.label[language]}</h3>
      <span>{language === 'en' ? `${measure.respondentCount ?? measure.respondentEquivalent ?? 36} observations` : `${measure.respondentCount ?? measure.respondentEquivalent ?? 36} مشاهدة`}</span>
    </div>
    <div className="evaluation-likert-chart">
      <div className="evaluation-likert-stack" aria-label={language === 'en' ? 'Five-point scale distribution' : 'توزيع مقياس من خمس درجات'}>
        {['1', '2', '3', '4', '5'].map(score => {
          const item = measure.distribution[score]
          return item.percent > 0 ? <i
            key={score}
            className={`likert-score-${score}`}
            style={{ width: `${item.percent}%`, background: scoreColors[score] }}
            title={`${scoreLabels[language][score]}: ${item.count} (${item.percent}%)`}
          ><span>{item.percent >= 12 ? `${item.percent}%` : ''}</span></i> : null
        })}
      </div>
      <div className="evaluation-likert-legend">
        {['1', '2', '3', '4', '5'].map(score => <span key={score}><i style={{ background: scoreColors[score] }} />{scoreLabels[language][score]}</span>)}
      </div>
    </div>
    <div className="evaluation-likert-summary">
      <strong>{positive}%</strong>
      <span>{language === 'en' ? '4–5 positive' : '٤–٥ إيجابي'}</span>
      <small>{language === 'en' ? `Mean ${measure.mean.toFixed(2)} · Neutral ${neutral}% · Negative ${negative}%` : `المتوسط ${measure.mean.toFixed(2)} · محايد ${neutral}% · سلبي ${negative}%`}</small>
    </div>
  </article>
}

function DistributionBar({ measure, language }: { measure: Measure; language: Language }) {
  return <div className="evaluation-distribution" aria-label={language === 'en' ? 'Response distribution' : 'توزيع الردود'}>
    {['1', '2', '3', '4', '5'].map(score => {
      const item = measure.distribution[score]
      return <div className="evaluation-distribution-row" key={score}>
        <span>{scoreLabels[language][score]}</span>
        <div className="evaluation-bar-track" title={`${item.count} responses`}>
          <i style={{ width: `${item.percent}%`, background: scoreColors[score] }} />
        </div>
        <strong>{item.percent}%</strong>
      </div>
    })}
  </div>
}

function ProfileRing({ items, language }: { items: ProfileItem[]; language: Language }) {
  const total = items.reduce((sum, item) => sum + item.count, 0)
  let start = 0
  const segments = items.map((item, index) => {
    const end = start + (item.percent / 100) * 360
    const segment = `${index === 0 ? '#006eb5' : '#00b5d8'} ${start}deg ${end}deg`
    start = end
    return segment
  }).join(', ')

  return <div className="evaluation-profile-ring-wrap">
    <div className="evaluation-profile-ring" style={{ background: `conic-gradient(${segments})` }}>
      <div><strong>{total}</strong><span>{language === 'en' ? 'responses' : 'رداً'}</span></div>
    </div>
    <div className="evaluation-profile-legend">
      {items.map((item, index) => <div key={item.label.en}>
        <i style={{ background: index === 0 ? '#006eb5' : '#00b5d8' }} />
        <span>{item.label[language]}</span>
        <strong>{item.count} · {item.percent}%</strong>
      </div>)}
    </div>
  </div>
}

function PositiveBar({ measure, language }: { measure: Measure; language: Language }) {
  return <article className="evaluation-measure">
    <div className="evaluation-measure-head">
      <h3>{measure.label[language]}</h3>
      <div><strong>{measure.positivePercent}%</strong><span>{language === 'en' ? 'positive' : 'إيجابي'}</span></div>
    </div>
    <div className="evaluation-positive-track">
      <i style={{ width: `${measure.positivePercent}%` }} />
    </div>
    <div className="evaluation-measure-meta">
      <span>{language === 'en' ? 'Mean' : 'المتوسط'} <b>{measure.mean.toFixed(2)}</b></span>
      <span>{measure.respondentCount ? `${measure.respondentCount} ${language === 'en' ? 'responses' : 'رداً'}` : `${measure.respondentEquivalent} ${language === 'en' ? 'response-equivalents' : 'إجابة مناظرة'}`}</span>
    </div>
  </article>
}

export function TrainingEvaluation({ language }: { language: Language }) {
  const [data, setData] = useState<EvaluationData | null>(null)
  const [shareStatus, setShareStatus] = useState('')

  useEffect(() => {
    fetch(`${import.meta.env.BASE_URL}training-evaluation.json`)
      .then(response => {
        if (!response.ok) throw new Error(`Failed to load evaluation data: ${response.status}`)
        return response.json()
      })
      .then(setData)
      .catch(() => setData(null))
  }, [])

  const share = async () => {
    const url = `${window.location.origin}${window.location.pathname}#/evaluation`
    const title = language === 'en' ? 'Post-training evaluation' : 'تقييم ما بعد التدريب'
    try {
      if (navigator.share) {
        await navigator.share({ title, url })
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(url)
        setShareStatus(language === 'en' ? 'Link copied' : 'تم نسخ الرابط')
      }
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') return
      setShareStatus(url)
    }
  }

  if (!data) {
    return <section className="evaluation-page evaluation-loading">
      <h1>{language === 'en' ? 'Loading training evaluation' : 'جار تحميل تقييم التدريب'}</h1>
    </section>
  }

  const useful = data.overallExperience.find(item => item.key === 'overallUseful')
  const recommend = data.overallExperience.find(item => item.key === 'recommend')
  const lowestOutcome = [...data.learningOutcomes].sort((a, b) => a.positivePercent - b.positivePercent)[0]

  return <section className="evaluation-page">
    <div className="evaluation-hero">
      <div className="evaluation-brand-lockup">
        <img src={`${import.meta.env.BASE_URL}undp-logo.svg`} alt="United Nations Development Programme" />
        <div><strong>{language === 'en' ? 'United Nations Development Programme' : 'برنامج الأمم المتحدة الإنمائي'}</strong><span>UNITAR-UNOSAT · Sudan</span></div>
      </div>
      <div className="evaluation-hero-copy">
        <span className="eyebrow light">{language === 'en' ? 'Post-training analysis' : 'تحليل ما بعد التدريب'}</span>
        <h1>{data.metadata.title[language]}</h1>
        <p>{data.metadata.subtitle[language]}</p>
      </div>
      <div className="evaluation-actions">
        <button className="button evaluation-share" onClick={share}><Share2 size={17} />{shareStatus || (language === 'en' ? 'Share results' : 'مشاركة النتائج')}</button>
        <button className="button evaluation-print" onClick={async () => { if ('fonts' in document && document.fonts?.ready) await document.fonts.ready; requestAnimationFrame(() => window.print()) }}><Printer size={17} />{language === 'en' ? 'Print' : 'طباعة'}</button>
      </div>
    </div>

    <div className="evaluation-content">
      <div className="evaluation-kpis">
        <article><CalendarDays size={20} /><span>{language === 'en' ? 'Responses' : 'الردود'}</span><strong>{data.metadata.responseCount}</strong></article>
        <article><strong>{useful?.positivePercent ?? 0}%</strong><span>{language === 'en' ? 'Overall training useful' : 'التدريب مفيد بشكل عام'}</span></article>
        <article><strong>{recommend?.positivePercent ?? 0}%</strong><span>{language === 'en' ? 'Would recommend' : 'توصية بالدورة'}</span></article>
        <article><strong>{data.profile.surveyDurationMinutes.median}</strong><span>{language === 'en' ? 'Median completion (minutes)' : 'الزمن الوسيط للإجابة (دقيقة)'}</span></article>
      </div>

      <section className="evaluation-executive">
        <div className="evaluation-section-heading">
          <span className="eyebrow">{language === 'en' ? 'Executive readout' : 'قراءة تنفيذية'}</span>
          <h2>{language === 'en' ? 'What the evaluation indicates' : 'ماذا تشير نتائج التقييم'}</h2>
        </div>
        <div className="evaluation-executive-grid">
          <article><span>{language === 'en' ? 'Strongest result' : 'أقوى نتيجة'}</span><strong>{useful?.positivePercent ?? 0}%</strong><p>{language === 'en' ? 'of respondents rated the overall training useful.' : 'من المشاركين اعتبروا التدريب مفيداً بصورة عامة.'}</p></article>
          <article><span>{language === 'en' ? 'Largest opportunity' : 'أكبر فرصة للتحسين'}</span><strong>{lowestOutcome?.positivePercent ?? 0}%</strong><p>{language === 'en' ? 'The lowest combined learning-outcome result identifies the clearest area for follow-up.' : 'أضعف نتيجة ناتج تعليمي مجمّع تحدد أوضح مجال للمتابعة.'}</p></article>
          <article><span>{language === 'en' ? 'Written feedback' : 'التعليقات المكتوبة'}</span><strong>{data.metadata.writtenCommentCount}</strong><p>{language === 'en' ? 'anonymous comments, most often requesting more practical application and longer practice time.' : 'تعليقاً مجهلاً، وغالباً ما تطلب مزيداً من التطبيق العملي ووقت تدريب أطول.'}</p></article>
        </div>
      </section>

      <section className="evaluation-section">
        <div className="evaluation-section-heading">
          <span className="eyebrow">{language === 'en' ? 'Respondent profile' : 'ملف المشاركين'}</span>
          <h2>{language === 'en' ? 'Who participated' : 'من شارك في التقييم'}</h2>
        </div>
        <div className="evaluation-profile-grid">
          <article><h3>{language === 'en' ? 'Government level' : 'المستوى الحكومي'}</h3><ProfileRing items={data.profile.sector} language={language} /></article>
          <article><h3>{language === 'en' ? 'Gender' : 'النوع الاجتماعي'}</h3><ProfileRing items={data.profile.gender} language={language} /></article>
          <article><h3>{language === 'en' ? 'Completion time' : 'زمن الإجابة'}</h3><div className="evaluation-duration"><div><strong>{data.profile.surveyDurationMinutes.median}</strong><span>{language === 'en' ? 'median minutes' : 'دقيقة، متوسط زمني'}</span></div><div><strong>{data.profile.surveyDurationMinutes.maximum}</strong><span>{language === 'en' ? 'maximum minutes' : 'أقصى زمن'}</span></div></div></article>
        </div>
      </section>

      <section className="evaluation-section">
        <div className="evaluation-section-heading">
          <span className="eyebrow">{language === 'en' ? 'Self-assessed proficiency' : 'التقييم الذاتي للكفاءة'}</span>
          <h2>{language === 'en' ? 'Post-training knowledge and skills' : 'المعرفة والمهارات بعد التدريب'}</h2>
        </div>
        <div className="evaluation-likert-list">
          {data.proficiency.map(item => <LikertStack key={item.key} measure={item} language={language} />)}
        </div>
      </section>

      <section className="evaluation-section">
        <div className="evaluation-section-heading">
          <span className="eyebrow">{language === 'en' ? 'Learning outcomes' : 'نواتج التعلم'}</span>
          <h2>{language === 'en' ? 'Combined response measures' : 'مقاييس الاستجابة المدمجة'}</h2>
        </div>
        <div className="evaluation-likert-list">
          {data.learningOutcomes.map(item => <LikertStack key={item.key} measure={item} language={language} />)}
        </div>
      </section>

      <section className="evaluation-section evaluation-two-column">
        <div>
          <div className="evaluation-section-heading">
            <span className="eyebrow">{language === 'en' ? 'Overall experience' : 'التجربة العامة'}</span>
            <h2>{language === 'en' ? 'Training usefulness' : 'مستوى فائدة التدريب'}</h2>
          </div>
          <div className="evaluation-likert-list compact">
            {data.overallExperience.map(item => <LikertStack key={item.key} measure={item} language={language} />)}
          </div>
        </div>
        <div>
          <div className="evaluation-section-heading">
            <span className="eyebrow">{language === 'en' ? 'Facilitation' : 'الفاعلية والتيسير'}</span>
            <h2>{language === 'en' ? 'Delivery quality' : 'جودة تقديم التدريب'}</h2>
          </div>
          <div className="evaluation-likert-list compact">
            {data.facilitation.map(item => <LikertStack key={item.key} measure={item} language={language} />)}
          </div>
        </div>
      </section>

      <section className="evaluation-section">
        <div className="evaluation-section-heading">
          <span className="eyebrow">{language === 'en' ? 'Interpretation' : 'قراءة النتائج'}</span>
          <h2>{language === 'en' ? 'Key findings' : 'أهم النتائج'}</h2>
        </div>
        <div className="evaluation-insights">
          <article><strong>{useful?.positivePercent ?? 0}%</strong><p>{language === 'en' ? 'rated the overall training useful.' : 'اعتبروا التدريب مفيداً بصورة عامة.'}</p></article>
          <article><strong>{recommend?.positivePercent ?? 0}%</strong><p>{language === 'en' ? 'would recommend the course to a colleague.' : 'يوصون بالدورة لزميل.'}</p></article>
          <article><strong>{data.proficiency[0]?.positivePercent ?? 0}%</strong><p>{language === 'en' ? 'rated the first post-training proficiency measure high or medium.' : 'قيّموا مستوى الكفاءة الأول بعد التدريب مرتفعاً أو متوسطاً.'}</p></article>
          <article><strong>{lowestOutcome?.positivePercent ?? 0}%</strong><p>{language === 'en' ? 'Lowest combined positive learning outcome.' : 'أضعف ناتج تعليمي مدمجاً من حيث النتيجة الإيجابية.'}</p></article>
        </div>
      </section>

      <section className="evaluation-section">
        <div className="evaluation-section-heading">
          <span className="eyebrow">{language === 'en' ? 'Written feedback' : 'التعليقات المكتوبة'}</span>
          <h2>{language === 'en' ? 'Recurring themes' : 'الموضوعات المتكررة'}</h2>
          <p>{language === 'en' ? 'Indicative grouping of 19 anonymous comments. A comment may belong to more than one theme.' : 'تصنيف إرشادي لـ19 تعليقاً مجهلاً. قد ينتمي التعليق إلى أكثر من موضوع.'}</p>
        </div>
        <div className="evaluation-theme-grid">
          {data.writtenFeedback.themes.map(theme => <article key={theme.key}>
            <div><strong>{theme.count}</strong><span>{theme.label[language]}</span></div>
            <div className="evaluation-theme-track"><i style={{ width: theme.percentOfComments + '%' }} /></div>
            <small>{theme.percentOfComments}% {language === 'en' ? 'of comments' : 'من التعليقات'}</small>
          </article>)}
        </div>
      </section>

      <section className="evaluation-section">
        <div className="evaluation-section-heading">
          <span className="eyebrow">{language === 'en' ? 'Follow-up implications' : 'تداعيات للمتابعة'}</span>
          <h2>{language === 'en' ? 'Priority actions indicated by written feedback' : 'الإجراءات ذات الأولوية المستخلصة من التعليقات المكتوبة'}</h2>
          <p>{language === 'en' ? 'The themes below are interpreted from 19 written comments; counts indicate inclusive theme membership, not a representative-vote percentage.' : 'تستند الموضوعات أدناه إلى تصنيف 19 تعليقاً مكتوباً؛ وتشير الأعداد إلى عدد التعليقات التي تنتمي للموضوع، ولا تمثل تصويتاً نسبياً تمثيلياً.'}</p>
        </div>
        <div className="evaluation-implication-grid">
          <article><strong>01</strong><div><h3>{language === 'en' ? 'Increase hands-on time' : 'زيادة التطبيق العملي'}</h3><p>{language === 'en' ? 'The strongest written theme asks for more data-entry practice and applying each tool before using the tools together.' : 'الموضوع المكتوب الأقوى يطلب مزيداً من التدريبات على إدخال البيانات والتطبيق المستقل لكل أداة قبل دمجها.'}</p></div></article>
          <article><strong>02</strong><div><h3>{language === 'en' ? 'Plan state-level follow-up' : 'التخطيط للمتابعة على مستوى الولايات'}</h3><p>{language === 'en' ? 'Respondents repeatedly request replication across states, technical support and the use of state-specific information.' : 'يطلب المشاركون تكراراً تعميم التجربة على الولايات ودعمها فنياً باستخدام معلومات خاصة بالولاية.'}</p></div></article>
          <article><strong>03</strong><div><h3>{language === 'en' ? 'Support continuity' : 'دعم الاستمرارية'}</h3><p>{language === 'en' ? 'Several comments recommend retaining the same cohort for follow-up training and institution-building.' : 'تقترح عدة تعليقات الاستمرار مع نفس المجموعة في تدريب متابعة لبناء القدرة المؤسسية.'}</p></div></article>
          <article><strong>04</strong><div><h3>{language === 'en' ? 'Set an institutional roadmap' : 'وضع خارطة طريق مؤسسية'}</h3><p>{language === 'en' ? 'Comments connect practical learning with decisions, system ownership and escalation of recommendations to senior authorities.' : 'تربط التعليقات التعلم العملي بعملية اتخاذ القرار وملكية النظام ورفع التوصيات للجهات العليا.'}</p></div></article>
        </div>
      </section>

      {data.methodology && <div className="evaluation-methodology"><span>{language === 'en' ? 'Chart method' : 'منهجية الرسم'}</span><p>{data.methodology[language]}</p></div>}
      <div className="evaluation-source-note">
        <span>{language === 'en' ? 'Source' : 'المصدر'}</span>
        <strong>{data.metadata.sourceFile}</strong>
        <p>{data.metadata.anonymityNote[language]}</p>
      </div>
    </div>
  </section>
}
