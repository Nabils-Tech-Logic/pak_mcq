/** /study-resources/syllabus — no syllabus content is written here; list = real syllabus pages on this site. */
export const syllabus = {
  slug: "syllabus",
  path: "/study-resources/syllabus",
  crumb: "Syllabus",
  meta: {
    h1: "Syllabus for Government Exams in Pakistan",
    title: "Syllabus for Government Exams in Pakistan",
    description:
      "Where to find the syllabus for government exams in Pakistan: FPSC, PPSC, KPPSC, SPSC, BPSC, NTS, ETEA, OTS, CSS and PMS, and how to turn it into a plan.",
    dateModified: "2026-12-10",
  },
  eyebrow: "Official syllabus · Commission guides · Syllabus tracker",
  intro: [
    "There is no single syllabus for government jobs. It depends on two things: the commission or testing body, and the post. A clerk test and a lecturer test from the same commission can share almost nothing. So every plan has to start with the right document.",
    "That document is the official advertisement for your post. It either prints the syllabus or tells you where to download it. This page will not give you a topics list or marks, because any list we wrote could be wrong for your post or out of date by the next advertisement.",
    "What we can do is point you to the right place. Each commission guide below explains how that body works and links to its official website. Once you have the official syllabus, track it with the sheet in this page's PDF and practise each subject through [MCQs](/mcqs). Check the official page again every few weeks, as corrigenda are sometimes issued."
  ],
  sections: [
    {
      id: "by-commission",
      title: "Find the syllabus by commission",
      blocks: [
        {
          type: "p",
          text: "Federal: [FPSC](/government-exams/fpsc) and [CSS](/government-exams/css). Provincial: [PPSC](/government-exams/ppsc), [KPPSC](/government-exams/kppsc) (see the [KPPSC syllabus page](/government-exams/kppsc/syllabus)), [SPSC](/government-exams/spsc), [BPSC](/government-exams/bpsc), [AJKPSC](/government-exams/ajkpsc) and [PMS](/government-exams/pms), including [PPSC's new 11-paper PMS pattern](/blog/pms-syllabus-2026-new-paper-pattern). Testing services: [NTS](/government-exams/nts), [ETEA](/government-exams/etea) and [OTS](/government-exams/ots).",
        },
      ],
    },
    {
      id: "how-to-use",
      title: "How to use this section",
      blocks: [
        {
          type: "ol",
          items: [
            "Open your commission's guide and follow its link to the official website.",
            "Download the syllabus for your exact post.",
            "Copy every subject into the tracker and tick topics as you finish them.",
          ],
        },
      ],
    },
    {
      id: "common-mistakes",
      title: "Common mistakes",
      blocks: [
        {
          type: "ul",
          items: [
            "Using a syllabus from another post or another year.",
            "Trusting a WhatsApp image of a syllabus instead of the official PDF.",
            "Skipping a subject because it looks small.",
          ],
        },
      ],
    },
  ],
  listTitle: "Syllabus pages on PakLearners",
  listIntro: "Pages that explain the syllabus for a specific commission, newest first.",
  emptyNote: "More syllabus pages are added regularly.",
  faqs: [
    {
      "q": "Where do I find the official syllabus?",
      "a": "In the advertisement for your post, or on the commission's official website. Our commission guides link to each official site. Download the PDF for your post rather than a general syllabus, because subjects can differ between posts. Keep a printed copy with you."
    },
    {
      "q": "Why doesn't PakLearners list the full syllabus?",
      "a": "Syllabus details change by post and by advertisement. A list we typed could be wrong for your post or out of date, and studying the wrong list can cost you weeks. The official document is always safer, and our commission guides tell you where to find it."
    },
    {
      "q": "Is the syllabus the same every year?",
      "a": "Not always, so do not assume. Commissions can revise subjects, papers or marks between advertisements. Compare the new advertisement with the old one each time, even if you sat the same test before, and update your syllabus tracker wherever anything has changed."
    },
    {
      "q": "How do I turn a syllabus into a study plan?",
      "a": "List every subject, split each into topics, mark what you already know, and give the rest a weekly slot. Pair each topic with MCQ practice, then use past papers in the final weeks to check the level. Revise each topic at least once."
    }
  ],
  disclaimer: "PakLearners does not publish syllabus content. The official advertisement is the final source for every subject and mark.",
  pdf: {
    path: "/downloads/syllabus-tracker.pdf",
    title: "How to use a syllabus, with printable tracker (PDF)",
    description: "Where to find the official syllabus, with a printable syllabus tracker.",
    buttonLabel: "Download Syllabus Tracker (PDF)",
    sheet: {
      title: "Printable Syllabus Tracker",
      note: "Copy subjects and topics from YOUR official syllabus. Post: ____________________",
      cols: ["Subject", "Topic", "Studied", "MCQs practised", "Revised"],
      rows: Array(14).fill(""),
    },
  },
};
