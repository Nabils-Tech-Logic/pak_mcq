/**
 * Single source of truth for /government-exams/css.
 * Used by the page (visible content), FaqSchema (JSON-LD) and the downloadable PDF.
 *
 * Inline links use markdown syntax: [anchor text](/path). Rendered by CssPillar.
 * FACT SAFETY: no dates, fees, age limits, marks, paper counts, vacancies or attempt limits.
 * Every factual statement is listed in MANUAL_TODO.md for manual verification.
 */

export const cssGuideMeta = {
  path: "/government-exams/css",
  h1: "CSS Exam in Pakistan: Complete Guide, Pattern and Preparation",
  title: "CSS Exam in Pakistan: Stages, Subjects & Prep",
  description:
    "CSS exam in Pakistan explained: what CSS is, exam stages, compulsory and optional subjects, eligibility, an 8-step prep plan and FAQs.",
  datePublished: "2026-08-20",
  dateModified: "2026-12-10",
  dateModifiedLabel: "10 December 2026",
  pdfPath: "/downloads/css-exam-in-pakistan-guide.pdf",
};

export const cssGuideIntro = [
  "The CSS exam in Pakistan is one of the most respected competitive exams in the country and the main route into many senior federal government jobs. This guide explains what CSS is, how the exam works, which subjects you study, who can apply and how to prepare step by step.",
];

/**
 * Sections in page order. Each block:
 *  { type: "p", text } | { type: "ul" | "ol", items: [] } | { type: "h3", text }
 */
export const cssGuideSections = [
  {
    id: "what-is-css",
    title: "What is CSS (Central Superior Services)?",
    blocks: [
      {
        type: "p",
        text: "CSS stands for Central Superior Services. It is a competitive exam held by the Federal Public Service Commission ([FPSC](/government-exams/fpsc)) to select officers for the federal civil service of Pakistan. Successful candidates usually begin their careers as BS-17 officers.",
      },
      {
        type: "p",
        text: "CSS officers serve in different occupational groups, such as the Pakistan Administrative Service, the Police Service of Pakistan and the Foreign Service of Pakistan, among others. The groups and the number of posts offered can change from year to year, so always read the official advertisement. If you are aiming for a field post, read [how to become an assistant commissioner in Pakistan](/blog/how-to-become-assistant-commissioner-in-pakistan).",
      },
      {
        type: "p",
        text: "Unlike many MCQ-only government tests, CSS is mainly a written exam with an essay, a precis and long answers, so clear thinking and good English matter a lot.",
      },
    ],
  },
  {
    id: "stages",
    title: "Stages of the CSS Exam",
    blocks: [
      {
        type: "p",
        text: "Before the main exam, FPSC holds an MCQ-Based Preliminary Test (MPT) as a screening step, and only candidates who pass it can sit the written exam. Our [CSS MPT 2027 date, format and preparation guide](/blog/css-mpt-2027-date-format-preparation-guide) covers the latest cycle. After the MPT, the selection process has four main stages.",
      },
      { type: "h3", text: "1. Written exam" },
      {
        type: "p",
        text: "The biggest stage. You sit compulsory papers plus optional papers you choose yourself. Answers are descriptive, so you need knowledge and the ability to write clearly within time.",
      },
      { type: "h3", text: "2. Medical examination" },
      {
        type: "p",
        text: "Candidates who pass the written exam are called for a medical check to confirm they are fit for government service.",
      },
      { type: "h3", text: "3. Psychological assessment" },
      {
        type: "p",
        text: "This stage looks at your personality, judgement and suitability for public service. There is nothing to memorise; being honest, calm and natural works best.",
      },
      { type: "h3", text: "4. Interview (viva voce)" },
      {
        type: "p",
        text: "A panel asks about you, your subjects, current issues and why you want to join the civil service. Allocation to service groups then follows overall merit and your stated preferences.",
      },
    ],
  },
  {
    id: "subjects",
    title: "CSS Subjects: Compulsory and Optional",
    blocks: [
      {
        type: "p",
        text: "The CSS written exam has two parts: compulsory subjects that everyone takes, and optional subjects that you choose.",
      },
      { type: "h3", text: "Compulsory subjects" },
      {
        type: "p",
        text: "The compulsory papers test your English, general knowledge and understanding of Pakistan and the world:",
      },
      {
        type: "ul",
        items: [
          "English Essay",
          "English (Precis and Composition)",
          "General Science and Ability",
          "Current Affairs",
          "Pakistan Affairs",
          "Islamic Studies or Comparative Religion",
        ],
      },
      { type: "h3", text: "Optional subjects" },
      {
        type: "p",
        text: "You also pick optional subjects from groups listed by FPSC, with rules on how many you can take from each group. Choose subjects you know or enjoy, and check the latest FPSC syllabus first, as subjects, marks and group rules can change.",
      },
    ],
  },
  {
    id: "eligibility",
    title: "Who Can Apply for CSS? (Eligibility)",
    blocks: [
      {
        type: "p",
        text: "In general, CSS is open to Pakistani citizens who hold a bachelor's degree from a recognised university and fall within the age limit set by FPSC. There is also a limit on how many times you can attempt the exam, and some categories of candidates may get age relaxation.",
      },
      {
        type: "p",
        text: "These rules are updated from time to time, so we do not list exact figures here. Before you apply, read the latest CSS advertisement and rules on the [official FPSC website](https://www.fpsc.gov.pk) to confirm the age limit, required degree, number of attempts allowed, fee and deadlines.",
      },
    ],
  },
  {
    id: "preparation",
    title: "CSS Preparation Roadmap: 8 Practical Steps",
    blocks: [
      {
        type: "p",
        text: "There is no single right way to prepare for CSS, but a steady plan helps. Adjust this roadmap to your own schedule.",
      },
      { type: "h3", text: "Step 1: Understand the syllabus and pattern" },
      {
        type: "p",
        text: "Get the latest FPSC syllabus and list every topic in each paper. This becomes your study map and keeps you away from untested material.",
      },
      { type: "h3", text: "Step 2: Build essay and precis skills" },
      {
        type: "p",
        text: "English papers decide many results. Write a full essay every week, practise precis and grammar, get honest feedback from a teacher, and sharpen basics with our [English grammar and vocabulary MCQs](/category/english).",
      },
      { type: "h3", text: "Step 3: Follow current affairs daily" },
      {
        type: "p",
        text: "Read a newspaper daily and keep short notes by theme, such as economy, foreign policy and climate. Our [latest current affairs updates](/current-affairs) help you revise key events quickly.",
      },
      { type: "h3", text: "Step 4: Master Pakistan Affairs" },
      {
        type: "p",
        text: "Study the Pakistan Movement, constitutional history, economy and foreign relations, and link past events to today's problems. Test yourself with our [Pakistan Studies MCQs](/category/pak-study).",
      },
      { type: "h3", text: "Step 5: Prepare Islamic Studies thoroughly" },
      {
        type: "p",
        text: "Cover basic beliefs, the life of the Holy Prophet (PBUH) and how Islamic teachings apply to modern issues. Use our [Islamic Studies MCQs](/category/islamic-studies) for regular revision.",
      },
      { type: "h3", text: "Step 6: Strengthen General Science and Ability" },
      {
        type: "p",
        text: "Revise everyday science, basic maths and reasoning with short daily practice. Our [general knowledge MCQs](/category/general-knowledge) are handy for quick practice.",
      },
      { type: "h3", text: "Step 7: Solve past papers" },
      {
        type: "p",
        text: "[FPSC past papers](/past-papers/fpsc) show the question style and repeating topics. Attempt them under timed conditions.",
      },
      { type: "h3", text: "Step 8: Take mock tests and revise" },
      {
        type: "p",
        text: "Take [FPSC online practice tests](/online-tests/fpsc) and full mock papers to build speed, and keep the last weeks for revising weak areas only.",
      },
    ],
  },
  {
    id: "paklearners",
    title: "How PakLearners Helps You Prepare for CSS",
    blocks: [
      {
        type: "p",
        text: "For CSS preparation on PakLearners you can use:",
      },
      {
        type: "ul",
        items: [
          "[FPSC MCQs](/mcqs/fpsc) – topic-wise practice, useful for the MPT.",
          "[FPSC past papers](/past-papers/fpsc) – real exam style.",
          "[FPSC online tests](/online-tests/fpsc) – timed tests with instant results.",
          "[Current affairs](/current-affairs) – national and world updates.",
          "[FPSC complete exam guide](/government-exams/fpsc) – the commission and its other exams.",
          "[All government exams in Pakistan](/government-exams) – compare CSS with PMS, PPSC and KPPSC.",
        ],
      },
      {
        type: "p",
        text: "Considering provincial service too? CSS is federal (FPSC), while PMS is held by provincial commissions; see our [PMS exam guide](/government-exams/pms). Still deciding? Read [CSS vs PMS: which exam to choose](/blog/css-vs-pms-which-is-easier).",
      },
    ],
  },
];

/** Visible FAQ — FAQPage JSON-LD uses this exact array, so text always matches. */
export const cssFaqs = [
  {
    q: "What is the CSS exam in Pakistan?",
    a: "The CSS (Central Superior Services) exam is a competitive exam held by the Federal Public Service Commission to recruit officers for Pakistan's federal civil service. Successful candidates join occupational groups such as the Pakistan Administrative Service, the Police Service of Pakistan and the Foreign Service of Pakistan. It is mainly a written exam, followed by medical, psychological and interview stages.",
  },
  {
    q: "Who conducts the CSS exam?",
    a: "The CSS exam is conducted by the Federal Public Service Commission (FPSC), Islamabad. FPSC publishes the advertisement, accepts applications, holds the screening test and the written exam, and then runs the psychological assessment and interview. Always use the official FPSC website, fpsc.gov.pk, for the latest notices, dates and rules.",
  },
  {
    q: "How many stages does the CSS exam have?",
    a: "After the MCQ-based screening test (MPT), the CSS selection process has four main stages: the written exam, a medical examination, a psychological assessment and a final interview (viva voce). Candidates must clear each stage to move to the next. Allocation to service groups depends on overall merit and the preferences the candidate gives.",
  },
  {
    q: "Is the CSS exam hard to pass?",
    a: "Yes, CSS is considered one of the toughest exams in Pakistan because the papers are descriptive and the competition is strong. Many candidates find the English Essay and Precis papers the hardest. With a clear plan, regular writing practice, steady current affairs reading and enough revision time, passing is very possible.",
  },
  {
    q: "How should I start preparing for CSS?",
    a: "Start by reading the latest syllabus on the FPSC website and choosing your optional subjects carefully. Then build a daily routine: read a newspaper, write essays and precis regularly, and study one compulsory subject at a time. Solve past papers early so you understand the exam style, and take timed mock tests before the real exam.",
  },
  {
    q: "Where can I find CSS past papers?",
    a: "You can practise with FPSC past papers on PakLearners, along with topic-wise MCQs and timed online tests. Past papers show the types of questions asked and the topics that repeat, which helps you plan your study. For official papers and syllabus documents, check the FPSC website directly.",
  },
];

export const cssDisclaimer =
  "PakLearners is an independent study aid and is not an official website of FPSC or the Government of Pakistan. Exam dates, fees, age limits, eligibility, syllabus and rules can change at any time. Always confirm the latest CSS advertisement and rules on the [official FPSC website](https://www.fpsc.gov.pk) before you apply.";
