"use client";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { useState } from "react";
import type { StateData } from "@/lib/types";

export default function StateTable({
  states,
  locale,
}: {
  states: StateData[];
  locale: string;
}) {
  const t = useTranslations();
  const [search, setSearch] = useState("");

  const sorted = [...states].sort((a, b) => b.solarRankScore - a.solarRankScore);
  const filtered = sorted.filter(
    (s) =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.abbr.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div className="mb-4">
        <input
          type="text"
          placeholder={t("states.search")}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full max-w-sm px-4 py-2 rounded-lg border border-yellow-300 focus:outline-none focus:border-yellow-500 bg-white text-sm"
        />
      </div>
      <div className="overflow-x-auto rounded-xl border border-yellow-200">
        <table className="w-full text-sm">
          <thead style={{ background: "#ca8a04" }}>
            <tr className="text-white">
              <th className="px-4 py-3 text-left">{t("states.rank")}</th>
              <th className="px-4 py-3 text-left">{t("states.state")}</th>
              <th className="px-4 py-3 text-center">{t("states.state_credit")}</th>
              <th className="px-4 py-3 text-center hidden md:table-cell">{t("states.net_metering")}</th>
              <th className="px-4 py-3 text-center hidden lg:table-cell">{t("states.sun_hours")}</th>
              <th className="px-4 py-3 text-center hidden lg:table-cell">{t("states.payback")}</th>
              <th className="px-4 py-3 text-center">{t("states.score")}</th>
              <th className="px-4 py-3 text-center">{t("states.view")}</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((state, i) => (
              <tr
                key={state.slug}
                className="border-t border-yellow-100 hover:bg-yellow-50 transition-colors"
                style={{ background: i % 2 === 0 ? "#fffde7" : "#fefce8" }}
              >
                <td className="px-4 py-3 font-mono text-center" style={{ color: "#ca8a04" }}>
                  #{i + 1}
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <span className="font-black text-lg" style={{ color: "#ca8a04" }}>
                      {state.abbr}
                    </span>
                    <span className="hidden sm:inline text-sm">{state.name}</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-center">
                  {state.stateCredit > 0 ? (
                    <span className="px-2 py-1 rounded-full text-xs font-semibold" style={{ background: "#dcfce7", color: "#166534" }}>
                      {state.stateCredit}%
                    </span>
                  ) : (
                    <span className="text-gray-400 text-xs">—</span>
                  )}
                </td>
                <td className="px-4 py-3 text-center hidden md:table-cell">
                  {state.netMeteringAvailable ? (
                    <span className="text-green-600 font-semibold">✓</span>
                  ) : (
                    <span className="text-red-400">✗</span>
                  )}
                </td>
                <td className="px-4 py-3 text-center hidden lg:table-cell">
                  {state.avgSunHours}
                </td>
                <td className="px-4 py-3 text-center hidden lg:table-cell">
                  {state.avgPaybackYears}
                </td>
                <td className="px-4 py-3 text-center">
                  <div className="flex items-center justify-center gap-1">
                    <div
                      className="h-2 rounded-full"
                      style={{
                        width: `${state.solarRankScore}%`,
                        maxWidth: "60px",
                        background: `hsl(${state.solarRankScore}, 70%, 45%)`,
                      }}
                    />
                    <span className="text-xs font-mono">{state.solarRankScore}</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-center">
                  <Link
                    href={`/${locale}/states/${state.slug}`}
                    className="px-3 py-1 rounded-lg text-xs font-semibold text-white transition-colors hover:opacity-90"
                    style={{ background: "#ca8a04" }}
                  >
                    {t("states.view")}
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
