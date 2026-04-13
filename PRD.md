# SolarRebateMap — PRD
## US Solar Incentives by State — Tax Credits, Rebates & Savings Calculator

---

## 1. Overview

**SolarRebateMap** is a free, SEO-first directory of US solar incentives, tax credits, utility rebates, and state programs. Users can browse by state, filter by incentive type, look up utility-specific programs, and use a savings calculator to estimate net installation costs after all applicable incentives.

Data is sourced from DSIRE (Database of State Incentives for Renewables & Efficiency — public), DOE public data, and a manually curated static JSON library. No paid APIs required.

---

## 2. Target Users

- Homeowners considering solar panel installation
- Solar installers quoting net costs to prospects
- Real estate agents highlighting solar savings
- Policy researchers studying incentive landscapes
- Students and journalists covering clean energy

---

## 3. Core Features

1. **Interactive State Map** — US choropleth map (SVG-based) shaded by incentive count/value
2. **State Incentive Pages** — All incentives for a given state (federal + state + utility)
3. **Incentive Type Pages** — Browse by type: tax credit, rebate, SREC, net metering, loan, etc.
4. **Utility Pages** — Utility-specific rebate programs (by utility slug)
5. **Savings Calculator** — Estimate net cost after federal ITC + state + utility incentives
6. **Federal ITC Widget** — Always-visible 30% federal investment tax credit callout
7. **Incentive Detail Cards** — Program name, amount, eligibility, deadline, source link
8. **Visitor Counter** — Today + total in footer
9. **i18n** — 8 languages
10. **Adsterra Ads** — Social Bar + Native Banner + Display Banner
11. **Google Sheets Webhook** — Log calculator usage, state views, filter interactions

---

## 4. Tech Stack

| Layer | Choice | Reason |
|---|---|---|
| Framework | Next.js 14 (App Router, SSG) | Fast static pages, SEO |
| Styling | Tailwind CSS | Mobile-first |
| Charts | Chart.js + react-chartjs-2 | Savings breakdown pie/bar |
| Map | SVG US map (static, custom component) | Zero-cost, no map API key |
| i18n | next-intl | App Router compatible |
| Data | Static JSON (curated from DSIRE, DOE) | Free, no API key |
| Deploy | Vercel (free tier) | SSG hosting |
| Ads | Adsterra | Monetization |
| Webhook | Google Apps Script | Calculator + interaction logging |

---

## 5. Data Sources

### 5.1 DSIRE Database (dsireusa.org — Public)
- DSIRE is the most comprehensive source of US renewable energy incentives
- Data is publicly browsable; bulk export requires registration (free academic/public use)
- **Strategy**: Manually curate top incentives for each state into `public/data/incentives.json`
- Curate at least: federal programs + top 3-5 programs per state + all utility programs for top 10 states
- Update quarterly; track source URL per incentive for attribution

### 5.2 DOE (Department of Energy — Public)
- DOE Energy Saver: `https://www.energy.gov/energysaver/solar`
- Federal ITC details, state-by-state summaries
- Curate into `public/data/federal-programs.json`

### 5.3 Static JSON Data Files
All stored in `public/data/`:

**`incentives.json`** — master incentives database
```json
[
  {
    "id": "ca-self-generation-incentive",
    "state": "CA",
    "utility_slug": null,
    "name": "Self-Generation Incentive Program (SGIP)",
    "type": "rebate",
    "amount": 1000,
    "amount_unit": "per_kw",
    "max_amount": 5000,
    "eligibility": "Residential and commercial",
    "deadline": "2026-12-31",
    "source_url": "https://www.selfgenca.com/",
    "description": "Battery storage incentive for solar+storage systems.",
    "active": true
  }
]
```

**`states.json`** — state metadata
```json
[
  {
    "code": "CA",
    "name": "California",
    "slug": "california",
    "avg_sun_hours": 5.5,
    "net_metering": true,
    "state_tax_credit_pct": 0,
    "utility_count": 12,
    "incentive_count": 18,
    "avg_savings_estimate": 15000,
    "description": "California leads the nation in solar adoption..."
  }
]
```

**`utilities.json`** — utility company data
```json
[
  {
    "slug": "pge-california",
    "name": "Pacific Gas & Electric",
    "state": "CA",
    "type": "IOU",
    "net_metering": true,
    "rebate_active": true,
    "description": "PG&E serves northern and central California..."
  }
]
```

**`incentive-types.json`** — type taxonomy
```json
[
  { "slug": "tax-credit", "name": "Tax Credit", "description": "Direct reduction of tax liability", "icon": "💰", "color": "#6BAF8D" },
  { "slug": "rebate", "name": "Rebate", "description": "Cash back after installation", "icon": "💵", "color": "#6C8EBF" },
  { "slug": "net-metering", "name": "Net Metering", "description": "Credits for excess solar power sold back", "icon": "⚡", "color": "#8B7EC8" },
  { "slug": "srec", "name": "SREC", "description": "Solar Renewable Energy Certificate markets", "icon": "📜", "color": "#D4A860" },
  { "slug": "loan", "name": "Solar Loan Program", "description": "Low-interest financing programs", "icon": "🏦", "color": "#A8B4C8" },
  { "slug": "property-tax", "name": "Property Tax Exemption", "description": "Solar system excluded from property tax assessment", "icon": "🏠", "color": "#D4B8E0" }
]
```

### 5.4 Federal ITC (Hardcoded constant + JSON)
```json
{
  "name": "Federal Investment Tax Credit (ITC)",
  "rate": 0.30,
  "valid_through": "2032-12-31",
  "description": "30% federal tax credit on total solar installation cost",
  "source_url": "https://www.irs.gov/credits-deductions/residential-clean-energy-credit"
}
```

---

## 6. Page Structure

### 6.1 `/` — Homepage
- Hero: "Find Every Solar Incentive in Your State"
- Federal ITC callout card: "30% Federal Tax Credit — Available Now"
- SVG US map (click-to-state navigation), shaded by incentive count
- State search input (type to filter state list)
- Total stats strip: N states | N incentives | Avg homeowner savings $XX,XXX
- How It Works section (3 steps: Find state → Check incentives → Calculate savings)
- Top 5 states by incentive value (leaderboard)
- Adsterra Social Bar + Native Banner

### 6.2 `/states/[state]` — State Page
- State name, flag/abbreviation, sun hours/day
- Federal ITC card (always present)
- State-level programs (tax credits, rebates, net metering, property tax exemption)
- Utility-level programs (list of utilities in state with rebates)
- Mini savings calculator (pre-seeded with state average)
- "Compare with neighboring states" links
- Schema.org: `ItemList` of incentive programs
- hreflang all 8 locales

### 6.3 `/incentive-types/[type]` — Incentive Type Page
- Type name, description, how it works
- All programs of this type (across all states)
- Average value by state (chart)
- FAQ section (static, curated)
- Schema.org: `ItemList`

### 6.4 `/utilities/[slug]` — Utility Page
- Utility name, state, type (IOU/Co-op/Municipal)
- Net metering policy
- All rebate programs offered
- How to apply (link to utility's rebate portal)
- Contact information (public)
- Schema.org: `Organization` + `ItemList`

### 6.5 `/calculator` — Savings Calculator
- **Inputs**:
  - System size (kW): slider 3–20 kW
  - Estimated system cost ($): number input
  - State: dropdown
  - Utility: dynamic dropdown (filtered by state)
  - Tax liability (annual): number input (for ITC eligibility check)
  - Homeowner or renter: toggle (renter cannot use ITC)
- **Outputs**:
  - Federal ITC: $ amount (30% of system cost)
  - State tax credit: $ amount (from states.json)
  - Utility rebate: $ amount (from utilities.json)
  - Total incentives: $ (sum)
  - Net cost after incentives: $
  - Estimated annual savings: $ (based on avg sun hours × system size × local rate)
  - Payback period: years
- **Chart**: Pie chart of cost breakdown (federal ITC, state, utility, net cost)
- **Webhook**: fires on every calculation with anonymized inputs
- **Share URL**: calc params in query string

### 6.6 `/sitemap.xml` — Generated
- All state pages (50 states)
- All incentive type pages
- All utility pages
- Calculator page
- All i18n variants

---

## 7. UI/UX Design

### 7.1 Color Palette (Soft Pastels)
```
Background:    #F0FAF0  (soft mint/nature green)
Card:          #FFFFFF  border border-green-50 shadow-sm
Accent:        #5A9E6F  (muted forest green)
Federal ITC:   #6BAF8D  (mint green — positive)
State credit:  #6C8EBF  (steel blue)
Utility:       #D4B8E0  (lavender)
Warning:       #D4A860  (golden amber — expiring)
Text:          #2D3748
Footer BG:     #E8F5E8
Map shading:   #B8E0C8 → #2E7D52 (light to dark green, by incentive count)
```

### 7.2 Typography
- Font: `Lato` via next/font — clean, optimistic feel
- Headings: `font-bold`
- Dollar amounts: `font-mono text-xl font-bold text-green-700`
- State abbreviations: `font-black text-2xl`

### 7.3 Key Components
- `<USMap>` — SVG map component, all 50 states as `<path>` elements, click navigates to `/states/[state]`; hover tooltip shows state name + incentive count
- `<IncentiveCard>` — program name, amount badge, type tag, deadline, source link
- `<FederalITCCard>` — prominent card with green background, 30% rate, always visible
- `<SavingsCalculator>` — multi-input form with live preview
- `<BreakdownChart>` — Chart.js pie chart for cost breakdown
- `<StateCard>` — abbreviation, name, incentive count, avg savings
- `<UtilityCard>` — utility name, state, net metering badge, rebate status
- `<IncentiveTypeBadge>` — color-coded by type
- `<AdPlaceholder>` — Adsterra div
- `<NavBar>` — Logo | States | Incentive Types | Utilities | Calculator | [Lang]
- `<Footer>` — visitor counter, disclaimer

### 7.4 SVG US Map Implementation
```typescript
// components/USMap.tsx
// Use a public domain SVG US map (e.g., from Wikipedia Commons or d3-states-simple)
// Each state <path> gets:
//   - data-state="CA"
//   - fill color based on incentive count (computed at build time)
//   - onClick={() => router.push(`/${locale}/states/${stateSlug}`)}
//   - onMouseEnter → show tooltip
// No external map library needed
```

### 7.5 Mobile-First
- Map: 100% width, touch-friendly states; fallback to alphabetical state list on very small screens
- Calculator: stacked inputs, full-width
- Cards: 1 col mobile → 2-col md → 3-col lg
- Incentive type badges: wrap on mobile

---

## 8. SEO Requirements

### 8.1 Programmatic SEO Targets
- `/states/california` → "california solar incentives 2025", "california solar tax credit"
- `/states/texas` → "texas solar rebates", "texas solar incentives"
- `/incentive-types/tax-credit` → "solar tax credit 2025", "federal solar ITC"
- `/incentive-types/net-metering` → "net metering by state 2025"
- `/calculator` → "solar savings calculator", "how much can I save with solar"
- `/utilities/pge-california` → "PG&E solar rebate program"

### 8.2 Schema.org
- Homepage: `WebSite` + `SearchAction`
- State pages: `ItemList` of `GovernmentService` programs
- Calculator page: `WebApplication` with `applicationCategory: FinanceApplication`
- Utility pages: `Organization`
- All incentive cards: `GovernmentService` with `areaServed`

### 8.3 Metadata per Page
```typescript
// State page
{
  title: `${state.name} Solar Incentives & Tax Credits 2025 — SolarRebateMap`,
  description: `Find all ${state.incentive_count} solar incentives in ${state.name}. Federal ITC + state credits + utility rebates. Average savings: $${formatK(state.avg_savings_estimate)}.`
}
```

### 8.4 Sitemap
- `next-sitemap` with all 50 state slugs, all incentive type slugs, all utility slugs
- `changefreq: monthly` for state/incentive pages (data changes infrequently)
- `changefreq: weekly` for homepage
- `priority: 1.0` for homepage, `0.9` for state pages, `0.8` for others

---

## 9. i18n

### 9.1 Locales
`en`, `ko`, `ja`, `zh`, `es`, `fr`, `de`, `pt`

### 9.2 Keys (sample)
```json
{
  "nav.states": "States",
  "nav.types": "Incentive Types",
  "nav.utilities": "Utilities",
  "nav.calculator": "Calculator",
  "hero.title": "Find Every Solar Incentive in Your State",
  "hero.subtitle": "Federal tax credits, state rebates, and utility programs — all in one place.",
  "federal_itc.title": "30% Federal Investment Tax Credit",
  "federal_itc.subtitle": "Available through 2032 for US homeowners",
  "calc.system_size": "System Size (kW)",
  "calc.system_cost": "System Cost ($)",
  "calc.state": "State",
  "calc.utility": "Utility",
  "calc.tax_liability": "Annual Tax Liability ($)",
  "calc.calculate": "Calculate Savings",
  "calc.federal_itc": "Federal ITC",
  "calc.state_credit": "State Credit",
  "calc.utility_rebate": "Utility Rebate",
  "calc.net_cost": "Net Cost",
  "calc.payback": "Payback Period",
  "calc.years": "{n} years",
  "incentive.deadline": "Deadline",
  "incentive.max": "Max",
  "incentive.learn_more": "Learn More",
  "footer.visitors_today": "Today: {count}",
  "footer.visitors_total": "Total: {count}",
  "footer.disclaimer": "Incentive data may change. Verify with official sources before installation."
}
```

---

## 10. Ads (Adsterra)

```html
<!-- Social Bar -->
<div id="adsterra-social-bar" class="fixed bottom-0 left-0 right-0 z-50">
  <!-- Adsterra Social Bar -->
</div>

<!-- Native Banner (below hero / above map) -->
<div id="adsterra-native-banner" class="w-full my-6 min-h-[90px] bg-green-50 rounded-xl flex items-center justify-center text-gray-400 text-xs">
  <!-- Adsterra Native Banner -->
</div>

<!-- Display Banner (sidebar or below calculator 300x250) -->
<div id="adsterra-display-banner" class="w-[300px] h-[250px] bg-green-50 rounded-xl flex items-center justify-center text-gray-400 text-xs mx-auto my-4">
  <!-- Adsterra 300x250 -->
</div>
```

---

## 11. Google Sheets Webhook

### 11.1 Events to Log
- Calculator used (`event_type: calculator_run`, `value: state code`, `detail: system_size|system_cost|net_savings`)
- State page visited (`event_type: state_view`, `value: state code`)
- Incentive type page visited (`event_type: type_view`, `value: type slug`)
- Utility page visited (`event_type: utility_view`, `value: utility slug`)
- "Learn More" incentive link clicked (`event_type: incentive_click`, `value: incentive id`)

### 11.2 Sheet Columns
`timestamp | event_type | value | detail | page | locale | ua`

### 11.3 Apps Script
```javascript
function doPost(e) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  const d = JSON.parse(e.postData.contents);
  sheet.appendRow([
    d.timestamp, d.event_type, d.value || '',
    d.detail || '', d.page, d.locale, d.ua || ''
  ]);
  return ContentService.createTextOutput('ok');
}
```

---

## 12. Visitor Counter

- Vercel KV: `visitors:total`, `visitors:YYYY-MM-DD`
- Edge middleware increments on page requests
- Footer: "Today: N · Total: N"
- Disclaimer: "Incentive data may change. Verify with official sources before installation."

---

## 13. Milestones & Git Strategy

### Milestone 0 — Repo Init
```bash
cd C:\MakingApps\260413\solar-rebate-map
npx create-next-app@latest . --ts --tailwind --app --eslint --src-dir --import-alias "@/*" --yes
gh repo create taeshin11/solar-rebate-map --public --source=. --push
```

### Milestone 1 — Scaffold
- Install: `next-intl chart.js react-chartjs-2 next-sitemap @vercel/kv`
- Folder structure, message stubs, `.env.local`
- `feature_list.json`, `claude-progress.txt`, `init.sh`
- Commit + push: "scaffold: project init"

### Milestone 2 — Data Layer
- Create all static JSON files in `public/data/`
- `src/lib/incentives.ts` — query helpers (by state, by type, by utility)
- `src/lib/calculator.ts` — savings calculation logic
- TypeScript types: `Incentive`, `State`, `Utility`, `IncentiveType`
- Commit + push

### Milestone 3 — SVG Map + Homepage
- `<USMap>` SVG component with all 50 states
- Compute shading at build time (incentive count per state)
- Homepage layout: hero, federal ITC card, map, stats strip
- State search input
- Adsterra placeholders
- Commit + push

### Milestone 4 — State & Incentive Type Pages
- `/states/[state]` with all incentives + mini calculator
- `/incentive-types/[type]` with programs + avg chart
- Schema.org ItemList on both
- Commit + push

### Milestone 5 — Utility Pages
- `/utilities/[slug]` with all programs + net metering status
- Filter utilities by state on state page
- Schema.org Organization
- Commit + push

### Milestone 6 — Full Calculator
- `/calculator` page with all inputs
- `useEffect`-based live preview (updates on each input change)
- Chart.js pie chart for breakdown
- Shareable URL via query params
- Webhook fires on each calculation
- Commit + push

### Milestone 7 — SEO, i18n, Sitemap
- All 8 locale files complete
- next-sitemap config (50 states + types + utilities)
- All metadata populated
- Schema.org validated
- hreflang on all pages
- Commit + push

### Milestone 8 — Deploy
```bash
npx vercel --prod
```
- Set env vars in Vercel dashboard
- Verify all 50 state pages build successfully
- Commit + push: "deploy: Vercel production"

---

## 14. File Structure

```
solar-rebate-map/
├── init.sh
├── feature_list.json
├── claude-progress.txt
├── research_history/
├── public/
│   ├── data/
│   │   ├── incentives.json
│   │   ├── states.json
│   │   ├── utilities.json
│   │   ├── incentive-types.json
│   │   └── federal-programs.json
│   └── robots.txt
├── messages/
│   ├── en.json  ko.json  ja.json  zh.json
│   ├── es.json  fr.json  de.json  pt.json
├── src/
│   ├── app/
│   │   ├── [locale]/
│   │   │   ├── layout.tsx
│   │   │   ├── page.tsx
│   │   │   ├── states/[state]/page.tsx
│   │   │   ├── incentive-types/[type]/page.tsx
│   │   │   ├── utilities/[slug]/page.tsx
│   │   │   └── calculator/page.tsx
│   │   ├── api/visitors/route.ts
│   │   └── sitemap.ts
│   ├── components/
│   │   ├── USMap.tsx
│   │   ├── IncentiveCard.tsx
│   │   ├── FederalITCCard.tsx
│   │   ├── SavingsCalculator.tsx
│   │   ├── BreakdownChart.tsx
│   │   ├── StateCard.tsx
│   │   ├── UtilityCard.tsx
│   │   ├── IncentiveTypeBadge.tsx
│   │   ├── AdPlaceholder.tsx
│   │   ├── NavBar.tsx
│   │   └── Footer.tsx
│   ├── lib/
│   │   ├── incentives.ts
│   │   ├── calculator.ts
│   │   ├── types.ts
│   │   ├── webhook.ts
│   │   └── visitors.ts
│   └── middleware.ts
├── next.config.ts
├── next-sitemap.config.js
├── tailwind.config.ts
└── package.json
```

---

## 15. Harness Spec

### `feature_list.json`
```json
{
  "project": "solar-rebate-map",
  "version": "1.0.0",
  "features": [
    { "id": "F01", "name": "Static JSON data files (incentives, states, utilities)", "status": "pending" },
    { "id": "F02", "name": "SVG US map component", "status": "pending" },
    { "id": "F03", "name": "Homepage with federal ITC card + map", "status": "pending" },
    { "id": "F04", "name": "State incentive pages (50 states)", "status": "pending" },
    { "id": "F05", "name": "Incentive type pages", "status": "pending" },
    { "id": "F06", "name": "Utility pages", "status": "pending" },
    { "id": "F07", "name": "Savings calculator with live preview", "status": "pending" },
    { "id": "F08", "name": "Chart.js breakdown pie chart", "status": "pending" },
    { "id": "F09", "name": "Calculator webhook logging", "status": "pending" },
    { "id": "F10", "name": "i18n (8 locales)", "status": "pending" },
    { "id": "F11", "name": "Adsterra placeholders", "status": "pending" },
    { "id": "F12", "name": "Visitor counter (KV)", "status": "pending" },
    { "id": "F13", "name": "SEO metadata + sitemap (50 states)", "status": "pending" },
    { "id": "F14", "name": "Schema.org structured data", "status": "pending" },
    { "id": "F15", "name": "Vercel deployment", "status": "pending" }
  ]
}
```

### `init.sh`
```bash
#!/bin/bash
set -e
echo "=== SolarRebateMap Init ==="
npx create-next-app@latest . --ts --tailwind --app --eslint --src-dir --import-alias "@/*" --yes
npm install next-intl chart.js react-chartjs-2 next-sitemap @vercel/kv
mkdir -p messages research_history public/data src/components src/lib
cat > .env.local << 'EOF'
NEXT_PUBLIC_WEBHOOK_URL=your_apps_script_url_here
KV_REST_API_URL=your_vercel_kv_url_here
KV_REST_API_TOKEN=your_vercel_kv_token_here
EOF
git init
git add .
git commit -m "scaffold: initial project setup"
gh repo create taeshin11/solar-rebate-map --public --source=. --push
echo "=== Init complete ==="
```

---

## 16. Environment Variables

| Variable | Source |
|---|---|
| `NEXT_PUBLIC_WEBHOOK_URL` | Google Apps Script Web App URL |
| `KV_REST_API_URL` | Vercel KV dashboard |
| `KV_REST_API_TOKEN` | Vercel KV dashboard |

This project has the fewest env vars — entirely static data, no external API keys required.

---

## 17. Calculator Logic (Reference)

```typescript
// src/lib/calculator.ts

interface CalcInputs {
  systemCostUSD: number;     // total installed cost
  systemSizeKW: number;      // system size in kW
  stateCode: string;         // e.g., "CA"
  utilitySlug: string | null;
  annualTaxLiability: number;
  isHomeowner: boolean;
}

interface CalcResult {
  federalITC: number;          // 30% of system cost, capped at tax liability
  stateCredit: number;         // from states.json
  utilityRebate: number;       // from utilities.json
  totalIncentives: number;
  netCost: number;
  annualSavingsEstimate: number;
  paybackYears: number;
}

export function calculate(inputs: CalcInputs, states: State[], utilities: Utility[]): CalcResult {
  const state = states.find(s => s.code === inputs.stateCode);
  const utility = utilities.find(u => u.slug === inputs.utilitySlug);

  const federalITC = inputs.isHomeowner
    ? Math.min(inputs.systemCostUSD * 0.30, inputs.annualTaxLiability)
    : 0;

  const stateCredit = state
    ? inputs.systemCostUSD * (state.state_tax_credit_pct || 0)
    : 0;

  const utilityRebate = utility?.rebate_active
    ? Math.min(inputs.systemSizeKW * 300, 3000)  // example: $300/kW up to $3,000
    : 0;

  const totalIncentives = federalITC + stateCredit + utilityRebate;
  const netCost = Math.max(0, inputs.systemCostUSD - totalIncentives);

  // Annual savings: system size × avg sun hours × electricity rate × 365
  const avgRate = 0.14; // $0.14/kWh national average
  const sunHours = state?.avg_sun_hours ?? 4.5;
  const annualSavingsEstimate = inputs.systemSizeKW * sunHours * avgRate * 365;

  const paybackYears = annualSavingsEstimate > 0
    ? Math.round((netCost / annualSavingsEstimate) * 10) / 10
    : 0;

  return { federalITC, stateCredit, utilityRebate, totalIncentives, netCost, annualSavingsEstimate, paybackYears };
}
```

---

## 18. Quality Checklist

- [ ] All 50 states have at least 3 incentives in `incentives.json`
- [ ] SVG map: all 50 state paths are clickable with correct slugs
- [ ] Calculator: federalITC capped at tax liability, not exceeding system cost
- [ ] Calculator: payback calculation correct (net cost / annual savings)
- [ ] Shareable calculator URL: params round-trip correctly
- [ ] All 8 locale files complete, no missing keys
- [ ] Schema.org GovernmentService valid (Google Rich Results test)
- [ ] Sitemap includes all 50 state slugs + all type slugs + all utility slugs
- [ ] Mobile: map usable on touch; state list fallback available
- [ ] Adsterra divs on all page templates
- [ ] Webhook fires on calculator run without blocking interaction
- [ ] Lighthouse: SEO > 95, Performance > 85, Accessibility > 90
- [ ] Legal disclaimer present on calculator page and footer

---

## 19. Notes

- **Disclaimer required**: "This calculator provides estimates only. Solar savings depend on local rates, system performance, and tax situation. Consult a solar installer and tax advisor for exact figures."
- **Data maintenance**: Curate incentives quarterly; the federal ITC rate (30%) is fixed through 2032 by the Inflation Reduction Act
- **No external map library**: Use a free SVG US map (public domain from Wikipedia or usasvg.com) — no Mapbox, Google Maps API keys needed
- **Affiliate potential**: Solar installer referral links may be added per state page in v2 (e.g., EnergySage affiliate)
- **SSG advantage**: All 50 state pages + utility pages = hundreds of SEO pages built at zero cost
- **Data accuracy**: Every incentive must have a `source_url` to official program page; display "Verify before installing" on every page
