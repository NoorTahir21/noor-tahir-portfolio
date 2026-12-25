# PHASE 5: ANIMATION & INTERACTION IMPLEMENTATION REPORT

**Reference URL:** `https://noor-tahir.framer.website/`  
**Completion Date:** December 25, 2026

---

## 1. Animation Inventory & Implementation Details

All animations are initialized inside `src/js/animations.js` using `gsap.context()` and `gsap.matchMedia()`, with `ScrollTrigger` registered cleanly and full `prefers-reduced-motion: reduce` support.

| Element / Section | Trigger | Animation Type | Motion / Properties | Duration & Easing | Responsive Behavior |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero Particles** (`#hero-particles [data-particle]`) | Page load (`yoyo` loop) | Ambient drift | `x`, `y`, `opacity` gentle oscillation | `4.5s–6.9s`, `sine.inOut`, `repeat: -1`, `yoyo: true` | Active on all viewports; disabled under `prefers-reduced-motion` |
| **Signal Pulses** (`.signal-pulse` in Hero `DEV`, Service 2 `API`, Footer `DEV`) | Page load (loop) | Horizontal pulse sweep | `x: 0` → `containerWidth + 40px` (`repeatRefresh: true`) | `2.2s`, `none`, `repeat: -1`, staggered `0.55s` | Active on all viewports; hidden/disabled under `prefers-reduced-motion` |
| **Platform Marquee** (`#platform-marquee-track` in `02 / MY_EXPERTISE`) | Page load (loop) | Infinite horizontal marquee | `xPercent: 0` → `-50` across duplicated track | `18s`, `none`, `repeat: -1` | **Desktop/Laptop only (`>= 810px`)**; hidden and skipped on `<= 809px` |
| **IDE Code Editor** (`#ide-code-track` in `03 / MY_SERVICES` Row 1) | Page load (loop) | Infinite vertical code scroll | `yPercent: 0` → `-50` across duplicated `<pre>` blocks | `12s`, `none`, `repeat: -1` | Active on all viewports; disabled under `prefers-reduced-motion` |
| **Radar Sweep** (`#radar-sweep` in `03 / MY_SERVICES` Row 3) | Page load (loop) | Continuous rotation | `rotation: 360`, `svgOrigin: "60 60"` | `4s`, `none`, `repeat: -1` | Active on all viewports; static under `prefers-reduced-motion` |
| **Optimization Pills** (`#optimization-marquee-track` in `03 / MY_SERVICES` Row 3) | Page load (loop) | Infinite vertical marquee | `yPercent: 0` → `-50` across duplicated 5-pill list | `14s`, `none`, `repeat: -1` | Active on all viewports; disabled under `prefers-reduced-motion` |
| **Scroll-Triggered Reveals** | — | None (faithful to original) | All sections render at `opacity: 1` immediately | — | `ScrollTrigger` registered for clean lifecycle & resize handling |

---

## 2. Hover & Interactive States

- **Navigation Links (`01/HOME` – `04/CONTACT`):** CSS `transition-colors duration-200` from `#f5f5f5` to `#c8ff00` on hover.
- **`INIT_CONV` Pill Buttons (Header, Hero, Footer):** CSS `transition-colors duration-200` from solid `#c8ff00` fill (`#0a0a0a` text) to transparent fill with `1px dashed #c8ff00` border and `#c8ff00` text.
- **Project Cards (`04 / MY WORK` & `/projects`):** `group` hover transitions project titles (`#f5f5f5` → `#c8ff00`) and `OPEN` pills (`border-accent text-accent`).
- **Mobile Navigation (`<= 809px`):** Hamburger button opens fullscreen dark overlay; `✕` button and `Escape` key close the overlay and restore focus.
- **Keyboard Accessibility:** `a`, `button`, `input`, and `textarea` include `focus-visible` `2px solid #c8ff00` outlines (`src/css/style.css`).

---

## 3. Verification Summary

- Verified in Chrome at `1440px`, `1280px`, `768px`, `390px`, and `375px` with zero horizontal overflow.
- Verified `prefers-reduced-motion: reduce`: all continuous GSAP loops are skipped and all content remains visible (`opacity: 1`).
- Fixed minor GSAP console warning (`invalidateOnRefresh` → `repeatRefresh: true` on `.signal-pulse` tween).
