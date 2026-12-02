# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary user (daily operator):** 欧阳 — opens `www.datelive.de5.net` frequently as a personal command center to jump into self-hosted AI gateways, quantitative stock analysis, server/node monitoring, and intrusion-protection panels.
- **Secondary audience (external visitors):** Engineering peers, technical leads, and recruiters visiting `/` and `/site/` to understand 欧阳's 6+ years of WebGIS (2D/3D) and AI Agent engineering background.

## Product Purpose

`schoolday-homepage` serves two connected surfaces under one static repository:
1. **Root portal (`index.html`):** A fast, well-organized personal launchpad aggregating 欧阳's 8 self-hosted tools, dashboards, and portfolio with clear purpose, category, and access-gate cues.
2. **Portfolio & resume (`/site/index.html`):** A complete engineering profile presenting 6+ years of 2D/3D WebGIS architecture, industry delivery, 3D simulation, and practical AI Agent infrastructure.

## Positioning

Unlike generic developer link trees or template resumes, SchoolDay pairs a working self-hosted AI/ops/quant workbench (protected behind Cloudflare Zero Trust Access and panel logins) with real, verifiable engineering depth across national spatial platforms, cadastral/rural GIS, Cesium/3D Tiles simulation, and LLM/Agent orchestration.

## Operating Context

- Deployed as pure static files on Cloudflare Pages (`https://www.datelive.de5.net/` and `https://www.datelive.de5.net/site/`), with zero build step (build command empty, output `/`).
- Local preview runs via `启动SchoolDay站点.bat` or `python -m http.server 8000`.
- Downstream service subdomains (`stock`, `3x-ui`, `komari`, `crowdsec`, `cpamp`, `newapi`, `magpie`) are hosted independently and gated by Cloudflare Zero Trust Access (Email OTP / Cloudflare account) or service-level authentication.
- Because the homepage is static and remote services sit behind Access/CORS boundaries, the homepage cannot safely poll live telemetry from those remote panels; it must never fabricate fake live uptime or status indicators.

## Capabilities and Constraints

- **Stack constraint:** Pure static HTML, CSS, and vanilla ES module JavaScript — no bundler or compile step required. Must degrade gracefully if external font/library CDNs are slow or blocked.
- **Portal inventory (8 confirmed destinations):**
  1. `个人作品集` (`./site/index.html`) — WebGIS, Cesium, AI Agent
  2. `股票分析系统` (`https://stock.datelive.de5.net/`) — 股票, 数据分析, 邮箱 OTP
  3. `3x-ui 节点面板` (`https://3x-ui.datelive.de5.net/page/panel`) — Xray, 多协议, 邮箱 OTP
  4. `Komari 服务器监控` (`https://komari.datelive.de5.net/`) — 监控, 多机, 需登录
  5. `CrowdSec 入侵防护` (`https://crowdsec.datelive.de5.net`) — 安全, IPS, 邮箱 OTP
  6. `CPAMP 管理面板` (`https://cpamp.datelive.de5.net`) — CLIProxyAPI, 成本分析, 邮箱 OTP
  7. `New API 网关` (`https://newapi.datelive.de5.net/`) — LLM, 网关, 需登录
  8. `Magpie 在线代理` (`https://magpie.datelive.de5.net`) — LLM, 在线代理, 邮箱 OTP
- **Resume facts to preserve:** 欧阳; 6+ years WebGIS experience; 苍穹数码 (2020.11 – 至今); 4 industry domains; 5 representative projects (国家空间基础平台, 地籍管理信息系统 · 一张图, 成都乡村规划项目, 三维地理环境仿真平台 [5 subsystems, 19k+ LOC, 47 source files], AI 基础设施与 Agent 工作流); 4-layer AI Agent engineering model (模型层, 编排层, 上下文层, 质量层).
- **Privacy & security truth:** Do not publish personal phone numbers or email addresses. Do not claim client-side access control on the homepage HTML.
- **Theme & viewport support:** Light and dark themes persisted via `localStorage` (`schoolday-theme`) with zero initial flash; responsive across desktop (`1440px`, `1024px`) and mobile (`390px`).

## Brand Commitments

- Brand name: `SchoolDay` (`www.datelive.de5.net`), owner: `欧阳`.
- Redesign mandate: Discard the previous visual style and establish a fresh, cohesive visual world shared across both `index.html` and `site/index.html`.

## Evidence on Hand

- `index.html` — existing 8-card portal URLs, titles, descriptions, and auth tags (`邮箱 OTP` / `需登录`)
- `site/index.html`, `site/styles.css`, `site/main.js` — confirmed 6-year career details and 5 project case studies
- `README.md` — confirmed deployment structure and Zero Trust Access architecture
- `favicon.svg`, `site/favicon.svg`, `启动SchoolDay站点.bat`

## Product Principles

1. **Daily launch speed without clutter:** Group and structure the 8 destinations by practical domain and access model so 欧阳 can locate and launch tools immediately while external visitors grasp the scope in seconds.
2. **Unified visual world, distinct surface jobs:** Root `/` operates as an executive workbench & index; `/site/` deepens into a full engineering dossier & showcase — sharing one coherent design language rather than two disconnected themes.
3. **Engineering honesty:** Ground every claim, diagram, and metric in verified projects and tools; never invent fake live server metrics, testimonials, or decorative AI hype.
4. **Resilient static craft:** Keep everything zero-build, fast on first paint, keyboard-navigable, and safe when external CDNs are unreachable.

## Accessibility & Inclusion

- WCAG AA contrast across both light and dark modes (including secondary labels, badges, and interactive states).
- Full keyboard navigation with visible `:focus-visible` indicators and semantic landmarks.
- Respect `prefers-reduced-motion` and ensure zero horizontal overflow down to 390px mobile viewports.
