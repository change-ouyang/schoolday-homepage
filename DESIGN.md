---
name: SchoolDay Portal & Portfolio
description: Wim Crouwel gridded type specimen across a static personal tool command center and WebGIS/AI Agent engineering dossier.
colors:
  cobalt-primary: "#0057FF"
  cobalt-text: "#004EEB"
  cobalt-deep: "#0044CC"
  cobalt-dark: "#4C8BFF"
  cobalt-dark-text: "#72A8FF"
  drafting-paper: "#F5F7FA"
  surface-sheet: "#FFFFFF"
  surface-tint: "#EDF1F8"
  surface-hover: "#F0F5FF"
  blueprint-night: "#0B0F17"
  blueprint-surface: "#101624"
  blueprint-alt: "#151E30"
  ink-primary: "#111111"
  ink-secondary: "#394354"
  ink-muted: "#525D70"
  rule-hairline: "#CBD5E5"
  blueprint-ink: "#F2F5FC"
  blueprint-rule: "#23314B"
  gate-open-ink: "#065F46"
  gate-open-bg: "#ECFDF5"
  gate-open-rule: "#059669"
  gate-otp-ink: "#004EEB"
  gate-otp-bg: "#EFF5FF"
  gate-otp-rule: "#0057FF"
  gate-login-ink: "#9A3412"
  gate-login-bg: "#FFF7ED"
  gate-login-rule: "#C2410C"
typography:
  display:
    fontFamily: "Chakra Petch, PingFang SC, Noto Sans SC, Microsoft YaHei, sans-serif"
    fontSize: "1.85rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.01em"
  headline:
    fontFamily: "Public Sans, PingFang SC, Noto Sans SC, Microsoft YaHei, -apple-system, sans-serif"
    fontSize: "clamp(2.35rem, 4.2vw, 3.6rem)"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Public Sans, PingFang SC, Noto Sans SC, Microsoft YaHei, -apple-system, sans-serif"
    fontSize: "clamp(1.75rem, 2.7vw, 2.35rem)"
    fontWeight: 700
    lineHeight: 1.22
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Public Sans, PingFang SC, Noto Sans SC, Microsoft YaHei, -apple-system, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "normal"
  label:
    fontFamily: "JetBrains Mono, ui-monospace, Cascadia Code, Consolas, monospace"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "0.05em"
rounded:
  none: "0px"
spacing:
  xs: "6px"
  sm: "12px"
  md: "16px"
  lg: "20px"
  grid-unit: "24px"
  xl: "36px"
  grid-major: "96px"
components:
  button-primary:
    backgroundColor: "{colors.cobalt-primary}"
    textColor: "{colors.surface-sheet}"
    rounded: "{rounded.none}"
    padding: "13px 18px"
  button-primary-hover:
    backgroundColor: "{colors.cobalt-deep}"
  button-secondary:
    backgroundColor: "{colors.surface-sheet}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.none}"
    padding: "13px 18px"
  button-secondary-hover:
    backgroundColor: "{colors.surface-hover}"
    textColor: "{colors.cobalt-text}"
  nav-tab:
    backgroundColor: "transparent"
    textColor: "{colors.ink-secondary}"
    rounded: "{rounded.none}"
    padding: "0 18px"
    height: "60px"
  nav-tab-active:
    backgroundColor: "{colors.cobalt-primary}"
    textColor: "{colors.surface-sheet}"
  filter-input:
    backgroundColor: "{colors.surface-sheet}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.none}"
    padding: "12px 14px"
  service-cell:
    backgroundColor: "{colors.surface-sheet}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.none}"
    padding: "18px 18px 0"
  gate-badge-open:
    backgroundColor: "{colors.gate-open-bg}"
    textColor: "{colors.gate-open-ink}"
    rounded: "{rounded.none}"
    padding: "2px 7px"
  gate-badge-otp:
    backgroundColor: "{colors.gate-otp-bg}"
    textColor: "{colors.gate-otp-ink}"
    rounded: "{rounded.none}"
    padding: "2px 7px"
  gate-badge-login:
    backgroundColor: "{colors.gate-login-bg}"
    textColor: "{colors.gate-login-ink}"
    rounded: "{rounded.none}"
    padding: "2px 7px"
---

# Design System: SchoolDay Portal & Portfolio

## Overview

**Creative North Star: "The Architectural Drafting Specimen"**

SchoolDay treats a personal operations console and a WebGIS / AI Agent engineering dossier as one continuous drafting sheet. Modeled on Wim Crouwel's modular type specimens (direction `crouwel-grid-specimen`, seed `7249d709`), every navigation tab, tool entry, and technical diagram uses crisp orthogonal geometry (`0px` radius) and `1px` structural borders floating over an exposed 24px / 96px architectural graph-paper canvas with generous inter-card gaps (`16px`–`24px`) and section breathing space (`36px`–`56px`). The surface toggles with a radial expanding View Transition between matte drafting paper in daylight and a calibrated night blueprint after dark.

Rejected conventions include dark-space aurora glassmorphism, blurred backdrops, rounded floating cards, gradient text, decorative eyebrows above headings, edge-to-edge wall-of-text grids, and fabricated live server telemetry. What earns color and contrast here is strictly functional: Electric Cobalt marks active navigation paths, primary actions, interactive spatial geometry, hover reveal hairlines, and the signature 45-degree diagonal slash.

**Key Characteristics:**
- Exposed 24px / 96px architectural graph-paper canvas with ambient pointer-reactive coordinate crosshairs and a live `GRID` visibility toggle (`data-grid="on" | "off"`).
- Open `1260px` drafting layout with real breathing room around modular cards (`16px`–`24px` gaps) instead of edge-to-edge 1px tables.
- Single Electric Cobalt accent family (`#0057FF` / `#004EEB` in light mode; `#4C8BFF` / `#72A8FF` in dark mode) paired with crisp monochrome drafting inks.
- Framed Swiss monogram lockup (`欧阳的项目与工具控制台`) with corner registration ticks and dot-matrix emblem on `/` paired with the modular `OUYANG /` wordmark on `/site/`, interactive hero spatial topology canvas (`#hero-canvas`) synced with service cards, interactive 3D wireframe coordinate globe, and radial theme-switch wipe.

## Colors

A disciplined drafting palette pairing matte paper and night-blueprint grounds with high-contrast ink and a single Electric Cobalt operational accent, plus three semantic access-gate tints for Zero Trust authentication status.

### Primary
- **Electric Cobalt** (`#0057FF`): Primary CTA button fills, active diagonal-clipped navigation indicator, domain swatch solid tile, active view-switch toggle, and structural header/footer accent hairlines.
- **Cobalt Text** (`#004EEB`): AA-compliant interactive cobalt ink on white and drafting-paper surfaces (`>= 4.5:1`), used for hero sub-headings, datum readout figures, section codes, and links.
- **Cobalt Deep** (`#0044CC`): Primary CTA hover state fill.
- **Night Blueprint Cobalt** (`#4C8BFF` / `#72A8FF`): Dark-mode accent rules, active boundaries, and high-legibility link/label ink against `#0B0F17` and `#101624` surfaces.

### Neutral
- **Drafting Paper** (`#F5F7FA`): Light-mode page ground carrying the 24px fine and 96px major coordinate grid lines.
- **Surface Sheet** (`#FFFFFF`): Light-mode cell, sticky header, and footer background creating crisp contrast with the exposed hero drafting grid.
- **Surface Tint** (`#EDF1F8`): Secondary structural band background for matrix toolbars, table headers, input prefixes, tech-stack chips, and diagram canvases.
- **Surface Hover** (`#F0F5FF`): Subtle cobalt-tinted wash signaling hover focus on navigation tabs, buttons, service cells, and table rows.
- **Night Blueprint** (`#0B0F17` / `#101624` / `#151E30`): Dark-mode ground, surface, and secondary surface progression preserving grid legibility without glare.
- **Drafting Ink** (`#111111` light / `#F2F5FC` dark): Primary headlines, hero modular SVG wordmark strokes, active table titles, and strong input/button borders.
- **Secondary Ink** (`#394354` light / `#C2CEE5` dark): Body copy, project summaries, and resting navigation labels.
- **Muted Technical Ink** (`#525D70` light / `#8E9CB8` dark): Host domains, metadata annotations, keyboard hint captions, and placeholder copy.
- **Coordinate Rule** (`#CBD5E5` light / `#23314B` dark): 1px structural seams separating cells, columns, and table rows.

### Semantic Access Gates
- **Public Open Gate** (`#065F46` ink on `#ECFDF5` fill, `#059669` rule; dark `#34D399` ink): Marks publicly accessible destinations (`个人作品集`).
- **Cloudflare Email OTP Gate** (`#004EEB` ink on `#EFF5FF` fill, `#0057FF` rule; dark `#72A8FF` ink): Marks subdomains gated by Cloudflare Zero Trust Access Email OTP.
- **Independent Login Gate** (`#9A3412` ink on `#FFF7ED` fill, `#C2410C` rule; dark `#FBBF24` ink): Marks services requiring native service-level authentication (`New API`, `Komari`).

### Named Rules
**The Exposed Drafting Ground Rule.** Hero copy columns keep a transparent background so the underlying 24px / 96px coordinate grid remains directly visible behind the display headlines and `OUYANG /` wordmark rather than being washed out by an opaque veil.
**The Honest Gate Semantics Rule.** Semantic greens, blues, and ambers are reserved strictly for real authentication boundary badges (`公开访问`, `邮箱 OTP`, `需登录`), never repurposed for decorative status lights or fabricated live uptime indicators.

## Typography

**Display Font:** Chakra Petch (with PingFang SC, Noto Sans SC, Microsoft YaHei, sans-serif)
**Body Font:** Public Sans (with PingFang SC, Noto Sans SC, Microsoft YaHei, -apple-system, sans-serif)
**Label/Mono Font:** JetBrains Mono (with ui-monospace, Cascadia Code, Consolas, monospace)

**Character:** Self-hosted geometric industrial display lettering (`assets/fonts/`, weights 600–700) paired with variable sans-serif Chinese/Latin prose and crisp tabular monospace coordinates, ensuring zero system-font fallback across slow or offline networks.

### Hierarchy
- **Display** (700, 1.85rem, line-height 1, tabular-nums): Oversized datum strip counters (`08`, `03`, `05`, `06+`) and AI pipeline step indices (`01`–`04`), paired with the Swiss geometric monogram on `/` and authored modular SVG wordmark (`OUYANG /`) on `/site/`.
- **Headline** (700, 2.35rem–3.6rem fluid clamp, line-height 1.1, letter-spacing -0.025em): Portfolio first-viewport greeting (`你好，我是欧阳`).
- **Title** (700, 1.95rem–2.65rem hero / 1.45rem–1.95rem section, line-height 1.18, letter-spacing -0.03em): Root portal hero lockup heading, section headers, and project headings.
- **Body** (400, 1rem, line-height 1.6, max-width 58ch–64ch): Lead summaries, career narrative, and service descriptions.
- **Label** (600–700, 0.75rem, letter-spacing 0.05em, JetBrains Mono): Navigation counts, keyboard hotkeys (`1–8`, `/`), gate badges, hostnames, and project/domain index tags placed inline or beneath headings.

### Named Rules
**The No-Kicker Rule.** Monospace metadata tags (`PROJECT 01`, `MODEL LAYER`, `2020.11 – 至今`) sit inline beside or directly beneath headings, never as floating eyebrows above them.
**The Self-Hosted Type Rule.** Display, sans, and monospace WOFF2 assets load locally from `assets/fonts/` with zero external Google Fonts or CDN dependencies.

## Layout

Both surfaces share a centered `1260px` maximum open layout (`padding: 32px 24px 56px` on `/` and `32px 24px 68px` on `/site/`) floating directly over the exposed architectural coordinate grid without continuous outer wall lines. Above `1120px`, the root portal pairs an airy 2-column hero (`1.1fr` / `0.9fr`, `40px` gap) linking the wordmark/filter controls with the interactive `#hero-canvas` topology stage, followed by a 4-column card matrix with `16px` gaps (`2` columns `<= 1120px`, `1` column `<= 720px`).

On the portfolio surface (`/site/`), the hero (`1.08fr` / `0.92fr`, `40px` gap) pairs career framing and spaced fact cards with the live coordinate globe stage, followed by spaced sections (`56px` vertical rhythm): asymmetric 12-column skill panels (`7 + 5` over `12`, `16px` gap), a 2-column experience dossier (`0.78fr` / `1.52fr`, `20px` gap), a 4-column sequential AI pipeline (`16px` gap), and filterable spaced project cards (`24px` vertical gap, 2-up duo with `20px` gap, and full-width 3-column AI infrastructure band). All layouts collapse cleanly at `<= 1100px` and `<= 720px` with zero horizontal overflow (`0px`).

## Elevation & Depth

This system uses zero blur-based drop shadows and zero `backdrop-filter` glassmorphism. Surfaces sit flat against the drafting ground (`1px solid var(--rule)` borders and `#FFFFFF` vs `#EDF1F8` surface value shifts), while interactive cards respond on hover with a `-4px` vertical lift and a `2px` top Electric Cobalt hairline reveal (`scaleX(0 -> 1)`).

### Named Rules
**The Flat-Grid Depth Rule.** Never apply `box-shadow` blur, elevation drop shadows, or `backdrop-filter` blur; separate adjacent modules strictly via 1px hairline seams or 1px CSS grid gaps revealing `--rule`.

## Shapes

Every element in the system enforces strict `0px` corner radii (`* { border-radius: 0; }`). Visual rhythm relies on orthogonal rectangles, 8px dot-matrix halftone fields (`.cw-dots` / `.cw-dots-strong`), `2px` solid rule dividers (`.about-timeline i`), and one signature geometric motif: the 45-degree diagonal slash (`/`), appearing in the active navigation clip-path parallelogram (`polygon(10px 0, 100% 0, calc(100% - 10px) 100%, 0 100%)`), primary/secondary button trailing glyphs, featured dot-matrix artwork, and brand separators.

## Components

Components feel crisp, mechanical, and tactile—snapping on hover with fast `140ms–180ms` `cubic-bezier(0.22, 1, 0.36, 1)` transitions and 2px offset keyboard focus rings.

### Buttons
- **Shape:** Sharp orthogonal rectangle (`0px` radius), minimum height `48px`, `13px 18px` padding, paired with a trailing 45-degree diagonal slash (`14px`) that translates `(+2px, -2px)` on hover.
- **Primary:** Electric Cobalt (`#0057FF`) fill with `#FFFFFF` label, shifting to Cobalt Deep (`#0044CC`) on hover.
- **Secondary:** `1px` solid Ink border on Surface Sheet (`#FFFFFF`), shifting border, text, and diagonal slash to Cobalt Text (`#004EEB`) over `#F0F5FF` on hover.

### Navigation
- **Style:** Sticky `60px` full-width header bar anchored by a `1px` Electric Cobalt bottom rule, separating Brand (`欧阳 / 工作台` on `/`, `← 工作台 / 欧阳` on `/site/`), Nav Tabs with monospace counts, and right-aligned `GRID` (`G`) and `THEME` (`T`) toggles.
- **Active State:** Clipped `10px` slanted cobalt parallelogram (`#0057FF` fill, `#FFFFFF` text) via `::before` pseudo-element.
- **Mobile Treatment (`<= 720px`):** Converts into a 3-column orthogonal hairline grid (`grid-template-columns: repeat(3, minmax(0, 1fr))`) so every navigation tab remains visible without horizontal scrolling or clipping (5-item root nav spans the final cell across 2 columns).

### Inputs / Fields
- **Style:** Full-width `1px` solid strong-rule box (`#111111` light / `#4C8BFF` dark) combining a tinted square reticle-search icon prefix, search `<input>` (`12px 14px` padding), a `/` shortcut keycap (`.filter-kbd`), and contextual `ESC 清除` reset action.
- **Focus:** Border shifts immediately to Cobalt Text (`#004EEB` / `#72A8FF`) without soft outer halos.

### Service Index Cell (Cards)
- **Corner Style:** `0px` orthogonal card inside a `16px`-gapped 4-column grid (`min-height: 204px`, `18px 18px 0` padding).
- **Header, Motion & Foot:** Top bar pairs a square bordered `<kbd>` hotkey (`1–8`) + short sector code against a bordered gate badge; hover triggers a `-4px` lift, reveals a `2px` top cobalt bar, and illuminates the bottom hostname + `↗` footer while stretching the title link over the cell via `::after`.

### Access Gate Badges (Chips)
- **Style:** Compact monospace tag (`0.68rem`, `700` weight, `2px 7px` padding, `1px` solid border, `0px` radius) colored strictly by access tier (`公开访问`, `邮箱 OTP`, `需登录`).

### Interactive Coordinate Globe (Signature Component)
- **Behavior:** Zero-CDN HTML5 `<canvas>` orthographic sphere rendered with `1px` crosshair axes, lat/lon graticules, square-pixel landmass dot-matrix, great-circle arcs, pulsing square beacons, and `1px`-bordered `palette.surface` city-label boxes (`CDU · 成都`, `BJS · 北京`, `TYO · 东京`, `AMS · 阿姆斯特丹`). Supports pointer drag with inertia, click-engaged wheel zoom (`0.75×`–`1.55×`), live coordinate readout, `旋转 ON/OFF` toggle, and `重置` reset.

## Do's and Don'ts

### Do:
- **Do** preserve `border-radius: 0` globally across all containers, buttons, badges, inputs, and diagram frames.
- **Do** keep `.hero-left` and `.site-hero-copy` backgrounds transparent so the 24px / 96px architectural drafting grid shows behind display specimens.
- **Do** use `1px` solid rules (`--rule`, `--rule-strong`, `--rule-accent`) and surface shifts (`--surface` vs `--surface-alt`) to create hierarchy instead of shadows.
- **Do** place monospace labels (`PROJECT 01`, `MODEL LAYER`, dates) beside or below headings, never above them.
- **Do** keep all font assets, interactive scripts, and spatial vector diagrams self-contained with zero external CDN runtime dependencies.

### Don't:
- **Don't** add `box-shadow` drop shadows, glassmorphism `backdrop-filter: blur(...)`, or glowing neon halos.
- **Don't** place kickers or eyebrows above headings.
- **Don't** apply linear gradients to structural dividers (such as `.about-timeline i`), headings, or decorative backgrounds; use solid `var(--rule-accent)` rules instead.
- **Don't** render fake live telemetry, uptime percentages, or synthetic status dots for Cloudflare Access-protected backend services.
- **Don't** leave unbacked dummy coordinate strings (such as static `X:00 / Y:00`) beside display typography; only show coordinates computed from live state (such as the canvas globe readout).
