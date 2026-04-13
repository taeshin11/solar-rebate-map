"use client";
import { useTranslations } from "next-intl";
import { Sun } from "lucide-react";

export default function Footer() {
  const t = useTranslations();

  return (
    <footer className="border-t border-yellow-200 mt-12" style={{ background: "#fef9c3" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 font-bold" style={{ color: "#ca8a04" }}>
            <Sun className="w-5 h-5" />
            <span>SolarRebateMap</span>
          </div>
          <p className="text-xs text-center" style={{ color: "#78716c" }}>
            {t("footer.data_source")}
          </p>
          <p className="text-xs" style={{ color: "#78716c" }}>
            © 2025 SolarRebateMap. {t("footer.rights")}
          </p>
        </div>
        <div className="mt-4 pt-4 border-t border-yellow-100 text-center">
          <p className="text-xs" style={{ color: "#92400e" }}>
            ⚠️ {t("footer.disclaimer")}
          </p>
        </div>
      </div>
    </footer>
  );
}
