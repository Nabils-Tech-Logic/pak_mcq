import Link from "next/link";
import { blogPostList } from "@/data/blogPosts";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function formatDisplayDate(value) {
  if (!value) return "";
  const match = String(value).match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (match) {
    return `${Number(match[3])} ${MONTHS[Number(match[2]) - 1]} ${match[1]}`;
  }
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return `${date.getUTCDate()} ${MONTHS[date.getUTCMonth()]} ${date.getUTCFullYear()}`;
}

export default function HomeLatestUpdates({ jobs = [] }) {
  const posts = blogPostList.slice(0, 5);

  return (
    <section className="max-w-6xl mx-auto mb-12 px-4 md:px-6" aria-labelledby="latest-updates-heading">
      <div className="mb-6">
        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#1565C0] mb-2">
          Fresh on PakLearners
        </p>
        <h2 id="latest-updates-heading" className="text-xl md:text-2xl font-black text-slate-900">
          Latest Updates
        </h2>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white border border-slate-100 rounded-2xl p-5 md:p-6 shadow-sm">
          <h3 className="font-black text-slate-900 mb-4">Latest job updates</h3>
          {jobs.length > 0 ? (
            <ul className="space-y-4">
              {jobs.map((job) => {
                const posted = formatDisplayDate(job.createdAt);
                const deadline = formatDisplayDate(job.deadline);
                return (
                  <li key={job.id} className="border-b border-slate-100 last:border-0 pb-4 last:pb-0">
                    <Link href="/jobs" className="font-bold text-sm text-[#1565C0] hover:underline">
                      {job.title}
                    </Link>
                    {job.organization ? (
                      <p className="text-xs text-slate-500 mt-1">{job.organization}</p>
                    ) : null}
                    <p className="text-xs text-slate-500 mt-1">
                      {posted ? <time dateTime={String(job.createdAt).slice(0, 10)}>Posted {posted}</time> : null}
                      {posted && deadline ? " · " : null}
                      {deadline ? <time dateTime={String(job.deadline).slice(0, 10)}>Deadline {deadline}</time> : null}
                      {job.location ? ` · ${job.location}` : null}
                    </p>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="text-sm text-slate-600 leading-relaxed">
              New advertisements are added on the{" "}
              <Link href="/jobs" className="font-bold text-[#1565C0] hover:underline">
                daily job updates
              </Link>{" "}
              page as they are published. Open that board for the current list.
            </p>
          )}
        </div>

        <div className="bg-white border border-slate-100 rounded-2xl p-5 md:p-6 shadow-sm">
          <h3 className="font-black text-slate-900 mb-4">Latest guides</h3>
          <ul className="space-y-4">
            {posts.map((post) => (
              <li key={post.slug} className="border-b border-slate-100 last:border-0 pb-4 last:pb-0">
                <Link href={`/blog/${post.slug}`} className="font-bold text-sm text-[#1565C0] hover:underline">
                  {post.title}
                </Link>
                <p className="text-xs text-slate-500 mt-1">
                  <time dateTime={post.datePublished}>{formatDisplayDate(post.datePublished)}</time>
                  {post.category ? ` · ${post.category}` : null}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="mt-5 text-sm text-slate-600 leading-relaxed">
        Revising for a test? Keep up with the news through our{" "}
        <Link href="/current-affairs/daily" className="font-bold text-[#1565C0] hover:underline">
          daily current affairs MCQs
        </Link>
        , listed newest first with dates, or revise the month with our{" "}
        <Link href="/current-affairs/december-2026-mcqs" className="font-bold text-[#1565C0] hover:underline">
          December 2026 current affairs MCQs
        </Link>
        .
      </p>
    </section>
  );
}
