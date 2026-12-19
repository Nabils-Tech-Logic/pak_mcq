/**
 * Content for the /government-exams pillar page.
 * Text uses [label](/path) for internal links (rendered by GovernmentExamsPillar).
 * No dates, fees, ages, marks, seats or grades: those change with every advertisement.
 * Claims to verify are listed in MANUAL_TODO.md under "/government-exams".
 */

export const geMeta = {
  path: "/government-exams",
  title: "Government Exams in Pakistan: Pick Your Exam",
  description:
    "Every government exam in Pakistan in one place: who conducts FPSC, PPSC, KPPSC, CSS, PMS, NTS and others, how they differ, and how to pick yours.",
  h1: "Government Exams in Pakistan – Preparation Guide, Syllabus, Past Papers & Updates",
  datePublished: "2026-07-01",
  dateModified: "2026-12-10",
  dateModifiedLabel: "10 December 2026",
};

export const geIntro = [
  "Most students lose months preparing for the wrong paper. A KPPSC clerk test, an NTS recruitment test and the CSS written exam look nothing alike. So the first job is simple: find out which body runs the test for the post you want.",
  "This page is the map. It lists each exam body, shows where its jobs are, and helps you pick a starting point based on your qualification and province. Each exam has its own page with the detail.",
];

export const geToc = [
  { id: "how-recruitment-works", title: "How government recruitment works" },
  { id: "complete-list", title: "Complete list of government exams" },
  { id: "which-exam", title: "Which exam is right for you?" },
  { id: "what-changes", title: "What changes from exam to exam" },
  { id: "preparation-tools", title: "Preparation tools" },
  { id: "latest-updates", title: "Latest updates" },
  { id: "before-you-apply", title: "Before you apply" },
  { id: "faq", title: "FAQs" },
];

export const geHowItWorks = [
  "Government recruitment in Pakistan runs through three kinds of bodies, and it helps to know which one you are dealing with.",
  "**Public service commissions** recruit for the government itself. [FPSC](/government-exams/fpsc) handles federal posts. Each province has its own commission: [PPSC](/government-exams/ppsc) in Punjab, [KPPSC](/government-exams/kppsc) in Khyber Pakhtunkhwa, [SPSC](/government-exams/spsc) in Sindh, [BPSC](/government-exams/bpsc) in Balochistan, and [AJKPSC](/government-exams/ajkpsc) in Azad Jammu and Kashmir. A commission advertises the post, tests and interviews candidates, and recommends the selected ones.",
  "**Testing services** only run the test. [NTS](/government-exams/nts), [OTS](/government-exams/ots) and [ETEA](/government-exams/etea) hold papers for departments that hire them, then send the results back. The hiring department makes the appointment, not the testing service.",
  "**Departments and ministries** sometimes recruit directly. The [Ministry of Defence](/government-exams/mod) is a good example: it advertises civilian posts itself, separate from armed forces enlistment.",
  "Then there are two competitive exams for officer careers. [CSS](/government-exams/css) is the federal one, run by FPSC. [PMS](/government-exams/pms) is the provincial one, run by each province's commission.",
];

export const geListIntro =
  "Here is every exam covered on PakLearners, side by side. Read across a row to see who runs it and where the jobs are. Tap the exam name for its full page: eligibility, syllabus, past papers and preparation.";

/** Comparison table. Safe, general rows only. */
export const geExamRows = [
  {
    name: "FPSC",
    path: "/government-exams/fpsc",
    body: "Federal Public Service Commission, Islamabad",
    level: "Federal commission",
    entry: "Apply against a specific advertised post; also conducts CSS",
    jobs: "Federal ministries, divisions and attached departments",
  },
  {
    name: "PPSC",
    path: "/government-exams/ppsc",
    body: "Punjab Public Service Commission",
    level: "Provincial commission (Punjab)",
    entry: "Apply against a specific advertised post",
    jobs: "Punjab government departments",
  },
  {
    name: "KPPSC",
    path: "/government-exams/kppsc",
    body: "Khyber Pakhtunkhwa Public Service Commission",
    level: "Provincial commission (KP)",
    entry: "Apply against a specific advertised post",
    jobs: "Khyber Pakhtunkhwa government departments",
  },
  {
    name: "SPSC",
    path: "/government-exams/spsc",
    body: "Sindh Public Service Commission",
    level: "Provincial commission (Sindh)",
    entry: "Advertised posts, plus the Combined Competitive Examination (CCE)",
    jobs: "Sindh government departments",
  },
  {
    name: "BPSC",
    path: "/government-exams/bpsc",
    body: "Balochistan Public Service Commission",
    level: "Provincial commission (Balochistan)",
    entry: "Apply against a specific advertised post",
    jobs: "Balochistan government departments",
  },
  {
    name: "AJKPSC",
    path: "/government-exams/ajkpsc",
    body: "Azad Jammu & Kashmir Public Service Commission",
    level: "Commission for AJK",
    entry: "Apply against a specific advertised post",
    jobs: "AJK government departments",
  },
  {
    name: "NTS",
    path: "/government-exams/nts",
    body: "National Testing Service",
    level: "Testing service",
    entry: "Sit the test for an organisation that hired NTS",
    jobs: "Whichever public or private organisation hired NTS",
  },
  {
    name: "ETEA",
    path: "/government-exams/etea",
    body: "Educational Testing and Evaluation Agency, Khyber Pakhtunkhwa",
    level: "Provincial testing agency (KP)",
    entry: "Recruitment tests for KP departments; also admission tests",
    jobs: "Khyber Pakhtunkhwa government departments",
  },
  {
    name: "OTS",
    path: "/government-exams/ots",
    body: "Open Testing Service",
    level: "Private testing service",
    entry: "Sit the test for an organisation that hired OTS",
    jobs: "The hiring organisation; OTS does not appoint anyone",
  },
  {
    name: "CSS",
    path: "/government-exams/css",
    body: "FPSC",
    level: "Federal competitive exam",
    entry: "Screening test, written exam, medical, psychological assessment and interview",
    jobs: "Officer posts in federal service groups",
  },
  {
    name: "PMS",
    path: "/government-exams/pms",
    body: "Each province's public service commission, under its own rules",
    level: "Provincial competitive exam",
    entry: "In Sindh and Balochistan the provincial service exam is usually advertised as a combined competitive examination",
    jobs: "Officer posts in the province's administrative cadre",
  },
  {
    name: "MOD",
    path: "/government-exams/mod",
    body: "Ministry of Defence (civilian recruitment)",
    level: "Federal ministry",
    entry: "Civilian posts advertised by MOD, separate from armed forces enlistment",
    jobs: "MOD departments and attached organisations",
  },
];

export const geListNote =
  "Grades, qualifications, age limits and fees are set in each advertisement, so they are not in this table. Check the latest advertisement before you apply.";

/** "Which exam is right for you?" — guide by situation. */
export const geSituations = [
  {
    title: "You have passed matric",
    text: "Plenty of posts start at matric level: clerical and support jobs, drivers, constables and field staff. They come through commissions, testing services and departments. Our [matric level government jobs guide](/government-exams/matric-level-jobs) shows the usual subjects and how to read these ads. Pick one ad, note its subjects, and practise only those.",
  },
  {
    title: "You are a graduate aiming for federal officer posts",
    text: "That is the [CSS exam in Pakistan](/government-exams/css). It is mostly written, with an essay and precis, so it rewards reading and writing practice over memorising MCQs. Give it time. Meanwhile, [FPSC general recruitment](/government-exams/fpsc) advertises many other federal posts that use a shorter test, so keep an eye on both.",
  },
  {
    title: "You want an officer career in your own province",
    text: "Look at the [PMS exam](/government-exams/pms) of your province. Each commission runs it under its own rules, and the name is not always \"PMS\". Your domicile usually decides which one you can sit, so start with your own province's commission. In Punjab, read [PPSC's new 11-paper PMS pattern](/blog/pms-syllabus-2026-new-paper-pattern) for CCE 2026.",
  },
  {
    title: "You live in Khyber Pakhtunkhwa",
    text: "Your two main routes are KPPSC and ETEA. Before applying, go through the [KPPSC eligibility checklist](/government-exams/kppsc/eligibility) with the ad open beside you. Then follow the [KPPSC 8-week preparation plan](/government-exams/kppsc/preparation) and test yourself with [KPPSC online tests](/government-exams/kppsc/online-tests). Add KP affairs to your revision. Many students skip it.",
  },
  {
    title: "You live in Punjab",
    text: "Most provincial posts go through PPSC. Start with [PPSC MCQs by subject](/mcqs/ppsc) and the [PPSC past papers](/past-papers/ppsc) to see how the commission frames its questions. Keep a short list of Punjab facts next to your national GK notes.",
  },
  {
    title: "You live in Sindh, Balochistan or AJK",
    text: "Your commissions are SPSC, BPSC and AJKPSC. In Sindh, officer recruitment runs through the [SPSC Combined Competitive Examination](/government-exams/spsc/cce). For other posts, read each ad carefully, because the paper style differs from post to post.",
  },
  {
    title: "Your ad says the test is by NTS, OTS or a department",
    text: "Prepare for the testing service named in the ad, not for the department. The [NTS](/government-exams/nts) and [OTS](/government-exams/ots) pages explain how these tests usually run. Defence-related civilian posts have their own pages for [MOD](/government-exams/mod) and [ASF recruitment through FPSC](/government-exams/fpsc/asf).",
  },
];

export const geWhatChanges = [
  "Three things change from one exam to another, and each one changes how you should study.",
  "**The paper style.** Most commission and testing-service recruitment tests are objective, with MCQs. CSS and PMS are mostly written: essays, precis and long answers. Some senior provincial posts also use subjective papers. Practising MCQs for a written exam, or the other way round, wastes weeks.",
  "**The local content.** Provincial tests like to ask about their own province. A KPPSC paper may ask about KP districts; a PPSC paper about Punjab. Federal papers lean towards national institutions and world affairs.",
  "**The rules on paper.** Domicile, qualification, age and experience are set separately in each advertisement. Two ads for posts with the same name can ask for different things. Read the ad before you buy a single book.",
];

export const geToolsIntro =
  "Once you know your exam, practise with material set out by exam body. These are the main sections of PakLearners.";

export const geTools = [
  { title: "MCQs by exam and subject", path: "/mcqs", text: "Exam-wise MCQ sets for FPSC, PPSC, KPPSC, NTS and more, with answers." },
  { title: "Past papers by commission", path: "/past-papers", text: "See how each body words its questions and which topics come back." },
  { title: "Free online tests", path: "/online-tests", text: "Timed practice tests to build speed before test day." },
  { title: "Current affairs for exams", path: "/current-affairs", text: "Pakistan and world updates, monthly revision and daily MCQs." },
  { title: "Study resources", path: "/study-resources", text: "Syllabus notes, exam tips, study notes and interview help in one section." },
  { title: "Government job updates", path: "/jobs", text: "New job advertisements with posting dates and deadlines." },
];

export const geStudyResources = [
  { label: "exam syllabus guides", path: "/study-resources/syllabus" },
  { label: "exam tips", path: "/study-resources/exam-tips" },
  { label: "study notes", path: "/study-resources/study-notes" },
  { label: "books and PDFs", path: "/study-resources/books" },
  { label: "preparation guides", path: "/study-resources/preparation-guides" },
  { label: "interview preparation", path: "/study-resources/interview-preparation" },
];

export const geBeforeYouApply = [
  "Every figure that matters (age limit, qualification, fee, last date, number of posts) is set by the advertisement. It can change from one cycle to the next. Guides like ours help you prepare, but only the official ad binds you.",
  "Get the ad from the commission's or department's own website, or from a national newspaper. Download the PDF and keep it. Check the corrigendum section too, because commissions sometimes extend dates or fix errors after the first notice. If anyone asks for money to \"confirm\" your selection, walk away.",
];

/** Visible FAQ; FAQPage JSON-LD uses this exact array. 40–70 words each. */
export const geFaqs = [
  {
    q: "Can I apply to FPSC and a provincial commission at the same time?",
    a: "Usually, yes. Each advertisement is a separate process, so you can apply to a federal post and a provincial post in the same season as long as you meet the conditions of each ad. Watch the test dates. If two papers fall on the same day, you will have to choose one.",
  },
  {
    q: "Does my domicile decide which commission I can apply to?",
    a: "For provincial posts, mostly yes. Provincial commissions normally ask for a domicile of their own province, and some posts ask for a particular district or zone. Federal posts are open to candidates from across Pakistan, but the ad may divide posts by region. The domicile rule for your post is written in the ad itself.",
  },
  {
    q: "What is the difference between a public service commission and a testing service?",
    a: "A commission such as FPSC or PPSC recruits for the government. It advertises, tests, interviews and recommends candidates. A testing service such as NTS or OTS only conducts the test for an organisation that hired it, then returns the results. The appointment is made by that organisation.",
  },
  {
    q: "Should I prepare for CSS and PMS together?",
    a: "Many candidates do, because the compulsory papers cover similar ground: English essay and precis, current affairs, Pakistan affairs and Islamic studies. The difference is scale and rules. PMS adds provincial content and follows your province's commission. Read both advertisements before you choose optional subjects, so one set of preparation serves both.",
  },
  {
    q: "Why do two ads for the same post ask for different things?",
    a: "Because each department sets its own requirements. A post called \"Assistant\" in one department can have a different grade, qualification or test from an \"Assistant\" in another. Never assume one ad's rules apply to another. Read the qualification, age and domicile lines of every advertisement, even for a post you applied to before.",
  },
  {
    q: "How can I tell if a government job ad is genuine?",
    a: "Find the same ad on the official website of the commission or department, or in a national newspaper. Pay fees only through the method printed in the ad. Real commissions do not ask for money on WhatsApp or through agents. If a post is not listed on the official site, treat it as doubtful.",
  },
  {
    q: "What happens after I pass the written test?",
    a: "It depends on the post. Many commission posts move to an interview and document check, then a merit list. Some posts add a physical or skill test. CSS adds a medical examination and psychological assessment before the interview. The advertisement or the commission's notices tell you the next stage for your post.",
  },
  {
    q: "I failed a test. When can I try again?",
    a: "For most posts, you simply apply to the next advertisement if you still meet its conditions. There is no waiting period between different ads. CSS is different, because it has a limit on the number of attempts. Check the latest FPSC rules for that limit before planning another attempt.",
  },
  {
    q: "Are PakLearners MCQs the same as real exam questions?",
    a: "No. They are practice questions written and collected for revision, not official or leaked papers. Past papers show the style a commission uses, and our MCQs help you cover the topics in that style. Use both, and confirm any fact you are unsure of from a textbook or an official source.",
  },
];
