import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { getIncentives } from "@/lib/data";
import IncentiveCard from "@/components/IncentiveCard";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Types of Solar Incentives Explained 2025 — SolarRebateMap",
    description:
      "Learn about all types of solar incentives: Federal ITC, SRECs, net metering, utility rebates, property tax exemptions, and sales tax exemptions.",
  };
}

export default async function IncentivesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale });
  const incentives = getIncentives();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2" style={{ color: "#1a1500" }}>
          Types of Solar Incentives
        </h1>
        <p style={{ color: "#78716c" }}>
          Solar incentives come in many forms. Understanding each type helps you maximize your savings.
        </p>
      </div>

      {/* Federal ITC highlight */}
      <div className="rounded-2xl p-6 text-white mb-8" style={{ background: "linear-gradient(135deg, #ca8a04, #a16207)" }}>
        <h2 className="text-xl font-bold mb-2">The Most Important Incentive: Federal ITC</h2>
        <p className="opacity-90 mb-4">
          The 30% federal Investment Tax Credit applies to ALL US homeowners regardless of state.
          It's the largest single solar incentive available.
        </p>
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-2xl font-bold">30%</div>
            <div className="text-xs opacity-80">of system cost</div>
          </div>
          <div>
            <div className="text-2xl font-bold">2032</div>
            <div className="text-xs opacity-80">valid through</div>
          </div>
          <div>
            <div className="text-2xl font-bold">50</div>
            <div className="text-xs opacity-80">states eligible</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {incentives.map((incentive) => (
          <IncentiveCard key={incentive.slug} incentive={incentive} />
        ))}
      </div>

      <div className="mt-8 rounded-xl border border-yellow-200 p-4" style={{ background: "#fffde7" }}>
        <p className="text-sm" style={{ color: "#78716c" }}>
          ⚠️ {t("footer.disclaimer")}
        </p>
      </div>
    </div>
  );
}
