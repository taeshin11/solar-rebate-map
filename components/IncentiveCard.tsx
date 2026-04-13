import type { IncentiveType } from "@/lib/types";

const typeColors: Record<string, string> = {
  "tax-credit": "#16a34a",
  srec: "#7c3aed",
  "net-metering": "#2563eb",
  rebate: "#ca8a04",
  "property-tax": "#dc2626",
  "sales-tax": "#0891b2",
};

const typeLabels: Record<string, string> = {
  "tax-credit": "Tax Credit",
  srec: "SREC",
  "net-metering": "Net Metering",
  rebate: "Rebate",
  "property-tax": "Property Tax",
  "sales-tax": "Sales Tax",
};

export default function IncentiveCard({ incentive }: { incentive: IncentiveType }) {
  const color = typeColors[incentive.type] ?? "#ca8a04";

  return (
    <div className="rounded-xl border border-yellow-200 p-5 shadow-sm hover:shadow-md transition-shadow" style={{ background: "#fffde7" }}>
      <div className="flex items-start justify-between gap-2 mb-3">
        <h3 className="font-bold text-base" style={{ color: "#1a1500" }}>
          {incentive.name}
        </h3>
        <span
          className="px-2 py-1 rounded-full text-xs font-semibold whitespace-nowrap"
          style={{ background: color + "20", color }}
        >
          {typeLabels[incentive.type] ?? incentive.type}
        </span>
      </div>
      <p className="text-sm mb-4 leading-relaxed" style={{ color: "#78716c" }}>
        {incentive.description}
      </p>
      <div className="grid grid-cols-2 gap-3 mb-4">
        <div>
          <p className="text-xs font-medium" style={{ color: "#78716c" }}>Rate / Amount</p>
          <p className="text-sm font-bold" style={{ color }}>
            {incentive.rate}
          </p>
        </div>
        <div>
          <p className="text-xs font-medium" style={{ color: "#78716c" }}>Valid Through</p>
          <p className="text-sm font-semibold" style={{ color: "#1a1500" }}>
            {incentive.validThrough === "2032-12-31" ? "2032" : incentive.validThrough}
          </p>
        </div>
      </div>
      {incentive.example && (
        <div className="rounded-lg p-3 mb-4" style={{ background: "#fef9c3" }}>
          <p className="text-xs font-medium mb-1" style={{ color: "#ca8a04" }}>Example</p>
          <p className="text-xs" style={{ color: "#1a1500" }}>{incentive.example}</p>
        </div>
      )}
      <a
        href={incentive.sourceUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center text-xs font-semibold hover:underline"
        style={{ color }}
      >
        Learn More →
      </a>
    </div>
  );
}
