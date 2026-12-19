
## /government-exams/css

Source: `frontend/src/data/cssGuide.js` (page, FAQ JSON-LD and PDF download all come from this file).
Verify each statement against the latest FPSC CSS advertisement / CSS Competitive Examination Rules on https://www.fpsc.gov.pk.
After editing `cssGuide.js`, regenerate `frontend/public/downloads/css-exam-in-pakistan-guide.pdf` so the download matches the page.

- [ ] CSS is conducted by FPSC (Federal Public Service Commission), Islamabad.
- [ ] Successful candidates usually begin as **BS-17** officers.
- [ ] Occupational groups named as examples: Pakistan Administrative Service, Police Service of Pakistan, Foreign Service of Pakistan (names are current).
- [ ] An **MCQ-Based Preliminary Test (MPT)** is held before the written exam, and only MPT-qualified candidates can sit the written exam (still true for the next cycle?).
- [ ] After the MPT there are four stages: written exam → medical examination → psychological assessment → interview (viva voce), in that order.
- [ ] Allocation to service groups is based on overall merit and the candidate's stated preferences.
- [ ] Compulsory subjects list (kept from the previous page version): English Essay; English (Precis and Composition); General Science and Ability; Current Affairs; Pakistan Affairs; Islamic Studies or Comparative Religion.
- [ ] Optional subjects are chosen from groups listed by FPSC, with limits on how many can be taken per group.
- [ ] Eligibility (general wording only): Pakistani citizen, bachelor's degree from a recognised university, within FPSC's age limit, limited number of attempts, age relaxation for some categories.
- [ ] Comparative Religion is an alternative to Islamic Studies (for eligible candidates).
- [ ] PMS is conducted by provincial public service commissions (PPSC, KPPSC, etc.) for provincial posts.
- [ ] FAQ: "CSS is considered one of the toughest exams in Pakistan" (an opinion, but keep the wording reasonable).
- [ ] FAQ: FPSC publishes the advertisement, takes applications, holds the screening test and written exam, and runs the psychological assessment and interview.
- [ ] Linked blog post `/blog/css-mpt-2027-date-format-preparation-guide` says MPT 2027 was held on 10 Oct 2026. That date has now passed, so update the blog when the CSS 2028 MPT notice is out.
- [ ] Article `datePublished` set to 2026-08-20 (date the page was first committed to git); change it if the real publish date is different.
- [ ] Removed from the old FAQ (unverified): "age limit typically between 21 and 30 years" and "second-division Bachelor's degree". The same claim still appears in `GovernmentExamsPillar.jsx` (CSS card eligibility), so verify it there or soften it.

## /mcqs/fpsc

Source: `frontend/src/data/fpscMcqsPage.js` (visible content and FAQ JSON-LD). Route: `frontend/src/app/(site)/mcqs/fpsc/page.jsx`.

- [ ] Most general FPSC recruitment tests draw on: general knowledge, Pakistan Studies, Islamic Studies, current affairs, English, everyday science, and computer basics for IT-related posts.
- [ ] Many FPSC posts have a job-specific subject part (e.g. accounts, law, engineering).
- [ ] Subjects, number of questions and marks are set per post in each FPSC advertisement (page gives no numbers).
- [ ] FAQ: all MCQs, subject banks and sample questions on the page are free to use.
- [ ] FAQ / disclaimer: these are practice MCQs from the PakLearners bank, not official or leaked FPSC questions.
- [ ] Sample MCQs: 10 real items copied from the DB (`/api/mcqs/all`, approved, pulled 10 Dec 2026). MongoDB `_id`s are in the data file. I checked the answers myself (Singapore → Malaysia, Red Sea → Arabia and Africa, Amnesty HQ → London, KP old name → NWFP, Quaid-e-Azam Solar Park → Bahawalpur, Nili-Ravi → Buffalo, Badr → 2 AH, 2nd Islamic month → Safar, ozone → ultraviolet, photoreceptors → retina). Please re-check them.
- [ ] Sample MCQ wording is the DB's own text (only whitespace normalised). It has minor grammar issues ("Red sea is between?", "Situated in which City?"). Fix the wording in the DB if you want, then update the data file.
- [ ] DB data quality: 0 MCQs are tagged FPSC. Some DB answers are wrong (e.g. "Which Surah is considered as 1/4 of the Holy Quran?" → stored "Nass"; "Ibn-e-Maja wrote ___ book?" → stored "Kitab al Tafsir"; "FPSC is governed by?" has broken options). Audit the bank.
- [ ] `/category/english`, `/category/computer-science` and `/category/pak-current-affairs` currently have **0 approved MCQs** in the DB but are linked from the subject grid. Add questions or remove those links.
- [ ] The `/online-tests/fpsc` link to `/mcqs/fpsc` only exists through the generic pillar/nav. Once the in-progress ResourceHub work lands, confirm it has a descriptive "FPSC MCQs" link.

## /current-affairs/daily

Static text: `frontend/src/data/dailyCurrentAffairsPage.js`. Live list: `frontend/src/lib/dailyCurrentAffairs.js` (route `app/(site)/current-affairs/daily/page.jsx`).

**Data status (checked 10 Dec 2026 against the live API):**
- [ ] **No current affairs content exists in the database.** All 19 current-affairs categories (`pak-current-affairs`, `world-current-affairs`, `pak-world-affairs-1000-mcqs`, and children such as `current-federal-ministers`, `current-world-leaders`, `current-chief-justices`, …) have 0 approved MCQs, and there are 0 pending ones. Until you add some, the page shows an amber note ("No daily current affairs MCQs have been published here yet. New updates are added regularly.") and falls back to the newest **General Knowledge** MCQs, clearly labelled as GK (max 100, 20 per page).
- [ ] **The newest item in the whole MCQ bank is 21 July 2026** (about 5 months old). All 12,273 approved MCQs were created 1–21 July 2026. The GK fallback's newest item is **4 July 2026**, so the visible "Last updated" currently reads 4 July 2026 (labelled "newest question added to the bank"). It's honest, but looks stale for a "daily" page. The first pages of the fallback all share that date because the GK bank was bulk-uploaded.
- [ ] Other dated content is also old: the only quiz ("QUIZ OF THE DAY...") is from 25 Apr 2026 and has 0 MCQs; the only job post is from 25 Apr 2026.
- [ ] The GK fallback uses the DB's own wording, which has typos and some wrong answers (see the `/mcqs/fpsc` notes). Audit the newest GK items, since they are now shown first.
- [ ] Set `NEXT_PUBLIC_API_BASE_URL` in the production build environment. Without it the server fetches `http://localhost:5000/api`, and the page shows "could not be loaded".

**Sitemap:**
- [x] `/current-affairs/daily` is in the sitemap, with `lastModified` = date of the newest item the page lists (added in `app/sitemap.js`, same pattern as `/jobs`). Today that is 4 July 2026 (GK fallback).

**Claims to verify (general, no numbers given):**
- [ ] Current affairs overlaps with GK and Pakistan Studies in most general recruitment tests.
- [ ] In CSS and PMS, current affairs is a full written paper.
- [ ] Organisations named as examples: UN, SCO, OIC, SAARC.
- [ ] FAQ: the page list refreshes every hour (true for the code: `revalidate = 3600`, data cache 1 h).
- [ ] FAQ: "half an hour a day is plenty" for most tests (advice, not a fact).

## /government-exams/matric-level-jobs

New page. Content: `frontend/src/data/matricJobsGuide.js` (page, FAQ JSON-LD and the PDF `public/downloads/matric-level-government-jobs-guide.pdf` all come from it; regenerate the PDF after edits).

**Your task:**
- [ ] **Add a verified table of recent matric-level advertisements (post, department, source link) from official sites.** The page has no table yet because no verified ads exist in the database (the jobs collection has 1 item, from 25 Apr 2026).

**Factual statements to verify:**
- [ ] Matric-level posts usually sit around BPS-1 to BPS-5/6, and grade/qualification depend on the department and ad.
- [ ] The same job title can carry a different grade or qualification in different departments.
- [ ] Some matric posts also require a typing speed, a driving licence, a trade certificate or a physical standard.
- [ ] Post categories: clerical/office support (junior clerk type), support staff, drivers, security and police constable-type posts (with physical tests), technical helpers, field posts.
- [ ] Bodies that may run matric-level tests: PPSC, KPPSC, FPSC, SPSC, BPSC, AJKPSC, NTS, ETEA, OTS and departmental testing. The page does not say any one body handles all matric posts.
- [ ] Matric-level tests are mostly MCQ-based, and subjects usually come from English, Urdu, GK, Pakistan Studies, Islamiat, basic maths, basic computer and current affairs.
- [ ] FAQ: departments that hire matric candidates include education, health, police, revenue, local government, courts and federal ministries.
- [ ] FAQ: some posts have an interview, some a physical/skill test, some go straight to a merit list.
- [ ] Advice (not facts, but sanity-check): "30–40 MCQs a day", "two to three months of preparation", "apply 3 days early" (PDF checklist).
- [ ] New sentence added to the PPSC pillar: "Some lower-grade posts in Punjab accept matric as the minimum." (The KPPSC page got a plain link sentence with no new claim.)
- [ ] New ExamCard text on the /government-exams hub (authority, eligibility, pattern) repeats the general statements above.

**Content gaps:**
- [ ] Linked categories `/category/english`, `/category/urdu-mcqs`, `/category/computer-science` and `/category/math` have **0 MCQs** in the DB. `/category/urdu` and `/category/computer` (from the brief) do not exist as categories, so the page uses the real slugs `urdu-mcqs` and `computer-science`.

## /government-exams/pms

Content: `frontend/src/data/pmsGuide.js` (page, FAQ JSON-LD and the PDF `public/downloads/pms-exam-pakistan-guide.pdf`; regenerate the PDF after edits).

**Official domains (checked 10 Dec 2026, each loads and names the right commission):**
- [x] PPSC → https://www.ppsc.gop.pk
- [x] KPPSC → https://www.kppsc.gov.pk
- [x] SPSC → https://www.spsc.gov.pk (redirects to spsc.gov.pk)
- [x] BPSC → **https://bpsc.gob.pk** ("Balochistan Public Service Commission"). The site's `OFFICIAL_SITES` in `lib/hubData.js` had `www.bpsc.gov.pk`, which does not resolve; fixed to `bpsc.gob.pk`. Check if any other page hard-codes the old domain.

**Factual claims to verify:**
- [ ] PMS = Provincial Management Service, the main entry route to a province's administrative cadre.
- [ ] Successful PMS candidates usually start as BS-17 officers.
- [ ] Each province holds its own PMS through its commission: PPSC (Punjab), KPPSC (KP), SPSC (Sindh), BPSC (Balochistan). The page now says the Sindh/Balochistan exam is "usually advertised as a combined competitive examination" and links /government-exams/spsc/cce. Verify the current names used by SPSC and BPSC.
- [ ] Domicile usually decides which province's PMS a candidate can sit.
- [ ] Some years a province may not advertise PMS.
- [ ] Stages (general, order varies): screening/MCQ test where held, written exam, psychological assessment where part of the process, interview.
- [ ] PMS vs CSS table: conducting body, federal vs provincial service, usual entry grade BS-17 for both, posting area (CSS: anywhere in Pakistan and, for some groups, abroad; PMS: within the province).
- [ ] Subjects to focus on (general): English essay and precis, current affairs, Pakistan affairs, Islamic Studies, general science and ability, provincial affairs, optional subjects as per the commission.
- [ ] FAQ: candidates can generally sit both CSS and PMS (subject to each ad's eligibility, age, domicile and attempt rules).
- [ ] Removed from the old page (not safe to state for every province): "compulsory subjects typically English, Urdu, Islamic Studies, Pakistan Affairs and General Knowledge" and "Bachelor's degree with minimum marks".

**Consistency:**
- [ ] The KPPSC PMS blog post (`/blog/kppsc-pms-officer-written-exam-2026-schedule-preparation`) states 6 compulsory papers and a 14–31 Oct 2026 written exam. Those dates have passed, so update the post when results or the next cycle are announced. The PMS page itself gives no numbers or dates.

## /government-exams/ots

Content: `frontend/src/data/otsGuide.js` (page, FAQ JSON-LD and the PDF `public/downloads/ots-test-pakistan-guide.pdf`; regenerate the PDF after edits).

**Full name and official domain (checked 10 Dec 2026):**
- [x] The old page already said "Open Testing Service", so it was kept. https://ots.org.pk loads with the title "Open Testing Service | Jobs, Tests and Recruitment", which confirms both the name and the domain. (`OFFICIAL_SITES.ots` in `lib/hubData.js` uses `www.ots.org.pk`, which also works.)

**Factual claims to verify:**
- [ ] OTS is a private testing service, not a government department or commission, and does not appoint candidates itself.
- [ ] OTS handles applications, roll number slips, test centres, papers and results for the organisations that hire it.
- [ ] The hiring organisation decides the post, eligibility and test content, so patterns differ by test.
- [ ] Comparison table: NTS is a testing service; ETEA is a testing body of the Khyber Pakhtunkhwa government; PPSC/KPPSC are provincial public service commissions that use the result in their own selection.
- [ ] General flow: ad by the organisation, apply (often online) with a test fee, roll number slip, usually an objective written test, result shared with the organisation, then interview/document check/merit list where required.
- [ ] Subjects usually covered: English, Urdu, GK and current affairs, Pakistan Studies, Islamiat (or Ethics where the ad allows), basic maths, analytical ability, subject portion for technical posts.
- [ ] FAQ: applications are usually an online form on the OTS website plus a test fee.
- [ ] Hub card: "Open Testing Service" in the CTS / OTS / PTS card (now linked to this page).
- [ ] Advice figures: 30 minutes a day on English/Urdu, 30–40 MCQs a day, timed tests in the last two weeks.
- [ ] Removed from the old page (not verified): the "Common OTS test types" list (banking/corporate, health and technical departments, university admissions) and "Most OTS tests use objective MCQs" stated as a rule.

**Empty categories:** `/category/english` has 0 MCQs in the database; the link works but the page stays empty until questions are added.

## /government-exams/kppsc/eligibility

Content: `frontend/src/data/kppscEligibilityGuide.js` (page, FAQ JSON-LD and the PDF `public/downloads/kppsc-eligibility-checklist.pdf`; regenerate the PDF after edits). Rendered by the new static route `kppsc/eligibility/page.jsx` with `Components/KppscGuidePillar.jsx`; the `[topic]` route no longer prerenders this slug.

**Your task:**
- [ ] Add a verified summary table of recent KPPSC advertisements (post, qualification, age as printed in the ad, source link).

**Official domain (checked 10 Dec 2026):**
- [x] https://www.kppsc.gov.pk loads with the title "Khyber Pakhtunkhwa Public Service Commission". Linked in the body, FAQ and disclaimer.

**Factual claims to verify:**
- [ ] Each KPPSC post has its own qualification, age range, experience and domicile condition, printed in the advertisement.
- [ ] Some posts require a minimum division/grade and/or professional registration.
- [ ] Age relaxation exists for specific categories under government rules (no figures given).
- [ ] Most posts ask for a KP domicile, and some ask for a particular district or zone.
- [ ] Applicants must be Pakistani citizens and meet the character and health conditions.
- [ ] Age is counted on a date specified in the advertisement.
- [ ] Ads are published as PDFs on kppsc.gov.pk with corrigenda and test schedules, and are also printed in newspapers.
- [ ] Awaited results are accepted only where the ad allows it.
- [ ] KPPSC sometimes extends closing dates by notice.
- [ ] Document list: CNIC, domicile, degrees and transcripts, matric certificate for date of birth, photographs, experience certificates, fee proof.

**Note:** the other session had added `extraSections`/`faqs` for `eligibility` in `data/kppscSubPages.js` (uncommitted, "Phase 5"). The new static route takes over this URL, so that data is no longer shown here. Merge or remove it.

## /government-exams/kppsc/preparation

Content: `frontend/src/data/kppscPreparationGuide.js` (page, FAQ JSON-LD and the PDF `public/downloads/kppsc-8-week-study-plan.pdf`; regenerate the PDF after edits). Rendered by the new static route `kppsc/preparation/page.jsx` with `Components/KppscGuidePillar.jsx`.

**Your task:**
- [ ] Add a verified summary table of recent KPPSC advertisements (post, qualification, age as printed in the ad, source link). Shared with the eligibility page.

**Official domain:** [x] https://www.kppsc.gov.pk (see above).

**Factual claims to verify:**
- [ ] General posts usually get an objective screening test; PMS-type posts have long written papers; technical/department posts add job-subject questions.
- [ ] Core subjects shared by most general KPPSC tests: GK, Pakistan Studies, Islamic Studies, current affairs, English, everyday science, maths and computer for some posts, KP affairs.
- [ ] KP affairs questions appear in KPPSC tests, and interview panels may ask about the candidate's district and province.
- [ ] Advice figures (opinion, not official): about 3 hours a day, 2–3 months for a general post, 50–100 MCQs a day, the 8-week plan.
- [ ] The blog post summaries in "More guides" match the posts.

**Empty categories:** `/category/english`, `/category/math` and `/category/computer-science` have 0 MCQs; the links work but those pages stay empty. The KP affairs online test (`/government-exams/kppsc/online-tests/subject/kp-affairs`) should be checked for real questions.

**Note:** the other session's uncommitted `preparation` `extraSections`/`faqs` in `data/kppscSubPages.js` are no longer shown on this URL. Merge or remove them.

## SEO fix (phases 1–5) — owner actions

Things code cannot do, and claims to check. Each item says where it is used.

**Deployment and hosting (blocking — the fixes only reach Google after these):**
- [ ] Set `NEXT_PUBLIC_API_BASE_URL=https://paklearners.com/api` (or the internal API URL) in the production build
      and runtime environment. Without it, server-rendered pages, `sitemap.xml` and category pages fall back to
      `http://localhost:5000/api` and render without MCQs (local verification used the public API).
- [ ] Deploy, then confirm the live `https://paklearners.com/robots.txt` lists the `Disallow` lines
      (the old static `public/robots.txt` that hid them has been removed).
- [ ] Add a host-level 301 from `www.paklearners.com` to `https://paklearners.com` (middleware also does it, but
      only for requests that reach Next.js) and make sure HTTP → HTTPS is forced.
- [ ] After deploy, submit `https://paklearners.com/sitemap.xml` in Google Search Console.

**Official websites linked from exam hubs (`src/lib/hubData.js` → `OFFICIAL_SITES`) — confirm each URL opens:**
- [ ] fpsc.gov.pk · etea.edu.pk · nts.org.pk · ajkpsc.gov.pk · mod.gov.pk (not yet checked)
- [x] ppsc.gop.pk · kppsc.gov.pk · spsc.gov.pk · bpsc.gob.pk · ots.org.pk (checked by the content session; BPSC was
      corrected from the non-resolving bpsc.gov.pk)

**Commission descriptions used in hub intros (`src/data/hubContent.js` → `PROFILES`, `FOCUS`) — quick check:**
- [ ] FPSC: recruits for federal ministries, departments and attached organisations; conducts CSS.
- [ ] PPSC: recruits for Punjab government departments, "from lecturers and tehsildars to assistants and inspectors".
- [ ] ETEA: runs recruitment tests for many KP government departments as well as admission tests.
- [ ] NTS: conducts recruitment tests for many public and private organisations, as well as academic tests.
- [ ] SPSC: recruits for Sindh government posts and conducts the CCE.
- [ ] BPSC / AJKPSC: recruit for Balochistan / AJK government posts.
- [ ] `/mcqs/*`, `/online-tests/*` FAQs say "PakLearners is not affiliated with <body>" and "All MCQs, answers and
      online tests on PakLearners are free to use" — confirm both are true.

**Existing copy that makes claims (not written in this fix, flagged for review):**
- [ ] `/about`: says MCQs cover "physics, chemistry, biology … computer science" — those categories have 0 MCQs today.
- [ ] `/government-exams/kppsc/eligibility` hero intro (old `kppscSubPages.js` copy, used only if the new static page is removed).
- [x] The `extraSections`/`faqs` mentioned in the two KPPSC notes above were removed from `kppscSubPages.js` before
      commit, so there is nothing to merge.

**Database / content gaps (live API, 10 Dec 2026):**
- [ ] Only four subject banks have MCQs (general-knowledge 3,404; islamic-studies 2,151; pak-study 2,086;
      everyday-science 2,000), plus the three duplicate "1000" sets that now redirect to them. English, Urdu, Computer Science,
      Maths, Biology, Chemistry, Physics, Pakistan/World Current Affairs and the other "(1000)" collections are
      empty → their pages are live but `noindex` and absent from the sitemap until questions are added.
- [ ] Duplicate DB categories `pak-study-1000-mcqs`, `pakstudy-1000-mcqs`, `islamic-study-1000-mcqs` now 301 to the
      main banks. Consider merging or hiding them in the admin so new questions go into one place.
- [ ] Quiz of the Day (`/api/quizzes/latest`) has 0 questions → `/online-tests/start` shows "No live quiz".
- [ ] Jobs collection has 1 advert (deadline 25 May 2026, passed); the books collection has 1 item titled "CV" —
      looks like test data on a public page (`/study-resources/books`).
- [ ] 40 KPPSC post cards on `/category/kppsc-exams` now link to their online tests; 9 posts without a test
      (Audit Officer, Planning Officer, Research Officer, Agriculture Officer, Engineer, Lecturer, Subject
      Specialist, PE Teacher, Librarian) link to the KPPSC tests hub.

**Search Console after deploy:**
- [ ] Use "Validate fix" on the Page indexing report for "Crawled – currently not indexed" and "Duplicate" groups.
- [ ] Request indexing for the 10 URLs listed in the final report.


## Metadata round 2 — stale posts (exam dates already passed)

Each page below now has a past-tense title/description and a visible amber note at the top ("This exam date has passed. Check the official website for results and the next schedule" + official link, component `Components/PastEventNotice.jsx`). **The body text was not changed** — it still describes the exam as upcoming in places. No new dates or results were added. Update each one with real information, then remove its `pastEvent` field (blog posts) or the `<PastEventNotice>` line (test schedule).

- [ ] `/blog/css-mpt-2027-date-format-preparation-guide` (`data/blogPosts/cssMpt2027.js`): MPT 2027 was scheduled for 10 Oct 2026. Body, FAQ and "at a glance" table still say "is on 10 October 2026". Add the MPT 2027 result link and the CSS 2028 MPT notice from fpsc.gov.pk.
- [ ] `/blog/fpsc-october-2026-test-subject-wise-preparation-hub` (`data/blogPosts/fpscOctober2026SubjectHub.js`): written for the FPSC October 2026 test; body still says "preparing for the October 2026 test". Retarget to the next FPSC test cycle once announced.
- [ ] `/blog/fpsc-written-test-october-2026-preparation-guide` (`data/blogPosts/fpscWrittenTestOctober2026.js`): same as above; also check the time-based plan ("weeks before the test") wording.
- [ ] `/blog/kppsc-pms-officer-written-exam-2026-schedule-preparation` (`data/blogPosts/kppscPmsOfficerWrittenExam2026.js`): written exam was scheduled 14–31 Oct 2026; intro ("your E-Letters are now uploaded") and FAQ ("runs from 14 October…") are still present tense. Add the result/interview status from kppsc.gov.pk.
- [ ] `/government-exams/kppsc/test-schedule` (`Components/KppscTestSchedulePillar.jsx`): every listed date (latest 31 Oct 2026) has passed; the page still says "Last updated: September 2026". Add new KPPSC schedules from kppsc.gov.pk.
- [ ] Link text still pointing at these posts as upcoming: "CSS MPT 2027 date & preparation" in `Components/CssPillar.jsx`, "CSS MPT 2027 date, format and preparation guide" in `data/cssGuide.js` (CSS page + PDF), and the FPSC written test link in `data/studyResources/preparationGuides.js` (parallel session's file).
- [ ] Not marked as stale, but dated "Last Updated: July/August 2026" in the exam pillars (AJKPSC, BPSC, ETEA, FPSC, KPPSC, NTS, PPSC, SPSC, government-exams hub). Refresh those dates only after re-checking the content.

## Metadata round 2 — not applied

- [ ] Study-resources titles requested in round 2 were not applied because the parallel session is rebuilding these pages (`Components/StudyResourcePage.jsx`, `data/studyResources/*`, uncommitted). Apply once that work lands (45–60 chars incl. " | PakLearners"):
  - `/study-resources/preparation-guides` → "Exam Preparation Guides: Step-by-Step Plans | PakLearners"
  - `/study-resources/interview-preparation` → "Interview Preparation: Tips for Job Panels | PakLearners"
  - `/study-resources/books` → "Exam Books & PDFs: Free Study Downloads | PakLearners"
- [ ] `/government-exams/etea` title is exactly the requested "ETEA Test 2026: Pattern, Syllabus & Preparation | PakLearners" = 61 characters (1 over the 60 target). Kept as requested; shorten "Preparation" to "Prep" if you want ≤60.

## /study-resources

Static text: `frontend/src/data/studyResources/hub.js`; items: `frontend/src/lib/studyResources.js` (real items only); layout: `Components/StudyResourcePage.jsx`. PDF: `public/downloads/study-resources-guide.pdf` (regenerate after text edits).

- **Real items found (10 Dec 2026):** 33 items listed (3 pages of 12): 8 guide pages, 2 syllabus pages, 8 blog posts, 15 PakLearners PDFs. Database study records: **1 book record**, which is a personal CV and is hidden (see /study-resources/books). The database has no collections for notes, guides, syllabus, interview or tips.
- **Outdated:** blog posts about the October 2026 FPSC test and the 14–31 Oct 2026 KPPSC PMS exam describe past dates; refresh or mark them.
- **Claims to verify:** "free to read and download, no account needed"; "most guides have a free PDF version with a printable sheet".
- **To add:** real notes, books or syllabus records in the database will appear automatically only after a list/collection exists for them (currently only `/api/books/all`).

## /study-resources/study-notes

Static text: `data/studyResources/studyNotes.js`. PDF: `public/downloads/study-notes-template.pdf`.

- **Real study notes in the database: 0** (no notes collection exists). The page lists the subject MCQ banks that have questions (4 on 10 Dec 2026: general knowledge, Pakistan Studies, Islamic Studies, everyday science) plus the notes-template PDF: 5 items.
- **Empty banks (hidden until they have questions):** Pakistan current affairs, world current affairs, English, computer science, maths, Urdu.
- **Claims to verify:** none factual; method advice only.
- **Task:** if you want real notes listed, add a notes collection/API (title, subject, exam tag, date, file) and connect it in `lib/studyResources.js`.

## /study-resources/preparation-guides

Static text: `data/studyResources/preparationGuides.js`. PDF: `public/downloads/preparation-guides-tracker.pdf`.

- **Real guides in the database: 0.** Listed instead (all real site content): 6 guide pages (CSS, PMS, KPPSC preparation, KPPSC eligibility, matric jobs, OTS), 7 blog posts and 6 guide PDFs, plus this page's PDF: 20 items (2 pages).
- **Outdated:** `fpsc-written-test-october-2026-preparation-guide`, `fpsc-october-2026-test-subject-wise-preparation-hub` and `kppsc-pms-officer-written-exam-2026-schedule-preparation` refer to tests whose dates have passed.
- **Claims to verify:** none beyond the linked guides' own MANUAL_TODO sections.

## /study-resources/interview-preparation

Static text: `data/studyResources/interviewPreparation.js`. PDF: `public/downloads/interview-preparation-checklist.pdf`.

- **Real interview items in the database: 0.** Listed: the CSS and PMS guides (both describe an interview stage) and this page's checklist PDF: 3 items.
- **Claims to verify (general advice, no commission-specific rules):** interviews are usually a conversation with a small panel; call letters list the documents to bring (usually originals, copies and CNIC).
- **Task:** add real interview material (e.g. a verified interview guide per commission) when available.

## /study-resources/books

Static text: `data/studyResources/books.js`. PDF: `public/downloads/books-study-planner.pdf`. The page is now server-rendered: it always has an h1 and the list in raw HTML (before, it rendered nothing when the books API failed at build time).

- **Book records in the database: 1**: title "CV", author "Nabil Ahmad", category "CV", created 25 Apr 2026 (Google Drive file). It looks like a **personal CV, not study material**, so it is **hidden** by `isStudyBook()` in `lib/studyResources.js`. **Delete it from the database** (it is publicly downloadable through `/api/books/all`).
- **Listed instead:** 15 PakLearners PDFs from `public/downloads` (2 pages).
- **Copyright:** no external download links were added. Any future DB book links to Google Drive; check you have the right to share each file before adding it.
- **Claims to verify:** "Every PDF is a guide written for this site"; "We do not list scanned copies of commercial books".

## /study-resources/syllabus

Static text: `data/studyResources/syllabus.js`. PDF: `public/downloads/syllabus-tracker.pdf`. No syllabus content, topics or marks were written.

- **Real syllabus items in the database: 0.** Listed: the KPPSC syllabus page, the SPSC CCE guide and this page's tracker PDF: 3 items.
- **Links:** FPSC, CSS, PPSC, KPPSC (+ KPPSC syllabus), SPSC, BPSC, AJKPSC, PMS, NTS, ETEA and OTS pages on this site.
- **Claims to verify:** "commissions sometimes issue corrigenda"; "commissions can revise subjects, papers or marks between advertisements".
- **Task:** add official syllabus PDF links per commission/post only after checking them on the official sites.

## /study-resources/exam-tips

Static text: `data/studyResources/examTips.js`. PDF: `public/downloads/exam-day-checklist.pdf`.

- **Real tips items in the database: 0.** Listed: KPPSC preparation, OTS, FPSC MCQs and daily current affairs pages, 2 practice-method blog posts and this page's checklist PDF: 7 items.
- **Claims (general, no exam-specific rules):** negative marking is mentioned only as "if the paper has negative marking"; the reporting time and allowed items come from the roll number slip.
- **Outdated:** `fpsc-written-test-october-2026-preparation-guide` refers to a past test date.

## /category/general-knowledge

Static text: `data/gkCategoryContent.js`, rendered by `Components/GkCategoryContent.jsx`. PDF: `public/downloads/pakistan-gk-mcqs-practice-set.pdf` (100 MCQs from the bank with an answer key; time-sensitive questions and questions with a broken key were left out). Decision kept from SEO_FIX_PLAN.md: this is the main GK hub; `/category/general-knowledge-1000-mcqs` stays a separate noindex revision set (0 MCQs).

- **MCQs:** 3,404 in the database, all tagged `general-knowledge` (none in the 13 GK subtopic categories, no topic tags). 20 rendered per page, 171 pages. All `createdAt` dates are 4 Jul 2026, which is the visible "Last updated". The 13 empty subtopic links were removed from the GK page; add a "Browse by topic" block once MCQs are moved into those subcategories.
- **38 MCQs whose stored answer matches none of their options** (the page shows no answer for these). Most are Excel date serials (e.g. 46102 = 21 Mar) or numbers without commas / percentages as decimals. Fix `correctAnswer` in the DB: #50, #134, #264, #362, #373, #516, #661, #737, #790, #957, #966, #1170, #1173, #1238, #1547, #1571, #1636, #1676, #1738, #1826, #1909, #1974, #2052, #2099, #2213, #2221, #2355, #2541, #2665, #2879, #2884, #3100, #3115, #3135, #3267, #3302, #3346, #3365 (#N = position in the bank; page = ceil(N/20)).
- **Look outdated (office-holders, dates, statistics), check and update or delete:**
  - #111 "Current Director General of International Organization of Migration"
  - #892 and #3173 "Current UN Secretary-General belongs to"
  - #1271 "Dean Barrow is the prime minister of"
  - #2121 "The current senior-most parliamentarian in Pakistan" (answer also misspelt)
  - #3196 "How many seats presently FATA has in National Assembly" (FATA was merged into KP)
  - #2702 "NATO Summit 2025 will be held in"
  - #766 and #1579 "how many Pakistanis / Muslims in British Parliament"
  - #846 and #925 "the recent leap year"
  - #783 "recently rolled out the first hydrogen train", #60 "recently new continent", #2393 "recently UNGA session" (question text has "2107")
  - #3150 "currently largest number of tigers", #3274 "presently members of NAM", #3305 "Muslim countries in G20", #1238 "share of world trade carried by ships"
  - About 377 questions mention words like president, minister, chairman, population, record or a year; review them in batches.
- **14 duplicate questions** in the bank; remove the extra copies.
- **10 page-1 MCQs to verify manually** (page 1 is the most visible):
  1. #2 Pakistan officially joined the UN on → 30 September 1947
  2. #3 District of Kalabagh Dam → Mianwali
  3. #7 Georgia, Uzbekistan and Turkmenistan joined the UN in → 1992
  4. #8 First Winter Olympics (1924) held in → France
  5. #9 First Asma Jahangir scholarship given to → Sana Gul
  6. #10 Country with the longest national anthem → Greece
  7. #13 Green Park is located in → England (ambiguous: there is also a Green Park in Delhi)
  8. #14 First democratically elected female president in Africa → Liberia
  9. #19 World's highest lake → Lake Titicaca (usually "highest navigable lake"; wording may need fixing)
  10. #20 How many vowels does Arabic have → 3
- **Claims in static text (general, no figures):** office-holders, ministers and statistics change over time; "Most written tests for general posts include a general knowledge portion".

## /government-exams

Content: `frontend/src/data/governmentExamsPillar.js` (page text, comparison table, FAQ and FAQPage JSON-LD). Rendered by `Components/GovernmentExamsPillar.jsx` (now a server component). Audit: `PILLAR_AUDIT.docx`.

**Removed from the page and FAQ (unverified; confirm before adding any back):**
- [ ] CSS "Bachelor's degree, minimum 2nd division or equivalent CGPA" (card, comparison table, eligibility section, FAQ).
- [ ] CSS/PMS "age typically 21–30" / "around 21–30 years" / "between 21 and 30" (card, eligibility section, 2 FAQs).
- [ ] PMS "age limits similar to CSS" and "Bachelor's degree" as the PMS qualification.
- [ ] MOD "BS-1 to BS-18" (comparison table) and "negative marking reported in at least one recent large advertisement".
- [ ] "Most posts require at least a Bachelor's degree" (contradicted matric-level posts).
- [ ] "Most successful aspirants dedicate several months to a full year" (CSS FAQ).
- [ ] "Intermediate to Master's" as the minimum qualification for every commission (comparison table).
- [ ] "PCS (Provincial Civil Service, where applicable)" section: no spoke page states this name for any province.
- [ ] "CTS" and "PTS" (Punjab Testing Service) as testing services: no spoke page covers them. Add them back only with a verified source and a page.
- [ ] Lecturer/specialist/research-post statements in the old "after Master's degree" section.

**Claims on the new page to verify (general, no figures):**
- [ ] Commissions advertise, test, interview and recommend; testing services (NTS, OTS, ETEA) only run the test and the hiring organisation appoints.
- [ ] ETEA runs recruitment tests for KP departments and also admission tests.
- [ ] OTS is a private testing service and does not appoint anyone.
- [ ] MOD advertises civilian posts itself, separate from armed forces enlistment.
- [ ] SPSC runs the Combined Competitive Examination (CCE); in Sindh and Balochistan the provincial service exam is usually advertised as a combined competitive examination (same wording as `/government-exams/pms`).
- [ ] CSS stages: screening test (MPT), written exam, medical, psychological assessment, interview; CSS has a limit on the number of attempts (FAQ).
- [ ] CSS and PMS compulsory papers cover similar ground (English essay and precis, current affairs, Pakistan affairs, Islamic studies).
- [ ] Some senior provincial posts use subjective papers.
- [ ] Provincial commissions normally ask for their own province's domicile; some posts ask for a district or zone; federal ads may divide posts by region.
- [ ] Matric-level posts include clerical/support jobs, drivers, constables and field staff.
- [ ] Safety advice: commissions do not ask for money on WhatsApp or through agents; pay fees only through the method printed in the ad.

**Data behind "Latest updates" (live API, 10 Dec 2026):**
- [ ] Newest job advert: "Senior Clerk", posted 25 Apr 2026, deadline 25 May 2026 (the only job in the database, already expired).
- [ ] Newest blog post: 30 Sep 2026. No current affairs MCQs exist, so the block links to daily current affairs instead of listing items.

**Other:**
- [ ] `PILLAR_AUDIT.md` was found empty on 10 Dec 2026 (0 bytes) after the audit was written; the full audit is in `PILLAR_AUDIT.docx`.
- [ ] PDF download for this page was skipped by decision; add later if wanted.

## /blog/how-to-become-assistant-commissioner-in-pakistan (added 19 Dec 2026)

**Sources checked:**
- Dawn (dawn.com/news/1765183) reported KP posting PAS and PMS officers as assistant commissioners in BS-17 under a post-sharing formula. This supports "AC posts are shared between PAS and provincial service officers" and "generally BS-17".
- Express Tribune (tribune.com.pk/story/1457561) reported PMS officers posted as additional assistant commissioners. This supports the AAC wording.
- No official FPSC or Establishment Division page was fetched for this post. The claims below still need checking against fpsc.gov.pk and the provincial S&GAD sites.

**Claims to verify:**
- [ ] AC is "generally a BS-17" field post at tehsil or sub-division level.
- [ ] AC posts in the provinces are shared between PAS and provincial service officers.
- [ ] CSS stages: MPT, written, medical, psychological assessment, interview (same as `/government-exams/css`).
- [ ] CSS group allocation uses merit, candidate preferences and the allocation rules of that year; training comes before the first field posting.
- [ ] Provincial exam names: PPSC PMS (Punjab), KPPSC PMS (KP), SPSC CCE (Sindh).
- [ ] Provincial officers "commonly start at sub-division level, sometimes as additional assistant commissioner".
- [ ] FAQ: CSS and PMS generally ask for a bachelor's degree in any subject (exact rules are deferred to the advertisement).
- [ ] FAQ: women compete on the same merit; any quota is deferred to the advertisement.
- [ ] FAQ: "roughly a year" of preparation is presented as common practice, not a rule.
- [ ] Duties list (revenue, land records, price control, law-and-order coordination, development schemes, emergencies) is general. Check it against a provincial S&GAD job description if one is available.

**Not stated on purpose:** age limits, relaxations, fees, seats, marks, salaries, quotas, names of office-holders.

**Links:**
- [ ] Removed 4 body links to stay within 15 (BPS pay scale post, /category/pak-current-affairs, /current-affairs/daily, /study-resources/interview-preparation). The BPS post is still linked under Related reading.
- [ ] No link to a Balochistan route; the BPSC page was not checked for a PMS/CCE section.
- [ ] Word download: `public/downloads/how-to-become-assistant-commissioner-in-pakistan.docx`, built with `scripts/export-blog-json.mjs` + `scripts/build_blog_docx.py`. Rebuild it after any text change.

## /blog/css-vs-pms-which-is-easier (added 19 Dec 2026)

**Sources checked:** no official page was fetched for this post. Every claim is general and matches wording already on `/government-exams/css`, `/government-exams/pms` and `/blog/fpsc-vs-ppsc-vs-kppsc-public-service-commissions-pakistan`. Verify against fpsc.gov.pk, ppsc.gop.pk, kppsc.gov.pk, spsc.gov.pk and bpsc.gob.pk.

**Claims to verify:**
- [ ] Both CSS and PMS usually start at BS-17 (same as the PMS guide table).
- [ ] PMS is usually limited to domicile holders of the province.
- [ ] Sindh and Balochistan usually advertise a combined competitive exam (same wording as `/government-exams/pms`).
- [ ] Some provincial commissions hold a screening test and others go straight to written papers.
- [ ] CSS stages: MPT, written, medical, psychological assessment, interview.
- [ ] CSS group allocation uses merit, preferences and that year's rules; some CSS groups serve abroad.
- [ ] Field posts such as assistant commissioner are shared between federal and provincial officers (Dawn, dawn.com/news/1765183).
- [ ] Shared subjects: essay, précis, current affairs, Pakistan affairs, Islamic studies; PMS can include province-specific content.
- [ ] FAQ: candidates can generally sit both in the same year if eligible (same as the PMS guide FAQ).

**Not stated on purpose:** which exam is easier as a fact, pass rates, candidate numbers, seats, age limits, attempts, fees, marks, salaries, quotas, dates.

**Links:**
- [ ] Not linked in the body to keep it at 15: /mcqs/kppsc, /past-papers/ppsc, /online-tests/fpsc, /government-exams/kppsc/online-tests/pms, /government-exams/kppsc/eligibility, /government-exams/kppsc/preparation, /category/general-knowledge, /category/islamic-studies, /category/pak-current-affairs, /current-affairs/daily. All return 200 and can be added later.
- [ ] No external links to provincial commission sites; only fpsc.gov.pk is linked.
- [ ] Word download: `public/downloads/css-vs-pms-which-is-easier.docx`.

## /current-affairs/december-2026-mcqs (added 19 Dec 2026)

- [ ] **Update this page weekly: re-run the research from the newest event date to 31 December 2026.** Newest event on the page: 18 December 2026. After each update, change `coverage.to` and `dateModified` in `frontend/src/data/monthlyCurrentAffairs/december2026.js`, add the new sources to `CURRENT_AFFAIRS_SOURCES.md`, and rebuild the Word file with `scripts/build_monthly_ca_docx.py`.
- [ ] Recheck in the next update: World Squash Team Championships final (19 Dec), Starship Flight 16 (no earlier than 20 Dec), Islamabad local government polls (20 Dec), UN Secretary-General selection, UNDOF renewal.
- [ ] 39 MCQs, short of the target of 40: international has 8 (target 10) and science has 3 (target 4), because no more events could be verified to the sourcing rules. Awards and important days have 4 each (target 3).
- [ ] Verify by hand (most sensitive or most likely to change): Q6 KP governor's rule extension, Q2 Reko Diq district, Q7 terrorism victims compensation amounts, Q16 CPI 9.7% (the PBS PDF could not be read; the figure came from search extracts), Q12 IMF fourth review and the $1.2bn release, Q18 G20 2027 presidency (UK), Q19 Resolution 2840 (adoption date 7 or 8 Dec), Q21 Eisenkot as Israel PM, Q34 Time Person of the Year (Dario Amodei: written by Claude, an Anthropic model, so check it independently), Q33 Nobel Literature (Anne Carson; nobelprize.org blocked direct fetching).
- [ ] Q36 and Q37 (Human Rights Day, Migrants Day) use the fixed UN observance dates only; the 2026 themes were not confirmed on an official page, so no theme is asked.
- [ ] Monthly template: add a month by creating `frontend/src/data/monthlyCurrentAffairs/<month><year>.js` and listing it in `index.js`. The route, sitemap, hub links and category link pick it up automatically.

## /blog/pms-syllabus-2026-new-paper-pattern (added 19 Dec 2026)

**Sources checked:** web search on 19 Dec 2026 found ilmkidunya, result.pk, Daily Pakistan and ProPakistani coverage of PPSC Advertisement No. 12/2026. It confirmed 48 BS-17 posts (45 PMS, 1 ETO, 2 AD Local Fund Audit), 1,100 written + 300 viva = 1,400, closing date 30 Nov 2026, age limit 30 to 32, attempts 3 to 4, and age counted as of 1 Jan 2027. The ppsc.gop.pk advertisement PDF was not opened, and no source in that search stated the 11-paper count. That count comes from the brief (ProPakistani, 11 Nov 2026).

**Verify on ppsc.gop.pk:**
- [ ] 11 papers x 100 marks; 10 compulsory + 1 optional; the names of the 10 compulsory subjects.
- [ ] Optional list of "about 30" subjects and the examples given.
- [ ] Paper numbering I to XI and the format column (I-II MCQ, III-V subjective, VI-X 25 MCQ + 75 subjective, XI subjective). Labelled "reported" on the page.
- [ ] Qualifying rules: 33% in MART, 40 in each other paper, 550/1,100 for interview, 50% in interview.
- [ ] Negative marking of 0.25 in the General Knowledge paper.
- [ ] Old layout (9 papers, 1,200 written, 6x100 + 3x200, psychological assessment + interview 200). This is from prep-site summaries.
- [ ] Eligibility changes: age 21 to 32, attempts 3 to 4, one-time for 2026 and 2027, age as of 1 Jan 2027, second-division bachelor's, Punjab domicile, closing date 30 Nov 2026. Labelled "reported".

**Links:** `/category/urdu` redirects (308) to `/category/urdu-mcqs`, so the post links the final URL. No other link was dropped.
**Template change:** blog posts can set `brandInTitle: false` so the title is used as-is (used here to keep it at 54 characters). Other posts are unchanged.
**Word file:** the PMS .docx was open in Word during the last rebuild. The refreshed copy is in the scratchpad; swap it in after closing Word.
