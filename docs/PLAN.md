# PLAN — Two26 Clone Build

**Target:** a proper clone of https://two26.studio/ — same structure, same scroll
experience, same design system — rebuilt clean-room in the owner's stack.
**Stack:** HTML + CSS + vanilla JS + **Three.js / WebGL** + **GSAP (ScrollTrigger +
DrawSVG-style path drawing)** + **Lenis**. No framework, no build step, no backend.
**Repo:** `WithHowAi/two26-clone` (GitHub, via the connected GitHub account).
**Research base:** `docs/RESEARCH.md` (live teardown + source inspection, 28 Nov 2026).

## How Three.js / WebGL fits this site

The original is flat illustration + video + Lottie, with no WebGL. Per the owner's
stack, WebGL is used for the layers where it can match or carry the original's
motion without changing the look:

1. **Hero backdrop (WebGL):** the giant thin orange outline rings bleeding off
   both hero edges become a Three.js scene of slowly drifting/rotating ring
   geometry behind the (SVG) hero illustration, with scroll parallax — same
   visual, real depth.
2. **Project-card hover blob (WebGL-accelerated):** the orange organic blob that
   grows from the hover point is rendered as a shader-distorted circle
   (canvas overlay per card, shared renderer) — organic edge, follows pointer.
3. **Footer/section squiggle:** the services path itself is SVG + DrawSVG scrub
   (as in the original); the faint footer watermark squiggle is the same path
   reused at low opacity.
4. **Fallbacks:** no-WebGL → rings become static SVG circles, blob becomes a CSS
   radial scale; `prefers-reduced-motion` → Lenis off, scrub effects set to
   their end states, marquee paused.

Everything else (loader, overlay, word-scrub, deck, accordion) is DOM + GSAP,
exactly like the original's approach.

## Architecture

```
two26-clone/
├── index.html            # Home: loader, header, hero, about, strip, projects, services, testimonials, FAQ, footer, Let's Talk overlay
├── work.html             # Work: heading, 8-project list, featured block, footer
├── about.html            # About: headline, story, team, office rules, capabilities, footer
├── project.html          # Detail template (data-driven, ?p=heygluco etc.)
├── css/
│   └── style.css         # tokens (fluid scaling system), layout, pills, cards, deck, accordion
├── js/
│   ├── main.js           # loader, header, Let's Talk overlay, FAQ accordion, testimonial deck, marquee
│   ├── scroll.js         # Lenis + ScrollTrigger: word-scrub, horizontal strip, services path draw, reveals
│   ├── webgl.js          # Three.js hero rings + hover-blob shader, with fallbacks
│   └── data.js           # projects / services / testimonials / FAQ data used by all pages
├── assets/
│   └── svg/              # recreated wordmark, tw monogram, cat & figure illustrations, service icons (original drawings)
├── docs/
│   ├── RESEARCH.md
│   └── PLAN.md
└── README.md
```

CDNs (pinned): three (r160+ module or UMD build), gsap 3.15 + ScrollTrigger +
DrawSVG-equivalent (we hand-roll path drawing with stroke-dashoffset if the
club plugin is unavailable — DrawSVG is Club GSAP; the clone uses the free
dashoffset technique), lenis 1.1.20, Google Fonts (Archivo + Inter as free
substitutes for MD Nichrome Test / Neue Montreal).

## Phases

### Phase 0 — Research ✅ (28 Nov 2026)
Live teardown (loader, hero, overlay, scroll model, projects, services path,
deck, FAQ, footer) + source inspection of `/`, `/work`, `/about` and the shared
CSS (exact fonts, colours, GSAP/Lenis versions, fluid scaling system)
→ `RESEARCH.md`.

### Phase 1 — Scaffold + static shell (Home)
- Repo created; README, RESEARCH, PLAN pushed.
- `index.html` with every Home section in order, all copy in place (long copy
  paraphrased), CSS tokens + fluid scaling, blush/orange palette.
- Recreated SVG assets: TWO26 wordmark, tw monogram, hero figures + cats,
  service spot icons, sleeping-cat FAQ illustration.
- Acceptance: full page renders statically, no console errors, responsive skeleton.

### Phase 2 — Scroll experience (the core)
- Lenis virtual scroll matching the original's fixed-body model, GSAP
  ScrollTrigger wired to the Lenis scroller.
- Word-by-word About scrub (peach → orange → black, letter tilt), sticker pops.
- Horizontal project strip translating with scroll; curved marquee (SVG
  textPath) that straightens on scroll; "See all projects" sticky-pill quirk.
- Services winding path drawing on scrub (dashoffset), titles revealing along it.
- Three.js hero rings with parallax; project-card WebGL hover blob.
- Loader wipe + hero intro timeline; Let's Talk overlay letter-stagger intro.
- Acceptance: smooth 60fps-intent scroll on desktop; every scrub effect lands
  at the same scroll positions as the original, approximately.

### Phase 3 — Interactions + other pages
- Testimonial deck (click-to-cycle, fanned cards, segment progress, disc cursor).
- FAQ accordion (single-open, first open, orange "26" badge).
- Work page (8 projects, hover image swap), About page (team, rules,
  capabilities), project detail template from `data.js`.
- Mobile menu/stacking, keyboard support, aria labels.
- Acceptance: every clickable element on the original has a working equivalent
  or a clearly-marked placeholder (emails are real `mailto:` links, as original).

### Phase 4 — Polish + QA + deploy
- Side-by-side visual pass vs live site (desktop + mobile), spacing/type drift fixes.
- Performance: WebGL pauses off-screen, lazy images, page-weight check.
- Cloudflare Pages deploy from `main` (same route as illoca-clone); live URL in README.

## Decisions

- Name/branding stays "Two26" — the owner asked for a proper clone of this site.
- Original media is never hotlinked or copied; project imagery is recreated as
  CSS/SVG gradient placeholder art in each project's brand colours, labelled by
  project — swappable later for licensed images without layout changes.
- Commercial fonts are substituted with free equivalents (Archivo/Inter);
  if the owner supplies licensed MD Nichrome / Neue Montreal files, they drop
  into `assets/fonts/` and one CSS variable switches over.
- Emails/socials point at the real Two26 addresses, as on the original.

## Risks

- The hero illustration is bespoke — a stylised SVG rebuild will match layout,
  palette and mood, not the original drawing 1:1. Mitigation: build it early,
  iterate against screenshots.
- The fixed-body virtual scroll model is fragile on mobile Safari — the clone
  falls back to native scroll + Lenis on touch devices if the container model
  misbehaves (decided in Phase 2 testing).
- DrawSVG is a Club GSAP plugin — the clone uses the free stroke-dashoffset
  technique, which is visually identical for a single path.
