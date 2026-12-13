# Phase 5: Visual Design System — AarogyaNIX MedTech Solutions

**Aesthetic Direction:** *Clinical Precision & Cinematic Telemetry* — High-contrast obsidian surgical theaters paired with sterile alabaster specification surfaces, anchored by AarogyaNIX's `#000066` clinical navy and live vital-sign cyan/emerald accents.

---

## 1. Color Tokens (Tailwind CSS v4 `@theme`)

| Token | Hex / Value | Usage |
|---|---|---|
| `--color-brand-navy` | `#000066` | Primary brand anchor (from `globals.css`), primary CTAs, active borders |
| `--color-obsidian-950` | `#040712` | Cinematic hero, ecosystem, and dark theater section backgrounds |
| `--color-obsidian-900` | `#0B1126` | Elevated dark cards, sticky panels, dark header glass |
| `--color-surface-light` | `#F8FAFC` | Sterile specification pages, product catalog, comparison tables |
| `--color-surface-card` | `#FFFFFF` | Light-mode product cards & spec containers |
| `--color-telemetry-cyan` | `#00D4FF` | Live waveform accents, active telemetry indicators, scroll progress |
| `--color-vital-emerald` | `#10B981` | Compliance badges (`CE`, `EN 1789`), normal status indicators |
| `--color-alert-amber` | `#F59E0B` | Clinical caution / discrepancy callouts |
| `--color-text-primary` | `#0F172A` (light) / `#F8FAFC` (dark) | Primary headings and body copy (WCAG AA/AAA contrast) |
| `--color-text-muted` | `#475569` (light) / `#94A3B8` (dark) | Secondary descriptions, units, footnotes |

---

## 2. Typography Hierarchy

- **Display / Hero & Section Titles:** `Rajdhani` (`src/assets/Rajdhani-Regular.ttf`, loaded via `next/font/local` or `@font-face` + fallback geometric sans) — technical, precision-engineered character.
  - `H1`: `clamp(2.5rem, 5vw, 4.75rem)`, `line-height: 1.02`, `letter-spacing: -0.02em`
  - `H2`: `clamp(1.875rem, 3.5vw, 3.25rem)`, `line-height: 1.08`
  - `H3`: `clamp(1.25rem, 2vw, 1.75rem)`, `line-height: 1.2`
- **Body & Clinical Descriptions:** `Geist Sans` (`--font-geist-sans`) — clean, legible long-form and spec descriptions (`1rem` / `1.6` line-height).
- **Clinical Telemetry & Spec Values:** `Geist Mono` (`--font-geist-mono`) — tabular numbers (`tabular-nums`) for `≥ 210 L/min`, `±1.8%`, `360J`, `2155 mm`, `IP44`.

---

## 3. Elevation, Borders & Glassmorphism

- **Dark Telemetry Glass:** `bg-[#0B1126]/75 backdrop-blur-xl border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.45)]`
- **Sterile Light Card:** `bg-white border border-slate-200/80 shadow-[0_4px_24px_rgba(15,23,42,0.05)] hover:border-[#000066]/40 hover:shadow-[0_12px_36px_rgba(0,0,102,0.08)]`
- **Grid & Rhythm:** Max container width `1280px` (`max-w-7xl`), section vertical padding `py-20 lg:py-28`, `4px` base spacing scale.

---

## 4. Responsive Wireframe Blueprints

### A. Home Page (`/`)
1. **Navbar (Sticky 72px):** Left: `logo.svg` + AarogyaNIX wordmark | Center: Departments dropdown, Equipment Catalog, Solutions, About | Right: `Request Quote` CTA button.
2. **Hero Section (100vh Dark Obsidian):** Left 7-col: Eyebrow (`CE & EN 1789 Certified Critical Care Systems`), `H1` (`Precision Engineering for Every Critical Breath & Beat`), dual CTAs (`Explore Equipment`, `Request Hospital Quote`), 4-metric telemetry strip (`38+ Medical Systems`, `4 Clinical Departments`, `HL7/HIS Ready`, `24/7 Biomedical Support`). Right 5-col: Interactive animated SVG ECG/Spirometry waveform & 4-department quick-jump HUD.
3. **Department Showcase (Scroll-Pinned 4-Stage Tour):** Left sticky index (`01 Monitoring & Diagnostics`, `02 NICU`, `03 Operating Theatre`, `04 Intensive Care`) | Right scrolling/crossfading clinical cards with model chips (`K18 Pro`, `BQ80`, `AX-900`, `V8`) and direct department links.
4. **Featured Flagship Equipment (Light Sterile Surface):** Asymmetric 2x2 / 3-col bento grid highlighting `V8 ICU Ventilator`, `AX-900 Anesthesia Workstation`, `K18 Pro Patient Monitor`, `BQ80 Infant Radiant Warmer`, `W5 Operating Table`, `M800/ME900 Infusion Workstation` with key verified specs and `View Specs` + `Quote` actions.
5. **Hospital Ecosystem & Interoperability (Dark Obsidian):** Animated node diagram connecting Bedside (`V8`, `K18 Pro`, `MX8900`) → `KLink / HL7` → Central Station (`eCenter-CMS`, `STAR8800`) → `HIS / EMR / PACS`.
6. **Trust, Compliance & Quick RFQ Footer CTA:** Certification badges (`CE 1639`, `CE 0598`, `CE 0197`, `EN 1789`, `Red Dot 2021`) + direct RFQ form / WhatsApp / Phone links.

### B. Product Catalog (`/products`) & Detail (`/products/[slug]`)
- **Catalog:** Sticky top filter bar (Department pills + Category dropdown + live search) → responsive 3-column grid of `ProductCard`s.
- **Detail:** Breadcrumb → Split Hero (Series badge, Model title, tagline, key 4-metric KPI strip, `Request Quote` button opening `QuoteDrawer`) → Tabbed/Grouped `SpecTable` (Overview, Clinical Modes, Technical Specifications, Safety & Connectivity, Source PDF Citation).
