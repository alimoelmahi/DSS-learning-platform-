import json
import re
from datetime import datetime
from pathlib import Path

import pandas as pd

ROOT = Path(__file__).resolve().parents[1]
WORKBOOK = ROOT / "UNDP - Training Evaluation - GR-DSS and GRB, 22-24 December 2026, Khartoum, Sudan(1-36).xlsx"
OUTPUT = ROOT / "public" / "training-evaluation.json"

ARABIC_DIGITS = str.maketrans("٠١٢٣٤٥٦٧٨٩", "0123456789")


def scale_1_to_5(value):
    if pd.isna(value):
        return None
    text = str(value).strip().translate(ARABIC_DIGITS)
    match = re.search(r"([1-5])", text)
    return int(match.group(1)) if match else None


def distribution(values):
    result = {}
    for score in range(1, 6):
        count = sum(1 for value in values if value == score)
        result[str(score)] = {
            "count": count,
            "percent": round(count / len(values) * 100, 1) if values else 0,
        }
    return result


def mean(values):
    valid = [value for value in values if value is not None]
    return round(sum(valid) / len(valid), 2) if valid else None


def pair_distribution(frame, first_index, second_index):
    first = frame.iloc[:, first_index].map(scale_1_to_5).dropna().tolist()
    second = frame.iloc[:, second_index].map(scale_1_to_5).dropna().tolist()
    values = first + second
    counts = distribution(values)
    positive_count = counts["5"]["count"] + counts["4"]["count"]
    return {
        "distribution": counts,
        "mean": mean(values),
        "positiveCount": positive_count,
        "positivePercent": round(positive_count / len(values) * 100, 1),
        "respondentEquivalent": len(values),
    }


def column_distribution(frame, index):
    values = frame.iloc[:, index].map(scale_1_to_5).dropna().tolist()
    counts = distribution(values)
    positive_count = counts["5"]["count"] + counts["4"]["count"]
    return {
        "distribution": counts,
        "mean": mean(values),
        "positiveCount": positive_count,
        "positivePercent": round(positive_count / len(values) * 100, 1),
        "respondentCount": len(values),
    }


frame = pd.read_excel(WORKBOOK)
comments = frame.iloc[:, -1].dropna().astype(str).str.strip()
comments = [comment for comment in comments if comment]

sector_counts = frame.iloc[:, 6].value_counts(dropna=True)
gender_counts = frame.iloc[:, 7].value_counts(dropna=True)

start_times = pd.to_datetime(frame.iloc[:, 1])
completion_times = pd.to_datetime(frame.iloc[:, 2])
durations = (completion_times - start_times).dt.total_seconds() / 60

# Thematic grouping is manual and inclusive: a comment may belong to more than one theme.
theme_members = {
    "practical_hands_on": [5, 7, 8, 10, 11, 13, 14, 15, 18, 19],
    "extended_training_time": [2, 7, 14, 19],
    "continuity_and_followup": [2, 6, 9],
    "state_wide_scaling": [8, 12, 15, 17, 18],
    "system_data_entry_support": [5, 11, 13],
    "integrated_tool_workflow": [8, 10, 17],
    "institutional_adoption": [1, 6, 12, 16, 17],
    "peer_learning_and_exchange": [8, 18],
    "logistics_venue": [17],
    "agenda_and_timing": [17, 14],
    "positive_appreciation": [3, 4, 16, 18],
}

theme_labels = {
    "practical_hands_on": {"en": "Hands-on application and data entry", "ar": "التطبيق العملي وإدخال البيانات"},
    "extended_training_time": {"en": "Longer training and practice time", "ar": "إطالة مدة التدريب ووقت التطبيق"},
    "continuity_and_followup": {"en": "Continuity and follow-up training", "ar": "استمرارية التدريب والمتابعة"},
    "state_wide_scaling": {"en": "State-wide scaling and replication", "ar": "التعميم والتطبيق على مستوى الولايات"},
    "system_data_entry_support": {"en": "Dedicated data-entry support", "ar": "دعم وتدريب متخصص لإدخال البيانات"},
    "integrated_tool_workflow": {"en": "Integrated end-to-end tool use", "ar": "الاستخدام المتكامل للأدوات من البداية للنهاية"},
    "institutional_adoption": {"en": "Institutional adoption and escalation", "ar": "اعتماد مؤسسي ورفع التوصيات للجهات العليا"},
    "peer_learning_and_exchange": {"en": "Peer learning and cross-state exchange", "ar": "التعلم بين النظراء والتبادل بين القطارات والولايات"},
    "logistics_venue": {"en": "Venue and meeting logistics", "ar": "موقع القاعة والخدمات اللوجستية"},
    "agenda_and_timing": {"en": "Agenda sequencing and time management", "ar": "تسلسل البرنامج وإدارة الوقت"},
    "positive_appreciation": {"en": "Positive appreciation and relevance", "ar": "تقدير إيجابي وأهمية الموضوعات"},
}

themes = []
for key, indexes in theme_members.items():
    count = len(indexes)
    themes.append({
        "key": key,
        "label": theme_labels[key],
        "count": count,
        "percentOfComments": round(count / len(comments) * 100, 1),
    })
themes.sort(key=lambda item: item["count"], reverse=True)

result = {
    "metadata": {
        "title": {"en": "Post-training evaluation", "ar": "تقييم ما بعد التدريب"},
        "subtitle": {"en": "GR-DSS and GRB · 22–24 December 2026 · Khartoum, Sudan", "ar": "نظام دعم القرار القائم على المخاطر والموازنة المراعية للنوع الاجتماعي · 22–24 ديسمبر 2026 · الخرطوم، السودان"},
        "sourceFile": WORKBOOK.name,
        "responseCount": len(frame),
        "writtenCommentCount": len(comments),
        "analysisDate": datetime.now().strftime("%Y-%m-%d"),
        "anonymityNote": {
            "en": "The source workbook contains no participant names; the email field is anonymous.",
            "ar": "لا يتضمن ملف المصدر أسماء للمشاركين؛ وحقل البريد الإلكتروني مجهول الهوية.",
        },
    },
    "profile": {
        "sector": [
            {"label": {"en": "Central / national government", "ar": "الحكومة المركزية/الوطنية"}, "count": int(sector_counts.get("الحكومة المركزية/الوطنية", 0)), "percent": round(sector_counts.get("الحكومة المركزية/الوطنية", 0) / len(frame) * 100, 1)},
            {"label": {"en": "State / locality government", "ar": "حكومة الولاية/المقاطعة"}, "count": int(sector_counts.get("حكومة الولاية/المقاطعة", 0)), "percent": round(sector_counts.get("حكومة الولاية/المقاطعة", 0) / len(frame) * 100, 1)},
        ],
        "gender": [
            {"label": {"en": "Male", "ar": "ذكر"}, "count": int(gender_counts.get("ذكر", 0)), "percent": round(gender_counts.get("ذكر", 0) / len(frame) * 100, 1)},
            {"label": {"en": "Female", "ar": "أنثى"}, "count": int(gender_counts.get("أنثى", 0)), "percent": round(gender_counts.get("أنثى", 0) / len(frame) * 100, 1)},
        ],
        "surveyDurationMinutes": {
            "median": round(durations.median(), 1),
            "mean": round(durations.mean(), 1),
            "minimum": round(durations.min(), 1),
            "maximum": round(durations.max(), 1),
        },
    },
    "proficiency": [
        {"key": "p1", "label": {"en": "Post-training proficiency 1", "ar": "مستوى المعرفة أو المهارة أو الكفاءة 1"}, **column_distribution(frame, 8)},
        {"key": "p2", "label": {"en": "Post-training proficiency 2", "ar": "مستوى المعرفة أو المهارة أو الكفاءة 2"}, **column_distribution(frame, 9)},
        {"key": "p3", "label": {"en": "Post-training proficiency 3", "ar": "مستوى المعرفة أو المهارة أو الكفاءة 3"}, **column_distribution(frame, 10)},
        {"key": "p4", "label": {"en": "Post-training proficiency 4", "ar": "مستوى المعرفة أو المهارة أو الكفاءة 4"}, **column_distribution(frame, 11)},
    ],
    "methodology": {
        "en": "Scale items use scores 1–5. Positive is 4–5, neutral is 3, and negative is 1–2. Duplicate learning-outcome items are combined as 72 response-equivalents from 36 respondents.",
        "ar": "تستخدم مقاييس الدرجات من ١ إلى ٥. والإيجابي هو ٤–٥، والمحايد ٣، والسلبي ١–٢. وتم دمج عناصر نواتج التعلم المكررة لتصبح ٧٢ مشاهدة من ٣٦ مشاركاً.",
    },
    "learningOutcomes": [
        {"key": "lripPurpose", "label": {"en": "Explain LRIP-DSS purpose and area-based/risk-informed planning", "ar": "شرح غرض LRIP-DSS والتخطيط القائم على المناطق والمستنير بالمخاطر"}, **pair_distribution(frame, 12, 16)},
        {"key": "communityProfiles", "label": {"en": "Retrieve, interpret and export community-profile evidence", "ar": "استرجاع وتفسير وتصدير أدلة وملفات المجتمع"}, **pair_distribution(frame, 13, 17)},
        {"key": "gapsRisk", "label": {"en": "Identify deprivation, service gaps and risk overlap", "ar": "تحديد الحرمان وفجوات الخدمات وتداخل المخاطر"}, **pair_distribution(frame, 14, 18)},
        {"key": "mcdaGrb", "label": {"en": "Build and compare priorities using MCDA and gender-responsive budgeting", "ar": "بناء ومقارنة الأولويات باستخدام MCDA والموازنة المراعية للنوع الاجتماعي"}, **pair_distribution(frame, 15, 19)},
    ],
    "overallExperience": [
        {"key": "newInformation", "label": {"en": "Gained new information", "ar": "اكتساب معلومات جديدة"}, **column_distribution(frame, 20)},
        {"key": "jobRelevance", "label": {"en": "Content relevant to my role", "ar": "ارتباط المحتوى بالوظيفة"}, **column_distribution(frame, 21)},
        {"key": "useInformation", "label": {"en": "Likely to use the information", "ar": "الاحتمال باستخدام المعلومات"}, **column_distribution(frame, 22)},
        {"key": "methodUseful", "label": {"en": "Methodology useful for learning objectives", "ar": "منهجية الفعالية مفيدة لأهداف التعلم"}, **column_distribution(frame, 23)},
        {"key": "overallUseful", "label": {"en": "Overall training was useful", "ar": "بشكل عام كان التدريب مفيداً"}, **column_distribution(frame, 24)},
        {"key": "recommend", "label": {"en": "Would recommend the course", "ar": "التوصية بالدورة لزميل"}, **column_distribution(frame, 25)},
    ],
    "facilitation": [
        {"key": "presentation", "label": {"en": "Presentation of information", "ar": "عرض المعلومات"}, **column_distribution(frame, 26)},
        {"key": "questions", "label": {"en": "Responses to participant questions", "ar": "الرد على أسئلة المشاركين"}, **column_distribution(frame, 27)},
        {"key": "participation", "label": {"en": "Motivation and participant participation", "ar": "تحفيز مشاركة المشاركين"}, **column_distribution(frame, 28)},
    ],
    "writtenFeedback": {
        "themes": themes,
        "comments": [{"index": index + 1, "text": text} for index, text in enumerate(comments)],
    },
}

OUTPUT.parent.mkdir(parents=True, exist_ok=True)
OUTPUT.write_text(json.dumps(result, ensure_ascii=False, indent=2), encoding="utf-8")
print(json.dumps({"output": str(OUTPUT.relative_to(ROOT)), "responses": len(frame), "comments": len(comments)}, ensure_ascii=False))
