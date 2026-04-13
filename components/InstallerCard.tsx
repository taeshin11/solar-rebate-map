import type { Installer } from "@/lib/types";

export default function InstallerCard({ installer }: { installer: Installer }) {
  return (
    <div className="rounded-xl border border-yellow-200 p-5 shadow-sm hover:shadow-md transition-shadow" style={{ background: "#fffde7" }}>
      <div className="flex items-start gap-3 mb-3">
        <span className="text-3xl">{installer.logo}</span>
        <div>
          <h3 className="font-bold text-base" style={{ color: "#1a1500" }}>
            {installer.name}
          </h3>
          <div className="flex items-center gap-1 mt-1">
            <span className="text-yellow-500">{"★".repeat(Math.round(installer.rating))}</span>
            <span className="text-xs" style={{ color: "#78716c" }}>
              {installer.rating} ({installer.reviews.toLocaleString()} reviews)
            </span>
          </div>
        </div>
      </div>
      <p className="text-sm mb-4" style={{ color: "#78716c" }}>
        {installer.description}
      </p>
      <div className="grid grid-cols-2 gap-3 mb-4 text-xs">
        <div>
          <p className="font-medium" style={{ color: "#78716c" }}>Warranty</p>
          <p className="font-bold" style={{ color: "#1a1500" }}>{installer.warrantyYears} years</p>
        </div>
        <div>
          <p className="font-medium" style={{ color: "#78716c" }}>In Business</p>
          <p className="font-bold" style={{ color: "#1a1500" }}>{installer.yearsInBusiness} years</p>
        </div>
      </div>
      <div className="mb-4">
        <p className="text-xs font-medium mb-1" style={{ color: "#78716c" }}>Financing Options</p>
        <div className="flex flex-wrap gap-1">
          {installer.financingOptions.map((f) => (
            <span
              key={f}
              className="px-2 py-0.5 rounded-full text-xs"
              style={{ background: "#fef9c3", color: "#ca8a04", border: "1px solid #fde68a" }}
            >
              {f}
            </span>
          ))}
        </div>
      </div>
      <div className="mb-4">
        <p className="text-xs font-medium mb-1" style={{ color: "#78716c" }}>
          States Served ({installer.statesServed.length})
        </p>
        <p className="text-xs" style={{ color: "#1a1500" }}>
          {installer.statesServed.slice(0, 10).join(", ")}
          {installer.statesServed.length > 10 && ` +${installer.statesServed.length - 10} more`}
        </p>
      </div>
      <a
        href={installer.website}
        target="_blank"
        rel="noopener noreferrer"
        className="block w-full text-center py-2 rounded-lg text-sm font-semibold text-white transition-opacity hover:opacity-90"
        style={{ background: "#ca8a04" }}
      >
        Visit Website →
      </a>
    </div>
  );
}
