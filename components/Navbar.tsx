"use client";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { Sun, Menu, X } from "lucide-react";

const locales = [
  { code: "en", label: "EN" },
  { code: "ko", label: "KO" },
  { code: "ja", label: "JA" },
  { code: "zh", label: "ZH" },
  { code: "es", label: "ES" },
  { code: "fr", label: "FR" },
  { code: "de", label: "DE" },
  { code: "pt", label: "PT" },
];

export default function Navbar({ locale }: { locale: string }) {
  const t = useTranslations();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);

  const links = [
    { href: `/${locale}`, label: t("nav.home") },
    { href: `/${locale}/states`, label: t("nav.states") },
    { href: `/${locale}/incentives`, label: t("nav.incentives") },
    { href: `/${locale}/calculator`, label: t("nav.calculator") },
    { href: `/${locale}/installers`, label: t("nav.installers") },
    { href: `/${locale}/guide`, label: t("nav.guide") },
  ];

  return (
    <nav className="sticky top-0 z-50 border-b border-yellow-200" style={{ background: "#fefce8" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href={`/${locale}`} className="flex items-center gap-2 font-bold text-xl" style={{ color: "#ca8a04" }}>
            <Sun className="w-6 h-6" />
            <span>SolarRebateMap</span>
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-6">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium hover:text-yellow-700 transition-colors"
                style={{ color: "#1a1500" }}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Lang picker + mobile toggle */}
          <div className="flex items-center gap-3">
            <div className="relative">
              <button
                onClick={() => setLangOpen(!langOpen)}
                className="text-sm font-medium px-3 py-1 rounded border border-yellow-300 hover:bg-yellow-100 transition-colors"
                style={{ color: "#ca8a04" }}
              >
                {locale.toUpperCase()}
              </button>
              {langOpen && (
                <div className="absolute right-0 mt-1 w-24 rounded-md shadow-lg border border-yellow-200 z-50" style={{ background: "#fefce8" }}>
                  {locales.map((l) => (
                    <Link
                      key={l.code}
                      href={`/${l.code}`}
                      className="block px-3 py-2 text-sm hover:bg-yellow-100 transition-colors"
                      onClick={() => setLangOpen(false)}
                    >
                      {l.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
            <button
              className="md:hidden p-2"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="md:hidden py-3 border-t border-yellow-200">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block py-2 text-sm font-medium hover:text-yellow-700"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}
