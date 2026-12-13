# Phase 5: GSAP, ScrollTrigger & Lenis Animation Storyboard

**Core Principles:**
- Animate **only GPU-composited properties** (`transform`, `opacity`, `clip-path`, `stroke-dashoffset`) for 60fps performance.
- Synchronize **Lenis** smooth scrolling with **GSAP ScrollTrigger** via `lenis.on('scroll', ScrollTrigger.update)` and `gsap.ticker`.
- Wrap all animations in `gsap.context()` inside `useEffect` for clean React 19 / Next.js route-change cleanup.
- Respect `window.matchMedia('(prefers-reduced-motion: reduce)')` — disable scrub/pinning and show final states immediately when reduced motion is preferred.

---

## Scene-by-Scene Storyboard

### Scene 1: Global Smooth Scroll & Progress HUD (`SmoothScrollProvider`)
- **Trigger:** Page load & continuous scroll.
- **Behavior:** Lenis (`lerp: 0.08`, `smoothWheel: true`) drives scroll inertia; a 2px top progress bar (`scaleX` from `0` to `1`) tracks document scroll progress in `#00D4FF`.

### Scene 2: Hero Entrance & Live Telemetry Waveform (`HeroSection`)
- **Timing:** `0.0s – 1.1s` on mount (`gsap.timeline()`).
- **Sequence:**
  1. Eyebrow & `H1` lines reveal upward (`y: 36 → 0`, `opacity: 0 → 1`, `stagger: 0.08`, `ease: 'power3.out'`).
  2. Dual CTAs and 4-metric KPI bar fade in (`y: 20 → 0`, `stagger: 0.06`, `-=0.4`).
  3. SVG ECG / Ventilator pressure-volume waveform path draws continuously (`stroke-dashoffset` loop) at 60fps.

### Scene 3: 4-Department Clinical Tour (`DepartmentShowcase`)
- **Trigger:** `ScrollTrigger` on `#departments-showcase` (`start: 'top 75%'`).
- **Desktop Behavior:** Left column displays the 4 department indicators (`01`–`04`); as each right-column department card enters the center viewport (`start: 'top 55%', end: 'bottom 45%'`), its corresponding left index highlights and scales subtly, while cards enter with `y: 40 → 0, opacity: 0 → 1`.
- **Mobile Behavior:** Clean vertical stagger without horizontal pinning to preserve thumb scroll ergonomics.

### Scene 4: Flagship Equipment Bento Grid (`FeaturedEquipment`)
- **Trigger:** `ScrollTrigger` batch (`ScrollTrigger.batch('.equipment-card', { start: 'top 85%' })`).
- **Animation:** Staggered reveal (`y: 32 → 0, opacity: 0 → 1, stagger: 0.08, duration: 0.65, ease: 'power2.out'`).
- **Micro-interaction:** Hovering a card subtly lifts it (`-translate-y-1`) and illuminates its top telemetry border in `#00D4FF`.

### Scene 5: Hospital Ecosystem Data Flow (`EcosystemSection`)
- **Trigger:** `ScrollTrigger` (`start: 'top 70%'`).
- **Animation:** Connectivity nodes (Bedside → Gateway → Central Station → HIS/EMR) stagger in, followed by animated dashed SVG data-pulse lines (`stroke-dashoffset` continuous flow) symbolizing real-time HL7 telemetry.

### Scene 6: Catalog & Product Detail Transitions
- **Filter Transitions:** Smooth opacity/scale entrance when switching departments or categories.
- **Spec Matrix Reveal:** Specification rows stagger in (`y: 16 → 0, opacity: 0 → 1, stagger: 0.03`) on scroll.
- **Quote Drawer:** Smooth slide-over panel (`x: 100% → 0`) with backdrop fade.
