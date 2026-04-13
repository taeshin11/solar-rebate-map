import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { getStates } from "@/lib/data";
import StateTable from "@/components/StateTable";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  return {
    title: "Solar Incentives by State 2025 — All 50 States | SolarRebateMap",
    description:
      "Compare solar incentives across all 50 US states. Find state tax credits, net metering policies, utility rebates, and payback periods.",
  };
}

export default async function StatesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale });
  const states = getStates();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2" style={{ color: "#1a1500" }}>
          {t("states.title")}
        </h1>
        <p style={{ color: "#78716c" }}>{t("states.subtitle")}</p>
      </div>

      {/* Federal ITC reminder */}
      <div className="rounded-xl p-4 mb-8 text-white" style={{ background: "#ca8a04" }}>
        <p className="font-semibold">
          ☀️ Every state qualifies for the 30% Federal Investment Tax Credit (ITC) through 2032.
          The table below shows additional state and utility incentives on top of the federal credit.
        </p>
      </div>

      <StateTable states={states} locale={locale} />

      <div className="mt-8 rounded-xl border border-yellow-200 p-4" style={{ background: "#fffde7" }}>
        <p className="text-sm" style={{ color: "#78716c" }}>
          ⚠️ {t("footer.disclaimer")}
        </p>
      </div>
    </div>
  );
}
