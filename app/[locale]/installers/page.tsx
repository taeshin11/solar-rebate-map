import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { getInstallers } from "@/lib/data";
import InstallerCard from "@/components/InstallerCard";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Top Solar Installers 2025 — National Companies | SolarRebateMap",
    description:
      "Compare top US solar installation companies. Sunrun, Tesla Solar, SunPower, Sunnova and more. Find the best installer for your state.",
  };
}

export default async function InstallersPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale });
  const installers = getInstallers();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2" style={{ color: "#1a1500" }}>
          {t("installers.title")}
        </h1>
        <p style={{ color: "#78716c" }}>{t("installers.subtitle")}</p>
      </div>

      <div className="rounded-xl p-4 mb-8" style={{ background: "#fef9c3", border: "1px solid #fde68a" }}>
        <p className="text-sm" style={{ color: "#92400e" }}>
          💡 <strong>Tip:</strong> Get multiple quotes before choosing an installer. Prices can vary by 20-30% between companies.
          All reputable installers should offer 25-year warranties and handle permit paperwork.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {installers.map((installer) => (
          <InstallerCard key={installer.id} installer={installer} />
        ))}
      </div>

      <div className="mt-8 rounded-xl border border-yellow-200 p-4" style={{ background: "#fffde7" }}>
        <p className="text-sm" style={{ color: "#78716c" }}>
          ⚠️ SolarRebateMap does not endorse any specific installer. Always verify licensing, insurance,
          and customer reviews before hiring. {t("footer.disclaimer")}
        </p>
      </div>
    </div>
  );
}
