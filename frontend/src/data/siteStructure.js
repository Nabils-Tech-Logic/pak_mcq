/** Topical authority site map — single source of truth for nav + hub pages */

export const siteSections = {
  "government-exams": {
    slug: "government-exams",
    title: "Government Exams",
    headline: "Pakistan Government Exams Preparation",
    description:
      "Prepare for FPSC, MOD, PPSC, KPPSC, ETEA, NTS, OTS, SPSC, BPSC and AJKPSC with focused MCQs, past papers, online tests and job updates.",
    links: [
      { name: "FPSC", path: "/government-exams/fpsc", note: "Federal Public Service Commission" },
      { name: "MOD", path: "/government-exams/mod", note: "Ministry of Defence" },
      { name: "PPSC", path: "/government-exams/ppsc", note: "Punjab Public Service Commission" },
      { name: "KPPSC", path: "/government-exams/kppsc", note: "Khyber Pakhtunkhwa PSC" },
      { name: "BPSC", path: "/government-exams/bpsc", note: "Balochistan Public Service Commission" },
      { name: "SPSC", path: "/government-exams/spsc", note: "Sindh Public Service Commission" },
      { name: "AJKPSC", path: "/government-exams/ajkpsc", note: "Azad Jammu & Kashmir PSC" },
      { name: "NTS", path: "/government-exams/nts", note: "National Testing Service" },
      { name: "OTS", path: "/government-exams/ots", note: "Open Testing Service" },
      { name: "ETEA", path: "/government-exams/etea", note: "Educational Testing & Evaluation Agency" },
      { name: "PMS", path: "/government-exams/pms", note: "Provincial Management Service" },
      { name: "CSS", path: "/government-exams/css", note: "Central Superior Services" },
    ],
    related: [
      { name: "Browse MCQs", path: "/mcqs" },
      { name: "Past Papers", path: "/past-papers" },
      { name: "Online Tests", path: "/online-tests" },
      { name: "Latest Jobs", path: "/jobs" },
    ],
  },
  mcqs: {
    slug: "mcqs",
    title: "MCQs",
    headline: "Exam-Wise MCQs for Competitive Exams",
    description:
      "Practice FPSC, MOD, PPSC, KPPSC, ETEA, NTS, SPSC, BPSC and AJKPSC MCQs with focused question banks for each commission.",
    links: [
      { name: "FPSC MCQs", path: "/mcqs/fpsc", note: "Federal Public Service Commission" },
      { name: "MOD MCQs", path: "/mcqs/mod", note: "Ministry of Defence" },
      { name: "PPSC MCQs", path: "/mcqs/ppsc", note: "Punjab Public Service Commission" },
      { name: "KPPSC MCQs", path: "/mcqs/kppsc", note: "Khyber Pakhtunkhwa PSC" },
      { name: "ETEA MCQs", path: "/mcqs/etea", note: "Educational Testing & Evaluation Agency" },
      { name: "NTS MCQs", path: "/mcqs/nts", note: "National Testing Service" },
      { name: "SPSC MCQs", path: "/mcqs/spsc", note: "Sindh Public Service Commission" },
      { name: "BPSC MCQs", path: "/mcqs/bpsc", note: "Balochistan Public Service Commission" },
      { name: "AJKPSC MCQs", path: "/mcqs/ajkpsc", note: "Azad Jammu & Kashmir PSC" },
    ],
    related: [
      { name: "Government Exams", path: "/government-exams" },
      { name: "Online Tests", path: "/online-tests" },
      { name: "Current Affairs", path: "/current-affairs" },
      { name: "Study Resources", path: "/study-resources" },
    ],
  },
  "online-tests": {
    slug: "online-tests",
    title: "Online Tests",
    headline: "Free Online Tests for Exam Practice",
    description:
      "Attempt timed online tests for FPSC, MOD, PPSC, KPPSC, ETEA, NTS, SPSC, BPSC and AJKPSC to improve speed and accuracy.",
    links: [
      { name: "FPSC Tests", path: "/online-tests/fpsc", note: "Federal Public Service Commission" },
      { name: "MOD Tests", path: "/online-tests/mod", note: "Ministry of Defence" },
      { name: "PPSC Tests", path: "/online-tests/ppsc", note: "Punjab Public Service Commission" },
      { name: "KPPSC Tests", path: "/government-exams/kppsc/online-tests", note: "Khyber Pakhtunkhwa PSC" },
      { name: "ETEA Tests", path: "/online-tests/etea", note: "Educational Testing & Evaluation Agency" },
      { name: "NTS Tests", path: "/online-tests/nts", note: "National Testing Service" },
      { name: "SPSC Tests", path: "/online-tests/spsc", note: "Sindh Public Service Commission" },
      { name: "BPSC Tests", path: "/online-tests/bpsc", note: "Balochistan Public Service Commission" },
      { name: "AJKPSC Tests", path: "/online-tests/ajkpsc", note: "Azad Jammu & Kashmir PSC" },
    ],
    related: [
      { name: "MCQs Practice", path: "/mcqs" },
      { name: "Past Papers", path: "/past-papers" },
      { name: "Government Exams", path: "/government-exams" },
    ],
  },
  "past-papers": {
    slug: "past-papers",
    title: "Past Papers",
    headline: "Past Papers Collection for Competitive Exams",
    description:
      "Access FPSC, MOD, PPSC, KPPSC, ETEA, NTS, SPSC, BPSC and AJKPSC past papers to understand exam patterns and most repeated questions.",
    links: [
      { name: "FPSC Past Papers", path: "/past-papers/fpsc", note: "Federal Public Service Commission" },
      { name: "MOD Past Papers", path: "/past-papers/mod", note: "Ministry of Defence" },
      { name: "PPSC Past Papers", path: "/past-papers/ppsc", note: "Punjab Public Service Commission" },
      { name: "KPPSC Past Papers", path: "/past-papers/kppsc", note: "Khyber Pakhtunkhwa PSC" },
      { name: "ETEA Past Papers", path: "/past-papers/etea", note: "Educational Testing & Evaluation Agency" },
      { name: "NTS Past Papers", path: "/past-papers/nts", note: "National Testing Service" },
      { name: "SPSC Past Papers", path: "/past-papers/spsc", note: "Sindh Public Service Commission" },
      { name: "BPSC Past Papers", path: "/past-papers/bpsc", note: "Balochistan Public Service Commission" },
      { name: "AJKPSC Past Papers", path: "/past-papers/ajkpsc", note: "Azad Jammu & Kashmir PSC" },
    ],
    related: [
      { name: "Online Tests", path: "/online-tests" },
      { name: "MCQs", path: "/mcqs" },
      { name: "Jobs", path: "/jobs" },
    ],
  },
  "current-affairs": {
    slug: "current-affairs",
    title: "Current Affairs",
    headline: "Daily & Monthly Current Affairs for Exams",
    description:
      "Stay updated with Pakistan affairs, international affairs and important current affairs MCQs for competitive exams.",
    links: [
      { name: "Daily Current Affairs", path: "/current-affairs/daily", note: "Daily updates for exams" },
      { name: "Monthly Current Affairs", path: "/current-affairs/monthly", note: "Month-wise revision" },
      { name: "December 2026 Current Affairs MCQs", path: "/current-affairs/december-2026-mcqs", note: "With answers, updated weekly" },
      { name: "International Affairs", path: "/current-affairs/international", note: "World current affairs" },
      { name: "Pakistan Affairs", path: "/current-affairs/pakistan", note: "Pakistan current affairs" },
      { name: "Important MCQs", path: "/current-affairs/important-mcqs", note: "Most expected MCQs" },
    ],
    related: [
      { name: "MCQs", path: "/mcqs" },
      { name: "Blog", path: "/blog" },
      { name: "Online Tests", path: "/online-tests" },
    ],
  },
  "study-resources": {
    slug: "study-resources",
    title: "Study Resources",
    headline: "Study Notes, Guides, Books & Exam Tips",
    description:
      "Download study notes, preparation guides, interview material, books & PDFs, syllabus outlines and exam tips.",
    links: [
      { name: "Study Notes", path: "/study-resources/study-notes", note: "Subject-wise notes" },
      { name: "Preparation Guides", path: "/study-resources/preparation-guides", note: "Exam prep roadmaps" },
      { name: "Interview Preparation", path: "/study-resources/interview-preparation", note: "Viva & interview tips" },
      { name: "Books & PDFs", path: "/study-resources/books", note: "Downloadable e-books" },
      { name: "Syllabus", path: "/study-resources/syllabus", note: "Exam syllabi" },
      { name: "Exam Tips", path: "/study-resources/exam-tips", note: "Smart prep tips" },
    ],
    related: [
      { name: "MCQs", path: "/mcqs" },
      { name: "Past Papers", path: "/past-papers" },
      { name: "Government Exams", path: "/government-exams" },
    ],
  },
};

/** Individual exam pillar pages under /government-exams/:slug */
export const governmentExamPillars = {
  fpsc: {
    slug: "fpsc",
    name: "FPSC",
    fullName: "Federal Public Service Commission",
    headline: "FPSC Exams in Pakistan – Complete Guide & Preparation",
    description:
      "Complete guide to FPSC exams — eligibility, syllabus, exam pattern, recruitment process, past papers and preparation strategy.",
  },
  css: {
    slug: "css",
    name: "CSS",
    fullName: "Central Superior Services",
    headline: "CSS Exam Preparation",
    description:
      "Prepare for CSS with compulsory and optional subject guidance, past paper trends, and long-term study planning.",
  },
  ppsc: {
    slug: "ppsc",
    name: "PPSC",
    fullName: "Punjab Public Service Commission",
    headline: "PPSC Exams in Pakistan – Complete Guide & Preparation",
    description:
      "Complete guide to PPSC exams — eligibility, syllabus, exam pattern, recruitment process, past papers and preparation strategy.",
  },
  pms: {
    slug: "pms",
    name: "PMS",
    fullName: "Provincial Management Service",
    headline: "PMS Exam Preparation",
    description:
      "Prepare for PMS with compulsory subjects, optional guidance, and province-focused competitive exam practice.",
  },
  kppsc: {
    slug: "kppsc",
    name: "KPPSC",
    fullName: "Khyber Pakhtunkhwa Public Service Commission",
    headline: "KPPSC Exams in Pakistan – Complete Guide & Preparation",
    description:
      "Complete guide to KPPSC exams — eligibility, syllabus, exam pattern, recruitment process, past papers and preparation strategy.",
  },
  etea: {
    slug: "etea",
    name: "ETEA",
    fullName: "Educational Testing & Evaluation Agency",
    headline: "ETEA Exam Preparation",
    description:
      "Prepare for ETEA tests with subject-wise MCQs, practice tests and study resources.",
  },
  nts: {
    slug: "nts",
    name: "NTS",
    fullName: "National Testing Service",
    headline: "NTS Exam Preparation",
    description:
      "Prepare for NTS tests with General Knowledge, English, Analytical and subject MCQs.",
  },
  spsc: {
    slug: "spsc",
    name: "SPSC",
    fullName: "Sindh Public Service Commission",
    headline: "SPSC Exam Preparation",
    description:
      "Prepare for Sindh Public Service Commission exams with MCQs, past papers and online tests.",
  },
  bpsc: {
    slug: "bpsc",
    name: "BPSC",
    fullName: "Balochistan Public Service Commission",
    headline: "BPSC Exam Preparation",
    description:
      "Prepare for Balochistan Public Service Commission exams with practice material and job updates.",
  },
  ajkpsc: {
    slug: "ajkpsc",
    name: "AJKPSC",
    fullName: "Azad Jammu & Kashmir Public Service Commission",
    headline: "AJKPSC Exam Preparation",
    description:
      "Prepare for AJKPSC exams with MCQs, past papers guidance and study resources.",
  },
  ots: {
    slug: "ots",
    name: "OTS",
    fullName: "Open Testing Service",
    headline: "OTS Tests in Pakistan – Jobs & MCQs Preparation",
    description:
      "Prepare for OTS recruitment and admission tests with MCQs, past papers guidance and study resources.",
  },
  mod: {
    slug: "mod",
    name: "MOD",
    fullName: "Ministry of Defence",
    headline: "MOD Jobs in Pakistan – Complete Guide, Eligibility & Test Preparation",
    description:
      "Complete guide to Ministry of Defence (MOD) jobs in Pakistan — eligibility, recruitment process, test pattern, syllabus, and preparation strategy for BS-01 to BS-18 civilian posts.",
  },
};

/** Maps MCQ category slugs to government exam guide pages for SEO breadcrumbs & internal linking */
export const examCategoryMap = {
  "kppsc-exams": {
    label: "KPPSC",
    guidePath: "/government-exams/kppsc",
    mcqsPath: "/mcqs/kppsc",
    pastPapersPath: "/past-papers/kppsc",
    intro:
      "Browse KPPSC MCQs by post category — PMS, assistant, lecturer, medical officer and more. For eligibility, syllabus and preparation strategy, see our complete KPPSC exam guide.",
  },
  kppsc: {
    label: "KPPSC",
    guidePath: "/government-exams/kppsc",
    mcqsPath: "/mcqs/kppsc",
    pastPapersPath: "/past-papers/kppsc",
    intro:
      "Practice KPPSC MCQs organized by post type. Use our KPPSC guide for syllabus, eligibility and past papers alongside category-wise question practice.",
  },
  "fpsc-exams": {
    label: "FPSC",
    guidePath: "/government-exams/fpsc",
    mcqsPath: "/mcqs/fpsc",
    pastPapersPath: "/past-papers/fpsc",
    intro:
      "Practice FPSC MCQs by post category. Visit our FPSC exam guide for eligibility, syllabus and preparation resources.",
  },
  fpsc: {
    label: "FPSC",
    guidePath: "/government-exams/fpsc",
    mcqsPath: "/mcqs/fpsc",
    pastPapersPath: "/past-papers/fpsc",
    intro:
      "Practice FPSC MCQs organized by category. See our complete FPSC guide for exam pattern and preparation strategy.",
  },
  "ppsc-exams": {
    label: "PPSC",
    guidePath: "/government-exams/ppsc",
    mcqsPath: "/mcqs/ppsc",
    pastPapersPath: "/past-papers/ppsc",
    intro:
      "Browse PPSC MCQs by post category. Our PPSC exam guide covers eligibility, syllabus and past papers.",
  },
  ppsc: {
    label: "PPSC",
    guidePath: "/government-exams/ppsc",
    mcqsPath: "/mcqs/ppsc",
    pastPapersPath: "/past-papers/ppsc",
    intro:
      "Practice PPSC MCQs by category. See our PPSC guide for complete exam preparation resources.",
  },
};

/** Individual MCQ pillar pages under /mcqs/:slug (same exams as government-exams) */
export const mcqExamPillars = {
  fpsc: {
    slug: "fpsc",
    name: "FPSC",
    fullName: "Federal Public Service Commission",
    headline: "FPSC MCQs Practice",
    description:
      "Practise FPSC MCQs by subject — General Knowledge, Pakistan Studies, Islamic Studies and Everyday Science — with answers, plus links to FPSC past papers and tests.",
  },
  ppsc: {
    slug: "ppsc",
    name: "PPSC",
    fullName: "Punjab Public Service Commission",
    headline: "PPSC MCQs Practice",
    description:
      "Practise PPSC MCQs for Punjab government jobs by subject, with answers. Links to PPSC past papers, online tests and the full PPSC exam guide.",
  },
  kppsc: {
    slug: "kppsc",
    name: "KPPSC",
    fullName: "Khyber Pakhtunkhwa Public Service Commission",
    headline: "KPPSC MCQs – Practice Questions with Answers",
    seoTitle:
      "KPPSC MCQs – 50 Practice Questions & Answers",
    description:
      "Practice 50 KPPSC MCQs with answers covering Pakistan Studies, General Knowledge, Islamic Studies, Everyday Science, English and Computer. Free KPPSC MCQ practice with explanations.",
    metaDescription:
      "Practice 50 KPPSC MCQs with answers on Pakistan Studies, GK, Islamiat, Everyday Science, English and Computer. Free KPPSC practice with explanations.",
  },
  etea: {
    slug: "etea",
    name: "ETEA",
    fullName: "Educational Testing & Evaluation Agency",
    headline: "ETEA MCQs Practice",
    description:
      "Practise ETEA MCQs for KP recruitment tests by subject, with answers. Links to the ETEA exam guide, past papers and online tests.",
  },
  nts: {
    slug: "nts",
    name: "NTS",
    fullName: "National Testing Service",
    headline: "NTS MCQs Practice",
    description:
      "Practise NTS MCQs by subject with answers for NTS-conducted recruitment tests, plus links to the NTS guide, past papers and online tests.",
  },
  spsc: {
    slug: "spsc",
    name: "SPSC",
    fullName: "Sindh Public Service Commission",
    headline: "SPSC MCQs Practice",
    description:
      "Practise SPSC MCQs for Sindh government jobs by subject, with answers. Links to the SPSC exam guide, past papers and online tests.",
  },
  bpsc: {
    slug: "bpsc",
    name: "BPSC",
    fullName: "Balochistan Public Service Commission",
    headline: "BPSC MCQs Practice",
    description:
      "Practise BPSC MCQs for Balochistan government jobs by subject, with answers. Links to the BPSC guide, past papers and online tests.",
  },
  mod: {
    slug: "mod",
    name: "MOD",
    fullName: "Ministry of Defence",
    headline: "MOD MCQs – Practice Questions with Answers",
    seoTitle: "MOD MCQs – 30 Practice Questions with Answers",
    description:
      "Practice 30 MOD MCQs with answers — General Knowledge, Pakistan Studies, English, Math/Reasoning, and Islamic Studies for the Ministry of Defence screening test.",
    metaDescription:
      "Practice 30 MOD MCQs with answers — General Knowledge, Pakistan Studies, English, Math/Reasoning and Islamic Studies for the Ministry of Defence test.",
  },
  ajkpsc: {
    slug: "ajkpsc",
    name: "AJKPSC",
    fullName: "Azad Jammu & Kashmir Public Service Commission",
    headline: "AJKPSC MCQs – Practice Questions with Answers",
    seoTitle:
      "AJKPSC MCQs – 20 Practice Questions & Answers",
    description:
      "Practice 20 AJKPSC MCQs with answers — Azad Kashmir general knowledge, Pakistan Studies, Islamic Studies, Science and English. Free MCQ practice for AJKPSC exams.",
    metaDescription:
      "Practice 20 AJKPSC MCQs with answers — Azad Kashmir GK, Pakistan Studies, Islamic Studies, Science and English. Free practice for AJKPSC exams.",
  },
};

const examMeta = [
  { slug: "fpsc", name: "FPSC", fullName: "Federal Public Service Commission" },
  { slug: "ppsc", name: "PPSC", fullName: "Punjab Public Service Commission" },
  { slug: "kppsc", name: "KPPSC", fullName: "Khyber Pakhtunkhwa Public Service Commission" },
  { slug: "etea", name: "ETEA", fullName: "Educational Testing & Evaluation Agency" },
  { slug: "nts", name: "NTS", fullName: "National Testing Service" },
  { slug: "spsc", name: "SPSC", fullName: "Sindh Public Service Commission" },
  { slug: "bpsc", name: "BPSC", fullName: "Balochistan Public Service Commission" },
  { slug: "ajkpsc", name: "AJKPSC", fullName: "Azad Jammu & Kashmir Public Service Commission" },
];

const buildExamPillars = (headlineSuffix, descriptionFn) =>
  Object.fromEntries(
    examMeta.map((e) => [
      e.slug,
      {
        ...e,
        headline: `${e.name} ${headlineSuffix}`,
        description: descriptionFn(e),
      },
    ])
  );

/** Past paper pillars: /past-papers/:slug */
export const pastPaperPillars = {
  ...buildExamPillars(
    "Past Papers",
    (e) =>
      `How to use ${e.name} past papers for preparation, with subject MCQ banks and links to the ${e.name} exam guide and online tests.`
  ),
  ajkpsc: {
    slug: "ajkpsc",
    name: "AJKPSC",
    fullName: "Azad Jammu & Kashmir Public Service Commission",
    headline: "AJKPSC Past Papers – Preparation Guide",
    seoTitle:
      "AJKPSC Past Papers – Preparation Guide",
    description:
      "Everything you need to know about AJKPSC past papers — why they matter, how to analyze them, and how to prepare for AJKPSC exams while papers are added to this page.",
    metaDescription:
      "AJKPSC past papers guide — why they matter, how to analyse them and how to prepare for AJKPSC exams while papers are added to this page.",
  },
  mod: {
    slug: "mod",
    name: "MOD",
    fullName: "Ministry of Defence",
    headline: "MOD Past Papers – Preparation Guide & Sample Practice Questions",
    seoTitle: "MOD Past Papers – Sample Questions & Guide",
    description:
      "MOD past papers guide for Ministry of Defence recruitment tests — how to prepare, what to expect, and sample practice questions in the style of MOD's screening test.",
    metaDescription:
      "MOD past papers guide for Ministry of Defence recruitment tests — how to prepare, what to expect and sample questions in the style of the MOD screening test.",
  },
};

/** Online test pillars: /online-tests/:slug */
export const onlineTestPillars = {
  ...buildExamPillars(
    "Online Tests",
    (e) =>
      `Free online practice tests for ${e.name} preparation — timed quizzes, subject MCQ banks with quiz mode, and links to ${e.name} MCQs.`
  ),
  mod: {
    slug: "mod",
    name: "MOD",
    fullName: "Ministry of Defence",
    headline: "MOD Online Test – Timed Mock Practice for Ministry of Defence Screening",
    seoTitle: "MOD Online Test – Free Timed Mock Test",
    description:
      "Practice with a free MOD online mock test — timed, exam-style questions to build speed and accuracy for the Ministry of Defence screening test. Track your progress before test day.",
    metaDescription:
      "Take a free MOD online mock test — timed, exam-style questions to build speed and accuracy for the Ministry of Defence screening test.",
  },
};

/** Current affairs pillars: /current-affairs/:slug */
export const currentAffairsPillars = {
  daily: {
    slug: "daily",
    name: "Daily Current Affairs",
    headline: "Daily Current Affairs",
    description:
      "How to follow daily current affairs for FPSC, PPSC, KPPSC and NTS tests, with Pakistan and world affairs MCQs and the latest exam updates.",
  },
  monthly: {
    slug: "monthly",
    name: "Monthly Current Affairs",
    headline: "Monthly Current Affairs",
    description:
      "Revise current affairs month by month for competitive exams — a monthly routine, Pakistan and world affairs MCQs, and the latest exam guides.",
  },
  international: {
    slug: "international",
    name: "International Affairs",
    headline: "International Current Affairs",
    description:
      "International current affairs for competitive exams — what to track, world affairs MCQs and related general knowledge practice.",
  },
  pakistan: {
    slug: "pakistan",
    name: "Pakistan Affairs",
    headline: "Pakistan Current Affairs",
    description:
      "Pakistan current affairs for competitive exams — what to track, Pakistan affairs MCQs and links to related Pakistan Studies practice.",
  },
  "important-mcqs": {
    slug: "important-mcqs",
    name: "Important MCQs",
    headline: "Important Current Affairs MCQs",
    description:
      "Important current affairs MCQs for competitive exams, how to revise them, and the Pakistan and world affairs question banks on PakLearners.",
  },
};

/** Study resource pillars: /study-resources/:slug (books uses EBooks page) */
export const studyResourcePillars = {
  "study-notes": {
    slug: "study-notes",
    seoTitle: "Study Notes for Competitive Exams",
    name: "Study Notes",
    headline: "Study Notes",
    description:
      "Subject-wise study notes and guides for competitive exams in Pakistan, with links to MCQ banks, past papers and exam guides.",
  },
  "preparation-guides": {
    slug: "preparation-guides",
    name: "Preparation Guides",
    headline: "Preparation Guides",
    description:
      "Step-by-step preparation guides for FPSC, PPSC, KPPSC, CSS and ETEA exams, with study plans and links to practice MCQs.",
  },
  "interview-preparation": {
    slug: "interview-preparation",
    name: "Interview Preparation",
    headline: "Interview Preparation",
    description:
      "Interview and viva preparation for government jobs in Pakistan — how to prepare, common question areas and related exam guides.",
  },
  syllabus: {
    slug: "syllabus",
    seoTitle: "Exam Syllabus – FPSC, PPSC, KPPSC & CSS",
    name: "Syllabus",
    headline: "Exam Syllabus",
    description:
      "Where to find the syllabus for FPSC, PPSC, KPPSC, CSS and ETEA exams, how to read it, and the matching MCQ practice on PakLearners.",
  },
  "exam-tips": {
    slug: "exam-tips",
    seoTitle: "Exam Tips for MCQ-Based Government Tests",
    name: "Exam Tips",
    headline: "Exam Tips",
    description:
      "Practical exam tips for MCQ-based government tests in Pakistan — time management, revision routines and test-day habits.",
  },
};

export const navMenu = [
  { name: "Home", path: "/" },
  {
    name: "Government Exams",
    path: "/government-exams",
    children: siteSections["government-exams"].links.map((l) => ({
      name: l.name,
      path: l.path,
    })),
  },
  {
    name: "MCQs",
    path: "/mcqs",
    children: siteSections.mcqs.links.map((l) => ({
      name: l.name.replace(" MCQs", ""),
      path: l.path,
    })),
  },
  {
    name: "Past Papers",
    path: "/past-papers",
    children: siteSections["past-papers"].links.map((l) => ({
      name: l.name.replace(" Past Papers", ""),
      path: l.path,
    })),
  },
  {
    name: "Online Tests",
    path: "/online-tests",
    children: siteSections["online-tests"].links.map((l) => ({
      name: l.name.replace(" Tests", ""),
      path: l.path,
    })),
  },
  {
    name: "Current Affairs",
    path: "/current-affairs",
    children: siteSections["current-affairs"].links.map((l) => ({
      name: l.name,
      path: l.path,
    })),
  },
  {
    name: "Study Resources",
    path: "/study-resources",
    children: siteSections["study-resources"].links.map((l) => ({
      name: l.name,
      path: l.path,
    })),
  },
  { name: "Jobs", path: "/jobs" },
  { name: "Blog", path: "/blog" },
  { name: "About", path: "/about" },
  { name: "Contact", path: "/contact" },
];

export const footerLinks = [
  { name: "Home", path: "/" },
  { name: "MCQs", path: "/mcqs" },
  { name: "Jobs", path: "/jobs" },
  { name: "Blog", path: "/blog" },
  { name: "About", path: "/about" },
  { name: "Contact", path: "/contact" },
  { name: "Privacy Policy", path: "/privacy-policy" },
  { name: "Editorial Policy", path: "/editorial-policy" },
  { name: "Disclaimer", path: "/disclaimer" },
];
