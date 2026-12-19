/**
 * Single source of truth for /government-exams/pms
 * (visible content, FAQ JSON-LD and the PDF download).
 *
 * Block types: { type: "p" | "h3", text } | { type: "ul", items } | { type: "table", head, rows }
 * Inline links: [anchor](/path). Bold: **text**.
 * FACT SAFETY: no dates, fees, ages, marks, seats, paper counts, attempts or syllabus details.
 * Every factual statement is listed in MANUAL_TODO.md.
 */

export const pmsGuideMeta = {
  path: "/government-exams/pms",
  h1: "PMS Exam in Pakistan: Provincial Management Service Guide",
  // Layout template appends " | PakLearners".
  title: "PMS Exam in Pakistan: Stages, Subjects & Prep",
  description:
    "PMS exam in Pakistan explained: which provincial commission holds it, exam stages, PMS vs CSS, subjects to focus on, a 7-step prep roadmap and FAQs.",
  datePublished: "2026-08-20",
  dateModified: "2026-12-10",
  dateModifiedLabel: "10 December 2026",
  pdfPath: "/downloads/pms-exam-pakistan-guide.pdf",
};

export const OFFICIAL_COMMISSION_SITES = [
  { name: "PPSC", province: "Punjab", url: "https://www.ppsc.gop.pk", guide: "/government-exams/ppsc" },
  { name: "KPPSC", province: "Khyber Pakhtunkhwa", url: "https://www.kppsc.gov.pk", guide: "/government-exams/kppsc" },
  { name: "SPSC", province: "Sindh", url: "https://www.spsc.gov.pk", guide: "/government-exams/spsc" },
  { name: "BPSC", province: "Balochistan", url: "https://bpsc.gob.pk", guide: "/government-exams/bpsc" },
];

export const pmsGuideIntro = [
  "PMS (Provincial Management Service) is the competitive exam that selects officers for a province's own administration. Each province runs it through its public service commission, much like CSS works at the federal level. Below you will find who holds PMS, how the stages work, how it differs from CSS, what to study and a step-by-step plan to prepare.",
];

export const pmsGuideSections = [
  {
    id: "what-is-pms",
    title: "What is PMS in Pakistan?",
    blocks: [
      {
        type: "p",
        text: "PMS stands for Provincial Management Service. It is the main entry route into a province's administrative cadre. Successful candidates usually start as BS-17 officers in the provincial government, working in field administration and provincial departments. Our guide on [becoming an assistant commissioner through CSS or PMS](/blog/how-to-become-assistant-commissioner-in-pakistan) compares the two routes.",
      },
      {
        type: "p",
        text: "There is no single national PMS exam. Each province holds its own, through its own public service commission, under its own rules. So a PMS candidate in Punjab and one in Sindh may face a different paper scheme, a different timeline and different posts. Your domicile usually decides which province's PMS you can sit.",
      },
    ],
  },
  {
    id: "which-commission",
    title: "Which commission conducts PMS?",
    blocks: [
      { type: "p", text: "PMS is run by the public service commission of each province:" },
      {
        type: "ul",
        items: [
          "**Punjab:** [PPSC, Punjab Public Service Commission](/government-exams/ppsc)",
          "**Khyber Pakhtunkhwa:** [KPPSC, Khyber Pakhtunkhwa Public Service Commission](/government-exams/kppsc)",
          "**Sindh:** [SPSC, Sindh Public Service Commission](/government-exams/spsc)",
          "**Balochistan:** [BPSC, Balochistan Public Service Commission](/government-exams/bpsc)",
        ],
      },
      {
        type: "p",
        text: "The name is not always \"PMS\". In Sindh and Balochistan, the provincial service exam is usually advertised as a combined competitive examination (see our [SPSC CCE guide](/government-exams/spsc/cce)). Dates, exam pattern and the posts offered differ by province and by year. Some years a province may not advertise it at all. Always read the latest advertisement of your provincial commission before you plan anything.",
      },
    ],
  },
  {
    id: "stages",
    title: "Stages of PMS",
    blocks: [
      {
        type: "p",
        text: "The general flow looks like this. The exact stages, and their order, depend on the province and the rules in force for that cycle, so check the latest advertisement of your provincial commission.",
      },
      { type: "h3", text: "1. Screening or preliminary test (where held)" },
      {
        type: "p",
        text: "Some commissions hold an MCQ screening test first to shortlist candidates for the written exam. Others go straight to the written papers.",
      },
      { type: "h3", text: "2. Written exam" },
      {
        type: "p",
        text: "The main stage. You write descriptive papers in compulsory subjects and in the optional subjects you pick. Clear writing and good English decide a lot here.",
      },
      { type: "h3", text: "3. Psychological assessment" },
      {
        type: "p",
        text: "Where it is part of the process, this checks your personality and judgement. You cannot cram for it. Be honest and calm.",
      },
      { type: "h3", text: "4. Interview" },
      {
        type: "p",
        text: "A panel talks to you about your subjects, your province, current issues and why you want public service. The final merit list is then made under the commission's rules.",
      },
    ],
  },
  {
    id: "pms-vs-css",
    title: "PMS vs CSS",
    blocks: [
      {
        type: "p",
        text: "Both exams lead to officer-level government jobs and test similar skills, so students often prepare for both. The real difference is who you will work for. [CSS](/government-exams/css) is one federal exam held by FPSC for the whole country. PMS is a provincial exam, held separately by four provincial commissions, for jobs in that province's own administration.",
      },
      {
        type: "table",
        head: ["", "CSS", "PMS"],
        rows: [
          ["Conducting body", "FPSC (federal)", "The provincial public service commission (PPSC, KPPSC, SPSC or BPSC)"],
          ["Level of service", "Federal civil service", "Provincial civil service"],
          ["Usual entry grade", "BS-17", "BS-17"],
          ["Area of posting", "Anywhere in Pakistan and, for some groups, abroad", "Within the province"],
        ],
      },
      {
        type: "p",
        text: "If you want to stay close to home and know your province well, PMS is a strong option. Many students sit both, since the core preparation overlaps. For a fuller side-by-side view and a way to decide, read our [CSS vs PMS decision guide](/blog/css-vs-pms-which-is-easier).",
      },
    ],
  },
  {
    id: "subjects",
    title: "Subjects to focus on",
    blocks: [
      {
        type: "p",
        text: "The paper scheme is set by each commission, but most PMS preparation is built on these areas:",
      },
      {
        type: "ul",
        items: [
          "English essay and precis writing",
          "Current affairs, national and international",
          "Pakistan affairs",
          "Islamic Studies",
          "General science and ability",
          "Affairs of your own province: its history, geography, economy and governance",
          "Optional subjects, as listed by your commission",
        ],
      },
      {
        type: "p",
        text: "Compulsory papers, optional groups and marks are not the same in every province. Take the list from the latest advertisement and syllabus of your provincial commission, not from a friend's notes from another province. Punjab candidates should read our breakdown of [PPSC's new 11-paper PMS pattern](/blog/pms-syllabus-2026-new-paper-pattern).",
      },
    ],
  },
  {
    id: "roadmap",
    title: "PMS preparation roadmap",
    blocks: [
      { type: "h3", text: "Step 1: Read your province's latest advertisement and syllabus" },
      {
        type: "p",
        text: "Print it. Mark the compulsory papers, optional groups, eligibility and stages. Everything else in your plan comes from this page.",
      },
      { type: "h3", text: "Step 2: Build your English writing" },
      {
        type: "p",
        text: "Write one essay and one precis every week, and get them checked by someone honest. Weak English sinks more PMS candidates than weak knowledge.",
      },
      { type: "h3", text: "Step 3: Read a newspaper every day" },
      {
        type: "p",
        text: "Thirty minutes is enough. Note issues, not gossip, and keep separate pages for national, international and provincial news. Our [daily current affairs](/current-affairs/daily) page helps with revision.",
      },
      { type: "h3", text: "Step 4: Learn your province properly" },
      {
        type: "p",
        text: "Know its districts, rivers, economy, main projects, cultural heritage and recent governance issues. Examiners and interview panels both expect this.",
      },
      { type: "h3", text: "Step 5: Practise MCQs for the screening stage" },
      {
        type: "p",
        text: "If your commission holds a screening test, do daily MCQs in [Pakistan Studies](/category/pak-study), [general knowledge](/category/general-knowledge) and [Pakistan current affairs](/category/pak-current-affairs).",
      },
      { type: "h3", text: "Step 6: Start past papers early" },
      {
        type: "p",
        text: "Look at your commission's past papers in the first month, not the last. They tell you how deep each topic goes. See [PPSC past papers](/past-papers/ppsc) and [KPPSC past papers](/past-papers/kppsc).",
      },
      { type: "h3", text: "Step 7: Take timed mock tests" },
      {
        type: "p",
        text: "Write full papers against the clock in the final months. Try the [KPPSC PMS online practice tests](/government-exams/kppsc/online-tests/pms) for the objective side.",
      },
    ],
  },
  {
    id: "common-mistakes",
    title: "Common mistakes students make",
    blocks: [
      {
        type: "ul",
        items: [
          "**Copying a CSS plan without checking the provincial syllabus.** The core overlaps, but papers and options can differ. Students lose months studying the wrong optional.",
          "**Ignoring provincial affairs.** Many candidates know world news well and their own province poorly. Interview panels notice this immediately.",
          "**Neglecting English writing.** Reading a lot is not the same as writing well. Without weekly practice, essays stay average.",
          "**Starting past papers too late.** Leaving them for the last month means you discover the real standard when there is no time left to adjust.",
        ],
      },
    ],
  },
  {
    id: "practice",
    title: "Practice on PakLearners",
    blocks: [
      {
        type: "ul",
        items: [
          "[PPSC exam guide](/government-exams/ppsc) and [PPSC past papers](/past-papers/ppsc)",
          "[KPPSC exam guide](/government-exams/kppsc) and [KPPSC past papers](/past-papers/kppsc)",
          "[KPPSC eligibility criteria](/government-exams/kppsc/eligibility), to check you qualify before applying",
          "[KPPSC preparation guide](/government-exams/kppsc/preparation) for the objective tests",
          "[SPSC exam guide](/government-exams/spsc)",
          "[BPSC exam guide](/government-exams/bpsc)",
          "[KPPSC MCQs](/mcqs/kppsc) and [KPPSC PMS online tests](/government-exams/kppsc/online-tests/pms)",
          "[KPPSC PMS Officer written exam 2026: schedule and preparation](/blog/kppsc-pms-officer-written-exam-2026-schedule-preparation)",
          "[Pakistan Studies MCQs](/category/pak-study), [general knowledge MCQs](/category/general-knowledge) and [Pakistan current affairs MCQs](/category/pak-current-affairs)",
          "[CSS exam in Pakistan guide](/government-exams/css), if you plan to sit both",
        ],
      },
    ],
  },
];

/** Visible FAQ. FAQPage JSON-LD uses this exact array. */
export const pmsGuideFaqs = [
  {
    q: "What is PMS?",
    a: "PMS means Provincial Management Service. It is a competitive exam held by a provincial public service commission to recruit officers for that province's administration. Candidates who make it through the written exam and interview usually join as BS-17 officers. Think of it as the provincial version of CSS.",
  },
  {
    q: "What is the difference between PMS and CSS?",
    a: "CSS is a single federal exam held by FPSC, and its officers serve the federal government across Pakistan. PMS is held separately by each province, and its officers work within that province. The skills tested are similar: essay writing, current affairs and general knowledge. The provincial angle and the posting area are what really set them apart.",
  },
  {
    q: "Who conducts the PMS exam?",
    a: "Each province's public service commission conducts its own PMS: PPSC in Punjab, KPPSC in Khyber Pakhtunkhwa, SPSC in Sindh and BPSC in Balochistan. They set their own schedules and rules, so the commission for your domicile is usually the one that matters for you.",
  },
  {
    q: "Can I give both CSS and PMS?",
    a: "In general, yes. Many candidates prepare for both because the core subjects overlap a lot. Check the eligibility conditions in each advertisement first, especially age, domicile and any rules on attempts. Then plan your year so the two exam schedules do not clash.",
  },
  {
    q: "How should I start preparing for PMS?",
    a: "Get the latest PMS advertisement and syllabus from your provincial commission and choose your optional subjects early. Then fix a daily routine: newspaper reading, one subject block, and regular essay or precis writing. Look at your commission's past papers in the first month so you know the standard from day one.",
  },
  {
    q: "Where can I find the latest PMS advertisement?",
    a: "Go to the official website of your provincial commission: PPSC for Punjab, KPPSC for Khyber Pakhtunkhwa, SPSC for Sindh or BPSC for Balochistan. Commission ads also appear in major newspapers. Download the PDF of the advertisement itself rather than relying on social media summaries.",
  },
];

export const pmsGuideDisclaimer =
  "PakLearners is a study aid, not an official website of any public service commission. PMS dates, eligibility, paper scheme and posts change by province and year. Check the latest advertisement on your provincial commission's official website: [PPSC](https://www.ppsc.gop.pk), [KPPSC](https://www.kppsc.gov.pk), [SPSC](https://www.spsc.gov.pk) or [BPSC](https://bpsc.gob.pk).";
