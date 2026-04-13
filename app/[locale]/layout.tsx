import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import "../globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "SolarRebateMap — US Solar Incentives by State",
  description:
    "Find every solar incentive in your state. Federal 30% ITC, state tax credits, utility rebates, and net metering — all in one place.",
  metadataBase: new URL("https://solar-rebate-map.vercel.app"),
  openGraph: {
    title: "SolarRebateMap — US Solar Incentives by State",
    description:
      "Find every solar incentive in your state. Federal 30% ITC, state tax credits, utility rebates, and net metering.",
    type: "website",
  },
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!routing.locales.includes(locale as "en" | "ko" | "ja" | "zh" | "es" | "fr" | "de" | "pt")) {
    notFound();
  }
  const messages = await getMessages();

  return (
    <html lang={locale}>
      <body className="min-h-screen flex flex-col" style={{ background: "#fefce8", color: "#1a1500" }}>
        <NextIntlClientProvider messages={messages}>
          <Navbar locale={locale} />
          <main className="flex-1">{children}</main>
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
