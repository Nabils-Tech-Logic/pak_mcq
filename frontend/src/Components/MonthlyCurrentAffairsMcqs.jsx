import Link from "next/link";
import PageHero from "@/Components/PageHero";
import { FaFileWord } from "react-icons/fa";

const LETTERS = ["A", "B", "C", "D"];

function formatDate(iso) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

/** Renders text with inline [anchor](/path) links. */
function Rich({ text }) {
  const parts = [];
  const re = /\[([^\]]+)\]\(([^)]+)\)/g;
  let last = 0;
  let m;
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    const [, label, href] = m;
    parts.push(
      href.startsWith("http") ? (
        <a key={m.index} href={href} target="_blank" rel="noopener noreferrer" className="font-bold text-[#1565C0] hover:underline">
          {label}
        </a>
      ) : (
        <Link key={m.index} href={href} className="font-bold text-[#1565C0] hover:underline">
          {label}
        </Link>
      )
    );
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

function Mcq({ mcq, number }) {
  return (
    <li id={`q${number}`} className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm scroll-mt-24">
      <p className="text-sm md:text-[15px] font-bold text-slate-900 leading-relaxed">
        <span className="text-[#1565C0]">Q{number}.</span> {mcq.q}
      </p>
      <ol className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
        {mcq.options.map((opt, i) => (
          <li key={LETTERS[i]} className="rounded-lg border border-slate-100 bg-slate-50 px-3 py-2 text-sm text-slate-700">
            <span className="font-black text-slate-500 mr-1.5">{LETTERS[i]}.</span>
            {opt}
          </li>
        ))}
      </ol>
      <div className="mt-3 rounded-lg bg-emerald-50 border border-emerald-100 px-3 py-2.5 text-sm text-slate-700">
        <p>
          <strong className="text-emerald-800">Answer: {LETTERS[mcq.answer]}.</strong> {mcq.options[mcq.answer]}
        </p>
        <p className="mt-1 text-slate-600">{mcq.explanation}</p>
        <p className="mt-1.5 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
          Source: {mcq.source.name}, {formatDate(mcq.source.date)}
        </p>
      </div>
    </li>
  );
}

export default function MonthlyCurrentAffairsMcqs({ page }) {
  const total = page.categories.reduce((n, c) => n + c.mcqs.length, 0);
  let counter = 0;
  const toc = [
    { id: "summary", title: "Quick summary" },
    ...page.categories.map((c) => ({ id: c.id, title: `${c.title} (${c.mcqs.length})` })),
    { id: "how-to-revise", title: "How to revise monthly current affairs" },
    { id: "common-mistakes", title: "Common mistakes" },
    { id: "continue", title: "Continue your preparation" },
    { id: "faq", title: "Frequently asked questions" },
  ];

  return (
    <article className="bg-slate-50 text-slate-800">
      <PageHero id={`ca-${page.slug}`} breadcrumbs={page.breadcrumbs} eyebrow="Monthly Current Affairs" title={page.h1}>
        {page.intro.map((p) => (
          <p key={p}>{p}</p>
        ))}
        <p className="text-xs text-blue-100/80">
          By {page.author} · Last updated:{" "}
          <time dateTime={page.dateModified}>{formatDate(page.dateModified)}</time>
        </p>
      </PageHero>

      <div className="max-w-4xl mx-auto px-4 md:px-6 py-10 md:py-12 space-y-8">
        <section id="summary" aria-labelledby="summary-h" className="rounded-2xl border border-blue-100 bg-white p-6 shadow-sm scroll-mt-24">
          <h2 id="summary-h" className="text-lg font-black text-slate-900 mb-3">
            Quick summary
          </h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-slate-700">
            <li><strong>MCQs:</strong> {total}, with answers and explanations</li>
            <li>
              <strong>Period:</strong> {formatDate(page.coverage.from)} to {formatDate(page.coverage.to)}
            </li>
            <li>
              <strong>Last updated:</strong> {formatDate(page.dateModified)}
            </li>
            <li><strong>Categories:</strong> {page.categories.map((c) => c.title).join(", ")}</li>
          </ul>
          {page.downloadDocx ? (
            <a
              href={page.downloadDocx}
              download
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#1565C0] hover:bg-[#0d47a1] text-white text-sm font-bold px-5 py-3 transition-colors"
            >
              <FaFileWord size={14} /> Download these MCQs (Word .docx)
            </a>
          ) : null}
        </section>

        <nav aria-label="Table of contents" className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
          <h2 className="text-xs font-black uppercase tracking-[0.15em] text-[#1565C0] mb-3">On this page</h2>
          <ol className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-sm">
            {toc.map((t) => (
              <li key={t.id}>
                <a href={`#${t.id}`} className="text-slate-700 hover:text-[#1565C0] hover:underline">
                  {t.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        {page.categories.map((cat) => (
          <section key={cat.id} id={cat.id} className="scroll-mt-24">
            <h2 className="text-xl md:text-2xl font-black text-slate-900 mb-2">{cat.title}</h2>
            {cat.note ? (
              <p className="text-sm text-slate-600 leading-relaxed mb-4">
                <Rich text={cat.note} />
              </p>
            ) : null}
            <ol className="space-y-4">
              {cat.mcqs.map((mcq) => {
                counter += 1;
                return <Mcq key={counter} mcq={mcq} number={counter} />;
              })}
            </ol>
          </section>
        ))}

        <section id="how-to-revise" className="rounded-2xl border border-slate-100 bg-white p-6 md:p-8 shadow-sm scroll-mt-24">
          <h2 className="text-xl font-black text-slate-900 mb-4">How to revise monthly current affairs</h2>
          <ol className="space-y-3 text-sm md:text-[15px] text-slate-600 leading-relaxed list-decimal pl-5">
            {page.revisionTips.map((t) => (
              <li key={t}>
                <Rich text={t} />
              </li>
            ))}
          </ol>
        </section>

        <section id="common-mistakes" className="rounded-2xl border border-slate-100 bg-white p-6 md:p-8 shadow-sm scroll-mt-24">
          <h2 className="text-xl font-black text-slate-900 mb-4">Common mistakes</h2>
          <ul className="space-y-2.5 text-sm md:text-[15px] text-slate-600 leading-relaxed list-disc pl-5">
            {page.mistakes.map((t) => (
              <li key={t}>
                <Rich text={t} />
              </li>
            ))}
          </ul>
        </section>

        <section id="continue" className="rounded-2xl border border-slate-100 bg-white p-6 md:p-8 shadow-sm scroll-mt-24">
          <h2 className="text-xl font-black text-slate-900 mb-4">Continue your preparation</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {page.continueLinks.map((l) => (
              <Link
                key={l.path}
                href={l.path}
                className="rounded-xl px-4 py-3 bg-slate-50 border border-slate-100 text-sm font-bold text-slate-800 hover:border-blue-200 hover:bg-blue-50/60"
              >
                {l.name}
              </Link>
            ))}
          </div>
        </section>

        <section id="faq" className="rounded-2xl border border-slate-100 bg-white p-6 md:p-8 shadow-sm scroll-mt-24">
          <h2 className="text-xl font-black text-slate-900 mb-4">Frequently asked questions</h2>
          <div className="space-y-4">
            {page.faqs.map((f) => (
              <div key={f.q}>
                <h3 className="text-sm md:text-base font-bold text-slate-900">{f.q}</h3>
                <p className="mt-1 text-sm text-slate-600 leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
        </section>

        <footer className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm text-sm text-slate-600 leading-relaxed">
          <p className="mb-2 text-xs font-semibold text-slate-500">
            Written by {page.author} · Last updated {formatDate(page.dateModified)}
          </p>
          <p>
            <Rich text={page.disclaimer} />
          </p>
        </footer>
      </div>
    </article>
  );
}
