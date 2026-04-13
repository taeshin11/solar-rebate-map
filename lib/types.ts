export interface StateData {
  slug: string;
  name: string;
  abbr: string;
  federalITC: number;
  stateCredit: number;
  stateCreditMax: number;
  utilityRebates: boolean;
  netMeteringAvailable: boolean;
  avgSunHours: number;
  avgSystemCost5kw: number;
  avgPaybackYears: number;
  avgMonthlyBill: number;
  solarRankScore: number;
  notes: string;
}

export interface IncentiveType {
  slug: string;
  name: string;
  type: string;
  description: string;
  howItWorks: string;
  eligibility: string;
  rate: string;
  validThrough: string;
  sourceUrl: string;
  example?: string;
}

export interface Installer {
  id: string;
  name: string;
  logo: string;
  website: string;
  description: string;
  statesServed: string[];
  yearsInBusiness: number;
  warrantyYears: number;
  financingOptions: string[];
  rating: number;
  reviews: number;
  specialty: string;
}
