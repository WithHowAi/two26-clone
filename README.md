# Two26 Clone

A clean-room rebuild of [two26.studio](https://two26.studio/) — a boutique branding & design studio site — using the owner's chosen stack. Layout, behaviour and design system are recreated from research; no original images, fonts or long copy are copied (project imagery is CSS-gradient placeholder art in brand colours, long copy is paraphrased).

## Stack

- **HTML + CSS + vanilla JS** — no framework, no build step
- **Three.js (WebGL)** — hero rings scene behind the hero illustration, with scroll parallax and a graceful no-WebGL fallback
- **GSAP 3.15 + ScrollTrigger** — word-by-word About scrub, horizontal project strip, services winding-path draw (stroke-dashoffset technique), reveals, overlay letter stagger
- **Lenis 1.1.20** — smooth scrolling over normal document scroll (a deliberate, documented deviation from the original's fixed-body virtual container — see `js/scroll.js`)
- **Google Fonts** — Archivo (display) + Inter (body), free substitutes for the original's commercial MD Nichrome Test / Neue Montreal

## Structure

```
two26-clone/
├── index.html      # Home: loader, hero, about scrub, strip, projects, services, testimonials, FAQ, footer, Let's Talk overlay
├── work.html       # Work: 8-project list with hover effects
├── about.html      # About: story, team, Office Rules, capabilities
├── project.html    # Project detail template — data-driven via ?p=<slug>
├── css/style.css   # Design tokens + fluid scaling (1440px ideal)
├── js/data.js      # Projects / services / testimonials / FAQ data
├── js/main.js      # Loader, header, overlay, FAQ accordion, testimonial deck, marquee, card blob
├── js/scroll.js    # Lenis + ScrollTrigger effects
├── js/webgl.js     # Three.js hero rings
└── docs/
    ├── RESEARCH.md # Live teardown of two26.studio
    └── PLAN.md     # Build plan & phases
```

## Run locally

```bash
cd two26-clone
python3 -m http.server 8000
# open http://localhost:8000
```

## Docs

- Research: [docs/RESEARCH.md](docs/RESEARCH.md)
- Plan: [docs/PLAN.md](docs/PLAN.md)

## Live

- **Site:** https://two26-clone.pages.dev/ (Cloudflare Pages, auto-deploys on push to `main`)
- **Repo:** https://github.com/WithHowAi/two26-clone

## Status

Build complete and verified (all pages serve 200, JS syntax-checked), pushed to GitHub and deployed on Cloudflare Pages.
