import type { Metadata } from "next";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { getStates, getIncentives } from "@/lib/data";
import StateTable from "@/components/StateTable";
import SolarCalculator from "@/components/SolarCalculator";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return {
    title: "SolarRebateMap — US Solar Incentives by State 2025",
    description:
      "Find every solar incentive in your state. Federal 30% ITC, state tax credits, utility rebates and savings calculator. All 50 states covered.",
    alternates: {
      canonical: `https://solar-rebate-map.vercel.app/${locale}`,
    },
  };
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale });
  const states = getStates();
  const incentives = getIncentives();

  const topStates = [...states]
    .sort((a, b) => b.solarRankScore - a.solarRankScore)
    .slice(0, 5);

  const schemaOrg = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "SolarRebateMap",
    url: "https://solar-rebate-map.vercel.app",
    description: "US solar incentives by state — tax credits, rebates & savings calculator",
    potentialAction: {
      "@type": "SearchAction",
      target: `https://solar-rebate-map.vercel.app/${locale}/states/{search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What is the federal solar tax credit?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "The federal Investment Tax Credit (ITC) lets you deduct 30% of your solar installation cost from your federal taxes. It's available through 2032 for US homeowners.",
        },
      },
      {
        "@type": "Question",
        name: "Which states have the best solar incentives?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Hawaii, New York, California, Arizona, Massachusetts, and New Mexico offer the strongest solar incentives combining state tax credits, net metering, and utility rebates.",
        },
      },
      {
        "@type": "Question",
        name: "How long is the payback period for solar?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "After applying the 30% federal ITC and state incentives, the average payback period for a residential solar system ranges from 6 to 15 years depending on your state and electricity rates.",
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Hero */}
      <section className="text-center py-16 px-4" style={{ background: "linear-gradient(135deg, #fef9c3 0%, #fefce8 100%)" }}>
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-6" style={{ background: "#ca8a04", color: "#fff" }}>
            ☀️ Federal 30% ITC — Available Through 2032
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4" style={{ color: "#1a1500" }}>
            {t("hero.title")}
          </h1>
          <p className="text-lg mb-8" style={{ color: "#78716c" }}>
            {t("hero.subtitle")}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href={`/${locale}/states`}
              className="px-8 py-3 rounded-xl font-semibold text-white transition-opacity hover:opacity-90"
              style={{ background: "#ca8a04" }}
            >
              {t("hero.cta")}
            </Link>
            <Link
              href={`/${locale}/calculator`}
              className="px-8 py-3 rounded-xl font-semibold border-2 transition-colors hover:bg-yellow-50"
              style={{ borderColor: "#ca8a04", color: "#ca8a04" }}
            >
              {t("hero.calc_cta")}
            </Link>
          </div>
        </div>
      </section>

      {/* Federal ITC Banner */}
      <section className="py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="rounded-2xl p-6 text-white" style={{ background: "linear-gradient(135deg, #ca8a04, #a16207)" }}>
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold mb-1">{t("federal_itc.title")}</h2>
                <p className="opacity-90">{t("federal_itc.subtitle")}</p>
                <p className="text-sm mt-2 opacity-80">{t("federal_itc.description")}</p>
              </div>
              <div className="text-center">
                <div className="text-6xl font-black">30%</div>
                <div className="text-sm opacity-90">of system cost</div>
              </div>
              <a
                href="https://www.irs.gov/credits-deductions/residential-clean-energy-credit"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-xl font-semibold bg-white text-yellow-700 hover:bg-yellow-50 transition-colors whitespace-nowrap"
              >
                {t("federal_itc.learn_more")}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Strip */}
      <section className="py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="rounded-xl border border-yellow-200 p-4" style={{ background: "#fffde7" }}>
              <div className="text-3xl font-bold" style={{ color: "#ca8a04" }}>50</div>
              <div className="text-sm" style={{ color: "#78716c" }}>{t("stats.states")}</div>
            </div>
            <div className="rounded-xl border border-yellow-200 p-4" style={{ background: "#fffde7" }}>
              <div className="text-3xl font-bold" style={{ color: "#ca8a04" }}>$15K+</div>
              <div className="text-sm" style={{ color: "#78716c" }}>{t("stats.savings")}</div>
            </div>
            <div className="rounded-xl border border-yellow-200 p-4" style={{ background: "#fffde7" }}>
              <div className="text-3xl font-bold" style={{ color: "#ca8a04" }}>30%</div>
              <div className="text-sm" style={{ color: "#78716c" }}>{t("stats.federal")}</div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-10 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold text-center mb-8" style={{ color: "#1a1500" }}>
            How It Works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-6 rounded-xl border border-yellow-200" style={{ background: "#fffde7" }}>
              <div className="text-4xl mb-3">🔍</div>
              <h3 className="font-bold mb-2">{t("guide.step1_title")}</h3>
              <p className="text-sm" style={{ color: "#78716c" }}>{t("guide.step1_desc")}</p>
            </div>
            <div className="text-center p-6 rounded-xl border border-yellow-200" style={{ background: "#fffde7" }}>
              <div className="text-4xl mb-3">🧮</div>
              <h3 className="font-bold mb-2">{t("guide.step2_title")}</h3>
              <p className="text-sm" style={{ color: "#78716c" }}>{t("guide.step2_desc")}</p>
            </div>
            <div className="text-center p-6 rounded-xl border border-yellow-200" style={{ background: "#fffde7" }}>
              <div className="text-4xl mb-3">🏗️</div>
              <h3 className="font-bold mb-2">{t("guide.step3_title")}</h3>
              <p className="text-sm" style={{ color: "#78716c" }}>{t("guide.step3_desc")}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Top States Leaderboard */}
      <section className="py-10 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold mb-6" style={{ color: "#1a1500" }}>
            Top States by Solar Incentive Score
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
            {topStates.map((state, i) => (
              <Link
                key={state.slug}
                href={`/${locale}/states/${state.slug}`}
                className="rounded-xl border border-yellow-200 p-4 text-center hover:shadow-md transition-shadow"
                style={{ background: "#fffde7" }}
              >
                <div className="text-xs font-bold mb-1" style={{ color: "#ca8a04" }}>
                  #{i + 1}
                </div>
                <div className="text-2xl font-black" style={{ color: "#1a1500" }}>
                  {state.abbr}
                </div>
                <div className="text-xs mb-2" style={{ color: "#78716c" }}>
                  {state.name}
                </div>
                <div
                  className="text-lg font-bold"
                  style={{ color: "#ca8a04" }}
                >
                  {state.solarRankScore}
                </div>
                <div className="text-xs" style={{ color: "#78716c" }}>score</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Incentive Types */}
      <section className="py-10 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold mb-6" style={{ color: "#1a1500" }}>
            Types of Solar Incentives
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {incentives.map((incentive) => (
              <Link
                key={incentive.slug}
                href={`/${locale}/incentives/${incentive.slug}`}
                className="rounded-xl border border-yellow-200 p-4 hover:shadow-md transition-shadow"
                style={{ background: "#fffde7" }}
              >
                <h3 className="font-bold mb-1" style={{ color: "#1a1500" }}>
                  {incentive.name}
                </h3>
                <p className="text-sm line-clamp-2" style={{ color: "#78716c" }}>
                  {incentive.description}
                </p>
                <p className="text-xs mt-2 font-semibold" style={{ color: "#ca8a04" }}>
                  {incentive.rate}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* States Table */}
      <section className="py-10 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold mb-2" style={{ color: "#1a1500" }}>
            {t("states.title")}
          </h2>
          <p className="mb-6" style={{ color: "#78716c" }}>
            {t("states.subtitle")}
          </p>
          <StateTable states={states} locale={locale} />
        </div>
      </section>

      {/* Calculator */}
      <section className="py-10 px-4">
        <div className="max-w-3xl mx-auto">
          <SolarCalculator states={states} />
        </div>
      </section>
    </>
  );
}
