import Link from "next/link";
import { FaArrowLeft, FaArrowRight, FaCheck, FaChevronDown, FaFilePdf, FaRegCalendarAlt } from "react-icons/fa";
import Breadcrumbs from "@/Components/Breadcrumbs";
import {
  dailyCaMeta,
  dailyCaIntro,
  dailyCaListIntro,
  dailyCaEmptyNote,
  dailyCaSections,
  dailyCaFaqs,
  dailyCaDisclaimer,
  dailyCaNotesSheet,
} from "@/data/dailyCurrentAffairsPage";
import { formatDate } from "@/lib/dailyCurrentAffairs";

/** Server component for /current-affairs/daily. Everything below is in the raw HTML. */

const linkClass = "font-bold text-[#1565C0] hover:underline";
const KEYS = ["A", "B", "C", "D"];

export const dailyCaBreadcrumbs = [
  { name: "Home", path: "/" },
  { name: "Current Affairs", path: "/current-affairs" },
  { name: "Daily Current Affairs", path: "/current-affairs/daily" },
];

const topicLinks = [
  { name: "December 2026 current affairs MCQs", path: "/current-affairs/december-2026-mcqs" },
  { name: "Monthly current affairs", path: "/current-affairs/monthly" },
  { name: "Pakistan current affairs", path: "/current-affairs/pakistan" },
  { name: "International current affairs", path: "/current-affairs/international" },
  { name: "Important current affairs MCQs", path: "/current-affairs/important-mcqs" },
];

function RichText({ text }) {
  const parts = [];
  const re = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*/g;
  let last = 0;
  let match;
  let i = 0;
  while ((match = re.exec(text)) !== null) {
    if (match.index > last) parts.push(text.slice(last, match.index));
    const [, label, href, bold] = match;
    if (bold) {
      parts.push(
        <strong key={i++} className="text-slate-800">
          {bold}
        </strong>
      );
    } else if (href.startsWith("http")) {
      parts.push(
        <a key={i++} href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>
          {label}
        </a>
      );
    } else {
      parts.push(
        <Link key={i++} href={href} className={linkClass}>
          {label}
        </Link>
      );
    }
    last = re.lastIndex;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}

function Block({ block }) {
  if (block.type === "h3") {
    return <h3 className="text-base md:text-lg font-black text-slate-900 pt-2">{block.text}</h3>;
  }
  if (block.type === "ul") {
    return (
      <ul className="space-y-2.5">
        {block.items.map((item) => (
          <li key={item} className="flex gap-2 items-start">
            <FaCheck className="text-emerald-500 mt-1 shrink-0" size={12} aria-hidden="true" />
            <span>
              <RichText text={item} />
            </span>
          </li>
        ))}
      </ul>
    );
  }
  return (
    <p>
      <RichText text={block.text} />
    </p>
  );
}

const pageHref = (n) => (n <= 1 ? dailyCaMeta.path : `${dailyCaMeta.path}?page=${n}`);

function Pagination({ page, totalPages }) {
  if (totalPages <= 1) return null;
  const start = Math.max(1, Math.min(page - 2, totalPages - 4));
  const pages = Array.from({ length: Math.min(5, totalPages) }, (_, i) => start + i);
  const base = "inline-flex items-center justify-center min-w-9 h-9 px-3 rounded-lg text-sm font-bold border";
  return (
    <nav aria-label="Daily current affairs pages" className="flex flex-wrap items-center justify-center gap-2 pt-4">
      {page > 1 && (
        <Link href={pageHref(page - 1)} rel="prev" className={`${base} bg-white border-slate-200 text-slate-700 hover:border-[#1565C0]`}>
          <FaArrowLeft size={10} className="mr-1.5" aria-hidden="true" /> Newer
        </Link>
      )}
      {pages.map((n) =>
        n === page ? (
          <span key={n} aria-current="page" className={`${base} bg-[#1565C0] border-[#1565C0] text-white`}>
            {n}
          </span>
        ) : (
          <Link key={n} href={pageHref(n)} className={`${base} bg-white border-slate-200 text-slate-700 hover:border-[#1565C0]`}>
            {n}
          </Link>
        )
      )}
      {page < totalPages && (
        <Link href={pageHref(page + 1)} rel="next" className={`${base} bg-white border-slate-200 text-slate-700 hover:border-[#1565C0]`}>
          Older <FaArrowRight size={10} className="ml-1.5" aria-hidden="true" />
        </Link>
      )}
    </nav>
  );
}

function FeedItem({ item, number }) {
  const answerIndex = item.options.indexOf(item.answer);
  const added = formatDate(item.createdAt);
  return (
    <li className="rounded-xl border border-slate-100 bg-slate-50/60 overflow-hidden">
      <div className="px-5 pt-4 pb-3 flex items-start gap-3">
        <span className="shrink-0 mt-0.5 min-w-6 h-6 px-1 rounded-full bg-[#1565C0] text-white text-xs font-black flex items-center justify-center">
          {number}
        </span>
        <div className="flex-1">
          {added && (
            <p className="text-[11px] font-bold text-slate-500 mb-1 flex items-center gap-1.5">
              <FaRegCalendarAlt size={10} aria-hidden="true" />
              Added <time dateTime={String(item.createdAt).slice(0, 10)}>{added}</time>
            </p>
          )}
          <h3 className="text-sm font-bold text-slate-900 leading-snug">{item.question}</h3>
        </div>
      </div>
      {item.options.length > 0 && (
        <ul className="px-5 pb-4 grid sm:grid-cols-2 gap-2">
          {item.options.map((opt, oi) => (
            <li
              key={`${item.id}-${oi}`}
              className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm border bg-white border-slate-100 text-slate-700"
            >
              <span className="shrink-0 w-5 h-5 rounded-full text-[11px] font-black flex items-center justify-center bg-slate-100 text-slate-500">
                {KEYS[oi]}
              </span>
              {opt}
            </li>
          ))}
        </ul>
      )}
      {item.answer && (
        <details className="group mx-5 mb-4">
          <summary className="cursor-pointer list-none [&::-webkit-details-marker]:hidden inline-flex items-center gap-2 text-xs font-black uppercase tracking-wide text-[#1565C0]">
            Show answer
            <FaChevronDown size={10} className="transition-transform group-open:rotate-180" aria-hidden="true" />
          </summary>
          <div className="mt-2 rounded-lg bg-emerald-50 border border-emerald-100 px-4 py-2.5 text-sm text-emerald-800">
            <p className="font-bold">
              Answer: {answerIndex >= 0 ? `${KEYS[answerIndex]}) ` : ""}
              {item.answer}
            </p>
            {item.explanation && <p className="mt-1 text-slate-700">{item.explanation}</p>}
          </div>
        </details>
      )}
    </li>
  );
}

/**
 * @param {{ feed: { mode: string, items: object[], newest: string | null }, page: number }} props
 */
export default function DailyCurrentAffairsContent({ feed, page }) {
  const perPage = dailyCaMeta.perPage;
  const totalPages = Math.max(1, Math.ceil(feed.items.length / perPage));
  const pageItems = feed.items.slice((page - 1) * perPage, page * perPage);
  const lastUpdated = formatDate(feed.newest);
  const isFallback = feed.mode === "fallback";

  const listTitle =
    feed.mode === "current-affairs" ? "Latest daily current affairs MCQs" : "Recently added general knowledge MCQs";

  const toc = [
    { id: "latest", title: listTitle },
    ...dailyCaSections.map((s) => ({ id: s.id, title: s.title })),
    { id: "faq", title: "Daily current affairs FAQs" },
    { id: dailyCaNotesSheet.id, title: dailyCaNotesSheet.title },
  ];

  return (
    <div className="bg-slate-50 text-slate-800">
      <div className="bg-gradient-to-br from-[#0d47a1] via-[#1565C0] to-slate-900 px-4 md:px-6 py-12 md:py-16 text-white relative overflow-hidden rounded-b-[2rem]">
        <div className="relative z-10 max-w-5xl mx-auto">
          <Breadcrumbs
            items={dailyCaBreadcrumbs.map((b, i, arr) => (i === arr.length - 1 ? { name: b.name } : b))}
            variant="light"
          />
          <Link
            href="/current-affairs"
            className="inline-flex items-center gap-2 text-[11px] font-black uppercase tracking-widest text-sky-300 hover:text-white transition-colors mb-4"
          >
            <FaArrowLeft size={10} aria-hidden="true" /> All Current Affairs
          </Link>
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-orange-300 mb-2">
            FPSC · PPSC · KPPSC · Daily revision
          </p>
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black tracking-tight mb-3 leading-tight max-w-4xl">
            {dailyCaMeta.h1}
            {page > 1 ? ` (Page ${page})` : ""}
          </h1>
          {lastUpdated && (
            <p className="text-xs text-blue-100/80 mb-4">
              Last updated:{" "}
              <time dateTime={String(feed.newest).slice(0, 10)}>{lastUpdated}</time>
              {isFallback ? " (newest question added to the bank)" : ""} · By PakLearners Editorial Team
            </p>
          )}
          {dailyCaIntro.map((p) => (
            <p key={p} className="text-blue-100/90 max-w-3xl text-sm md:text-base leading-relaxed mb-6">
              {p}
            </p>
          ))}
          <div className="flex flex-wrap gap-3">
            <a
              href={dailyCaMeta.pdfPath}
              download
              className="inline-flex items-center gap-2 bg-orange-500 text-white text-sm font-bold px-5 py-3 rounded-xl hover:bg-orange-600"
            >
              <FaFilePdf size={13} aria-hidden="true" /> Download Study Plan (PDF)
            </a>
            <Link
              href="/current-affairs/monthly"
              className="inline-flex items-center gap-2 bg-white text-[#1565C0] text-sm font-bold px-5 py-3 rounded-xl hover:bg-blue-50"
            >
              Monthly Current Affairs <FaArrowRight size={11} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 md:px-6 -mt-8 pb-16 space-y-8">
        <div className="grid md:grid-cols-2 gap-6">
          <nav aria-label="Table of contents" className="bg-white rounded-2xl shadow-xl border border-slate-100 p-5 sm:p-8">
            <p className="text-xs font-black uppercase tracking-[0.15em] text-slate-400 mb-4">On this page</p>
            <ol className="space-y-2 text-sm list-decimal list-inside text-slate-700">
              {toc.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} className="font-semibold hover:text-[#1565C0] hover:underline">
                    {item.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <div className="bg-white rounded-2xl shadow-xl border border-slate-100 p-5 sm:p-8">
            <p className="text-xs font-black uppercase tracking-[0.15em] text-slate-400 mb-4">Browse by topic</p>
            <div className="grid grid-cols-1 gap-2">
              {topicLinks.map((link) => (
                <Link
                  key={link.path}
                  href={link.path}
                  className="group flex items-center justify-between gap-3 rounded-xl px-4 py-2.5 bg-slate-50 border border-slate-100 text-slate-800 hover:border-blue-200 hover:bg-blue-50/60 transition-all"
                >
                  <span className="text-sm font-bold">{link.name}</span>
                  <FaArrowRight size={11} className="text-slate-300 group-hover:text-[#1565C0] transition-all" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        </div>

        <section id="latest" className="bg-white rounded-2xl border border-slate-100 p-6 md:p-8 shadow-sm scroll-mt-24">
          <h2 className="text-xl md:text-2xl font-black text-slate-900 mb-4">{listTitle}</h2>
          <div className="space-y-4 text-sm md:text-[15px] text-slate-600 leading-relaxed mb-5">
            {feed.mode !== "current-affairs" && (
              <p className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-amber-900">{dailyCaEmptyNote}</p>
            )}
            {feed.mode === "unavailable" ? (
              <p>The question list could not be loaded right now. Please check back shortly.</p>
            ) : (
              <p>{dailyCaListIntro}</p>
            )}
          </div>
          {pageItems.length > 0 && (
            <ol className="space-y-4">
              {pageItems.map((item, i) => (
                <FeedItem key={item.id} item={item} number={(page - 1) * perPage + i + 1} />
              ))}
            </ol>
          )}
          <Pagination page={page} totalPages={totalPages} />
        </section>

        {dailyCaSections.map((section) => (
          <section
            key={section.id}
            id={section.id}
            className="bg-white rounded-2xl border border-slate-100 p-6 md:p-8 shadow-sm scroll-mt-24"
          >
            <h2 className="text-xl md:text-2xl font-black text-slate-900 mb-4">{section.title}</h2>
            <div className="space-y-4 text-sm md:text-[15px] text-slate-600 leading-relaxed">
              {section.blocks.map((block, i) => (
                <Block key={`${section.id}-${i}`} block={block} />
              ))}
            </div>
          </section>
        ))}

        <section id="faq" className="bg-white rounded-2xl border border-slate-100 p-6 md:p-8 shadow-sm scroll-mt-24">
          <h2 className="text-xl md:text-2xl font-black text-slate-900 mb-4">Daily current affairs FAQs</h2>
          <div className="space-y-2">
            {dailyCaFaqs.map((faq, i) => (
              <details key={faq.q} open={i === 0} className="group border border-slate-100 rounded-xl overflow-hidden">
                <summary className="w-full flex items-center justify-between gap-3 px-4 py-3.5 text-left bg-slate-50 hover:bg-slate-100/80 transition-colors cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                  <h3 className="text-sm font-bold text-slate-900">{faq.q}</h3>
                  <FaChevronDown size={12} className="text-slate-400 shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
                </summary>
                <div className="px-4 py-3 text-sm text-slate-600 leading-relaxed border-t border-slate-100 bg-white">
                  <p>{faq.a}</p>
                </div>
              </details>
            ))}
          </div>
        </section>

        <section
          id={dailyCaNotesSheet.id}
          className="bg-white rounded-2xl border border-slate-100 p-6 md:p-8 shadow-sm scroll-mt-24"
        >
          <h2 className="text-xl md:text-2xl font-black text-slate-900 mb-3">{dailyCaNotesSheet.title}</h2>
          <p className="text-sm md:text-[15px] text-slate-600 leading-relaxed mb-4">{dailyCaNotesSheet.intro}</p>
          <p className="text-sm font-bold text-slate-800 mb-3">{dailyCaNotesSheet.weekLabel}</p>
          <div className="overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full min-w-[640px] text-xs md:text-sm border-collapse">
              <thead className="bg-slate-50">
                <tr>
                  {dailyCaNotesSheet.columns.map((c) => (
                    <th key={c} scope="col" className="border-b border-slate-200 px-3 py-2.5 text-left font-black text-slate-800">
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {dailyCaNotesSheet.days.map((d) => (
                  <tr key={d} className="even:bg-slate-50/60">
                    <th scope="row" className="border-t border-slate-100 px-3 py-4 text-left font-bold text-slate-700">
                      {d}
                    </th>
                    {dailyCaNotesSheet.columns.slice(1).map((c) => (
                      <td key={c} className="border-t border-l border-slate-100 px-3 py-4" />
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-slate-600 mt-4">{dailyCaNotesSheet.footer}</p>
        </section>

        <section
          id="download"
          className="bg-blue-50 rounded-2xl border border-blue-100 p-6 md:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div>
            <p className="text-base font-black text-slate-900">Download the daily current affairs study plan</p>
            <p className="text-sm text-slate-600">
              A free PDF with the routine, mistakes to avoid, topic list and a printable weekly notes sheet.
            </p>
          </div>
          <a
            href={dailyCaMeta.pdfPath}
            download
            className="inline-flex items-center justify-center gap-2 bg-[#1565C0] text-white text-sm font-bold px-5 py-3 rounded-xl hover:bg-[#0d47a1] shrink-0"
          >
            <FaFilePdf size={13} aria-hidden="true" /> Download PDF
          </a>
        </section>

        <aside className="rounded-2xl border border-amber-200 bg-amber-50 p-6 text-sm text-amber-900 leading-relaxed">
          <p>{dailyCaDisclaimer}</p>
        </aside>
      </div>
    </div>
  );
}
