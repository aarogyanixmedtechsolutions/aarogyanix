import { DepartmentId, ProductItem } from "./types";

export const PRODUCTS: ProductItem[] = [
  {
    "id": "v6-v8",
    "slug": "v6-v8",
    "name": "V6 / V8 ICU Ventilator",
    "department": "icu",
    "category": "Ventilator",
    "series": "V6 / V8 Series",
    "tagline": "Double-driven flagship ICU ventilator with 18.5\" detachable screen & dual-channel aux pressure.",
    "image": "/images/models/v8.webp",
    "featured": true,
    "keyMetrics": [
      {
        "label": "Max Flow",
        "value": "≥ 210 L/min"
      },
      {
        "label": "Display",
        "value": "18.5\" Detach"
      },
      {
        "label": "Modes",
        "value": "13+10+HFNC"
      },
      {
        "label": "Modules",
        "value": "3 Slots"
      }
    ],
    "features": [
      {
        "title": "Double Driven System",
        "detail": "Pneumatic central air supply backed by high-performance VS-10 turbine (≥210 L/min)."
      },
      {
        "title": "18.5\" Detachable Touchscreen",
        "detail": "Rotates 270°/45° and detaches for remote control outside infectious wards."
      },
      {
        "title": "Dual-Channel Aux Pressure",
        "detail": "Measures esophageal & gastric pressure to compute transdiaphragmatic pressure."
      }
    ],
    "specifications": {
      "Display": "18.5-inch detachable touchscreen (270° horizontal / 45° vertical rotation)",
      "Drive System": "Pneumatic + Electronic backup VS-10 turbine (≥210 L/min)",
      "Modes": "13 Invasive + 10 Non-invasive + HFNC (ROX, OSI, RSS, S/F)",
      "Tools": "iV-Cycle, P-V Tool, Sigh, SI, C20/C, P0.1, NIF, RSBI, SBT, Energy Metabolism, FRC",
      "Connectivity": "3 modular slots (SpO2, EtCO2), HIS / CIS / KLink / K/NMPro"
    },
    "certifications": [
      "CE"
    ],
    "modelSpecs": [
      {
        "model": "V8",
        "specifications": {
          "Display": "18.5-inch detachable touchscreen (270° horizontal / 45° vertical rotation)",
          "Drive System": "Pneumatic + Electronic backup VS-10 turbine (≥210 L/min)",
          "Modes": "13 Invasive + 10 Non-invasive + HFNC (ROX, OSI, RSS, S/F)",
          "Tools": "iV-Cycle, P-V Tool, Sigh, SI, C20/C, P0.1, NIF, RSBI, SBT, Energy Metabolism, FRC",
          "Connectivity": "3 modular slots (SpO2, EtCO2), HIS / CIS / KLink / K/NMPro"
        }
      },
      {
        "model": "V6",
        "specifications": {
          "Drive System": "Pneumatic Driven + Electronic Driven (High-performance VS-10 Turbine ≥210 L/min)",
          "Modes": "13 Invasive + 10 Non-invasive + HFNC (ROX, OSI, RSS, S/F)",
          "CPR Assisting Tool": "Two-step CPRV activation with non-related alarm shielding"
        }
      }
    ]
  },
  {
    "id": "v2-v5",
    "slug": "v2-v5",
    "name": "V2 / V5 ICU Ventilator",
    "department": "icu",
    "category": "Ventilator",
    "series": "V2 / V5 Series",
    "tagline": "15.6-inch turbine-driven ICU ventilator with 300-min battery & 18 comprehensive ventilation modes.",
    "image": "/images/models/v5.webp",
    "keyMetrics": [
      {
        "label": "Max Flow",
        "value": "≥ 210 L/min"
      },
      {
        "label": "Display",
        "value": "15.6\" TFT"
      },
      {
        "label": "Battery",
        "value": "300 min"
      },
      {
        "label": "Noise",
        "value": "≤ 45 dB"
      }
    ],
    "specifications": {
      "Display": "15.6-inch TFT touchscreen (pendant or outside-ward mounting supported)",
      "Turbine": "≥210 L/min max flow, ≤45 dB noise, ≥20,000 hours lifespan",
      "Battery": "Built-in lithium batteries with 300 minutes intra-hospital transport capacity",
      "Modes & Tools": "18 modes (Adult/Pediatric/Neonate), 100+ parameters, iV-Cycle, AMV, PPS, CPRV"
    },
    "modelSpecs": [
      {
        "model": "V5",
        "specifications": {
          "Display": "15.6-inch TFT touchscreen (pendant or outside-ward mounting supported)",
          "Turbine": "≥210 L/min max flow, ≤45 dB noise, ≥20,000 hours lifespan",
          "Battery": "Built-in lithium batteries with 300 minutes intra-hospital transport capacity",
          "Modes & Tools": "18 modes (Adult/Pediatric/Neonate), 100+ parameters, iV-Cycle, AMV, PPS, CPRV"
        }
      },
      {
        "model": "V2",
        "specifications": {
          "Drive System": "Integrated high-performance turbine (no external air compressor needed)",
          "Modes & Monitoring": "Invasive, non-invasive, and HFNC modes with weaning & lung protection tools",
          "Connectivity": "KLink, Gateway (CIS, EMR, HIS), PC Viewer, Mobile Viewer"
        }
      }
    ]
  },
  {
    "id": "v3",
    "slug": "v3-v3-pro",
    "name": "V3 / V3 Pro ICU Ventilator",
    "department": "icu",
    "category": "Ventilator",
    "series": "V Series",
    "tagline": "Red Dot 2021 Winner: 10 kg compact ICU ventilator with 12\" flippable screen & 5h battery.",
    "image": "/images/models/v3.webp",
    "keyMetrics": [
      {
        "label": "Weight",
        "value": "10 kg"
      },
      {
        "label": "Display",
        "value": "12\" Flip"
      },
      {
        "label": "Battery",
        "value": "5 Hours"
      },
      {
        "label": "Tidal Vol",
        "value": "20–2200 ml"
      }
    ],
    "specifications": {
      "Design": "Red Dot Winner 2021, 12-inch flippable capacitive screen + navigation knob, hidden handle",
      "Performance": "10 kg weight, 5h battery, 20–2200 ml tidal volume, up to 210 L/min turbine",
      "Tools": "IntelliSynTec, ATRC, Dynamic Pulmonary View, P-V Tool, Weaning Indication, autoclavable valves"
    },
    "certifications": [
      "CE Certified",
      "Red Dot 2021"
    ]
  },
  {
    "id": "v1",
    "slug": "v1-v1-pro",
    "name": "V1 / V1 Pro Transport Ventilator",
    "department": "icu",
    "category": "Ventilator",
    "series": "V Series",
    "tagline": "6.5 kg EN 1789 turbine transport ventilator with 9.3h hot-swappable battery & PulmoView.",
    "image": "/images/models/v1.webp",
    "keyMetrics": [
      {
        "label": "Weight",
        "value": "6.5 kg"
      },
      {
        "label": "Battery",
        "value": "9.3 Hours"
      },
      {
        "label": "Max Press",
        "value": "65 cmH2O"
      },
      {
        "label": "Params",
        "value": "42+"
      }
    ],
    "specifications": {
      "Weight & Battery": "6.5 kg; 9.3 hours hot-swappable battery",
      "Performance": "Up to 65 cmH2O inspiratory pressure, 42+ parameters, PulmoView animated lung",
      "Modes": "P-A/C, P-SIMV, CPAP/PSV, DuoVent, APRV, PRVC-SIMV, PSV-S/T, HFNC",
      "Durability": "0.75 m drop test, EN 1789 certified, IP24 (V1 brochure) / IP34 (V1 Pro Master Cat.)"
    },
    "certifications": [
      "CE Certified",
      "EN 1789"
    ],
    "discrepancies": [
      "Ingress Protection: V1 Brochure (V1.2, 2021) specifies IP24; 2026 Master Catalogue (p. 85) specifies IP34 for V1/V1 Pro."
    ]
  },
  {
    "id": "nv10",
    "slug": "nv10",
    "name": "NV10 Neonatal Ventilator",
    "department": "nicu",
    "category": "Ventilator",
    "series": "NV Series",
    "tagline": "Single-limb nHFO diaphragm oscillator (<45 dB) with 2-sync SNIPPV & VentGuide.",
    "image": "/images/models/nv10.webp",
    "keyMetrics": [
      {
        "label": "Noise",
        "value": "< 45 dB"
      },
      {
        "label": "Leak Comp",
        "value": "100%"
      },
      {
        "label": "Modes",
        "value": "nHFO / NIV"
      },
      {
        "label": "Tools",
        "value": "VentGuide"
      }
    ],
    "features": [
      {
        "title": "Diaphragm Oscillator nHFO",
        "detail": "Smooth sine-wave oscillation with friction cancellation and patented noise reduction (<45 dB)."
      },
      {
        "title": "VentGuide Early Warning",
        "detail": "Real-time ROX Index, OSI, S/F, and RSS calculations to detect hypoxic respiratory failure early."
      }
    ],
    "specifications": {
      "Modes": "Single-limb nHFO, SNIPPV (Abdo/Prox 2-sync), NIPPV, nCPAP + Apnea Auto-relief, DuoVent, HFNC + ROX",
      "Leak Compensation": "Up to 100% flow rate increment",
      "Clinical Tools": "VentGuide (ROX, OSI, S/F, RSS)"
    }
  },
  {
    "id": "vn-series",
    "slug": "vn-series",
    "name": "VN Series Neonatal Ventilator",
    "department": "nicu",
    "category": "Ventilator",
    "series": "VN Series",
    "tagline": "4-in-1 neonatal ventilator (IMV, NIV, HFNV, HFO) supporting birth weights as low as 200 g.",
    "image": "/images/models/vn8-hfo.webp",
    "keyMetrics": [
      {
        "label": "Min Weight",
        "value": "≥ 200 g"
      },
      {
        "label": "Platform",
        "value": "4-in-1"
      },
      {
        "label": "Invasive",
        "value": "10 Modes"
      },
      {
        "label": "Non-Invasive",
        "value": "7 Modes"
      }
    ],
    "features": [
      {
        "title": "Lung & Brain Protection",
        "detail": "VG/VL modes maintain steady PaCO2, PaO2, and intracranial pressure, minimizing barotrauma."
      },
      {
        "title": "4-in-1 Respiratory Support",
        "detail": "Integrates IMV, NIV, HFNV, and HFO into a single neonatal platform."
      }
    ],
    "specifications": {
      "Minimum Birth Weight": "≥ 200 g",
      "Modes": "10 Invasive modes + 7 Non-invasive modes + HFNC + HFO",
      "Clinical Tools": "Intellicuff, VG/VL, nHFO CO2 clearance"
    }
  },
  {
    "id": "nf5",
    "slug": "nf5",
    "name": "NF5 High Flow Oxygen Therapy Humidifier",
    "department": "icu",
    "category": "High Flow Oxygen Therapy",
    "series": "NF Series",
    "tagline": "4.3-inch touch HFNC oxygen therapy system with electronic Air-O2 mixer & ultra-quiet turbine.",
    "image": "/images/models/nf5.webp",
    "keyMetrics": [
      {
        "label": "Display",
        "value": "4.3\" Touch"
      },
      {
        "label": "Sensors",
        "value": "3 Temp"
      },
      {
        "label": "Air Supply",
        "value": "Built-in"
      },
      {
        "label": "Transport",
        "value": "Battery"
      }
    ],
    "specifications": {
      "Display": "4.3-inch ultra-large touchscreen with navigation knob & large-font UI",
      "Mixer & Sensors": "Electronic Air-O2 mixer, 3 temperature sensors with closed-loop feedback, optional SpO2",
      "Mobility": "Ultra-quiet turbine (no compressed air needed), integrated battery & compact trolley"
    }
  },
  {
    "id": "x8",
    "slug": "x8",
    "name": "X8 Anesthesia Machine",
    "department": "ot",
    "category": "Anesthesia Workstation",
    "series": "X Series",
    "tagline": "Flagship lung-protective anesthesia workstation down to 5 ml PRVC & 49.5 L/min ultra-low leakage.",
    "image": "/images/models/x8.webp",
    "keyMetrics": [
      {
        "label": "Min TV",
        "value": "5 ml PRVC"
      },
      {
        "label": "Leakage",
        "value": "49.5 L/min"
      },
      {
        "label": "Recruitment",
        "value": "1 & Multi-Step"
      },
      {
        "label": "Monitoring",
        "value": "SI / C20/C"
      }
    ],
    "features": [
      {
        "title": "Lung Protective Ventilation",
        "detail": "P-V Tool for optimal PEEP titration, One-step/Multi-step RM, Stress Index, C20/C, Driving Pressure."
      },
      {
        "title": "Real-Time Agent Tracking",
        "detail": "Monitors anesthetic agent and fresh gas consumption in real time."
      }
    ],
    "specifications": {
      "Tidal Volume": "Down to 5 ml under PRVC (Neonate, Pediatric & Adult)",
      "Modes": "VCV, PCV, PRVC, SIMV-PC, SIMV-VC, SIMV-PRVC, PSV, PSVPro, AMV, HFNC, APRV",
      "Lung Tools": "P-V Tool, Transpulmonary Pressure, One-step/Multi-step RM, Stress Index, C20/C, Driving Pressure"
    }
  },
  {
    "id": "ax-900",
    "slug": "ax-900",
    "name": "AX-900 Anesthesia Workstation",
    "department": "ot",
    "category": "Anesthesia Workstation",
    "series": "AX Series",
    "tagline": "Dual-screen (15\" + 8\") closed-loop fresh gas anesthesia workstation down to 5 ml tidal volume.",
    "image": "/images/models/ax-900.webp",
    "featured": true,
    "keyMetrics": [
      {
        "label": "Min TV",
        "value": "5 ml"
      },
      {
        "label": "Leakage",
        "value": "< 65 ml/min"
      },
      {
        "label": "Screens",
        "value": "15\" + 8\""
      },
      {
        "label": "Circuit",
        "value": "PPSU"
      }
    ],
    "features": [
      {
        "title": "Closed-Loop Fresh Gas Control",
        "detail": "8-inch dedicated electronic flowmeter screen with Best Flow low-flow anesthesia indicator."
      },
      {
        "title": "Ascending Bellows & 5 ml Precision",
        "detail": "5 ml–1500 ml tidal volume coverage from neonates to adults with <65 ml/min circuit leakage."
      },
      {
        "title": "SIMV-PRVC & Quality Control",
        "detail": "Tracks intraoperative anesthetic gas & soda lime consumption with power-on leak self-test."
      }
    ],
    "specifications": {
      "Display": "15-inch 4-way rotating touchscreen + 8-inch electronic flowmeter screen",
      "Tidal Volume": "5 ml – 1500 ml (PCV infant to adult)",
      "Circuit Leakage": "< 65 ml/min, PPSU autoclavable circuit with CO2 bypass",
      "Modes": "VCV, PCV, PRVC, SIMV-VC, SIMV-PC, SIMV-PRVC, CPAP/PSV, PSVPro, Manual, ACGO"
    },
    "certifications": [
      "CE Certified"
    ]
  },
  {
    "id": "ax800-ax700",
    "slug": "ax800-ax700",
    "name": "AX-800 / AX-700 Anesthesia Workstation",
    "department": "ot",
    "category": "Anesthesia Workstation",
    "series": "AX-800 / AX-700",
    "tagline": "High-acuity perioperative anesthesia machine with electronic flow control & integrated breathing circuit.",
    "image": "/images/models/ax-800.webp",
    "keyMetrics": [
      {
        "label": "Min TV",
        "value": "5 ml"
      },
      {
        "label": "Leakage",
        "value": "< 65 ml/min"
      },
      {
        "label": "Circuit",
        "value": "134°C PPSU"
      },
      {
        "label": "Flow",
        "value": "Electronic"
      }
    ],
    "specifications": {
      "Tidal Volume": "Down to 5 ml (infant to adult coverage)",
      "Breathing Circuit": "Integrated PPSU autoclavable circuit, <65 ml/min leakage, CO2 bypass",
      "Flow Control": "Electronic fresh gas flow control with backlit indicator"
    },
    "certifications": [
      "CE Certified"
    ],
    "modelSpecs": [
      {
        "model": "AX-800",
        "specifications": {
          "Tidal Volume": "Down to 5 ml (infant to adult coverage)",
          "Breathing Circuit": "Integrated PPSU autoclavable circuit, <65 ml/min leakage, CO2 bypass",
          "Flow Control": "Electronic fresh gas flow control with backlit indicator"
        }
      },
      {
        "model": "AX-700",
        "specifications": {
          "Display": "12.1-inch 4-way rotating touchscreen",
          "Tidal Volume": "Down to 5 ml with 7% dual-sensor inspiration/expiration flow monitoring",
          "Breathing Circuit": "PPSU 134°C autoclavable, <65 ml/min leakage, one-hand soda lime canister",
          "Ergonomics": "1170 cm² workbench, rotatable lockable drawer, central brake system"
        }
      }
    ]
  },
  {
    "id": "ax-600",
    "slug": "ax-600",
    "name": "AX-600 Anesthesia Workstation",
    "department": "ot",
    "category": "Anesthesia Workstation",
    "series": "AX Series",
    "tagline": "Compact low-flow anesthesia machine with NORGREN proportional valve & 1170 cm² workbench.",
    "image": "/images/models/ax-600.webp",
    "keyMetrics": [
      {
        "label": "Min TV",
        "value": "5 ml"
      },
      {
        "label": "Leakage",
        "value": "< 65 ml/min"
      },
      {
        "label": "Display",
        "value": "12.1\" Touch"
      },
      {
        "label": "Logs",
        "value": "2,000 / 60h"
      }
    ],
    "specifications": {
      "Display": "12.1-inch 4-way rotating touchscreen, Big Font & 2-level bookmark menu",
      "Performance": "5 ml min TV, NORGREN digital proportional valve, 7% dual flow sensor",
      "Breathing Circuit": "PPSU 134°C autoclavable, <65 ml/min leakage, one-hand CO2 canister"
    },
    "certifications": [
      "CE Certified"
    ]
  },
  {
    "id": "ax-400-500",
    "slug": "ax-400-500",
    "name": "AX-400 / AX-500 Anesthesia Machine",
    "department": "ot",
    "category": "Anesthesia Workstation",
    "series": "AX Series",
    "tagline": "Economical, reliable anesthesia workstations from Comen's AX Anesthesiology Family.",
    "image": "/images/models/ax-400-500.webp",
    "keyMetrics": [
      {
        "label": "Series",
        "value": "AX Family"
      },
      {
        "label": "Application",
        "value": "Perioperative"
      },
      {
        "label": "Patient",
        "value": "All Ages"
      },
      {
        "label": "Grade",
        "value": "OR Clinical"
      }
    ],
    "specifications": {
      "Product Family": "Part of Comen AX-400 / AX-500 / AX-600 / AX-700 / AX-800 / AX-900 Anesthesia Family",
      "Application": "Economical perioperative respiratory and anesthesia delivery"
    }
  },
  {
    "id": "a7",
    "slug": "a7",
    "name": "A7 Anesthesia Workstation",
    "department": "ot",
    "category": "Anesthesia Workstation",
    "series": "A Series",
    "tagline": "8.4-inch touch anesthesia system with 3-slot modular monitoring, PSVPro & 6-hour backup battery.",
    "image": "/images/models/a7.webp",
    "keyMetrics": [
      {
        "label": "Display",
        "value": "8.4\" Touch"
      },
      {
        "label": "Flowmeter",
        "value": "0–15 L/min"
      },
      {
        "label": "Modules",
        "value": "3 Slots"
      },
      {
        "label": "Battery",
        "value": "6 Hours"
      }
    ],
    "specifications": {
      "Display": "8.4-inch touchscreen displaying up to 5 waveforms + smart pulmonary loop",
      "Flowmeter": "0–15 L/min dual-channel mechanical flowmeter",
      "Modular Slots": "3-slot design supporting AG+O2, AG, BIS, CO2, NMT",
      "Auxiliary & Battery": "Flush O2, ACGO, AGSS, 2000 logs / 60h review, 6-hour backup battery"
    }
  },
  {
    "id": "k-pro-series",
    "slug": "k-pro-series",
    "name": "K Pro Series Patient Monitor",
    "department": "monitoring-diagnostics",
    "category": "Patient Monitor",
    "series": "K12 / K15 / K18 Pro",
    "tagline": "Flagship 18-inch dual-system monitor with Windows iCM for direct HIS, EMR & PACS bedside access.",
    "image": "/images/models/k18-pro.webp",
    "featured": true,
    "keyMetrics": [
      {
        "label": "Display",
        "value": "18\" Touch"
      },
      {
        "label": "Dual OS",
        "value": "Monitor + iCM"
      },
      {
        "label": "Modules",
        "value": "12 Options"
      },
      {
        "label": "Protocol",
        "value": "HL7 / KLink"
      }
    ],
    "features": [
      {
        "title": "Dual-System Architecture",
        "detail": "Combines real-time patient monitoring with a Windows-based iCM system for direct HIS, EMR, and PACS access."
      },
      {
        "title": "One-Stop Critical Care Hub",
        "detail": "Integrates ventilators, anesthesia machines, and infusion pumps via KLink."
      },
      {
        "title": "WCAG 2.0 AAA Readability",
        "detail": "Over 7:1 contrast ratio with automatic ambient light adjustment."
      }
    ],
    "specifications": {
      "Display": "18-inch capacitive touchscreen, automatic brightness, WCAG 2.0 AAA (>7:1) contrast",
      "Dual System": "Patient monitoring OS + Windows iCM system (direct HIS, EMR, PACS access)",
      "ECG": "3/5/6/12-lead, 27 ARR classifications, QT/QTc/ΔQTc, 24h ECG summary",
      "Advanced Modules": "AG, RM, Masimo Rainbow SET, PiCCO, ProAQT, SedLine, EEG/aEEG, NMT, Masimo O3, BIS, ICG, C.O.",
      "Connectivity": "STAR8800, HIS/LIS/PACS/EMR via HL7, KLink, K1 docking"
    },
    "certifications": [
      "CE Certified"
    ],
    "modelSpecs": [
      {
        "model": "K18 Pro",
        "specifications": {
          "Display": "18-inch capacitive touchscreen, automatic brightness, WCAG 2.0 AAA (>7:1) contrast",
          "Dual System": "Patient monitoring OS + Windows iCM system (direct HIS, EMR, PACS access)",
          "ECG": "3/5/6/12-lead, 27 ARR classifications, QT/QTc/ΔQTc, 24h ECG summary",
          "Advanced Modules": "AG, RM, Masimo Rainbow SET, PiCCO, ProAQT, SedLine, EEG/aEEG, NMT, Masimo O3, BIS, ICG, C.O.",
          "Connectivity": "STAR8800, HIS/LIS/PACS/EMR via HL7, KLink, K1 docking"
        }
      },
      {
        "model": "K15 Pro",
        "specifications": {
          "Display": "15-inch capacitive touchscreen, automatic brightness, >7:1 contrast",
          "ECG": "3/5/6/12-lead, 27 ARR classifications, QT/QTc/ΔQTc, 24h ECG summary",
          "Advanced Modules": "AG, RM, Masimo Rainbow SET, PiCCO, ProAQT, SedLine, EEG/aEEG, NMT, Masimo O3, BIS, ICG, C.O.",
          "Clinical Assistive Apps": "ST Graphic, EWS, SepsisSight, GCS",
          "Connectivity": "STAR8800, HIS/LIS/PACS/EMR via HL7, KLink"
        }
      },
      {
        "model": "K12 Pro",
        "specifications": {
          "Display": "12-inch capacitive touchscreen, automatic brightness, WCAG 2.0 AAA (>7:1) contrast",
          "ECG": "3/5/6/12-lead, 27 ARR classifications, QT/QTc/ΔQTc, 24h ECG summary",
          "Advanced Modules": "AG, RM, Masimo Rainbow SET, PiCCO, ProAQT, SedLine, EEG/aEEG, NMT, Masimo O3, BIS, ICG, C.O.",
          "Clinical Assistive Apps": "ST Graphic, EWS, SepsisSight, GCS",
          "Connectivity": "STAR8800, HIS/LIS/PACS/EMR via HL7, KLink, K1 transport docking"
        }
      }
    ]
  },
  {
    "id": "k22-pro",
    "slug": "k22-pro",
    "name": "K22 Pro Patient Monitor",
    "department": "monitoring-diagnostics",
    "category": "Patient Monitor",
    "series": "K Series",
    "tagline": "21.5-inch rotatable capacitive patient monitor supporting both landscape & portrait views.",
    "image": "/images/models/k22-pro.webp",
    "keyMetrics": [
      {
        "label": "Display",
        "value": "21.5\" Touch"
      },
      {
        "label": "Rotation",
        "value": "Land / Port"
      },
      {
        "label": "Trolley",
        "value": "Integrated"
      },
      {
        "label": "Acuity",
        "value": "Critical"
      }
    ],
    "specifications": {
      "Display": "21.5-inch capacitive touchscreen rotating between landscape (longer waveforms) & portrait (more channels)",
      "Application": "Severe condition ICU & OR comprehensive vital-sign monitoring"
    }
  },
  {
    "id": "k1",
    "slug": "k1",
    "name": "K1 Transport Patient Monitor",
    "department": "monitoring-diagnostics",
    "category": "Patient Monitor",
    "series": "K Series",
    "tagline": "2.5 kg EN 1789 ambulance transport monitor that docks as a module into K Pro ICU monitors.",
    "image": "/images/models/k1.webp",
    "keyMetrics": [
      {
        "label": "Weight",
        "value": "2.5 kg"
      },
      {
        "label": "Display",
        "value": "5.5\" 720p"
      },
      {
        "label": "Battery",
        "value": "10 Hours"
      },
      {
        "label": "Protection",
        "value": "IP44 / 1.2m"
      }
    ],
    "specifications": {
      "Size & Weight": "148.4×79.2×96.5 mm, 2.5 kg, 5.5-inch 1280×720 capacitive touchscreen",
      "Durability & Battery": "EN 1789 certified, IP44, 1.2 m drop endurance, 10-hour battery",
      "Measurements": "3/5/6/12-lead ECG (ST/QT), Resp, NIBP, SpO2, Temp, EtCO2, dual IBP, optional C.O./BIS/AG/NMT/RM",
      "CAA & Storage": "EWS, GCS, SepsisGuide, 2000 alarm events, 160h trends, WiFi/wired CMS & K Pro docking"
    },
    "certifications": [
      "EN 1789"
    ]
  },
  {
    "id": "nmpro-series",
    "slug": "nmpro-series",
    "name": "NMPro Series Modular Patient Monitor",
    "department": "monitoring-diagnostics",
    "category": "Patient Monitor",
    "series": "N10 / N12 / N15MPro",
    "tagline": "15-inch flagship NMPro monitor with simultaneous 12-waveform display & full modular suite.",
    "image": "/images/models/n15mpro.webp",
    "keyMetrics": [
      {
        "label": "Display",
        "value": "15\" Touch"
      },
      {
        "label": "Waveforms",
        "value": "Up to 12"
      },
      {
        "label": "ECG ARR",
        "value": "27 Types"
      },
      {
        "label": "Protocol",
        "value": "HL7"
      }
    ],
    "features": [
      {
        "title": "OR & ICU Pinnacle",
        "detail": "Full advanced parameter suite from IBP and C.O. to AG, BIS, NMT, and Rainbow SET."
      },
      {
        "title": "Motion-Resistant NIBP",
        "detail": "Fast, accurate NIBP measurements suited for neonatal and restless patients."
      }
    ],
    "specifications": {
      "Display": "15-inch capacitive touchscreen, 8–12 simultaneous waveforms",
      "Algorithms": "SIQ SpO2, 3/5/6/12-lead ECG (27 ARR, QT/QTc/ΔQTc, HRV), motion-resistant NIBP",
      "Plugin Modules": "CO2, C.O., ICG, AG, BIS, Rainbow SET, NMT, RM",
      "Connectivity": "HL7 to CMS, HIS, PACS, EMR, mobile"
    },
    "modelSpecs": [
      {
        "model": "N15MPro",
        "specifications": {
          "Display": "15-inch capacitive touchscreen, 8–12 simultaneous waveforms",
          "Algorithms": "SIQ SpO2, 3/5/6/12-lead ECG (27 ARR, QT/QTc/ΔQTc, HRV), motion-resistant NIBP",
          "Plugin Modules": "CO2, C.O., ICG, AG, BIS, Rainbow SET, NMT, RM",
          "Connectivity": "HL7 to CMS, HIS, PACS, EMR, mobile"
        }
      },
      {
        "model": "N12MPro",
        "specifications": {
          "Display": "12-inch capacitive touchscreen, 8–12 simultaneous waveforms",
          "Algorithms": "SIQ SpO2, 3/5/6/12-lead ECG (27 ARR, HRV), motion-resistant NIBP",
          "Plugin Modules": "CO2, C.O., ICG, AG, BIS, Rainbow SET, NMT, RM",
          "Connectivity": "HL7 to CMS, HIS, PACS, EMR"
        }
      },
      {
        "model": "N10MPro",
        "specifications": {
          "Display": "10-inch capacitive touchscreen, 8–12 simultaneous waveforms",
          "Algorithms": "SIQ SpO2, 3/5/6/12-lead ECG (27 ARR, QT/QTc/ΔQTc, HRV), motion-resistant NIBP",
          "Plugin Modules": "CO2, C.O., ICG, AG, BIS, Rainbow SET, NMT, RM",
          "Connectivity": "HL7 to CMS, HIS, PACS, EMR, mobile"
        }
      }
    ]
  },
  {
    "id": "n-series",
    "slug": "n-series",
    "name": "N Series Patient Monitor (N10 / N12 / N15)",
    "department": "monitoring-diagnostics",
    "category": "Patient Monitor",
    "series": "N Series",
    "tagline": "10\", 12\" & 15\" capacitive monitors for ER, ICU, NICU & OR with DC ambulance power (N10).",
    "image": "/images/models/n-series.webp",
    "keyMetrics": [
      {
        "label": "Sizes",
        "value": "10 / 12 / 15\""
      },
      {
        "label": "Screen",
        "value": "Capacitive"
      },
      {
        "label": "NICU",
        "value": "OxyCRG"
      },
      {
        "label": "ER Power",
        "value": "DC (N10)"
      }
    ],
    "specifications": {
      "Models": "N10 (with DC power connector for pre-hospital transport), N12, N15",
      "Parameters": "Continuous C.O., Masimo Rainbow SET, IBP, QT/QTc, ST monitoring",
      "NICU Functions": "Apnea wake-up, incubator O2 concentration monitoring, OxyCRG interface"
    }
  },
  {
    "id": "nd-series",
    "slug": "nd-series",
    "name": "ND Series Patient Monitor",
    "department": "monitoring-diagnostics",
    "category": "Patient Monitor",
    "series": "ND10 / ND12 / ND15",
    "tagline": "15-inch clear-view ward & ICU monitor with swipeable interfaces and 24h ECG summary.",
    "image": "/images/models/nd15.webp",
    "keyMetrics": [
      {
        "label": "Display",
        "value": "15\" Tilt 10°"
      },
      {
        "label": "Workflow",
        "value": "3 Presses"
      },
      {
        "label": "Views",
        "value": "4 Swipe"
      },
      {
        "label": "CAA",
        "value": "CCHD / GCS"
      }
    ],
    "specifications": {
      "Display": "15-inch screen with 10° ergonomic tilt, 4 swipeable customized interfaces",
      "Workflow": "3-press operation, rotatable accessory cabinet for easy disinfection",
      "Clinical Assistive Apps": "EWS, CCHD, SepsisGuide, GCS, 24h ECG summary"
    },
    "modelSpecs": [
      {
        "model": "ND15",
        "specifications": {
          "Display": "15-inch screen with 10° ergonomic tilt, 4 swipeable customized interfaces",
          "Workflow": "3-press operation, rotatable accessory cabinet for easy disinfection",
          "Clinical Assistive Apps": "EWS, CCHD, SepsisGuide, GCS, 24h ECG summary"
        }
      },
      {
        "model": "ND12",
        "specifications": {
          "Display": "12-inch screen with 10° ergonomic tilt, 4 swipeable customized interfaces",
          "Workflow": "3-press operation, integrated rotatable accessory storage cabinet",
          "Clinical Assistive Apps": "EWS, CCHD, SepsisGuide, GCS, 24h ECG summary"
        }
      },
      {
        "model": "ND10",
        "specifications": {
          "Display": "10-inch screen with 10° ergonomic tilt, 4 swipeable customized interfaces",
          "Workflow": "Complete all operations in 3 presses; rotatable accessory cabinet",
          "Clinical Assistive Apps": "EWS, CCHD, SepsisGuide, GCS, 24h ECG summary"
        }
      }
    ]
  },
  {
    "id": "ecenter-cms",
    "slug": "ecenter-cms",
    "name": "eCenter - CMS Central Monitoring System",
    "department": "monitoring-diagnostics",
    "category": "Patient Monitor",
    "series": "eCenter Software",
    "tagline": "All-in-one Central Station, Multi-Department Workstation, Web View Station & Mobile Viewer.",
    "image": "/images/models/ecenter-cms.webp",
    "keyMetrics": [
      {
        "label": "Modules",
        "value": "5 Stations"
      },
      {
        "label": "Scope",
        "value": "ICU/NICU/OR"
      },
      {
        "label": "Access",
        "value": "Web & Mobile"
      },
      {
        "label": "OB",
        "value": "eCenter-OB"
      }
    ],
    "specifications": {
      "Components": "Central Station, Workstation, View Station (Web), eCenter Viewer, Mobile Station, eCenter-OB",
      "Integration": "Connects bedside monitors, ventilators, infusion pumps & fetal monitors across ICU, NICU, OR, ER, General Ward"
    }
  },
  {
    "id": "c11-c22",
    "slug": "c11-c22",
    "name": "C11 & C22 Fetal & Maternal Monitor",
    "department": "monitoring-diagnostics",
    "category": "Patient Monitor",
    "series": "C11 & C22",
    "tagline": "Compact 5.6-inch folding-screen fetal monitor with 150 mm printer & 60h waveform review.",
    "image": "/images/models/c11.webp",
    "keyMetrics": [
      {
        "label": "Display",
        "value": "5.6\" Fold"
      },
      {
        "label": "Printer",
        "value": "150 mm"
      },
      {
        "label": "Review",
        "value": "60 Hours"
      },
      {
        "label": "Battery",
        "value": "> 2 Hours"
      }
    ],
    "specifications": {
      "Display": "5.6-inch folding-up LED screen with hidden handle",
      "Printer": "150 mm wide extractable paper slot (1/2/3 cm/min real-time & timing print)",
      "Monitoring": "FHR signal strength indicator, twins cross-channel verification, auto fetal scoring",
      "Battery & Storage": ">2h Li-ion battery, 60h real-time waveform review, USB/SD upgrade"
    },
    "certifications": [
      "CE Certified"
    ],
    "modelSpecs": [
      {
        "model": "C11",
        "specifications": {
          "Display": "5.6-inch folding-up LED screen with hidden handle",
          "Printer": "150 mm wide extractable paper slot (1/2/3 cm/min real-time & timing print)",
          "Monitoring": "FHR signal strength indicator, twins cross-channel verification, auto fetal scoring",
          "Battery & Storage": ">2h Li-ion battery, 60h real-time waveform review, USB/SD upgrade"
        }
      },
      {
        "model": "C22",
        "specifications": {
          "Display": "12.1-inch 90° folding-up LED touchscreen powered by ConxOS",
          "Scoring": "NST, Fischer, Improved Fischer, and Krebs automatic scoring",
          "Probes": "Automatic probe identification, waterproof probes supporting water delivery",
          "Printing": "152 mm Cali-Rec® anti-jam thermal printer + external USB A4 laser printer"
        }
      }
    ]
  },
  {
    "id": "cf-series",
    "slug": "cf-series",
    "name": "CF Series Fetal & Maternal Monitor",
    "department": "monitoring-diagnostics",
    "category": "Patient Monitor",
    "series": "CF5 / CF8",
    "tagline": "Wide-screen perinatal monitor with 12-crystal transducer, 24-bit ADC & seamless room transfer.",
    "image": "/images/models/cf8.webp",
    "keyMetrics": [
      {
        "label": "Wireless Probe",
        "value": "IP68"
      },
      {
        "label": "Transducer",
        "value": "12-Crystal"
      },
      {
        "label": "Storage",
        "value": "24h/Rec"
      },
      {
        "label": "Protocol",
        "value": "HL7/DICOM"
      }
    ],
    "specifications": {
      "Display": "60° adjustable screen, Day/Night modes, two-finger & edge sliding",
      "Signal Quality": "12-crystal transducer (CF8R), shielding cover, 24-bit ADC chip",
      "Wireless Probes": "IP68 waterproof (underwater labor), ≥10 min power-off memory for delivery room transfer",
      "CTG & Maternal": "7 CTG scoring criteria + Maternal ECG, SpO2, NIBP, RESP, TEMP"
    },
    "modelSpecs": [
      {
        "model": "CF8 / CF8R",
        "specifications": {
          "Display": "60° adjustable screen, Day/Night modes, two-finger & edge sliding",
          "Signal Quality": "12-crystal transducer (CF8R), shielding cover, 24-bit ADC chip",
          "Wireless Probes": "IP68 waterproof (underwater labor), ≥10 min power-off memory for delivery room transfer",
          "CTG & Maternal": "7 CTG scoring criteria + Maternal ECG, SpO2, NIBP, RESP, TEMP"
        }
      },
      {
        "model": "CF5 / CF5R",
        "specifications": {
          "Display": "60° adjustable screen, Day/Night modes, Maternal+Fetal / Fetal / Maternal screens",
          "Wireless Probes": "US1, US2, US3, TOCO with IP68 waterproof rating & ≥10 min power-off storage",
          "CTG Scoring": "KREBS, Fischer, Modified Fischer, NST, NST Report, NST 3-level, Oxford",
          "Maternal": "ECG, SpO2, NIBP, RESP, TEMP; 24h/record storage; HL7/DICOM to eCenter-OB"
        }
      }
    ]
  },
  {
    "id": "h300",
    "slug": "h300-h301",
    "name": "H300 / H301 Electrocardiograph",
    "department": "monitoring-diagnostics",
    "category": "Patient Monitor",
    "series": "H Series",
    "tagline": "5-inch LCD electrocardiograph with 9-hour battery, 2,000-case storage & FTP/HL7/DICOM.",
    "image": "/images/models/h300.webp",
    "keyMetrics": [
      {
        "label": "Display",
        "value": "5\" LCD"
      },
      {
        "label": "Battery",
        "value": "9 Hours"
      },
      {
        "label": "Storage",
        "value": "2,000 Cases"
      },
      {
        "label": "Protocol",
        "value": "HL7/DICOM"
      }
    ],
    "specifications": {
      "Display": "5-inch LCD non-touch screen, 3×4 and 6×2 horizontal display format",
      "Battery & Storage": "9-hour battery life, 2,000 patient case storage (JPG format)",
      "Connectivity": "FTP / HL7 / DICOM direct connection to HIS, EMR, PACS without PC workstation"
    }
  },
  {
    "id": "h1200",
    "slug": "h1200",
    "name": "H1200 Electrocardiograph",
    "department": "monitoring-diagnostics",
    "category": "Patient Monitor",
    "series": "H Series",
    "tagline": "8-inch LCD touchscreen ECG with alphanumeric keyboard, 10,000 cases & HL7/DICOM.",
    "image": "/images/models/h1200.webp",
    "keyMetrics": [
      {
        "label": "Display",
        "value": "8\" Touch"
      },
      {
        "label": "Storage",
        "value": "10,000 Cases"
      },
      {
        "label": "Format",
        "value": "12×1 / 6×2"
      },
      {
        "label": "Protocol",
        "value": "HL7/DICOM"
      }
    ],
    "specifications": {
      "Display": "8-inch LCD touchscreen, 12×1 and 6×2 horizontal display + alphanumeric keyboard",
      "Storage & Connectivity": "10,000 patient case storage (JPG), FTP / HL7 / DICOM to HIS, EMR, PACS"
    }
  },
  {
    "id": "s8",
    "slug": "s8",
    "name": "S8 Defibrillator Monitor",
    "department": "monitoring-diagnostics",
    "category": "Defibrillator",
    "series": "S Series",
    "tagline": "Flagship hospital defibrillator with >420 discharges, 20–250 Ω impedance range & 12-lead ECG.",
    "image": "/images/models/s8.webp",
    "keyMetrics": [
      {
        "label": "Max Energy",
        "value": "360J (25x)"
      },
      {
        "label": "Impedance",
        "value": "20–250 Ω"
      },
      {
        "label": "Discharges",
        "value": "> 420x"
      },
      {
        "label": "Printer",
        "value": "80 mm"
      }
    ],
    "features": [
      {
        "title": "25 Energy Selections up to 360J",
        "detail": "Covers 20–250 Ω patient impedance with automatic BTE compensation."
      },
      {
        "title": "420+ Max Discharges & Self-Test",
        "detail": "High-capacity lithium battery with manual, automatic, and power-on self-tests."
      },
      {
        "title": "WiFi / Wired HL7 Integration",
        "detail": "Connects to STAR8800 Central Monitoring System and hospital HIS."
      }
    ],
    "specifications": {
      "Modes": "Manual Defibrillation, Pacing, AED, Monitor",
      "Waveform & Energy": "BTE waveform, 25 energy types up to 360J, 20–250 Ω impedance range",
      "Battery": "> 420 maximum discharges",
      "Printer & Recording": "80 mm thermal printer; 240 min AED voice recording (60 min/patient)",
      "Monitoring": "5-lead ECG standard (1-button 12-lead ECG interface); optional SpO2, TEMP, EtCO2, IBP",
      "Connectivity": "WiFi / Wired to STAR8800 CMS & HIS via HL7, IP44"
    },
    "certifications": [
      "CE Certified"
    ],
    "featured": true
  },
  {
    "id": "s5",
    "slug": "s5",
    "name": "S5 Defibrillator Monitor",
    "department": "monitoring-diagnostics",
    "category": "Defibrillator",
    "series": "S Series",
    "tagline": "Fast-rescue 360J BTE defibrillator monitor built for pre-hospital ambulance & ICU crash carts.",
    "image": "/images/models/s5.webp",
    "featured": true,
    "keyMetrics": [
      {
        "label": "Max Energy",
        "value": "360J BTE"
      },
      {
        "label": "200J Charge",
        "value": "3 sec"
      },
      {
        "label": "Weight",
        "value": "5.6 kg"
      },
      {
        "label": "Discharges",
        "value": "210x Max"
      }
    ],
    "features": [
      {
        "title": "Up to 360J BTE Energy",
        "detail": "Higher energy selection improves defibrillation success in high-impedance patients."
      },
      {
        "title": "EN 1789 & IP44 Ruggedness",
        "detail": "Tested for ambulance transport and harsh pre-hospital emergency environments."
      },
      {
        "title": "3-Second 200J Charge",
        "detail": "Rapid 1-2-3 Energy Selection, Charge, and Shock workflow."
      }
    ],
    "specifications": {
      "Modes": "4-in-1: Manual Defibrillation, Pacing, AED, Monitor",
      "Waveform & Energy": "BTE waveform with automatic impedance compensation, up to 360J",
      "Weight": "5.6 kg",
      "Battery": "Two battery options, up to 210 maximum discharges",
      "Ingress Protection": "IP44, EN 1789 certified",
      "Monitoring": "5-lead ECG standard; optional SpO2, NIBP, PR, EtCO2"
    },
    "certifications": [
      "CE Certified",
      "EN 1789"
    ]
  },
  {
    "id": "s1",
    "slug": "s1",
    "name": "S1 / S2 Defibrillator Monitor",
    "department": "monitoring-diagnostics",
    "category": "Defibrillator",
    "series": "S Series",
    "tagline": "4-in-1 biphasic defibrillator monitor with 3s 200J charge & up to 360J BTE energy.",
    "image": "/images/models/s1.webp",
    "keyMetrics": [
      {
        "label": "Max Energy",
        "value": "360J BTE"
      },
      {
        "label": "200J Charge",
        "value": "3 sec"
      },
      {
        "label": "Modes",
        "value": "4-in-1"
      },
      {
        "label": "Steps",
        "value": "1-2-3"
      }
    ],
    "specifications": {
      "Modes": "Manual Defibrillation, Pacing, AED, and 3/5-lead ECG Monitor",
      "Waveform & Energy": "Advanced BTE waveform with automatic impedance compensation up to 360J"
    }
  },
  {
    "id": "l9",
    "slug": "l9",
    "name": "L9 Exquisite LED Surgical Light",
    "department": "ot",
    "category": "Surgical Light",
    "series": "L Series",
    "tagline": "Third-gen 12-arrow diamond LED surgical light with DIN-1946 laminar flow & elliptical cardiac spot.",
    "image": "/images/models/l9.webp",
    "keyMetrics": [
      {
        "label": "Laminar",
        "value": "DIN-1946"
      },
      {
        "label": "Dimming",
        "value": "DC Flicker-Free"
      },
      {
        "label": "Focus",
        "value": "Auto Focus"
      },
      {
        "label": "Spot",
        "value": "Elliptical"
      }
    ],
    "specifications": {
      "Optics": "12-arrow diamond lamp head, elliptical spot for cardiac surgery, adaptive auto-focus",
      "Eye Protection": "DC dimming technology, eyes-protection mode, multi-color endo mode",
      "OR Compliance": "Seamless laminar-flow compatible design, passed DIN-1946 test"
    }
  },
  {
    "id": "l5",
    "slug": "l5",
    "name": "L5 Surgical Light",
    "department": "ot",
    "category": "Surgical Light",
    "series": "L Series",
    "tagline": "160,000 lux DC-dimmed surgical light with 1,300 mm depth, Ra 98 CRI & 25 cm adaptive lighting.",
    "image": "/images/models/l5.webp",
    "keyMetrics": [
      {
        "label": "Illuminance",
        "value": "160,000 lux"
      },
      {
        "label": "CRI",
        "value": "Ra 98"
      },
      {
        "label": "Depth",
        "value": "1,300 mm"
      },
      {
        "label": "Lifespan",
        "value": "70,000 hrs"
      }
    ],
    "specifications": {
      "Illumination": "160,000 lux / 120,000 lux central illuminance, 1,300 mm max depth",
      "Smart Optics": "25 cm adaptive height compensation, Smart Intensity spot adjustment, Ra up to 98",
      "Dimming & Lifespan": "DC flicker-free dimming (wave-free surgical recording), 70,000-hour LED lifespan"
    }
  },
  {
    "id": "l3",
    "slug": "l3",
    "name": "L3 Surgical Light",
    "department": "ot",
    "category": "Surgical Light",
    "series": "L Series",
    "tagline": "Transparent 3-petal shadowless LED light with Ra 98 CRI, 360° rotation & green/white endo modes.",
    "image": "/images/models/l3.webp",
    "keyMetrics": [
      {
        "label": "CRI",
        "value": "Ra 98"
      },
      {
        "label": "Rotation",
        "value": "360°"
      },
      {
        "label": "Levels",
        "value": "10 Steps"
      },
      {
        "label": "Lifespan",
        "value": "70,000 hrs"
      }
    ],
    "specifications": {
      "Design": "Transparent 3-petal compact shadowless head, unrestricted 360° rotation",
      "Optics": "CRI Ra up to 98, DC flicker-free dimming, 10 illumination levels",
      "Endoscopy & Life": "White light & green light endoscopy modes, 70,000-hour LED lifespan"
    }
  },
  {
    "id": "we1-we2",
    "slug": "we1-we2",
    "name": "WE1 / WE2 Electric Operating Table",
    "department": "ot",
    "category": "Operating Table",
    "series": "WE1 / WE2",
    "tagline": "Modular electro-mechanical OT table with longitudinal sliding for full C-arm imaging access.",
    "image": "/images/models/we1.webp",
    "keyMetrics": [
      {
        "label": "Drive",
        "value": "Electric"
      },
      {
        "label": "Kidney Bridge",
        "value": "0–130 mm"
      },
      {
        "label": "C-Arm",
        "value": "Full Slide"
      },
      {
        "label": "Brakes",
        "value": "Mech/Elec"
      }
    ],
    "specifications": {
      "Modular Design": "Longitudinal sliding & exchangeable head/leg plates with quick-plug connection",
      "Kidney Bridge": "0 mm to 130 mm elevation",
      "Tabletop": "Melamine resin X-ray translucent tabletop (optional carbon fiber)",
      "Base & Control": "Ultra-thin base with emergency stop, override column panel + hand remote"
    },
    "certifications": [
      "CE"
    ],
    "modelSpecs": [
      {
        "model": "WE1",
        "specifications": {
          "Modular Design": "Longitudinal sliding & exchangeable head/leg plates with quick-plug connection",
          "Kidney Bridge": "0 mm to 130 mm elevation",
          "Tabletop": "Melamine resin X-ray translucent tabletop (optional carbon fiber)",
          "Base & Control": "Ultra-thin base with emergency stop, override column panel + hand remote"
        }
      },
      {
        "model": "WE2",
        "specifications": {
          "Positioning": "Lifting, longitudinal shift, Trendelenburg/Reverse, lateral tilt, 1-button buckling",
          "Double Control": "Override control panel + hand remote on standby (optional wall & wireless remote)",
          "Tabletop": "Moisture-proof, mildew-proof melamine resin X-ray top (optional carbon fiber)"
        }
      }
    ]
  },
  {
    "id": "wh1-wh2",
    "slug": "wh1-wh2",
    "name": "WH1 / WH2 Electro-Hydraulic Operating Table",
    "department": "ot",
    "category": "Operating Table",
    "series": "WH Series",
    "tagline": "Modular electro-hydraulic OT table with <500 mm ultra-low height (WH2) for seated neurosurgery.",
    "image": "/images/models/wh1-wh2.webp",
    "keyMetrics": [
      {
        "label": "Min Height",
        "value": "< 500 mm"
      },
      {
        "label": "Kidney Bridge",
        "value": "0–130 mm"
      },
      {
        "label": "C-Arm",
        "value": "Full Slide"
      },
      {
        "label": "Brakes",
        "value": "Mech/Elec"
      }
    ],
    "specifications": {
      "Ultra-Low Position (WH2)": "Lowers bed height below 500 mm for seated ophthalmology and neurosurgery",
      "Modular Features": "Sliding exchangeable head/leg plates for full C-arm access, 0–130 mm kidney bridge, mechanic or electric brake"
    }
  },
  {
    "id": "w5-w3",
    "slug": "w5-w3",
    "name": "W5 / W3 Operating Table",
    "department": "ot",
    "category": "Operating Table",
    "series": "W5 / W3",
    "tagline": "Electro-hydraulic OT table with articulated upper back plate, 250 kg load & 1,250 kg static test.",
    "image": "/images/models/w5.webp",
    "featured": true,
    "keyMetrics": [
      {
        "label": "Bearing Load",
        "value": "250 kg"
      },
      {
        "label": "Static Test",
        "value": "1,250 kg"
      },
      {
        "label": "Lateral Slide",
        "value": "320 mm"
      },
      {
        "label": "Battery",
        "value": "24V 15Ah"
      }
    ],
    "specifications": {
      "Dimensions": "2155 ± 50 mm (L) × 540 ± 50 mm (W), Height 680–980 ± 50 mm, 0–300 mm lift",
      "Load & Power": "250 kg bearing load (1,250 kg static / 550 kg dynamic tested), 280 kg weight, 24V 15Ah battery",
      "Articulation": "Trendelenburg 30°, Tilt 20°, Head +60°/-90°, Upper Back +75°/-45°, Back +80°/-45°, Leg +35°/-90°",
      "Safety & Comfort": "Grade 304 stainless steel, 60 mm antistatic memory mattress, 60s auto-lock, 200 N brake"
    },
    "modelSpecs": [
      {
        "model": "W5",
        "specifications": {
          "Dimensions": "2155 ± 50 mm (L) × 540 ± 50 mm (W), Height 680–980 ± 50 mm, 0–300 mm lift",
          "Load & Power": "250 kg bearing load (1,250 kg static / 550 kg dynamic tested), 280 kg weight, 24V 15Ah battery",
          "Articulation": "Trendelenburg 30°, Tilt 20°, Head +60°/-90°, Upper Back +75°/-45°, Back +80°/-45°, Leg +35°/-90°",
          "Safety & Comfort": "Grade 304 stainless steel, 60 mm antistatic memory mattress, 60s auto-lock, 200 N brake"
        }
      },
      {
        "model": "W3",
        "specifications": {
          "Dimensions": "2155 ± 50 mm (L) × 540 ± 50 mm (W), Height 680–980 ± 50 mm",
          "Load & Power": "250 kg bearing load (1,250 kg static tested), 24V 15Ah rechargeable battery",
          "Articulation": "Trendelenburg 30°, Tilt 20°, Head +60°/-90°, Back +80°/-45°, Leg +35°/-90° (0–90° out)",
          "Safety & Comfort": "60 kg leg-plate overload alarm, 60 mm antistatic memory mattress, dual failsafe controllers"
        }
      }
    ]
  },
  {
    "id": "g-series-aed",
    "slug": "g-series-aed",
    "name": "G Series Automated External Defibrillator (AED)",
    "department": "monitoring-diagnostics",
    "category": "AED",
    "series": "G Series",
    "tagline": "Semi & fully automatic AED with instant lid-open power-on, voice/animation guide & IP55.",
    "image": "/images/models/g-series-aed.webp",
    "keyMetrics": [
      {
        "label": "Protection",
        "value": "IP55"
      },
      {
        "label": "Drop Test",
        "value": "1.5 m"
      },
      {
        "label": "Languages",
        "value": "Up to 3"
      },
      {
        "label": "Standard",
        "value": "EN 1789"
      }
    ],
    "specifications": {
      "Operation": "Open lid to power on, vivid animation + voice guidance, 1-button adult/child switch, 1-button 3-language switch",
      "Durability": "IP55 ingress protection, 1.5 m anti-drop, EN 1789 certified, high/low temperature resistant"
    },
    "certifications": [
      "EN 1789"
    ]
  },
  {
    "id": "bq80-bq20",
    "slug": "bq80-bq20",
    "name": "BQ80 / BQ20 Infant Radiant Warmer",
    "department": "nicu",
    "category": "Warmer",
    "series": "BQ80 / BQ20",
    "tagline": "4-in-1 Neonatal ResusCare Platform: Heating, T-Piece Resuscitation, Monitoring & Phototherapy.",
    "image": "/images/models/bq80.webp",
    "featured": true,
    "keyMetrics": [
      {
        "label": "Platform",
        "value": "4-in-1"
      },
      {
        "label": "Phototherapy",
        "value": "45 µW/cm²/nm"
      },
      {
        "label": "Bed Tilt",
        "value": "0–12°"
      },
      {
        "label": "Screen",
        "value": "10.4\" Touch"
      }
    ],
    "features": [
      {
        "title": "Elstein Far Infrared Heating",
        "detail": "Double ceramic heating tubes with double thermistor sensors and 0–180° rotary lamp for uninterrupted warmth during X-rays."
      },
      {
        "title": "T-Piece Resuscitation",
        "detail": "Consistent with TABC standards: PIP/PEEP control, ±3% air-O2 mixer, suction, and APGAR score timer."
      },
      {
        "title": "MIX-Light Jaundice Therapy",
        "detail": "CREE LED (430–490 nm) up to 45 µW/cm²/nm (>50,000 hrs) with hands-free wave-to-silence alarm."
      }
    ],
    "specifications": {
      "Platform": "4-in-1: Heating, Resuscitation, Monitoring, Phototherapy",
      "Heating": "Elstein far infrared ceramic double tube, rotary lamp (0–45° vert, 0–180° horiz)",
      "Resuscitation": "T-Piece (TABC), PIP/PEEP, air-O2 mixer (±3%), APGAR timer",
      "Monitoring": "ExNeo ECG, Adap-DSP NIBP, Masimo SET SpO2, apnea self-rescue",
      "Phototherapy": "CREE LED 430–490 nm, up to 45 µW/cm²/nm, >50,000 hrs",
      "Ergonomics": "10.4\" auto-brightness touch, hands-free alarm silence, 0–12° electric tilt, X-ray cassette, electronic scale"
    },
    "certifications": [
      "CE Certified"
    ],
    "modelSpecs": [
      {
        "model": "BQ80",
        "specifications": {
          "Platform": "4-in-1: Heating, Resuscitation, Monitoring, Phototherapy",
          "Heating": "Elstein far infrared ceramic double tube, rotary lamp (0–45° vert, 0–180° horiz)",
          "Resuscitation": "T-Piece (TABC), PIP/PEEP, air-O2 mixer (±3%), APGAR timer",
          "Monitoring": "ExNeo ECG, Adap-DSP NIBP, Masimo SET SpO2, apnea self-rescue",
          "Phototherapy": "CREE LED 430–490 nm, up to 45 µW/cm²/nm, >50,000 hrs",
          "Ergonomics": "10.4\" auto-brightness touch, hands-free alarm silence, 0–12° electric tilt, X-ray cassette, electronic scale"
        }
      },
      {
        "model": "BQ20",
        "specifications": {
          "Heating": "ThermalCube™ heater with Comen-patented HeatCast™ uniform heat distribution; prewarm within 4 minutes",
          "Safety": "Anti-scald protection, SafeShield™ dual-structure protection, <45 dBm low noise"
        }
      }
    ]
  },
  {
    "id": "incubator-series",
    "slug": "incubator-series",
    "name": "Neonatal Incubator Series (B3 / B5 / B8 / B10 / BT800)",
    "department": "nicu",
    "category": "Incubator",
    "series": "B3 / B5 / B8 / B10 / BT800",
    "tagline": "Integrated incubator + 12.1\" specialized neonatal monitor with 4 independent CPUs & ±2% O2.",
    "image": "/images/models/b8.webp",
    "featured": true,
    "keyMetrics": [
      {
        "label": "Monitor",
        "value": "12.1\" Int."
      },
      {
        "label": "Safety",
        "value": "4 CPUs"
      },
      {
        "label": "O2 Precision",
        "value": "±2%"
      },
      {
        "label": "Humidity",
        "value": "> 95%"
      }
    ],
    "features": [
      {
        "title": "Integrated Monitor + Incubator",
        "detail": "Combines ExNeo® ECG, Adap-DSP® NIBP, Masimo SET® SpO2, and apnea self-rescue in one transportable unit."
      },
      {
        "title": "4 Independent CPU Systems",
        "detail": "Dedicated CPUs for UI, alarms, temp/humidity collection, and thermoregulation."
      }
    ],
    "specifications": {
      "Thermal Control": "7-channel temp collection, ≤35 min heating, ≤0.5°C fluctuation, 3 independent over-temp protections",
      "Humidity": ">95% effective humidity, titanium alloy evaporation, PEEK thermal isolation",
      "Oxygen": "Servo O2 supply with patented two-point calibration (21%/100%, ±2% precision)",
      "Monitoring": "12.1-inch touch, ExNeo®, Adap-DSP®, Masimo SpO2, 50 mm thermal recorder"
    },
    "certifications": [
      "CE Certified"
    ],
    "modelSpecs": [
      {
        "model": "B8 / B6",
        "specifications": {
          "Thermal Control": "7-channel temp collection, ≤35 min heating, ≤0.5°C fluctuation, 3 independent over-temp protections",
          "Humidity": ">95% effective humidity, titanium alloy evaporation, PEEK thermal isolation",
          "Oxygen": "Servo O2 supply with patented two-point calibration (21%/100%, ±2% precision)",
          "Monitoring": "12.1-inch touch, ExNeo®, Adap-DSP®, Masimo SpO2, 50 mm thermal recorder"
        }
      },
      {
        "model": "B5",
        "specifications": {
          "Thermal Control": "7 sensors, Cascade PID, ±0.1°C monitoring accuracy, ≤0.5°C horizontal uniformity, prewarm ≤25 min",
          "Humidity": "Up to 95% (±5%), transparent detachable water tank",
          "Oxygen": "Servo-controlled O2 with Masimo SET / Nellcor SpO2 options",
          "Ergonomics": "8-inch eye-level touch, electric bed tilt & electro-lifting, 3-step disassembly, X-ray tray, electronic scale"
        }
      },
      {
        "model": "B3",
        "specifications": {
          "Thermal Control": "7 temperature sensors, triple over-temp protection, internal air curtain",
          "Humidity": "Up to 95% (±5% accuracy), transparent detachable water tank",
          "Oxygen": "Closed-loop servo-control oxygen system",
          "Ergonomics": "8-inch angle-adjustable LED touch, electric tilting bed, damper doors, X-ray tray, electronic scale"
        }
      },
      {
        "model": "B10",
        "specifications": {
          "Care Modes": "Prewarm, Air/Infant, Koala Mode™, Cooling, Phased Warm, Weaning, Dark, Visiting",
          "Thermal & Humidity": "Ceramic heating tubes, Alanod reflector, Air Curtain, PID dual body temp sensors, ≤25 min humidifying, Demist mode"
        }
      },
      {
        "model": "BT800",
        "specifications": {
          "Performance": "Air & skin servo temp control, servo humidity + auto-clean, ≤20 min warm-up, >7h continuous working",
          "1-Stop Rescue": "Integrates Suction, PPV, CPAP, and Invasive ventilation (BQ70 + V1) with SpO2, PR, PI monitoring"
        }
      }
    ]
  }
];

export function getProductBySlug(slug: string): ProductItem | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getProductsByDepartment(departmentId: DepartmentId): ProductItem[] {
  return PRODUCTS.filter((p) => p.department === departmentId);
}
