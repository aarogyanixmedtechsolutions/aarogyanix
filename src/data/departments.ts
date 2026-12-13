import { Department } from "./types";

export const DEPARTMENTS: Department[] = [
  {
    id: "monitoring-diagnostics",
    slug: "monitoring",
    code: "01",
    name: "Patient Monitoring & Diagnostics",
    shortName: "Monitoring & Diagnostics",
    tagline: "Continuous Acuity Surveillance, Rescue & Maternal-Fetal Care",
    description:
      "Modular ICU/OR patient monitors (K Pro, NMPro, ND Series), 360J biphasic defibrillator monitors (S3/S5/S8), 12-channel diagnostic ECGs (H3/H12, CM1200A/B), and wireless IP68 fetal & maternal monitors (C11/C22, CF5/CF8).",
    highlights: [
      "WCAG 2.0 AAA (>7:1) capacitive touchscreens & HL7/HIS integration",
      "3-second charge to 200J & up to 360J BTE defibrillation",
      "24-bit ADC ECG precision & IP68 wireless fetal transducers",
    ],
    accentColor: "#00D4FF",
    groups: [
      "Patient Monitor (K, N, ND Series)",
      "Defibrillator (S3/S5/S8)",
      "ECG Machine (H12/H3, CM1200B/A)",
      "Fetal Monitor (C11/C22, CF5/CF8)",
    ],
  },
  {
    id: "nicu",
    slug: "nicu",
    code: "02",
    name: "NICU & Neonatal Care",
    shortName: "NICU",
    tagline: "Womb-Like Thermoregulation & Gentle Respiratory Support",
    description:
      "4-in-1 neonatal resuscitation radiant warmers (BQ80), triple-over-temp protected incubators with apnea rescue (B3/B5/B8), and non-invasive diaphragm-oscillating neonatal ventilators (NV10/NV9/NV8/NV7).",
    highlights: [
      "7-sensor cascade PID thermal control with ≤0.5°C uniformity",
      "Single-limb nHFO diaphragm oscillator (<45 dB) & VentGuide",
      "ExNeo® ECG, Adap-DSP® NIBP & Masimo SET® neonatal SpO2",
    ],
    accentColor: "#10B981",
    groups: [
      "Baby Infant Warmer (BQ80)",
      "Neonatal Incubator (B3/B5/B8)",
      "Neonatal Ventilator (NV10/9/8/7)",
    ],
  },
  {
    id: "ot",
    slug: "ot",
    code: "03",
    name: "Operating Theatre (OT)",
    shortName: "Operating Theatre",
    tagline: "Low-Flow Precision Anesthesia, Shadowless Optics & Modular Tables",
    description:
      "Pneumatic-electronic anesthesia workstations down to 5 ml tidal volume (AX-900/800/700/600, A7), DC-dimmed Ra 98 surgical lights (L9/L5/L3), and electro-hydraulic/electric operating tables (W5/W3, WE1/WE2).",
    highlights: [
      "<65 ml/min circuit leakage & closed-loop fresh gas control",
      "DC dimming (flicker-free recording) & up to 160,000 lux illumination",
      "250 kg bearing load (1,250 kg static tested) & full C-arm sliding access",
    ],
    accentColor: "#38BDF8",
    groups: [
      "Anesthesia Workstation (AX-900/800/700/600, A7)",
      "Surgical Light (L9/L5/L3)",
      "OT Table (W5/W3, WE1/WE2)",
    ],
  },
  {
    id: "icu",
    slug: "icu",
    code: "04",
    name: "Intensive Care Unit (ICU)",
    shortName: "ICU",
    tagline: "Turbine-Driven Ventilation, Transport Resilience & Smart Infusion",
    description:
      "Double-driven and turbine ICU ventilators (V8/V5/V2/V3), EN 1789 transport ventilators (V1/EV5), HD video laryngoscopes (CVL), DVT sequential compression (SCD600), and DPS-protected infusion/syringe pumps (M260/ME660/M800/ME900).",
    highlights: [
      "≥210 L/min turbine flow, iV-Cycle sync & 18.5\" detachable V8 display",
      "EN 1789 ambulance-certified V1 & EV5 (-16°C extreme cold tested)",
      "Patented Dynamic Pressure System (DPS) & 5,000-drug Intelli.™ Plan",
    ],
    accentColor: "#818CF8",
    groups: [
      "ICU Ventilator (V8/V5/V2/V3)",
      "Transport Ventilator (V1/EV5)",
      "DVT Pump (SCD600)",
      "Video Laryngoscope (CVL)",
      "Syringe & Infusion Pump (M260/ME660/M800/ME900)",
    ],
  },
];

export function getDepartmentBySlug(slug: string): Department | undefined {
  return DEPARTMENTS.find((d) => d.slug === slug);
}

export function getDepartmentById(id: string): Department | undefined {
  return DEPARTMENTS.find((d) => d.id === id);
}
