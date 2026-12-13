# Phase 3: Reference Website Analysis

**Purpose:** Structural, Information Architecture (IA), and B2B procurement UX benchmark across 5 reference websites.  
**Rule:** Structural reference only — no visual designs, layouts, or copy are copied.

---

## 1. Site-by-Site Structural Breakdown

| Website | Market Role | Primary Navigation Axis | Key Strengths | Structural / UX Gaps |
|---|---|---|---|---|
| **Comen (`en.comen.com`)** | Global OEM Manufacturer (source of our product portfolio) | Dual-axis: **Solutions** (Critical Care, Peri-operative, Emergency, OB/GYN, NICU, General Ward, Imaging) + **Products** (by device family) | Clear separation between clinical department workflows and individual product lines; strong ecosystem storytelling (CMS/HIS/HL7). | Dense catalog depth makes quick comparison across model tiers (e.g., `K12/15/18 Pro` vs `N/ND`) harder without deep clicking. |
| **Mediford (`mediford.in`)** | Regional Indian Medical Equipment Supplier ("local kam kre che") | Department/Category-first (**OT**, **Critical Care & ICU**, **Surgical**, **Hospital Furniture**) | Direct, pragmatic Indian B2B procurement focus; groups OT tables/lights and ICU monitors/ventilators in buyer-familiar terms. | Traditional static catalog feel; limited interactive spec exploration or modern brand storytelling. |
| **BPL Medical Technologies (`bplmedicaltechnologies.com`)** | Established Indian MedTech Brand | Dual-axis: **Solutions by Care Setting** (Hospitals, Clinics, Diagnostics, Emergency, Homecare) + **Product Segments** (Cardiology, Critical Care/OT, Imaging, NICU) | Strong Indian hospital credibility; clear segmentation by facility size (multi-specialty hospital vs. nursing home). | Broad portfolio (including homecare) dilutes focus on high-acuity ICU/NICU/OT flagship systems. |
| **Schiller India (`schillerindia.com`)** | Precision Diagnostics & Critical Care Brand | Specialty-first (**Diagnostics**, **Critical Care & Emergency**, **Radiology**, **Software & Connectivity**, **Consumables**) | Strong clinical authority; highlights software/algorithmic intelligence alongside hardware. | Heavy corporate/enterprise menu structure; lacks an engaging, guided product discovery flow. |
| **Vision Medinst (`visionmedinst.com`)** | Indian Biomedical Distributor & Turnkey Supplier | Department-first (**ICU**, **OT**, **NICU/PICU**, **CSSD**, **Endoscopy**) | Mirrors how hospital biomedical engineers and procurement heads actually budget and purchase (department-by-department turnkey). | Multi-brand distributor layout feels utilitarian; lacks unified visual identity and interactive spec sheets. |

---

## 2. Proven B2B Procurement Patterns to Adopt (Structurally)

1. **Dual-Axis Discovery (Department + Device Category):** Hospital buyers think in two ways—either *"We are equipping a 20-bed ICU / NICU / Modular OT"* (Department view) or *"We need an Anesthesia Workstation / Syringe Pump / Defibrillator"* (Category view). Supporting both entry points is essential.
2. **Low-Friction RFQ / Quote & Demo Workflow:** Indian hospital procurement (biomedical engineers, medical directors, purchase officers) expects instant WhatsApp / Call / Request-a-Quote pathways with pre-selected product/department context.
3. **Clinical Credibility & Compliance Signals:** Prominent display of CE markings (`CE 1639`, `CE 0598`, `CE 0197`), ambulance standards (`EN 1789`), ingress ratings (`IP34`, `IP44`, `IP68`), and HL7/HIS interoperability builds immediate trust.
4. **Tiered Model Clarity:** Grouping models by series and clinical tier (e.g., `K Pro` vs `NMPro` vs `ND`; `AX-900` vs `AX-600/700` vs `A7`; `V8` vs `V5` vs `V3`) helps buyers match budget and acuity level.

---

## 3. Aarogyanix Differentiation Strategy

While the 5 reference sites rely on **static, brochure-style corporate templates**, Aarogyanix will deliver an **original, premium cinematic MedTech experience**:

- **Cinematic Clinical Storytelling:** Instead of flat product grids, scroll-driven GSAP/Lenis narratives will walk visitors through **ICU**, **OT**, **NICU**, and **Patient Monitoring & Diagnostics** environments.
- **Interactive Spec & Model Comparison:** Clean, scannable specification drawers/tabs and series selectors (e.g., switching between `V8`, `V5`, `V3` or `AX-900`, `AX-700`, `A7`) backed 100% by our verified Phase 2 JSON data.
- **Turnkey Department Readiness:** Dedicated department views showing how monitors, ventilators, pumps, warmers, and OT tables integrate into a cohesive clinical ecosystem.
- **Fast Mobile & Desktop Performance:** Built with Next.js App Router, TypeScript, Tailwind CSS, GSAP ScrollTrigger, and Lenis smooth scrolling.
