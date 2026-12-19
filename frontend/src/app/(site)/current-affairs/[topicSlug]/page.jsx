import { notFound } from "next/navigation";
import ResourceHub from "@/Components/ResourceHub";
import FaqSchema from "@/seo/FaqSchema";
import JsonLd from "@/seo/JsonLd";
import { buildBreadcrumbSchema } from "@/seo/buildBreadcrumbSchema";
import { buildTopicPillarMetadata } from "@/seo/buildPageMetadata";
import { currentAffairsPillars } from "@/data/siteStructure";
import { getTopicHubData } from "@/lib/hubData";
import { getHubContent } from "@/data/hubContent";
import MonthlyCurrentAffairsMcqs from "@/Components/MonthlyCurrentAffairsMcqs";
import { monthlyCaPageList, getMonthlyCaPage } from "@/data/monthlyCurrentAffairs";
import { absoluteUrl, siteConfig } from "@/data/siteConfig";

export const revalidate = 3600;
export const dynamicParams = false;

export function generateStaticParams() {
  // /current-affairs/daily has its own route (app/(site)/current-affairs/daily/page.jsx).
  return Object.keys(currentAffairsPillars)
    .filter((topicSlug) => topicSlug !== "daily")
    .map((topicSlug) => ({ topicSlug }))
    .concat(monthlyCaPageList.map((p) => ({ topicSlug: p.slug })));
}

export async function generateMetadata({ params }) {
  const { topicSlug } = await params;
  const month = getMonthlyCaPage(topicSlug);
  if (month) {
    const path = `/current-affairs/${month.slug}`;
    return {
      title: { absolute: month.metaTitle },
      description: month.metaDescription,
      alternates: { canonical: path },
      openGraph: {
        title: month.metaTitle,
        description: month.metaDescription,
        url: path,
        type: "article",
        publishedTime: month.datePublished,
        modifiedTime: month.dateModified,
      },
      twitter: { card: "summary_large_image", title: month.metaTitle, description: month.metaDescription },
    };
  }
  const item = currentAffairsPillars[topicSlug?.toLowerCase()];
  if (!item) return {};
  return buildTopicPillarMetadata(item, "/current-affairs");
}

function MonthlyPage({ page }) {
  const url = absoluteUrl(`/current-affairs/${page.slug}`);
  return (
    <>
      <JsonLd
        id={`schema-webpage-${page.slug}`}
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: page.h1,
          url,
          description: page.metaDescription,
          isPartOf: { "@id": absoluteUrl("/#organization") },
        }}
      />
      <JsonLd
        id={`schema-article-${page.slug}`}
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: page.h1,
          description: page.metaDescription,
          author: { "@type": "Organization", name: page.author },
          publisher: {
            "@type": "Organization",
            name: siteConfig.name,
            url: absoluteUrl("/"),
            logo: { "@type": "ImageObject", url: absoluteUrl(siteConfig.logoPath) },
          },
          datePublished: page.datePublished,
          dateModified: page.dateModified,
          mainEntityOfPage: url,
        }}
      />
      <FaqSchema id={`schema-faq-${page.slug}`} faqs={page.faqs} />
      <MonthlyCurrentAffairsMcqs page={page} />
    </>
  );
}

export default async function Page({ params }) {
  const { topicSlug } = await params;
  const month = getMonthlyCaPage(topicSlug);
  if (month) return <MonthlyPage page={month} />;
  const data = await getTopicHubData("current-affairs", topicSlug?.toLowerCase());
  if (!data) notFound();
  const content = getHubContent("current-affairs", data.slug);

  return (
    <>
      <JsonLd id="schema-breadcrumb-current-affairs-topic" data={buildBreadcrumbSchema(data.breadcrumbs)} />
      {content.faqs?.length ? <FaqSchema id="schema-faq-current-affairs-topic" faqs={content.faqs} /> : null}
      <ResourceHub data={data} content={content} parentLabel="All Current Affairs" parentPath="/current-affairs" />
    </>
  );
}
