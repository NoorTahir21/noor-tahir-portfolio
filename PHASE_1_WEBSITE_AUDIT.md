# PHASE 1: COMPLETE WEBSITE AUDIT — NOOR TAHIR PORTFOLIO

**Reference URL:** `https://noor-tahir.framer.website/`  
**Audit Date:** December 25, 2026  
**Scope:** Complete visual, structural, typographic, motion, interactive, responsive, and asset audit of the live Framer portfolio website (homepage and linked subpages) prior to custom-coded recreation.

> [!NOTE]
> **Verification Standard:** All measurements, colors, font tokens, URLs, and behaviors below were directly observed in the live Chrome browser session. Where exact internal CSS values on unexposed Framer wrapper `<div>` elements could not be queried directly via the inspection toolset, they are explicitly marked as **visual estimates** or **unknown** rather than guessed.

---

## 1. Website Overview

The reference website is a **dark-mode, terminal/developer-themed portfolio** for **Noor Tahir**, a WordPress & Shopify developer based in Lahore, Pakistan. Built in **Framer**, it functions as a multi-page Single Page Application (SPA) with a persistent fixed top navigation bar and shared footer.

### Site Architecture (Observed Routes)
| Route | Page Title | Purpose |
| :--- | :--- | :--- |
| `/` | Home (Portfolio) | Primary landing page featuring Hero, Expertise, Services, Selected Work, Testimonial, Experience, and Contact CTA Footer |
| `/projects` | `Projects — Noor Tahir Portfolio` | Full projects index (`TOTAL_ENTRIES: 06`, displaying 5 project cards) |
| `/about` | `About — Noor Tahir Portfolio` | Detailed bio, location/availability, tech stack overview, design philosophy, and CV/LinkedIn link |
| `/contact` | `Contact- Noor Tahir Portfolio` | Direct contact details, social links, and an interactive contact form (`/ INIT_MESSAGE`) |
| `/projects/<slug>` | Project Detail Pages | Case-study pages (verified on `/projects/grayers-graphics`; linked for `calmerceuticals`, `curamind`, `dakdekkers`, `package-free`) |

### Core Design Aesthetic
- **Theme:** Neo-brutalist developer / cyber-terminal aesthetic ("DEVFOLIO").
- **Visual Signatures:** High-contrast `#0a0a0a` dark canvas with subtle dot-grid background texture, drifting particle stars, neon lime-green (`#c8ff00`) accents, `1px solid #242424` hairline borders, uppercase geometric display headings (`Space Grotesk`), and technical monospace labels/indices (`JetBrains Mono`).

---

## 2. Complete Section Breakdown

Below is the top-to-bottom breakdown of the primary homepage (`/`), followed by summaries of the secondary routes.

### 2.1 Fixed Top Navigation (`<nav>`)
- **Position:** Fixed to top of viewport, full-width, `1px solid #242424` bottom border.
- **Left:** Brand wordmark link `NOORTAHIR_` (styled in `#c8ff00`).
- **Center (Desktop/Laptop):** 4 numbered uppercase monospace links:
  - `01/HOME` (active state in `#c8ff00`)
  - `02/PROJECTS` (`#f5f5f5`)
  - `03/ABOUT` (`#f5f5f5`)
  - `04/CONTACT` (`#f5f5f5`)
- **Right (Desktop/Laptop):** Pill CTA button `INIT_CONV` (`#c8ff00` fill, dark text).
- **Tablet/Mobile (`<= 809px`):** Center links and `INIT_CONV` button collapse into a 3-line **hamburger menu** icon on the right.

### 2.2 Hero Section
- **Background:** Deep dark (`#0a0a0a` / `#000000`) with a subtle repeating dot-grid pattern and faint drifting white particle stars.
- **Top Left:**
  - Eyebrow: `DEVFOLIO — 2024`
  - Main Display Headline (`<h1>`, two lines):
    - Line 1: `HEY, I’M` (`#f5f5f5`)
    - Line 2: `NOOR TAHIR_` (`#c8ff00`)
- **Top Right:**
  - Square portrait photo (`289px × 289px` on 1440px desktop) of Noor Tahir against a teal backdrop.
  - Below portrait: `DEV` square badge centered between 3 horizontal dotted/solid signal lines with animated `#c8ff00` pulses.
- **Bottom Row:**
  - Left (`max-width: 480px`): Bio paragraph — *"A WordPress developer currently based in Lahore with 3.5+ years of experience building fast, scalable, and conversion-focused websites for businesses and brands."*
  - Right: `AVAILABLE TO WORK` dark status badge + `INIT_CONV` pill CTA button.

### 2.3 `02 / MY_EXPERTISE`
- **Section Header:** `02 /` (small monospace) + `MY_EXPERTISE` (`<h2>`) + full-width `1px` horizontal divider (`#242424`).
- **3 Stat Cards (3-column grid on desktop, 1-column stack on mobile):**
  1. `3+` — `YEARS OF EXPERIENCE`
  2. `25+` — `MAJOR PROJECTS`
  3. `100+` — `SATISFIED CLIENTS`
- **Platform Marquee (Desktop/Tablet only; hidden on mobile):**
  - Continuous horizontal scrolling ticker with dot separators:
    `WEBFLOW` · `FRAMER` · `SHOPIFY` · `WORDPRESS` · `WIX`
  - Alternating muted (`#242424`) and bright (`#f5f5f5`) uppercase typography.

### 2.4 `03 / MY_SERVICES`
- **Section Header:** `03 /` + `MY_SERVICES` (`<h2>`) + `1px` horizontal divider (`#242424`).
- **3 Alternating 2-Column Service Rows:**
  1. **Row 1 (Text Left, Visual Right):**
     - Index: `0041`
     - `<h3>`: `FULL_STACK_WORDPRESS_DEV`
     - Copy: *"I build full-stack WordPress solutions — from custom themes and database structure to fast, scalable front-end experiences using PHP, WooCommerce, ACF, and Gutenberg."*
     - Status: `• ACTIVE` (`#c8ff00`) `3Y 5MO` (`#949494`)
     - Right Visual: Dark IDE/code-editor window (`<- ->` navigation arrows, `- x` window controls, 3-icon left sidebar) displaying a **continuously scrolling JavaScript code snippet** (`const app = { frontend: "React", backend: "Node.js", database: "PostgreSQL" } ... async function buildProduct() ... return deploy(...)`) with `#c8ff00` syntax highlighting.
  2. **Row 2 (Visual Left, Text Right):**
     - Left Visual: Dark card with `API` badge centered between 3 horizontal animated `#c8ff00` signal lines.
     - Index: `0041`
     - `<h3>`: `REST API DEVELOPMENT`
     - Copy: *"I create custom REST APIs in WordPress for secure, scalable data exchange and seamless integration with front-end applications and third-party services."*
     - Status: `• ACTIVE` `3Y 5MO`
  3. **Row 3 (Text Left, Visual Right):**
     - Index: `0041`
     - `<h3>`: `SITE_OPTIMIZATION`
     - Copy: *"I optimize WordPress sites for speed, performance, and Core Web Vitals through caching, asset optimization, database tuning, and efficient code practices."*
     - Status: `• ACTIVE` `3Y 5MO`
     - Right Visual: Dark card with a rotating/sweeping `#c8ff00` circular radar/pie graphic on the left, paired with a **vertical scrolling marquee** of pill tags on the right: `CORE WEB VITALS`, `IMAGE OPTIMIZATION`, `CACHING SETUP`, `ASSET MINIFICATION`, `DATABASE CLEANUP`.

### 2.5 `04 / MY WORK`
- **Section Header:** `04 /` + `MY WORK` (`<h2>`) + `#c8ff00` horizontal accent divider line.
- **3 Full-Width Stacked Project Cards:**
  1. **GRAYERS GRAPHICS** — Banner image (`SOLUTIONS`), Date `APR 11, 2026`, Title `GRAYERS GRAPHICS` (`#c8ff00`), Slug `grayers-graphics` (`#949494`). Links to `/projects/grayers-graphics`.
  2. **CALMERCEUTICALS** — 3-column product showcase image (Collagen, Pericalm, Facemask), Date `APR 11, 2026`, Title `CALMERCEUTICALS`, Slug `calmerceuticals`. Links to `/projects/calmerceuticals`.
  3. **CURAMIND** — Banner image (*"For life's twists, we offer a straight line to a therapist with a helping hand"*), Date `APR 11, 2026`, Title `CURAMIND`, Slug `curamind`. Links to `/projects/curamind`.

### 2.6 Testimonial Card
- Centered dark card (`920px` quote container width on desktop):
  - Quote (`<h2>`, centered, uppercase): *“DELIVERED A FAST, STABLE WORDPRESS SITE WITH CLEAN CUSTOM FEATURES AND SMOOTH WOOCOMMERCE INTEGRATION. GREAT COMMUNICATION AND STRONG ATTENTION TO PERFORMANCE THROUGHOUT.”*
  - Short `#c8ff00` horizontal accent dash below quote.
  - Attribution: `SARAH CHEN — CTO, NEXUS LABS`

### 2.7 `04 / MY EXPERIENCE`
> [!NOTE]
> The original site repeats the `04 /` section number for both `MY WORK` and `MY EXPERIENCE`.
- **Section Header:** `04 /` + `MY EXPERIENCE` (`<h2>` in `#c8ff00`) + `#c8ff00` horizontal divider line.
- **3 Experience Rows (Left Date Column | Right Role, Company, Description & Tech Pills):**
  1. `2026-PRESENT` | `SENIOR_WORDPRESS_DEV` | `GMS DIGITALS PVT LTD` (`#c8ff00`) | *"Currently leading WordPress projects, creating custom, high-performance websites tailored to client needs."* | Pills: `ACF`, `GUTENBERG`, `REST API`
  2. `2023-2026` | `WORDPRESS_DEV` | `PEBI TECHNOLOGIES PVT LTD` | *"Built and maintained responsive WordPress sites focused on performance and scalability."* | Pills: `THEME DEV`, `PLUGIN DEV`, `WOOCOMMERCE`
  3. `2022 — 2023` | `SHOPIFY_DEV` | `BLINIX SOLUTIONS PVT LTD` | *"Designed, customized, and maintained Shopify storefronts for diverse e-commerce clients."* | Pills: `THEME DEV`, `LIQUID`, `SHOPIFY CLI`

### 2.8 Footer (`<footer>`)
- **Centered CTA Block:**
  - Eyebrow: `08 / GET_IN_TOUCH`
  - Heading (`<h2>`): `GOT A PROJECT?`
  - Subtext: *"Got a project? I help bring ideas to life with clean, scalable, and performance-focused development."*
  - Actions: `INIT_CONV` pill button + `View Source` text link
  - Email text: `noorkhokhar869@gmail.com` (plain `<p>`, non-clickable on homepage)
  - Repeat of square portrait image + `DEV` badge with horizontal signal lines.
- **Giant Display Wordmark (`<h1>`):** `NOORDEV_` (`#c8ff00`, `120px` desktop / `51px` mobile).
- **Bottom Legal/Social Bar:**
  - Left: `NOORTAHIR_` (`#c8ff00`) + `© 2026 ALL RIGHTS RESERVED`
  - Right: `GITHUB` | `LINKEDIN` (`#c8ff00`) | `FACEBOOK`
- **Framer Platform Badge:** Floating white `Made in Framer` pill fixed at bottom-right (not part of custom portfolio content; Framer hosting watermark).

### 2.9 Secondary Subpages Summary
- **`/projects`:** Eyebrow `MY_PROJECTS`, `02 / PROJECTS`, subtitle, metadata bar (`TOTAL_ENTRIES: 06`, `STATUS: OPERATIONAL`), and 5 project cards (`GRAYERS GRAPHICS`, `CALMERCEUTICALS`, `CURAMIND`, `DAKDEKKERS`, `PACKAGE FREE`) each with `OPEN` label.
- **`/about`:** `04 / ABOUT`, `/ ABOUT_ME`, portrait + metadata (`LOCATION: Lahore, Pakistan`, `STATUS: AVAILABLE`), headline `BUILDING SCALABLE WORDPRESS & SHOPIFY EXPERIENCES.`, 2 bio paragraphs, `/ TECH_STACK_OVERVIEW` (2 columns: `WORDPRESS / SHOPIFY` and `ENGINEERING`), `DESIGN_PHILOSOPHY` quote, and `Download_CV →` button.
- **`/contact`:** `04 / CONTACT`, `LET'S BUILD SOMETHING.`, status pills (`AVAILABLE FOR WORK`, `LAHORE,PK`, `RESPONSE_TIME: < 24H`), `/ ELSEWHERE` (`GITHUB →`, `LINKEDIN →`), `/ DIRECT` (`NOORKHOKHAR869@GMAIL.COM` `mailto:`), and `/ INIT_MESSAGE` form (`NAME`, `EMAIL`, `MESSAGE`, `ENCRYPTED · NO SPAM`, `SEND MESSAGE`).
- **`/projects/grayers-graphics`:** Eyebrow `PROJECT_DECRYPT_042`, `<h1>` `GRAYERS GRAPHICS`, full-width hero image, `RENDER_STABLE_V1.0` caption, `01 / OVERVIEW` (`OVERVIEW` + `CHALLENGE` copy), and `03 / NEXT PROJECT` (`calmerceuticals →`).

---

## 3. Visual Design System

### 3.1 Color Palette
| Token / Role | Hex Value | RGB Value | Usage |
| :--- | :--- | :--- | :--- |
| **Primary Accent** | `#c8ff00` | `rgb(200, 255, 0)` | Logo, active nav, H1 second line, `INIT_CONV` CTA, `• ACTIVE` status, `MY WORK` & `MY EXPERIENCE` dividers, radar/code highlights, `NOORDEV_` wordmark |
| **Primary Text** | `#f5f5f5` | `rgb(245, 245, 245)` | H1 first line, H2/H3 headings, nav links, active marquee items, stat numbers |
| **Muted / Body Text** | `#949494` | `rgb(148, 148, 148)` | Body paragraphs, descriptions, project slugs, dates, `3Y 5MO` durations, footer email |
| **Border / Muted Accent** | `#242424` | `rgb(36, 36, 36)` | `1px` nav bottom border, section dividers, card borders, muted marquee items |
| **Page Background** | `#0a0a0a` / `#000000` | `rgb(10, 10, 10)` *(visual)* | Main canvas background with subtle dot-grid overlay |
| **Card Surface** | `~#111111`–`#141414` *(visual estimate)* | — | Stat cards, IDE window, API/Radar cards, Testimonial card, `AVAILABLE TO WORK` pill |

### 3.2 Borders, Radius & Shadows
- **Nav Bottom Border:** `1px solid #242424`.
- **Project Image Container (`.framer-1lssz9k`):** `border-radius: 8px`, `border: 1px solid #242424`, `box-shadow: none`.
- **Primary CTA Pill (`INIT_CONV`):** `border-radius: 100px`, `border: 1px solid #c8ff00` (transitions to `1px dashed #c8ff00` on hover).
- **Cards, Badges & Tech Pills:** Visually observed `8px`–`12px` border-radius on dark cards (`#242424` `1px` border), `100px` pill radius on status/tech badges, and flat elevation (`box-shadow: none`).

---

## 4. Typography Analysis

### 4.1 Font Families Loaded
- **Display & Headings:** `"Space Grotesk", sans-serif`
- **Body Copy:** `"Inter", sans-serif`
- **Technical Labels, Nav, Dates & Code:** `"JetBrains Mono", monospace`
- *(Additional Framer-bundled fonts present in `document.fonts`: `Geist Mono`, `Roboto`, `Roboto Mono`.)*

### 4.2 Type Scale & Styles (Verified Computed Values)

| Element / Role | Font Family | Desktop Size (`1440px`) | Mobile/Tablet Size (`<= 809px`) | Weight | Line Height | Letter Spacing | Transform / Features |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **H1 (Hero & `NOORDEV_`)** | `Space Grotesk` | `120px` | `51px` | `700` | `0.98em` (`117.6px` / `49.98px`) | `-0.05em` (`-6px` / `-2.55px`) | `uppercase`, `font-feature-settings: "blwf", "cv03", "cv04", "cv09", "cv11"` |
| **Stat Numbers (`3+`, `25+`, `100+`)** | `Space Grotesk` | `64px` | *(scales down; exact unknown)* | `700` | `1em` (`64px`) | `-0.03em` (`-1.92px`) | — |
| **H2 (Section Titles & Testimonial)** | `Space Grotesk` | `32px` | `20px` | `700` | `1.2em` (`38.4px` / `24px`) | `-0.02em` (`-0.64px` / `-0.4px`) | `uppercase` |
| **H3 (Service & Experience Titles)** | `Space Grotesk` | `20px` | *(unmeasured)* | `700` | `1.3em` (`26px`) | `-0.01em` (`-0.2px`) | `uppercase` |
| **Body Copy** | `Inter` | `16px` | `16px` *(visual)* | `400` | `1.65em` (`26.4px`) | `-0.01em` (`-0.16px`) | Normal, color `#949494` |
| **Nav Links & Footer Email** | `JetBrains Mono` | `12px` | *(overlay links larger)* | `400` | `18px` | `0.24px` | `uppercase` (nav) |
| **Eyebrows, Dates, Tags, Status** | `JetBrains Mono` | `11px` | `11px` *(visual)* | `500` (`700` for `ACTIVE`) | `1.45em` (`15.95px`) | `0.10em`–`0.12em` (`1.1px`–`1.32px`) | `uppercase` |

---

## 5. Layout and Spacing Analysis

- **Maximum Container Width:** `1440px` (nav container `max-width: 1440px`).
- **Desktop Horizontal Padding (`1440px`):** `64px` left and `64px` right (`1299.2px` inner content width inside `1427.2px` viewport excluding scrollbar).
- **Tablet/Mobile Horizontal Padding (`<= 809px`):** `40px` left and `40px` right for main content (`675.2px` content width inside `755.2px` innerWidth at `768px`); `24px` left/right on `<nav>`.
- **Navigation Bar Dimensions:**
  - Desktop: `height: 68px`, `padding: 16px 64px`, `display: flex`, `justify-content: space-between`, `align-items: center`.
  - Tablet/Mobile (`<= 809px`): `height: 58px`, `padding: 16px 24px`.
- **CTA Button (`INIT_CONV`):** `height: 36px`, `padding: 9px 20px`.
- **Hero Bio Container:** `max-width: 480px`.
- **Project Cards (`04 / MY WORK`):** `display: flex`, `flex-direction: column`, `row-gap: 20px`, `width: 1299.2px`, `height: 475.8px` (image height `387.9px` / ~`388px`).
- **Testimonial Quote Container:** `width: 920px` centered on desktop.
- **Grid Systems:**
  - Hero: 2-column asymmetric layout on desktop (`>= 810px`), vertical stack on `<= 809px`.
  - `MY_EXPERTISE`: 3-column equal grid on desktop, 1-column stack on mobile.
  - `MY_SERVICES`: 3 alternating 2-column rows (Text/Visual, Visual/Text, Text/Visual) on desktop; all stack Text-above-Visual on mobile.
  - `MY_EXPERIENCE`: 2-column row layout (Date left, Role/Company/Description/Pills right) on desktop; stacks vertically on mobile.

> [!NOTE]
> Exact vertical `padding-top`/`padding-bottom` and `gap` values for individual inner `<div>` sections (Expertise, Services, Experience, Footer) were not exposed as queryable nodes in the inspection toolset and are marked as **unknown** (visually generous section spacing ~`80px`–`120px` vertically on desktop).

---

## 6. Animation and Motion Analysis

### 6.1 Initial Page Load & Scroll Behavior
- **No Preloader:** Page renders immediately into the Hero section with no splash screen.
- **No Scroll-Reveal Opacity Gates:** Upon reloading at `y = 0` and scrolling down, all sections, headings, stat cards, project cards, testimonial, experience rows, and footer are already at `opacity: 1` (no hidden elements waiting for IntersectionObserver fade-ins).

### 6.2 Continuous / Ambient Animations
| Element | Trigger | Animation Type | Direction / Motion | Timing / Behavior |
| :--- | :--- | :--- | :--- | :--- |
| **Hero Background Stars** | Page load | Particle drift | Subtle slow linear/ambient drift across hero canvas | Continuous infinite loop |
| **Signal Lines (`Hero`, `API` Card, `Footer`)** | Page load | Glowing pulse / data stream | `#c8ff00` light pulses traveling horizontally along 3 connector lines flanking `DEV` / `API` badges | Continuous infinite loop |
| **Platform Marquee (`MY_EXPERTISE`)** | Page load | Horizontal ticker | `WEBFLOW · FRAMER · SHOPIFY · WORDPRESS · WIX` scrolls horizontally | Continuous infinite loop (hidden on mobile) |
| **IDE Code Editor (`MY_SERVICES` Row 1)** | Page load | Vertical code scroll | Highlighted JS snippet scrolls upward inside the fixed IDE frame | Continuous infinite loop |
| **Radar Graphic (`MY_SERVICES` Row 3)** | Page load | Circular sweep / rotation | `#c8ff00` circular pie/radar sweep rotates continuously | Continuous infinite loop |
| **Optimization Tags (`MY_SERVICES` Row 3)** | Page load | Vertical tag marquee | Pill tags (`CORE WEB VITALS`, `IMAGE OPTIMIZATION`, etc.) scroll vertically | Continuous infinite loop |

### 6.3 Hover & Interactive Transitions
| Element | Trigger | Observed Behavior |
| :--- | :--- | :--- |
| **Nav Links (`02/PROJECTS`, etc.)** | Mouse hover | Text color transitions from `#f5f5f5` to `#c8ff00` |
| **`INIT_CONV` Pill Buttons** | Mouse hover | Background transitions from solid `#c8ff00` (dark text) to transparent/dark fill with `1px dashed #c8ff00` border and `#c8ff00` text |
| **Project Cards** | Mouse hover | `cursor: pointer`; subtle hover feedback, navigates to `/projects/<slug>` on click |
| **Mobile Hamburger Menu** | Click (`<= 809px`) | Opens full-screen dark overlay with stacked large nav links (`01/HOME` in `#c8ff00`), `INIT_CONV` button, and green `X` close button |

---

## 7. Interactive Elements

| Element | Location | Element Type | Destination / Action |
| :--- | :--- | :--- | :--- |
| `NOORTAHIR_` | Nav (Left) | `<a>` | Navigates to `/` |
| `01/HOME` | Nav | `<a>` | Navigates to `/` |
| `02/PROJECTS` | Nav | `<a>` | Navigates to `/projects` |
| `03/ABOUT` | Nav | `<a>` | Navigates to `/about` |
| `04/CONTACT` | Nav | `<a>` | Navigates to `/contact` |
| `INIT_CONV` | Nav, Hero, Footer | `<a>` (pill button) | Navigates to `/contact` |
| `GRAYERS GRAPHICS` Card | `04 / MY WORK` | `<a>` | Navigates to `/projects/grayers-graphics` |
| `CALMERCEUTICALS` Card | `04 / MY WORK` | `<a>` | Navigates to `/projects/calmerceuticals` |
| `CURAMIND` Card | `04 / MY WORK` | `<a>` | Navigates to `/projects/curamind` |
| `View Source` | Footer CTA | `<a>` | External link to `https://github.com/NoorTahir21` |
| `noorkhokhar869@gmail.com` | Footer CTA | `<p>` (plain text) | Non-interactive on homepage (`mailto:noorkhokhar869@gmail.com` is active on `/contact`) |
| `GITHUB`, `LINKEDIN`, `FACEBOOK` | Footer Bottom Bar | `<span>` inside single `<a>` | **Quirk in Framer:** Entire bottom bar is wrapped in `<a href="https://www.facebook.com/noor.khokhar.5648/">`. Individual GitHub (`https://github.com/NoorTahir21`) and LinkedIn (`https://www.linkedin.com/in/noorulaintahir/`) links are properly wired on `/contact` and `/about` |
| `Made in Framer` | Fixed bottom-right | `<a>` | External link to `https://www.framer.com/` |
| Contact Form (`/contact`) | `/contact` page | `<form>` | Inputs: `NAME` (required), `EMAIL` (required), `MESSAGE` (textarea), `SEND MESSAGE` submit button |

---

## 8. Responsive Design Analysis

Framer implements a single primary media query breakpoint: **`@media (max-width: 809px) and (min-width: 0)`**.

| Viewport | Layout & Grid | Navigation | Typography | Visibility / Spacing Changes |
| :--- | :--- | :--- | :--- | :--- |
| **1440px (Desktop)** | Full 2-col Hero, 3-col Expertise, alternating 2-col Services, 2-col Experience | Full horizontal bar (`68px` height, `16px 64px` padding) | H1 `120px`, H2 `32px`, Stat `64px` | `64px` horizontal page padding; platform marquee visible |
| **1280px (Laptop)** | Identical multi-column structure to 1440px | Full horizontal bar | H1 `120px`, H2 `32px` | Slightly tighter horizontal spacing within `1280px` viewport |
| **768px (Tablet)** | Hero stacks vertically (headline top, square portrait below); single-column content flow | Collapses to hamburger icon (`58px` height, `16px 24px` padding) + full-screen overlay | H1 `51px`, H2 `20px`, `NOORDEV_` `51px` | `40px` horizontal page padding |
| **390px (Mobile)** | Single-column stack across all sections; Services stack Text-above-Visual even on Row 2 | Hamburger menu + full-screen overlay | H1 `51px`, H2 `20px`, `NOORDEV_` `51px` | `40px` horizontal page padding; **platform marquee hidden** |
| **375px (Small Mobile)** | Identical single-column stack to 390px | Hamburger menu + full-screen overlay | H1 `51px`, H2 `20px`, `NOORDEV_` `51px` | `NOORDEV_` fits cleanly on one line; footer legal/social bar stacks left-aligned |

---

## 9. Asset Inventory

### 9.1 Images & Textures (Observed URLs)
| Asset Purpose | URL | Format | Natural Dimensions | Rendered Dimensions (1440px) |
| :--- | :--- | :--- | :--- | :--- |
| **Hero & Footer Portrait** | `https://framerusercontent.com/images/GavYnBLmsFGrrrHMEXhjnpzupuA.png?scale-down-to=512&width=1248&height=1248` | PNG | `1248 × 1248` | `289 × 289` |
| **Project 1: Grayers Graphics** | `https://framerusercontent.com/images/AqYWE9pK0L2Kl1uJzCeUY67yk.png?width=1902&height=911` | PNG | `1902 × 911` | `1299.2 × 387.9` |
| **Project 2: Calmerceuticals** | `https://framerusercontent.com/images/FnLoUdSISHkC6XfyPcX9F3i9UhU.png?width=1880&height=772` | PNG | `1880 × 772` | `1299.2 × 387.9` |
| **Project 3: Curamind** | `https://framerusercontent.com/images/jV6pOroW2U4yBtMqCkmg95mK0es.png?width=1902&height=684` | PNG | `1902 × 684` | `1299.2 × 387.9` |
| **UI Icon / SVG Asset** | `https://framerusercontent.com/images/wGAHOWhVswEtWkOKTJN6s2CW0.svg?width=96&height=96` | SVG | `96 × 96` | — |
| **Background / UI Texture 1** | `https://framerusercontent.com/images/rR6HYXBrMmX4cRpXfXUOvpvpB0.png` | PNG | Unknown | Background/overlay |
| **Background / UI Texture 2** | `https://framerusercontent.com/images/eTM9r4huSIIdFAgqCXTQPC9m8.png` | PNG | Unknown | Background/overlay |
| **Background / UI Texture 3** | `https://framerusercontent.com/images/jgiOdfcwjVKJBl6QvqiSv1BYY.png?width=1684&height=1754` | PNG | `1684 × 1754` | — |
| **Background / UI Texture 4** | `https://framerusercontent.com/images/j1idPg0F2BjecHm1J2IZy2Uc.png` | PNG | Unknown | — |
| **Background / UI Texture 5** | `https://framerusercontent.com/images/KQDtDw5zl6OpYGJHiEPGTk4MsL4.png?width=1340&height=1394` | PNG | `1340 × 1394` | — |

### 9.2 Videos & Fonts
- **Videos:** None observed on the homepage.
- **Custom Fonts:** `Space Grotesk`, `JetBrains Mono`, `Inter` (loaded as `woff2` via Framer/Google Fonts).

---

## 10. Technical Observations

1. **Multi-Page Structure:** Although the homepage acts as a complete portfolio overview, the navigation links (`02/PROJECTS`, `03/ABOUT`, `04/CONTACT`) and project cards route to dedicated subpages (`/projects`, `/about`, `/contact`, `/projects/<slug>`).
2. **Existing Quirks / Bugs in Reference Site:**
   - **Duplicate Section Numbering:** Both `MY WORK` and `MY EXPERIENCE` use `04 /`, while the footer uses `08 / GET_IN_TOUCH`.
   - **Duplicate Service Index:** All three services display `0041` instead of sequential IDs.
   - **IDE Code Snippet Content:** `FULL_STACK_WORDPRESS_DEV` displays a React/Node.js/PostgreSQL snippet inside the animated IDE visual.
   - **Footer Social Link Bug:** The entire bottom bar is wrapped in a single Facebook `<a>` link, making `GITHUB` and `LINKEDIN` in the footer visually clickable `<span>`s that all point to Facebook.
   - **Footer Email:** Plain `<p>` tag on homepage footer (not a `mailto:` link), whereas `/contact` uses `<a href="mailto:noorkhokhar869@gmail.com">`.
   - **Projects Count Mismatch:** `/projects` displays `TOTAL_ENTRIES: 06` while rendering 5 project cards.
   - **Console Warning:** Framer emits `Permissions policy violation: unload is not allowed in this document.` on load.

---

## 11. Potential Implementation Challenges

1. **Exact Pixel/Spacing Parity on Inner Cards:** Because Framer nests deeply wrapped `<div>` containers, some inner card paddings and gaps could not be extracted numerically and will need careful visual matching against the reference screenshots/recording.
2. **Smooth Continuous Animations:**
   - Seamless infinite horizontal marquee (`MY_EXPERTISE`) and vertical tag marquee (`SITE_OPTIMIZATION`) without visible jump seams.
   - Continuous vertical code-scroll inside the IDE card with syntax highlighting.
   - Animated `#c8ff00` signal pulses along the 3 horizontal lines flanking the `DEV` and `API` badges.
   - Circular radar/pie sweep animation in `SITE_OPTIMIZATION`.
   - Subtle drifting particle starfield in the Hero background.
3. **Subpage Scope Decision:** Recreating all 5+ routes (`/`, `/projects`, `/about`, `/contact`, and `/projects/<slug>`) vs. focusing on the homepage first, and deciding whether to preserve or fix the Framer quirks (such as the footer social link bug and duplicate `04 /` numbering).

---

## 12. Recommendations for Recreating the Website

1. **Tech Stack Mapping:**
   - **Tailwind CSS:** Configure custom theme tokens for `#c8ff00`, `#f5f5f5`, `#949494`, `#242424`, `#0a0a0a`, and font families (`Space Grotesk`, `Inter`, `JetBrains Mono`) via Google Fonts.
   - **GSAP:** Use GSAP timelines/tweens for the continuous IDE code scroll, radar sweep rotation, seamless horizontal/vertical marquees, and hero particle/signal line pulses.
   - **CSS Breakpoint Parity:** Mirror Framer's `809px` (`max-width: 809px`) mobile/tablet breakpoint for the hamburger menu, `51px` H1 scaling, `20px` H2 scaling, and `40px` horizontal padding.
2. **Confirm Scope Before Phase 2:**
   - Clarify whether we should recreate **all subpages** (`/projects`, `/about`, `/contact`, and the 5 `/projects/<slug>` detail pages) in addition to `/`, and whether to **fix** the Framer footer social link bug (`GITHUB` → GitHub, `LINKEDIN` → LinkedIn, `FACEBOOK` → Facebook) or keep strict 1:1 behavior.
3. **Phase 2 Next Steps:**
   - Download and locally optimize all verified portrait, project, and texture assets from `framerusercontent.com` into `/assets/` so there is no external dependency on Framer's CDN.
