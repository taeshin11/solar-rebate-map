import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getIncentives, getIncentiveBySlug } from "@/lib/data";
import IncentiveCard from "@/components/IncentiveCard";

export async function generateStaticParams() {
  const incentives = getIncentives();
  const locales = ["en", "ko", "ja", "zh", "es", "fr", "de", "pt"];
  return locales.flatMap((locale) =>
    incentives.map((i) => ({ locale, slug: i.slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const incentive = getIncentiveBySlug(slug);
  if (!incentive) return {};
  return {
    title: `${incentive.name} — Solar Incentive Guide | SolarRebateMap`,
    description: incentive.description,
  };
}

export default async function IncentiveDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const incentive = getIncentiveBySlug(slug);
  if (!incentive) notFound();

  const schemaOrg = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: `What is ${incentive.name}?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: incentive.description,
        },
      },
      {
        "@type": "Question",
        name: `Who is eligible for ${incentive.name}?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: incentive.eligibility,
        },
      },
      {
        "@type": "Question",
        name: `How does ${incentive.name} work?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: incentive.howItWorks,
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaOrg) }}
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link href={`/${locale}/incentives`} className="text-sm mb-4 inline-block hover:underline" style={{ color: "#ca8a04" }}>
          ← All Incentive Types
        </Link>

        <h1 className="text-3xl font-bold mb-4" style={{ color: "#1a1500" }}>
          {incentive.name}
        </h1>

        <div className="grid grid-cols-1 gap-6">
          <IncentiveCard incentive={incentive} />

          <div className="rounded-xl border border-yellow-200 p-6" style={{ background: "#fffde7" }}>
            <h2 className="font-bold text-lg mb-3" style={{ color: "#1a1500" }}>
              How It Works
            </h2>
            <p style={{ color: "#78716c" }}>{incentive.howItWorks}</p>
          </div>

          <div className="rounded-xl border border-yellow-200 p-6" style={{ background: "#fffde7" }}>
            <h2 className="font-bold text-lg mb-3" style={{ color: "#1a1500" }}>
              Eligibility
            </h2>
            <p style={{ color: "#78716c" }}>{incentive.eligibility}</p>
          </div>

          {incentive.example && (
            <div className="rounded-xl p-6" style={{ background: "#fef9c3", border: "1px solid #fde68a" }}>
              <h2 className="font-bold text-lg mb-3" style={{ color: "#ca8a04" }}>
                Real-World Example
              </h2>
              <p style={{ color: "#1a1500" }}>{incentive.example}</p>
            </div>
          )}

          <div className="text-center">
            <a
              href={incentive.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-6 py-3 rounded-xl font-semibold text-white transition-opacity hover:opacity-90"
              style={{ background: "#ca8a04" }}
            >
              Official Source →
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
