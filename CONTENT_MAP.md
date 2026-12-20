# LRIP-DSS Training Content Map

## Verified sources

1. `LRIP-DSS ToT on GR-DSS and GRB_ConceptNote.docx`
2. `ToT_Course_Module_09122026.docx`
3. `ToT_Course_Module_09122026_AR.docx`
4. `UNDP EQUANOMICS Pitch Sudan October 2026.pptx`
5. `UNDP-UNOSAT_LRIP-DSS.pptx`
6. Live Kassala pilot landing page: https://unosat-rm.cern.ch/apps/SDN/Kassala/
7. UNDP Design System: https://design.undp.org/

## Workshop frame

- Title: Training of Trainers on the Gender-Responsive, Risk-Informed Decision Support System (GR-DSS) and Gender-Responsive Budgeting (GRB).
- Dates in the concept note: 22-24 December 2026, Khartoum, Sudan.
- Format: three half-day sessions, approximately 12 live hours plus self-study, about 70% practical.
- Audience: nominated government officials, technical staff, statisticians, locality institutions, and UNDP project staff with basic digital literacy. Prior GIS experience is useful but not required.
- Course objective: use the Kassala Area-Based Planning Platform to retrieve community evidence, identify service and risk hotspots, compare MCDA scenarios, and support gender-responsive planning and budgeting.
- Delivery sequence: screen evidence, diagnose gaps, design a response.

## Learning journey

The LRIP-DSS track is reproduced from `ToT_Course_Module_09122026.docx` and `ToT_Course_Module_09122026_AR.docx`. The platform preserves the full source sequence and wording in 49 visible lessons: 54 extracted bilingual source headings, excluding five heading-only nodes, with paragraphs, lists, tables, 36 embedded figures, exercises and key takeaways retained in order. Formatting does not replace or condense the material.

### PRE. Course Foundations

**Source sections:** Background Information, Course Goal, and How to Use the Booklet.

**DSS context:** The exact source frames the LRIP-DSS/GR-DSS initiative, Eastern Sudan context, participant skills, practical tools and post-training use of the manual.

### 0. Introduction: GIS and the Kassala Pilot Platform

**GIS foundations:** What Is a Geographic Information System?, From Spatial Data to Map Layers, How to Read Any DSS Map, Beginner Walk-through: Find a Possible Service Gap, and The Role of GIS in Area-Based Development. These bilingual beginner slides combine plain-language explanations, a map-reading quiz and guided live-DSS exercise with the “Role of GIS in ABD” and Assess / Design / Implement material from `UNDP-UNOSAT_LRIP-DSS.pptx` and the verified geospatial glossary.

**Source sections:** Overview, Layout of the Landing Page, The Four Applications & the Story Map, How the Applications Work Together, Reading the Data Responsibly, Landing Page: YOUR TURN, and Key Takeaways.

**DSS link:** https://unosat-rm.cern.ch/apps/SDN/Kassala/

### 1. Working with Community Baseline Information System

**Source sections:** Introduction, Getting Started: Sign In, Understanding the Interface, Working with Map Layers, Searching for a Community, Viewing a Community Profile, Exporting and Printing a Community Profile, YOUR TURN: Practice Exercise, and Key Takeaways.

**DSS link:** https://unosat-rm.cern.ch/apps/SDN/Community-Profile

### 2. Spatial Area Targeting Tool

**Source sections:** Introduction, Getting Started: Logging In, Understanding the Interface, Health Sector, Education Sector, Water and Sanitation: YOUR TURN, Service Gap Hotspot Tab, and Key Takeaways.

**DSS link:** https://unosat-rm.cern.ch/apps/SDN/GIS-Planning

### 3. Working with Hazard and Risk Tool

**Source sections:** Introduction, Getting Started, Understanding the Interface, Hazard, Vulnerability and Risk, Choosing a Hazard, Choosing a Vulnerability Indicator, Reading the Bivariate Map, two worked examples, YOUR TURN, responsible use and Key Takeaways.

**DSS link:** https://unosat-rm.cern.ch/apps/SDN/Hazard-Risk/

### 4. Working with Multiple Criteria Decision Analysis Tool

**Source sections:** Introduction, Getting Started, How Multiple Criteria Analysis Works, The Four Steps of a Model, Worked Example, Testing Alternatives, From Suitable Zones to Decisions, YOUR TURN, Common Issues and Key Takeaways.

**DSS link:** https://unosat-rm.cern.ch/apps/SDN/MCDA/

## Workshop Track 2: EQUANOMICS and Gender-Responsive Budgeting

**Purpose:** Provide a separate bilingual public-finance and GRB learning track alongside the LRIP-DSS module.

**Verified source:** `UNDP EQUANOMICS Pitch Sudan October 2026.pptx`.

**Structure:** The platform follows all 51 source slides in their original order across the deck's five parts. Each slide presents aligned English and Arabic summary points so both languages cover the same concepts and have the same displayed structure. The original Arabic extraction remains in `src/grbArabicSlides.ts` for source traceability. Five additional bilingual sections use `حالة_تدريبية_موازنة_النوع_الاجتماعي_السودان.docx` for the Day 3 applied case.

The sequence covers public-policy and development context; fiscal policy and taxation; budget fundamentals, planning and the budget cycle; gender-responsive public budgeting; preparation steps, LRIP-DSS integration and the agriculture/health group exercise.

**Group exercise safeguard:** The source deck requires participants to provide the actual 2026 agriculture and health sector budgets. Slides 42 and 51 retain that requirement without inventing budget figures. Missing tables remain an unresolved data requirement until workshop organizers provide the source documents.

## Capstone group exercise

Use outputs from the full analytical sequence to discuss an area-targeting and gender-responsive budget proposal. Participants should show:

1. The community evidence used.
2. The identified service gap.
3. The hazard/vulnerability overlap.
4. The MCDA scenario and weights.
5. Gender and inclusion implications.
6. Verification still required before a formal decision.

The concept note includes the exercise in the three-day agenda but does not define a detailed rubric. The platform must therefore provide an evidence-structuring canvas and label the rubric as an editorial gap rather than inventing scores.

## Content safeguards

- Preserve all source caveats about modeled demographics, inconsistent households, missing coordinates, unknown survey date, facility matching, and map boundaries.
- Treat gender indicators as context, not a full gender-inequality or protection assessment.
- Treat bivariate maps as relative patterns, not exact risk levels.
- MCDA supports, but does not replace, site visits, consultation, legal verification, and responsible approval.
- Confirm live labels, configured thresholds, class breaks, legend colors, layer definitions, sources, periods, and exclusions before delivery; the manuals identify these as trainer checks.
- The live landing page uses `unosat-rm.cern.ch` and explicitly opens applications in new tabs. The training website should try an embedded live workspace but always provide a reliable new-tab fallback because framing permissions are server-controlled.
- Credentials from the English manual are training-demo credentials. They should be shown only inside the relevant exercise and must not be represented as public unrestricted access.

## Missing or editorially unresolved information

- The attached GRB training case is explicitly hypothetical; its figures must not be presented as official Sudan budget evidence and should be adapted using verified workshop data.
- The group-exercise rubric and grading method are not defined; the platform uses an evidence and explanation checklist rather than invented scores.
- Exact MCDA and hotspot layer definitions, class scales, exclusions, and some legends require live-tool confirmation.
- The Arabic and English content has equivalent module structure, but UI labels must be checked against each live application's Arabic language state before delivery.
- Screenshot files embedded in the source manuals should be extracted or replaced with verified captures before trainer publication.
