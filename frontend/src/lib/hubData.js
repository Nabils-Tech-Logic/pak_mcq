import {
  mcqExamPillars,
  pastPaperPillars,
  onlineTestPillars,
  currentAffairsPillars,
  studyResourcePillars,
} from "@/data/siteStructure";
import { blogPostList } from "@/data/blogPosts";
import { getSubjectBanks } from "@/lib/mcqData";
import { displayDate } from "@/lib/dates";
import { monthlyCaLinks } from "@/data/monthlyCurrentAffairs";

/** Official websites of the testing bodies (owner should re-verify — see MANUAL_TODO.md). */
export const OFFICIAL_SITES = {
  fpsc: "https://www.fpsc.gov.pk",
  ppsc: "https://www.ppsc.gop.pk",
  kppsc: "https://www.kppsc.gov.pk",
  etea: "https://www.etea.edu.pk",
  nts: "https://www.nts.org.pk",
  spsc: "https://www.spsc.gov.pk",
  bpsc: "https://bpsc.gob.pk",
  ajkpsc: "https://www.ajkpsc.gov.pk",
  ots: "https://www.ots.org.pk",
  mod: "https://www.mod.gov.pk",
};

/** Online tests that actually exist on the site today. */
export const AVAILABLE_TESTS = [
  { name: "Quiz of the Day", path: "/online-tests/start", note: "Short mixed quiz" },
  { name: "MOD Online Mock Test", path: "/online-tests/mod", note: "Timed, MOD screening style" },
  { name: "KPPSC Post-wise Online Tests", path: "/government-exams/kppsc/online-tests", note: "Assistant, Tehsildar, ASP and more" },
  { name: "KPPSC PMS Online Test", path: "/government-exams/kppsc/online-tests/pms", note: "PMS practice set" },
];

/** Past-paper guides that already have full content. */
export const PAST_PAPER_GUIDES = [
  { name: "FPSC Past Papers", path: "/past-papers/fpsc" },
  { name: "PPSC Past Papers", path: "/past-papers/ppsc" },
  { name: "KPPSC Past Papers", path: "/past-papers/kppsc" },
  { name: "MOD Past Papers", path: "/past-papers/mod" },
  { name: "AJKPSC Past Papers", path: "/past-papers/ajkpsc" },
];

export { displayDate };

function bankItems(banks) {
  return banks
    .filter((b) => b.count > 0)
    .map((b) => ({ name: b.name, path: b.path, note: `${b.count.toLocaleString("en-US")} questions` }));
}

function guideItems(filter = () => true) {
  return [...blogPostList]
    .filter(filter)
    .sort((a, b) => String(b.datePublished).localeCompare(String(a.datePublished)))
    .map((p) => ({ name: p.title, path: `/blog/${p.slug}`, note: displayDate(p.datePublished), date: p.datePublished }));
}

const KIND = {
  mcqs: { pillars: mcqExamPillars, base: "/mcqs", hubName: "MCQs" },
  "past-papers": { pillars: pastPaperPillars, base: "/past-papers", hubName: "Past Papers" },
  "online-tests": { pillars: onlineTestPillars, base: "/online-tests", hubName: "Online Tests" },
  "current-affairs": { pillars: currentAffairsPillars, base: "/current-affairs", hubName: "Current Affairs" },
  "study-resources": { pillars: studyResourcePillars, base: "/study-resources", hubName: "Study Resources" },
};

export function getPillar(kind, slug) {
  const k = KIND[kind];
  return k ? k.pillars[String(slug || "").toLowerCase()] || null : null;
}

/** Server data for an exam hub (/mcqs/:exam, /past-papers/:exam, /online-tests/:exam). */
export async function getExamHubData(kind, slug) {
  const k = KIND[kind];
  const exam = getPillar(kind, slug);
  if (!exam) return null;
  const banks = await getSubjectBanks();
  const examGuide = { name: `${exam.name} Exam Guide`, path: `/government-exams/${exam.slug}` };
  const examPages = [
    examGuide,
    { name: `${exam.name} MCQs`, path: `/mcqs/${exam.slug}` },
    { name: `${exam.name} Past Papers`, path: `/past-papers/${exam.slug}` },
    {
      name: `${exam.name} Online Tests`,
      path: exam.slug === "kppsc" ? "/government-exams/kppsc/online-tests" : `/online-tests/${exam.slug}`,
    },
  ].filter((l) => l.path !== `${k.base}/${exam.slug}`);

  const groups = [];
  if (kind === "mcqs") {
    groups.push({ id: "subject-banks", title: `Subject-wise MCQs for ${exam.name} Preparation`, items: bankItems(banks) });
  } else if (kind === "past-papers") {
    groups.push({ id: "past-paper-guides", title: "Past Paper Guides Available Now", items: PAST_PAPER_GUIDES });
    groups.push({ id: "subject-banks", title: `Practise the Core ${exam.name} Subjects`, items: bankItems(banks) });
  } else if (kind === "online-tests") {
    groups.push({ id: "available-tests", title: "Online Tests Available Now", items: AVAILABLE_TESTS });
    groups.push({ id: "subject-banks", title: "Subject Banks with Quiz Mode", items: bankItems(banks) });
  }
  groups.push({ id: "exam-pages", title: `More ${exam.name} Preparation`, items: examPages });

  const related = guideItems((p) => new RegExp(`\\b${exam.name}\\b`, "i").test(`${p.title} ${p.category}`)).slice(0, 4);

  return {
    kind,
    slug: exam.slug,
    name: exam.name,
    fullName: exam.fullName,
    headline: exam.headline,
    description: exam.description,
    officialSite: OFFICIAL_SITES[exam.slug] || null,
    basePath: `${k.base}/${exam.slug}`,
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: k.hubName, path: k.base },
      { name: exam.headline, path: `${k.base}/${exam.slug}` },
    ],
    groups,
    related,
  };
}

/** Server data for a topic hub (/current-affairs/:topic, /study-resources/:topic). */
export async function getTopicHubData(kind, slug) {
  const k = KIND[kind];
  const item = getPillar(kind, slug);
  if (!item) return null;
  const banks = await getSubjectBanks();
  const groups = [];

  if (kind === "current-affairs") {
    const caBanks = banks.filter((b) => /current-affairs/.test(b.slug));
    const populated = bankItems(caBanks);
    groups.push({
      id: "monthly-current-affairs-mcqs",
      title: "Month-wise Current Affairs MCQs",
      items: monthlyCaLinks.map((l) => ({ ...l, note: "With answers and sources" })),
    });
    groups.push({
      id: "current-affairs-banks",
      title: "Current Affairs MCQ Sections",
      items: populated.length
        ? populated
        : caBanks.map((b) => ({ name: b.name, path: b.path, note: "Questions being added" })),
    });
    groups.push({ id: "latest-guides", title: "Latest Exam Updates and Guides", items: guideItems().slice(0, 6) });
    groups.push({ id: "static-gk", title: "Static GK to Pair with Current Affairs", items: bankItems(banks.filter((b) => !/current-affairs/.test(b.slug))) });
  } else {
    groups.push({ id: "guides", title: "Preparation Guides on PakLearners", items: guideItems() });
    groups.push({
      id: "exam-guides",
      title: "Exam Guides",
      items: [
        { name: "FPSC Exam Guide", path: "/government-exams/fpsc" },
        { name: "PPSC Exam Guide", path: "/government-exams/ppsc" },
        { name: "KPPSC Exam Guide", path: "/government-exams/kppsc" },
        { name: "KPPSC Syllabus", path: "/government-exams/kppsc/syllabus" },
        { name: "CSS Exam Guide", path: "/government-exams/css" },
        { name: "ETEA Exam Guide", path: "/government-exams/etea" },
        { name: "Matric Level Jobs Guide", path: "/government-exams/matric-level-jobs" },
      ],
    });
    groups.push({ id: "subject-banks", title: "Subject MCQ Banks", items: bankItems(banks) });
  }

  return {
    kind,
    slug: item.slug,
    name: item.name,
    headline: item.headline,
    description: item.description,
    officialSite: null,
    basePath: `${k.base}/${item.slug}`,
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: k.hubName, path: k.base },
      { name: item.headline, path: `${k.base}/${item.slug}` },
    ],
    groups,
    related: [],
  };
}
