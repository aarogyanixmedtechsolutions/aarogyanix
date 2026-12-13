# Phase 4: Sitemap & Technical Architecture

**Brand:** AarogyaNIX MedTech Solutions  
**Stack:** Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS v4, GSAP + ScrollTrigger, Lenis  
**Note on 3D:** Three.js is intentionally omitted unless dedicated 3D `.glb`/`.gltf` equipment models are provided; we will achieve cinematic depth using layered high-contrast UI, SVG/Canvas clinical waveform & telemetry visuals, and GSAP ScrollTrigger choreography.

---

## 1. Sitemap & Information Architecture

Supports the **dual-axis discovery** identified in Phase 3 (by **Clinical Department** and by **Equipment Category/Model**), plus direct B2B hospital RFQ workflows:

```text
/                                   → Cinematic Home (Hero, Department Showcase, Featured Systems, Clinical Ecosystem, Trust & Certifications, Quick RFQ)
├── /departments                    → Clinical Departments Overview
│   ├── /departments/monitoring     → Patient Monitoring & Diagnostics (K, N/NMPro, ND, S3/S5/S8, H3/H12, CM1200A/B, C11/C22, CF5/CF8)
│   ├── /departments/nicu           → NICU & Neonatal Care (BQ80, B3/B5/B8, NV10/9/8/7)
│   ├── /departments/ot             → Operating Theatre (AX-900/800/700/600, A7, L9/L5/L3, W5/W3, WE1/WE2)
│   └── /departments/icu            → Intensive Care Unit (V8/V5/V2/V3, V1/EV5, SCD600, CVL, M260/ME660/M800/ME900)
├── /products                       → Filterable Equipment Catalog (filter by Department, Category, Series, Search)
│   └── /products/[slug]            → Product Detail Page (Model Tier Selector, Verified Specs Table, Clinical Modes, Safety & Connectivity, Request Quote)
├── /solutions                      → Turnkey Hospital Solutions & HL7/CMS Interoperability
├── /about                          → About AarogyaNIX MedTech Solutions & Quality Standards (CE, EN 1789, ISO)
└── /contact                        → Request for Quote (RFQ), Demo Booking, & Direct Channels (WhatsApp, Email, Phone)
```

---

## 2. Next.js App Router & Directory Structure

```text
src/
├── app/
│   ├── layout.tsx                  # Root layout, LenisProvider, Navbar, Footer, fonts (Geist, Rajdhani)
│   ├── globals.css                 # Tailwind v4 @theme tokens, clinical dark/light surfaces, custom utilities
│   ├── page.tsx                    # Cinematic Home page
│   ├── departments/
│   │   ├── page.tsx                # All 4 clinical departments
│   │   └── [slug]/page.tsx         # Department deep-dive & integrated equipment ecosystem
│   ├── products/
│   │   ├── page.tsx                # Interactive catalog with department/category filters
│   │   └── [slug]/page.tsx         # Individual product/series detail & verified spec matrix
│   ├── solutions/page.tsx          # Turnkey ICU/OT/NICU ecosystem & HL7 connectivity
│   ├── about/page.tsx              # Company profile, service support, regulatory certifications
│   └── contact/page.tsx            # Pre-fillable RFQ form + WhatsApp/Phone/Email triggers
├── data/
│   ├── types.ts                    # Strict TypeScript interfaces (Department, Product, SpecGroup, etc.)
│   ├── departments.ts              # Department metadata & clinical narratives
│   └── products.ts                 # Typed product catalog derived 100% from analysis/products-data.json
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx              # Sticky glassmorphic header with department mega-menu & RFQ CTA
│   │   ├── Footer.tsx              # Multi-column navigation, contact SVGs from public/, certifications
│   │   └── SmoothScrollProvider.tsx# Lenis + GSAP ScrollTrigger sync & cleanup
│   ├── home/
│   │   ├── HeroSection.tsx         # Cinematic above-the-fold hero with live vital-sign/waveform canvas
│   │   ├── DepartmentShowcase.tsx  # Scroll-pinned 4-department clinical tour
│   │   ├── FeaturedEquipment.tsx   # Asymmetric showcase of flagship ICU/OT/NICU/Monitoring systems
│   │   ├── EcosystemSection.tsx    # Hospital connectivity (HL7, CMS, KLink, MX8900) visualization
│   │   └── TrustCtaSection.tsx     # Certifications (CE 1639, CE 0598, EN 1789) + Quote CTA
│   ├── products/
│   │   ├── ProductFilterBar.tsx    # Client-side department, category & search filter
│   │   ├── ProductCard.tsx         # High-contrast equipment card with key verified specs
│   │   ├── SpecTable.tsx           # Tabbed/grouped verified specification matrix
│   │   └── QuoteDrawer.tsx         # Contextual slide-over RFQ drawer (pre-fills selected model)
│   └── ui/
│       ├── Badge.tsx               # Certification & clinical mode pills
│       ├── Button.tsx              # Primary/Secondary/Ghost magnetic-ready buttons
│       └── SectionHeading.tsx      # Consistent eyebrow + display title + subtitle pattern
└── lib/
    └── gsap.ts                     # Centralized GSAP + ScrollTrigger registration
```

---

## 3. Existing Assets & Dependencies Plan

- **Existing Public Assets (`public/`):** `logo.svg`, `whatsapp.svg`, `email.svg`, `mobile.svg`, `location.svg`, `linkedin.svg`, `instagram.svg` will be integrated into the Header, Footer, and Contact/RFQ surfaces.
- **Open-Source Packages to Add in Phase 6:**
  - `typescript`, `@types/react`, `@types/react-dom`, `@types/node` (for strict TypeScript)
  - `gsap` (GSAP core + ScrollTrigger — standard free license)
  - `lenis` (smooth scroll)
  - `lucide-react` (crisp clinical/UI iconography)
- **No Paid Dependencies:** Zero paid plugins or commercial licenses required.
