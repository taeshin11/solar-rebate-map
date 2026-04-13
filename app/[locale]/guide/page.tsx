import type { Metadata } from "next";
import Link from "next/link";
import { getTranslations } from "next-intl/server";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "How to Go Solar — Complete Guide 2025 | SolarRebateMap",
    description:
      "Step-by-step guide to going solar: find incentives, calculate savings, choose an installer, and maximize your tax credits and rebates.",
  };
}

export default async function GuidePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale });

  const steps = [
    {
      num: "01",
      title: "Understand Your Energy Usage",
      desc: "Review your last 12 months of electricity bills. Note your average monthly usage in kWh and your average bill amount. This determines what size solar system you need.",
      tip: "A typical US home uses ~900 kWh/month. A 5kW system produces ~550–700 kWh/month in most states.",
    },
    {
      num: "02",
      title: "Check Available Incentives",
      desc: "Every US homeowner qualifies for the 30% federal ITC. Additionally, your state may offer tax credits, net metering, property tax exemptions, and utility rebates.",
      tip: "Use our state pages to see all incentives available in your state.",
    },
    {
      num: "03",
      title: "Calculate Your Savings",
      desc: "Use our solar savings calculator to estimate your net cost after all incentives. Enter your system cost, monthly bill, and state to see federal credit, state credit, and payback period.",
      tip: "A typical 5kW system costs $13,000–$18,000 before incentives. After 30% federal ITC: $9,100–$12,600.",
    },
    {
      num: "04",
      title: "Get Multiple Quotes",
      desc: "Contact at least 3–4 installers for quotes. Prices can vary significantly. Ask each for: equipment brands, system size recommendation, warranty terms, and permit handling.",
      tip: "Never pay the full amount upfront. A standard deposit is 10–25%.",
    },
    {
      num: "05",
      title: "Review Financing Options",
      desc: "Most installers offer: cash purchase (best ROI), solar loans (own the system), solar lease (no upfront but no tax credit), or Power Purchase Agreement/PPA (pay per kWh).",
      tip: "To claim the federal ITC, you MUST own the system (not lease it).",
    },
    {
      num: "06",
      title: "Installation & Interconnection",
      desc: "Professional installation typically takes 1–3 days. After installation, your utility must inspect and connect your system to the grid (interconnection). This can take 2–8 weeks.",
      tip: "Your installer handles permits and interconnection applications in most states.",
    },
    {
      num: "07",
      title: "Claim Your Tax Credits",
      desc: "File IRS Form 5695 with your tax return to claim the federal ITC. For state credits, check your state's tax form requirements. Keep all invoices and contracts.",
      tip: "The ITC credit can be carried forward to future tax years if your liability is lower than the credit amount.",
    },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold mb-2" style={{ color: "#1a1500" }}>
          {t("guide.title")}
        </h1>
        <p style={{ color: "#78716c" }}>
          Everything you need to know about going solar in 2025 — from incentives to installation.
        </p>
      </div>

      {/* Federal ITC Banner */}
      <div className="rounded-2xl p-6 text-white mb-8" style={{ background: "linear-gradient(135deg, #ca8a04, #a16207)" }}>
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h2 className="text-xl font-bold mb-1">Don&apos;t Miss the 30% Federal Tax Credit</h2>
            <p className="opacity-90 text-sm">
              The Investment Tax Credit (ITC) saves the average homeowner $6,000+ on their solar system.
              Available through 2032 — act now!
            </p>
          </div>
          <Link
            href={`/${locale}/calculator`}
            className="px-6 py-3 rounded-xl font-semibold bg-white text-yellow-700 hover:bg-yellow-50 transition-colors whitespace-nowrap"
          >
            Calculate My Savings
          </Link>
        </div>
      </div>

      {/* Steps */}
      <div className="space-y-6">
        {steps.map((step) => (
          <div key={step.num} className="rounded-xl border border-yellow-200 p-6" style={{ background: "#fffde7" }}>
            <div className="flex items-start gap-4">
              <div
                className="text-3xl font-black shrink-0 w-12 h-12 rounded-full flex items-center justify-center text-white text-lg"
                style={{ background: "#ca8a04" }}
              >
                {step.num}
              </div>
              <div className="flex-1">
                <h2 className="font-bold text-lg mb-2" style={{ color: "#1a1500" }}>
                  {step.title}
                </h2>
                <p className="text-sm mb-3" style={{ color: "#78716c" }}>
                  {step.desc}
                </p>
                <div className="rounded-lg p-3" style={{ background: "#fef9c3" }}>
                  <p className="text-xs font-medium" style={{ color: "#ca8a04" }}>
                    💡 {step.tip}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* FAQ */}
      <div className="mt-10">
        <h2 className="text-2xl font-bold mb-6" style={{ color: "#1a1500" }}>
          Frequently Asked Questions
        </h2>
        <div className="space-y-4">
          {[
            {
              q: "Can renters go solar?",
              a: "Renters cannot install rooftop solar or claim the federal ITC. However, community solar programs in many states allow renters to subscribe to a shared solar array and receive bill credits.",
            },
            {
              q: "Does solar work in cloudy states?",
              a: "Yes! Solar panels generate electricity from daylight, not direct sunlight. States like Massachusetts and New York have thriving solar markets despite cloudier weather. Higher electricity rates often offset fewer sun hours.",
            },
            {
              q: "What if my tax liability is less than the credit?",
              a: "You can carry forward unused ITC credits to future tax years. If your credit is $6,000 but you only owe $4,000 in taxes, you claim $4,000 this year and $2,000 next year.",
            },
            {
              q: "How long do solar panels last?",
              a: "Modern solar panels typically last 25–30 years. Most manufacturers offer 25-year performance warranties guaranteeing the panels produce at least 80–90% of their rated output.",
            },
          ].map((faq) => (
            <div key={faq.q} className="rounded-xl border border-yellow-200 p-5" style={{ background: "#fffde7" }}>
              <h3 className="font-bold mb-2" style={{ color: "#1a1500" }}>
                {faq.q}
              </h3>
              <p className="text-sm" style={{ color: "#78716c" }}>
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="mt-10 text-center">
        <p className="text-lg font-semibold mb-4" style={{ color: "#1a1500" }}>
          Ready to find your solar incentives?
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href={`/${locale}/states`}
            className="px-8 py-3 rounded-xl font-semibold text-white transition-opacity hover:opacity-90"
            style={{ background: "#ca8a04" }}
          >
            Browse State Incentives
          </Link>
          <Link
            href={`/${locale}/calculator`}
            className="px-8 py-3 rounded-xl font-semibold border-2 transition-colors hover:bg-yellow-50"
            style={{ borderColor: "#ca8a04", color: "#ca8a04" }}
          >
            Calculate Savings
          </Link>
        </div>
      </div>
    </div>
  );
}
