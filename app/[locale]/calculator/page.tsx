import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { getStates } from "@/lib/data";
import SolarCalculator from "@/components/SolarCalculator";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Solar Savings Calculator 2025 — Estimate Your Savings | SolarRebateMap",
    description:
      "Calculate your solar savings after the 30% federal ITC and state incentives. Enter your system cost and monthly bill to see your payback period.",
  };
}

export default async function CalculatorPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale });
  const states = getStates();

  const schemaOrg = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Solar Savings Calculator",
    applicationCategory: "FinanceApplication",
    description:
      "Estimate solar savings after federal ITC and state incentives. Calculate payback period.",
    url: "https://solar-rebate-map.vercel.app/en/calculator",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaOrg) }}
      />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold mb-2" style={{ color: "#1a1500" }}>
            {t("calc.title")}
          </h1>
          <p style={{ color: "#78716c" }}>{t("calc.subtitle")}</p>
        </div>

        {/* How it works */}
        <div className="grid grid-cols-3 gap-3 mb-8">
          <div className="text-center p-3 rounded-xl border border-yellow-200" style={{ background: "#fffde7" }}>
            <div className="text-2xl mb-1">1️⃣</div>
            <div className="text-xs font-semibold" style={{ color: "#1a1500" }}>Enter system cost</div>
          </div>
          <div className="text-center p-3 rounded-xl border border-yellow-200" style={{ background: "#fffde7" }}>
            <div className="text-2xl mb-1">2️⃣</div>
            <div className="text-xs font-semibold" style={{ color: "#1a1500" }}>Select your state</div>
          </div>
          <div className="text-center p-3 rounded-xl border border-yellow-200" style={{ background: "#fffde7" }}>
            <div className="text-2xl mb-1">3️⃣</div>
            <div className="text-xs font-semibold" style={{ color: "#1a1500" }}>See your savings</div>
          </div>
        </div>

        <SolarCalculator states={states} />

        {/* Additional info */}
        <div className="mt-8 space-y-4">
          <div className="rounded-xl border border-yellow-200 p-4" style={{ background: "#fffde7" }}>
            <h2 className="font-bold mb-2" style={{ color: "#1a1500" }}>About the Federal ITC</h2>
            <p className="text-sm" style={{ color: "#78716c" }}>
              The 30% federal Investment Tax Credit (ITC) is a dollar-for-dollar reduction in your
              federal income taxes. It applies to 30% of the total cost of your solar system,
              including installation. The ITC is available through 2032 for residential solar.
            </p>
          </div>
          <div className="rounded-xl border border-yellow-200 p-4" style={{ background: "#fffde7" }}>
            <h2 className="font-bold mb-2" style={{ color: "#1a1500" }}>Calculator Methodology</h2>
            <p className="text-sm" style={{ color: "#78716c" }}>
              Federal credit: 30% of system cost. State credit: your state&apos;s percentage of system cost,
              capped at the state maximum. Annual savings: 85% of your annual electricity bill
              (conservative estimate for typical solar coverage). Payback period: net cost divided by
              annual savings.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
