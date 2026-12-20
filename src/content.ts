import { grbModule } from './grbSlidesModule'
import { lripSourceModules } from './lripSourceContent'
import type { TotBlock } from './totCourseContent'

export type Language = 'en' | 'ar'
export type Mode = 'participant' | 'trainer'

export type Section = {
  id: string
  eyebrow: Record<Language, string>
  title: Record<Language, string>
  body: Record<Language, string[]>
  blocks?: TotBlock[]
  points?: Record<Language, string[]>
  matrix?: {
    columns: Record<Language, string[]>
    rows: Record<Language, string[][]>
  }
  steps?: Record<Language, string[]>
  note?: Record<Language, string>
  visual?: {
    file: string
    files?: Partial<Record<Language, string>>
    sourceSlide?: boolean
    alt: Record<Language, string>
    caption: Record<Language, string>
  }
  quiz?: {
    question: Record<Language, string>
    options: Record<Language, string[]>
    correct: number
    feedback: Record<Language, string>
  }
  dss?: 'landing' | 'community' | 'targeting' | 'risk' | 'mcda'
}

export type CourseModule = {
  id: string
  number: string
  title: Record<Language, string>
  shortTitle: Record<Language, string>
  description: Record<Language, string>
  outcomes: Record<Language, string[]>
  minutes: number
  required: Record<Language, string>
  source: Record<Language, string>
  sections: Section[]
}

export const dssLinks = {
  landing: 'https://unosat-rm.cern.ch/apps/SDN/Kassala/',
  community: 'https://unosat-rm.cern.ch/apps/SDN/Community-Profile',
  targeting: 'https://unosat-rm.cern.ch/apps/SDN/GIS-Planning',
  risk: 'https://unosat-rm.cern.ch/apps/SDN/Hazard-Risk/',
  mcda: 'https://unosat-rm.cern.ch/apps/SDN/MCDA/',
} as const

const en = (value: string) => ({ en: value, ar: value })

export const modules: CourseModule[] = [...lripSourceModules, grbModule]

export const ui = {
  en: {
    brand: 'LRIP-DSS Learning Platform', brandSub: 'Kassala Training of Trainers', home: 'Home', modules: 'Modules', about: 'Course', dss: 'Open DSS', learn: 'Participant mode', trainer: 'Trainer mode', start: 'Start learning', openDss: 'Open DSS application', search: 'Search training', language: 'Language', progress: 'Course progress', completed: 'completed', mins: 'min', required: 'Required knowledge', source: 'Content source', outcomes: 'Learning outcomes', module: 'Module', section: 'Section', next: 'Next section', previous: 'Previous', markComplete: 'Mark section complete', completedSection: 'Section completed', continue: 'Continue to next module', keyPoints: 'Key points', exercise: 'Guided exercise', trainerNote: 'Trainer note', showNotes: 'Show trainer notes', hideNotes: 'Hide trainer notes', present: 'Full screen', exit: 'Exit trainer mode', openWorkspace: 'Try embedded workspace', newTab: 'Open in new tab', workspaceTitle: 'Live DSS workspace', workspaceHelp: 'If the DSS does not appear, its server may block embedded views. Your learning position is preserved; use the new-tab action instead.', sourceCaveat: 'Live interface labels and layer definitions should be confirmed before delivery.', check: 'Check answer', correct: 'Correct', review: 'Review the explanation and try again.', coursePath: 'Your learning path', workshop: '3 days · 12 live hours · practical ToT', heroKicker: 'Interactive Training of Trainers', heroTitle: 'Move from spatial evidence to informed action.', heroText: 'A bilingual, hands-on workshop environment for understanding communities, locating service gaps, reading overlapping risks, and comparing priorities.', searchPlaceholder: 'Search modules, exercises and concepts…', allModules: 'Explore the workshop modules', capstone: 'Final group exercise', capstoneText: 'Connect community evidence, service access, risk and MCDA into a traceable area-targeting proposal.', noResults: 'No matching training content.', close: 'Close', credentials: 'Credential required', open: 'Open application', print: 'Print page', reset: 'Reset progress', resetConfirm: 'Reset all local progress?', verified: 'Source-grounded content', footer: 'UNDP Sudan · UNITAR-UNOSAT · LRIP-DSS Kassala pilot', modeLabel: 'Learning mode', jump: 'Jump to content', dssLink: 'Live DSS link', external: 'Opens in a new tab', embedNotice: 'Embedded view may be unavailable', trainerShortcut: 'Use ← and → to move. Press Esc to leave full screen.',
  },
  ar: {
    brand: 'منصة تعلّم LRIP-DSS', brandSub: 'تدريب المدربين في كسلا', home: 'الرئيسية', modules: 'الوحدات', about: 'عن الدورة', dss: 'افتح نظام دعم القرار', learn: 'وضع المشارك', trainer: 'وضع المدرب', start: 'ابدأ التعلّم', openDss: 'افتح تطبيق نظام دعم القرار', search: 'ابحث في التدريب', language: 'اللغة', progress: 'تقدّم الدورة', completed: 'مكتمل', mins: 'دقيقة', required: 'المتطلبات السابقة', source: 'مصدر المحتوى', outcomes: 'نواتج التعلّم', module: 'الوحدة', section: 'القسم', next: 'القسم التالي', previous: 'السابق', markComplete: 'وضع علامة اكتمال القسم', completedSection: 'اكتمل القسم', continue: 'انتقل إلى الوحدة التالية', keyPoints: 'النقاط الرئيسية', exercise: 'تمرين موجه', trainerNote: 'ملاحظة للمدرب', showNotes: 'إظهار ملاحظات المدرب', hideNotes: 'إخفاء ملاحظات المدرب', present: 'ملء الشاشة', exit: 'الخروج من وضع المدرب', openWorkspace: 'جرّب مساحة العمل المضمّنة', newTab: 'افتح في تبويب جديد', workspaceTitle: 'مساحة العمل الحية لنظام دعم القرار', workspaceHelp: 'إذا لم يظهر النظام، فقد يمنع الخادم عرضه داخل الصفحة. يبقى موضعك في التدريب محفوظاً؛ استخدم خيار فتحه في تبويب جديد.', sourceCaveat: 'يجب تأكيد تسميات الواجهة الحية وتعريفات الطبقات قبل تقديم التدريب.', check: 'تحقق من الإجابة', correct: 'صحيح', review: 'راجع الشرح وحاول مرة أخرى.', coursePath: 'مسار التعلّم', workshop: '3 أيام · 12 ساعة تدريبية · تدريب عملي للمدربين', heroKicker: 'تدريب تفاعلي للمدربين', heroTitle: 'من الأدلة المكانية إلى عمل مدروس.', heroText: 'بيئة ورشة ثنائية اللغة وعملية لفهم المجتمعات وتحديد فجوات الخدمات وقراءة تداخل المخاطر ومقارنة الأولويات.', searchPlaceholder: 'ابحث في الوحدات والتمارين والمفاهيم…', allModules: 'استكشف وحدات الورشة', capstone: 'التمرين الجماعي الختامي', capstoneText: 'اربط أدلة المجتمع والوصول إلى الخدمات والمخاطر وتحليل القرار في مقترح استهداف مكاني قابل للتتبع.', noResults: 'لا توجد محتويات مطابقة.', close: 'إغلاق', credentials: 'يتطلب بيانات دخول', open: 'افتح التطبيق', print: 'اطبع الصفحة', reset: 'إعادة تعيين التقدّم', resetConfirm: 'هل تريد إعادة تعيين كل التقدّم المحفوظ محلياً؟', verified: 'محتوى مستند إلى المصادر', footer: 'برنامج الأمم المتحدة الإنمائي · يونيتار/يونوسات · تجربة LRIP-DSS في كسلا', modeLabel: 'وضع التعلّم', jump: 'انتقل إلى المحتوى', dssLink: 'رابط نظام دعم القرار الحي', external: 'يفتح في تبويب جديد', embedNotice: 'قد لا يتاح العرض المضمّن', trainerShortcut: 'استخدم السهم الأيسر للانتقال إلى التالي والسهم الأيمن للعودة. اضغط Esc للخروج من ملء الشاشة.',
  },
} as const
