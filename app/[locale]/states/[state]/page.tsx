import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { getStates, getStateBySlug, getInstallersByState } from "@/lib/data";
import SolarCalculator from "@/components/SolarCalculator";
import InstallerCard from "@/components/InstallerCard";

export async function generateStaticParams() {
  const states = getStates();
  const locales = ["en", "ko", "ja", "zh", "es", "fr", "de", "pt"];
  return locales.flatMap((locale) =>
    states.map((s) => ({ locale, state: s.slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; state: string }>;
}): Promise<Metadata> {
  const { state: stateSlug } = await params;
  const state = getStateBySlug(stateSlug);
  if (!state) return {};
  return {
    title: `${state.name} Solar Incentives & Tax Credits 2025 — SolarRebateMap`,
    description: `Find all solar incentives in ${state.name}. Federal 30% ITC + ${state.stateCredit > 0 ? `${state.stateCredit}% state credit + ` : ""}net metering${state.utilityRebates ? " + utility rebates" : ""}. Avg payback: ${state.avgPaybackYears} years.`,
    alternates: {
      canonical: `https://solar-rebate-map.vercel.app/en/states/${stateSlug}`,
    },
  };
}

export default async function StatePage({
  params,
}: {
  params: Promise<{ locale: string; state: string }>;
}) {
  const { locale, state: stateSlug } = await params;
  const state = getStateBySlug(stateSlug);
  if (!state) notFound();

  const t = await getTranslations({ locale });
  const allStates = getStates();
  const installers = getInstallersByState(state.abbr);

  const schemaOrg = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${state.name} Solar Incentives`,
    description: `Solar incentive programs available in ${state.name}`,
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        item: {
          "@type": "GovernmentService",
          name: "Federal Investment Tax Credit (ITC)",
          description: "30% federal tax credit on solar installation cost",
          areaServed: "United States",
        },
      },
      ...(state.stateCredit > 0
        ? [
            {
              "@type": "ListItem",
              position: 2,
              item: {
                "@type": "GovernmentService",
                name: `${state.name} State Solar Tax Credit`,
                description: `${state.stateCredit}% state tax credit${state.stateCreditMax > 0 ? ` up to $${state.stateCreditMax.toLocaleString()}` : ""}`,
                areaServed: state.name,
              },
            },
          ]
        : []),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaOrg) }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-8">
          <Link href={`/${locale}/states`} className="text-sm mb-4 inline-block hover:underline" style={{ color: "#ca8a04" }}>
            ← All States
          </Link>
          <div className="flex items-center gap-4">
            <div className="text-5xl font-black" style={{ color: "#ca8a04" }}>
              {state.abbr}
            </div>
            <div>
              <h1 className="text-3xl font-bold" style={{ color: "#1a1500" }}>
                {state.name} Solar Incentives
              </h1>
              <p className="text-sm" style={{ color: "#78716c" }}>
                {state.avgSunHours} sun hours/day · Avg payback: {state.avgPaybackYears} years
              </p>
            </div>
          </div>
        </div>

        {/* Incentive Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
          {/* Federal ITC — always shown */}
          <div className="rounded-xl p-5 text-white col-span-full" style={{ background: "linear-gradient(135deg, #ca8a04, #a16207)" }}>
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div>
                <div className="text-sm font-semibold opacity-80 mb-1">FEDERAL — Available in all states</div>
                <h2 className="text-xl font-bold">Federal Investment Tax Credit (ITC)</h2>
                <p className="text-sm opacity-90 mt-1">
                  Deduct 30% of your total solar installation cost from your federal income taxes.
                  Valid through December 31, 2032.
                </p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-black">30%</div>
                <div className="text-xs opacity-80">of system cost</div>
              </div>
            </div>
            <div className="mt-4 text-sm opacity-80">
              Example: $20,000 system → <strong>$6,000 federal credit</strong>
            </div>
          </div>

          {/* State Credit */}
          {state.stateCredit > 0 ? (
            <div className="rounded-xl border border-yellow-200 p-5" style={{ background: "#fffde7" }}>
              <div className="text-xs font-semibold mb-2 uppercase tracking-wide" style={{ color: "#ca8a04" }}>
                State Tax Credit
              </div>
              <h3 className="font-bold text-lg mb-2" style={{ color: "#1a1500" }}>
                {state.name} {state.stateCredit}% Credit
              </h3>
              <p className="text-sm mb-3" style={{ color: "#78716c" }}>
                {state.stateCredit}% of installation cost
                {state.stateCreditMax > 0 && `, up to $${state.stateCreditMax.toLocaleString()}`}.
              </p>
              <div className="text-2xl font-bold font-mono" style={{ color: "#16a34a" }}>
                {state.stateCredit}%
                {state.stateCreditMax > 0 && (
                  <span className="text-base ml-1" style={{ color: "#78716c" }}>
                    max ${state.stateCreditMax.toLocaleString()}
                  </span>
                )}
              </div>
            </div>
          ) : (
            <div className="rounded-xl border border-yellow-100 p-5 opacity-60" style={{ background: "#fffde7" }}>
              <div className="text-xs font-semibold mb-2 uppercase tracking-wide" style={{ color: "#78716c" }}>
                State Tax Credit
              </div>
              <p className="text-sm" style={{ color: "#78716c" }}>
                {state.name} does not currently offer a state solar income tax credit.
                Federal ITC still applies.
              </p>
            </div>
          )}

          {/* Net Metering */}
          <div
            className="rounded-xl border p-5"
            style={{
              background: state.netMeteringAvailable ? "#f0fdf4" : "#fff7ed",
              borderColor: state.netMeteringAvailable ? "#86efac" : "#fed7aa",
            }}
          >
            <div className="text-xs font-semibold mb-2 uppercase tracking-wide" style={{ color: state.netMeteringAvailable ? "#16a34a" : "#ea580c" }}>
              Net Metering
            </div>
            <h3 className="font-bold text-lg mb-2" style={{ color: "#1a1500" }}>
              {state.netMeteringAvailable ? "✓ Available" : "✗ Limited/Unavailable"}
            </h3>
            <p className="text-sm" style={{ color: "#78716c" }}>
              {state.netMeteringAvailable
                ? `${state.name} has net metering — export excess solar power to the grid for bill credits.`
                : `Net metering is limited or unavailable in ${state.name}. Check with your local utility.`}
            </p>
          </div>

          {/* Utility Rebates */}
          <div
            className="rounded-xl border p-5"
            style={{
              background: state.utilityRebates ? "#eff6ff" : "#fffde7",
              borderColor: state.utilityRebates ? "#93c5fd" : "#fde68a",
            }}
          >
            <div className="text-xs font-semibold mb-2 uppercase tracking-wide" style={{ color: state.utilityRebates ? "#2563eb" : "#78716c" }}>
              Utility Rebates
            </div>
            <h3 className="font-bold text-lg mb-2" style={{ color: "#1a1500" }}>
              {state.utilityRebates ? "✓ Available" : "Limited"}
            </h3>
            <p className="text-sm" style={{ color: "#78716c" }}>
              {state.utilityRebates
                ? `Some utilities in ${state.name} offer solar rebates. Check your specific utility provider.`
                : `Utility-specific solar rebates are limited in ${state.name}.`}
            </p>
          </div>
        </div>

        {/* State Notes */}
        <div className="rounded-xl border border-yellow-200 p-5 mb-10" style={{ background: "#fffde7" }}>
          <h2 className="font-bold mb-2" style={{ color: "#1a1500" }}>About Solar in {state.name}</h2>
          <p style={{ color: "#78716c" }}>{state.notes}</p>
        </div>

        {/* Key Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          <StatBox label="Avg System Cost (5kW)" value={`$${state.avgSystemCost5kw.toLocaleString()}`} />
          <StatBox label="Avg Monthly Bill" value={`$${state.avgMonthlyBill}`} />
          <StatBox label="Sun Hours/Day" value={`${state.avgSunHours}h`} />
          <StatBox label="Incentive Score" value={`${state.solarRankScore}/100`} />
        </div>

        {/* Calculator */}
        <div className="mb-10">
          <h2 className="text-xl font-bold mb-4" style={{ color: "#1a1500" }}>
            Calculate Your {state.name} Solar Savings
          </h2>
          <SolarCalculator states={allStates} defaultState={state.abbr} />
        </div>

        {/* Local Installers */}
        {installers.length > 0 && (
          <div className="mb-10">
            <h2 className="text-xl font-bold mb-4" style={{ color: "#1a1500" }}>
              Solar Installers Serving {state.name}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {installers.slice(0, 3).map((installer) => (
                <InstallerCard key={installer.id} installer={installer} />
              ))}
            </div>
            <div className="mt-4 text-center">
              <Link href={`/${locale}/installers`} className="text-sm font-semibold hover:underline" style={{ color: "#ca8a04" }}>
                View All Installers →
              </Link>
            </div>
          </div>
        )}

        {/* Disclaimer */}
        <div className="rounded-xl border border-yellow-200 p-4" style={{ background: "#fef9c3" }}>
          <p className="text-xs" style={{ color: "#92400e" }}>
            ⚠️ {t("footer.disclaimer")} {t("calc.disclaimer")}
          </p>
        </div>
      </div>
    </>
  );
}

function StatBox({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-yellow-200 p-4 text-center" style={{ background: "#fffde7" }}>
      <div className="text-lg font-bold font-mono" style={{ color: "#ca8a04" }}>{value}</div>
      <div className="text-xs mt-1" style={{ color: "#78716c" }}>{label}</div>
    </div>
  );
}
