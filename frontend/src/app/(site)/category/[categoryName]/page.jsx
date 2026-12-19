import { notFound } from "next/navigation";
import MCQS_cart from "@/Components/MCQS_cart";
import JsonLd from "@/seo/JsonLd";
import { buildBreadcrumbSchema } from "@/seo/buildBreadcrumbSchema";
import { buildCategoryMetadata } from "@/seo/categoryMetadata";
import { getCategoryPageData } from "@/lib/categoryPage";
import { getCategoryMcqs } from "@/lib/mcqData";
import FaqSchema from "@/seo/FaqSchema";
import { absoluteUrl } from "@/data/siteConfig";
import { GkTop, GkBottom } from "@/Components/GkCategoryContent";
import { gkPage, gkFaqs } from "@/data/gkCategoryContent";
import Link from "next/link";
import { monthlyCaLinks } from "@/data/monthlyCurrentAffairs";

export const revalidate = 3600;

const SEARCH_SLUG = "search";
const GK_SLUG = "general-knowledge";

/** Newest createdAt among a category's MCQs (ISO string) — drives the visible "Last updated". */
async function newestMcqDate(slug) {
  const items = (await getCategoryMcqs(slug)) || [];
  let newest = 0;
  for (const m of items) {
    const t = new Date(m.updatedAt || m.createdAt || 0).getTime();
    if (t > newest) newest = t;
  }
  return newest ? new Date(newest).toISOString() : null;
}

/** Subtopic pages with at least one MCQ; empty ones are left out of "Browse by topic". */
async function populatedSubCats(subCats) {
  const counts = await Promise.all(subCats.map((c) => getCategoryMcqs(c.slug)));
  return subCats.filter((_, i) => (counts[i] || []).length > 0);
}

function GkSchemas({ data, newest }) {
  const path = data.page > 1 ? `/category/${data.slug}?page=${data.page}` : `/category/${data.slug}`;
  const url = absoluteUrl(path);
  const description = gkPage.description(data.total);
  const name = data.page > 1 ? `${gkPage.h1} (Page ${data.page})` : gkPage.h1;
  return (
    <>
      <JsonLd
        id="schema-webpage-gk"
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          "@id": `${url}#webpage`,
          name,
          url,
          description,
          inLanguage: "en",
          ...(newest ? { dateModified: newest } : {}),
          isPartOf: { "@id": absoluteUrl("/#organization") },
        }}
      />
      <JsonLd
        id="schema-collection-gk"
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          "@id": `${url}#collection`,
          name,
          url,
          description,
          inLanguage: "en",
          ...(newest ? { dateModified: newest } : {}),
          mainEntity: {
            "@type": "ItemList",
            numberOfItems: data.mcqs.length,
            itemListElement: data.mcqs.map((m, i) => ({
              "@type": "ListItem",
              position: (data.page - 1) * data.perPage + i + 1,
              name: m.question,
            })),
          },
        }}
      />
      <FaqSchema id="schema-faq-gk" faqs={gkFaqs} />
    </>
  );
}

function pageFrom(searchParams) {
  const raw = searchParams?.page;
  if (raw === undefined) return 1;
  return /^\d+$/.test(String(raw)) ? Number(raw) : NaN;
}

export async function generateMetadata({ params, searchParams }) {
  const { categoryName } = await params;
  const sp = await searchParams;

  if (categoryName.toLowerCase() === SEARCH_SLUG) {
    return { title: "Search MCQs", robots: { index: false, follow: true } };
  }

  const data = await getCategoryPageData(categoryName, pageFrom(sp));
  if (!data || data.outOfRange) return { title: "Page not found", robots: { index: false, follow: true } };
  return buildCategoryMetadata(data);
}

export default async function Page({ params, searchParams }) {
  const { categoryName } = await params;
  const sp = await searchParams;

  // Header search posts to /category/search?q=… — a client-side search, kept out of the index.
  if (categoryName.toLowerCase() === SEARCH_SLUG) {
    return <MCQS_cart defaultSlug={SEARCH_SLUG} initialSubCats={[]} />;
  }

  const data = await getCategoryPageData(categoryName, pageFrom(sp));
  if (!data || data.outOfRange) notFound();

  const isGk = data.slug === GK_SLUG;
  const newest = isGk ? await newestMcqDate(data.slug) : null;
  const subCats = isGk ? await populatedSubCats(data.subCats) : data.subCats;
  const gkProps = isGk
    ? {
        heading: gkPage.h1,
        topContent: <GkTop total={data.total} newest={newest} page={data.page} totalPages={data.totalPages} />,
        bottomContent: <GkBottom />,
      }
    : {};
  // Pakistan current affairs bank: point to the month-wise MCQ pages above the question list.
  const caProps =
    data.slug === "pak-current-affairs" && monthlyCaLinks.length
      ? {
          topContent: (
            <section className="mt-6 md:mt-8 bg-white rounded-none md:rounded-2xl border border-x-0 md:border border-slate-100 shadow-sm px-5 py-5 md:px-8 md:py-6">
              {data.intro ? <p className="text-sm md:text-[15px] text-slate-600 leading-relaxed">{data.intro}</p> : null}
              <p className="text-sm md:text-[15px] text-slate-600 leading-relaxed mt-2">
                Revising month by month? Try the{" "}
                <Link href={monthlyCaLinks[0].path} className="font-bold text-[#1565C0] hover:underline">
                  {monthlyCaLinks[0].name}
                </Link>
                , with answers and a source for every question.
              </p>
            </section>
          ),
        }
      : {};

  return (
    <>
      <JsonLd id="schema-breadcrumb-category" data={buildBreadcrumbSchema(data.breadcrumbs)} />
      {isGk ? <GkSchemas data={data} newest={newest} /> : null}
      <MCQS_cart
        defaultSlug={data.slug}
        subjectTitle={data.name}
        intro={data.intro}
        breadcrumbs={data.breadcrumbs}
        initialSubCats={subCats}
        initialSubjects={data.subjectTree}
        initialMcqs={data.mcqs}
        pagination={{
          page: data.page,
          totalPages: data.totalPages,
          total: data.total,
          perPage: data.perPage,
          basePath: `/category/${data.slug}`,
        }}
        related={data.related}
        {...gkProps}
        {...caProps}
      />
    </>
  );
}
