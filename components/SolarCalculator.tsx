"use client";
import { useState } from "react";
import { useTranslations } from "next-intl";
import type { StateData } from "@/lib/types";
import PaybackChart from "./PaybackChart";

interface CalcResult {
  federalCredit: number;
  stateCreditAmt: number;
  netCost: number;
  payback: number;
  annualSavings: number;
}

function calcSolarSavings(
  systemCostUsd: number,
  monthlyBill: number,
  stateCredit: number,
  stateCreditMax: number
): CalcResult {
  const federalCredit = systemCostUsd * 0.3;
  const stateCreditAmt = stateCreditMax > 0
    ? Math.min(systemCostUsd * (stateCredit / 100), stateCreditMax)
    : systemCostUsd * (stateCredit / 100);
  const netCost = Math.max(0, systemCostUsd - federalCredit - stateCreditAmt);
  const annualSavings = monthlyBill * 12 * 0.85;
  const payback = annualSavings > 0 ? netCost / annualSavings : 0;
  return { federalCredit, stateCreditAmt, netCost, payback, annualSavings };
}

export default function SolarCalculator({
  states,
  defaultState,
}: {
  states: StateData[];
  defaultState?: string;
}) {
  const t = useTranslations();
  const defaultSt = states.find((s) => s.abbr === defaultState) ?? states[0];
  const [systemCost, setSystemCost] = useState(20000);
  const [monthlyBill, setMonthlyBill] = useState(defaultSt?.avgMonthlyBill ?? 150);
  const [selectedAbbr, setSelectedAbbr] = useState(defaultSt?.abbr ?? "CA");
  const [result, setResult] = useState<CalcResult | null>(null);

  const selectedState = states.find((s) => s.abbr === selectedAbbr) ?? states[0];

  const handleCalc = () => {
    const r = calcSolarSavings(
      systemCost,
      monthlyBill,
      selectedState.stateCredit,
      selectedState.stateCreditMax
    );
    setResult(r);
  };

  const fmt = (n: number) =>
    n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

  return (
    <div className="rounded-2xl border border-yellow-200 p-6 shadow-sm" style={{ background: "#fffde7" }}>
      <h2 className="text-xl font-bold mb-4" style={{ color: "#1a1500" }}>
        {t("calc.title")}
      </h2>
      <p className="text-sm mb-6" style={{ color: "#78716c" }}>
        {t("calc.subtitle")}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div>
          <label className="block text-sm font-medium mb-1" style={{ color: "#1a1500" }}>
            {t("calc.system_cost")}
          </label>
          <input
            type="number"
            value={systemCost}
            min={5000}
            max={100000}
            step={1000}
            onChange={(e) => setSystemCost(Number(e.target.value))}
            className="w-full px-3 py-2 rounded-lg border border-yellow-300 bg-white text-sm focus:outline-none focus:border-yellow-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1" style={{ color: "#1a1500" }}>
            {t("calc.monthly_bill")}
          </label>
          <input
            type="number"
            value={monthlyBill}
            min={30}
            max={1000}
            step={10}
            onChange={(e) => setMonthlyBill(Number(e.target.value))}
            className="w-full px-3 py-2 rounded-lg border border-yellow-300 bg-white text-sm focus:outline-none focus:border-yellow-500"
          />
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm font-medium mb-1" style={{ color: "#1a1500" }}>
            {t("calc.state")}
          </label>
          <select
            value={selectedAbbr}
            onChange={(e) => {
              setSelectedAbbr(e.target.value);
              setResult(null);
            }}
            className="w-full px-3 py-2 rounded-lg border border-yellow-300 bg-white text-sm focus:outline-none focus:border-yellow-500"
          >
            {states.map((s) => (
              <option key={s.abbr} value={s.abbr}>
                {s.name} ({s.abbr}) — State Credit: {s.stateCredit}%
              </option>
            ))}
          </select>
        </div>
      </div>

      <button
        onClick={handleCalc}
        className="w-full py-3 rounded-lg font-semibold text-white transition-opacity hover:opacity-90"
        style={{ background: "#ca8a04" }}
      >
        {t("calc.calculate")}
      </button>

      {result && (
        <div className="mt-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
            <ResultCard label={t("calc.federal_itc")} value={fmt(result.federalCredit)} color="#16a34a" />
            <ResultCard label={t("calc.state_credit")} value={fmt(result.stateCreditAmt)} color="#2563eb" />
            <ResultCard label={t("calc.annual_savings")} value={fmt(result.annualSavings)} color="#7c3aed" />
            <ResultCard label={t("calc.net_cost")} value={fmt(result.netCost)} color="#ca8a04" />
          </div>
          <div className="rounded-xl border border-yellow-200 p-4 text-center mb-4" style={{ background: "#fef9c3" }}>
            <p className="text-sm font-medium" style={{ color: "#78716c" }}>{t("calc.payback")}</p>
            <p className="text-3xl font-bold font-mono" style={{ color: "#ca8a04" }}>
              {result.payback.toFixed(1)} yrs
            </p>
          </div>
          <PaybackChart
            systemCost={systemCost}
            federalCredit={result.federalCredit}
            stateCredit={result.stateCreditAmt}
            netCost={result.netCost}
          />
          <p className="text-xs mt-4 text-center" style={{ color: "#92400e" }}>
            ⚠️ {t("calc.disclaimer")}
          </p>
        </div>
      )}
    </div>
  );
}

function ResultCard({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <div className="rounded-xl border border-yellow-200 p-3 text-center" style={{ background: "#fffde7" }}>
      <p className="text-xs font-medium mb-1" style={{ color: "#78716c" }}>{label}</p>
      <p className="text-lg font-bold font-mono" style={{ color }}>
        {value}
      </p>
    </div>
  );
}
