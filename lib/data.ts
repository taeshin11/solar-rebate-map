import statesData from "@/data/states-fallback.json";
import incentivesData from "@/data/incentives-fallback.json";
import installersData from "@/data/installers-fallback.json";
import type { StateData, IncentiveType, Installer } from "./types";

export function getStates(): StateData[] {
  return statesData as StateData[];
}

export function getStateBySlug(slug: string): StateData | undefined {
  return (statesData as StateData[]).find((s) => s.slug === slug);
}

export function getStateByAbbr(abbr: string): StateData | undefined {
  return (statesData as StateData[]).find((s) => s.abbr === abbr);
}

export function getIncentives(): IncentiveType[] {
  return incentivesData as IncentiveType[];
}

export function getIncentiveBySlug(slug: string): IncentiveType | undefined {
  return (incentivesData as IncentiveType[]).find((i) => i.slug === slug);
}

export function getInstallers(): Installer[] {
  return installersData as Installer[];
}

export function getInstallersByState(abbr: string): Installer[] {
  return (installersData as Installer[]).filter((i) =>
    i.statesServed.includes(abbr)
  );
}
