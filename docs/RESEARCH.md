# RESEARCH — two26.studio Teardown

Researched: 28 Nov 2026 · Sources: live site visit at 1920×1000 (full slow
scroll-through, Let's Talk overlay opened, testimonial deck cycled, FAQ opened),
page-source inspection of `/`, `/work`, `/about`, and the site's shared CSS.
Reference: "Two26 Studio" — a boutique branding & design studio in Bucharest,
Romania, founded by Bogdan and Diana Apalaghiei. Mascots: cats Oreo (black &
white) and Oliver (orange).

> Clean-room rebuild note: layout, behaviour and the design system are documented
> here as facts. Body copy is summarised/paraphrased in this document, not
> reproduced at length, and will be rewritten in our own words where it is long.
> No original images, videos, Lottie files or font files will be copied — visuals
> are recreated with CSS/SVG/Three.js and fonts substituted with close free
> equivalents (see §11). Short headings, labels and project names are factual.

## 1. What the site is

- Multi-page marketing site built in **Webflow** (last published 24 Sep 2026 in
  source). Pages: Home `/`, Work `/work`, About `/about`, plus one detail page
  per project (`/work/heygluco`, `/work/bagel-bar`, …).
- Original animation stack (from source, exact): **GSAP 3.15.0** with SplitText,
  ScrollTrigger, DrawSVG, MotionPath, CustomEase, CustomBounce + **Lenis 1.1.20**
  + jQuery/Webflow runtime. Service icons load as Lottie JSON files.
- **Scroll model (key finding):** `html, body { position: fixed; overflow: hidden;
  height: 100% }` in an embedded style block — the page does not natively scroll.
  A Lenis-driven virtual scroll container translates the content. All motion is
  heavily scroll-scrubbed (GSAP ScrollTrigger), but **no section is pinned** —
  sections flow normally.
- Our rebuild stack (owner's choice): **HTML + CSS + vanilla JS + Three.js (WebGL)
  + GSAP (ScrollTrigger, DrawSVG, SplitText-style splitting done manually) + Lenis**.
  No framework, no build step, no backend. The WebGL layer is used where the
  original uses flat illustration/video (hero backdrop rings, footer squiggle,
  project-card hover blob) — see PLAN.md for the mapping.

## 2. Global chrome

- **Loader:** full-screen pale blush-pink overlay, small centred orange
  intertwined "tw" monogram, no counter/progress bar. Reveal is a clean wipe to
  the hero once hero assets load (felt ~2–3s on a fast connection).
- **Header:** fixed, fully transparent, no background, no hamburger.
  Left: two white pill buttons — "Work", "About us".
  Centre: orange "TWO 26" wordmark (the W is a continuous looped ligature).
  Right: small black text "Monday–Friday 10:00 – 17:00" + black pill
  "Let's Talk" with an orange circular ↗ button.
- **Fluid scaling system (from source):** the whole design scales off a
  1440px-ideal container — `--size-font: calc(clamp(992px,100vw,1920px) / 90)`,
  with breakpoint re-basing at 991 / 767 / 479px. We replicate this with a
  root `font-size` clamp so `rem` layouts scale like the original.
- **Cursor:** standard arrow globally. Two exceptions: over the testimonial deck
  the cursor becomes a large black disc with a white pointer; over project cards
  an orange blob hover-reveal follows the pointer.

## 3. Let's Talk overlay

- Full-screen vivid-orange overlay (not a menu, no form). Cream TWO26 logo
  top-left, pale pill "× Close" top-right.
- Left: giant cream condensed headline in four stacked lines asking if you want
  to start a new project, with "or just say hello!" beneath in translucent peach.
  Letters animate in staggered — each rises/rotates in, colour shifting pale
  peach → cream.
- Right column: two labelled email blocks — Inquiries & Commissions
  (bogdan@two26.studio) and Job Applications (diana@two26.studio) — plus
  LinkedIn / Instagram outline pills.
- A cartoon hand rises from the bottom-right holding a white "LET'S TALK"
  placard with a smiley face.

## 4. Hero (Home)

- Background pale blush pink (~#F9E8E1). Huge vivid-orange condensed all-caps
  headline, two centred lines: "LOOKING / SUSPICIOUSLY GOOD".
- Three small black pill stickers overlap the type at slight rotations:
  "Branding & design" (left), "Independent studio" (top-centre),
  "No funny business" (right).
- Hero art: a large flat line illustration — two walking figures carrying "TWO"
  and "26" placards, giant thin orange outline rings bleeding off both edges,
  and the two cats sitting at the base. A hero video file also exists in source
  (`Hero_mp4.mp4`); in the observed session the illustration read as static —
  hero motion comes from the marquee and scroll parallax.
- **Curved marquee:** a vivid-orange ribbon arched like a hill across the lower
  third; white bold condensed text runs along the curve (SVG textPath in source:
  `#hero-marquee-curve`), looping "LET'S MAKE IT MAKE SENSE • GOOD LOOKS
  INCLUDED •". The ribbon lifts/straightens slightly on scroll.

## 5. About teaser (Home) — the showpiece text effect

- Label "A BIT ABOUT US". One large paragraph whose **words scrub pale peach →
  vivid orange → black, word by word with scroll** (letters briefly tilt as each
  word activates). Meaning (paraphrased): the team stays deliberately small and
  highly involved so every project gets full attention; they build brands from
  scratch or improve existing ones.
- Three orange sticker pills pop in over the text in sequence:
  "Professional overthinkers", "Nerding out on design", "Allergic to generic".

## 6. Featured Projects (Home)

- **Horizontal strip first:** between About and the grid, a row of tall portrait
  cards (~640px wide, ~16px radius, no captions) that **translate left as you
  scroll** (unpinned — the strip rises with the page). Detail shots from various
  projects.
- **Grid:** label "FEATURED PROJECTS", huge black two-line centred heading
  "SELECTED WORKS". 3-column × 2-row grid of tall portrait cards, full-bleed
  imagery, rounded corners. Caption row under each: circular logo badge, project
  name in bold condensed black caps, orange small-caps category, orange circular
  ↗ button at right.
- The six featured projects:

| Project | Category |
|---|---|
| HeyGluco | Health & Wellness |
| The Bagel Bar | Food & Beverage |
| Tanti Maria | Food & Retail |
| Munchies and Cream | Food & Beverage |
| MVP | Sports & Talent Management |
| Yum Yum | Food & Beverage |

- **Hover:** an orange organic blob grows/sweeps across the card from the exact
  hover point.
- Under the grid: a line saying there's a whole page for more, three small orange
  rotated sticker pills, and a black pill "See all projects" — which briefly
  sticks at top-centre as the section scrolls away.

## 7. Services (Home) — the signature interaction

- Label "OUR SERVICES", huge black condensed heading "THIS IS OUR THING".
- A **thick orange SVG path winds down the section in loops (including a
  loop-the-loop) and draws from pale peach to vivid orange as you scroll**
  (DrawSVG-style scrub). A faint version of the same squiggle is the footer
  watermark.
- Seven services sit along the path, alternating left/right. Each: a huge orange
  condensed title (often two lines, with a small flat spot illustration embedded
  mid-title — Lottie JSON in the original) plus a small white pill, orange
  outline and orange text, rotated a few degrees, carrying a one-line
  description (paraphrased in the build):

| # | Service | Idea in one line |
|---|---|---|
| 1 | Brand Strategy | Find the idea, angle and reasons people should care |
| 2 | Brand Identity | A distinctive look, feel and personality |
| 3 | Web Design | The brand as an easy, good-looking digital experience |
| 4 | Illustration | Distinctive illustrations that add character |
| 5 | Motion Design | Make the brand move |
| 6 | Packaging Design | Packaging that catches the eye |
| 7 | Art Direction | Keep every part moving in the same direction |

## 8. Testimonials (Home)

- Label "TESTIMONIALS", huge black heading "APPARENTLY, THEY LIKE US".
- A large vivid-orange rounded panel (~24px radius) holds a **fanned deck of 5
  white cards** at slight rotations. Front card: big orange condensed quote
  headline, circular client photo, name/role in orange, quote body in orange.
- **Clicking the front card cycles the deck.** A 5-segment progress indicator
  sits at the panel's right edge (active segment long/white); a small black
  circle with a white arrow peeks over the panel's top edge.
- The five clients (names/roles are factual): Ruxandra Florescu (COO, Dare
  Digital), Luiza Zamfirescu (Co-Founder, HeyGluco), Vlad Belcin (Sr.
  Copywriter, Dare Digital), Ionut Belet (Founder, MVP Agency), Monica Tantu
  (Co-Founder, Merci). Quote bodies are paraphrased in our build.

## 9. FAQs (Home)

- Two columns. Left (sticky-feel): label "FREQUENTLY ASKED QUESTIONS", huge
  black condensed heading "THINGS YOU MIGHT ASK", and below it a large
  black-and-white line illustration of a cat asleep on its back ("Z Z Z Z") with
  a big orange 3D arrow pointing at its belly.
- Right: **10-question accordion, single-open, first item open by default.**
  Closed items are pale taupe-beige rounded bars with black text; the open
  item's question becomes a thin orange-outline pill and its answer appears in a
  cream/white rounded box indented right, with an orange circular "26" badge
  overlapping its right edge.
- Topics: project types taken on; branding cost; working with existing brands;
  clients outside Romania; disliking first concepts; client involvement;
  starting "yesterday"; small businesses; whether they develop websites; and
  "What's with all the cats?" (the mascots Oreo and Oliver — answer paraphrased
  in our build).

## 10. Footer

- Full-width vivid orange, faint low-opacity looping squiggle watermark.
- Left: huge white bold rounded-sans line "Okay, that's enough website" (3
  lines), black pill "Let's Talk" with orange ↗, "Email us" in pale peach and
  the studio email in white bold.
- Right: "Main Menu" (Work, About us) and socials Instagram / Behance /
  LinkedIn, each with ↗.
- Bottom row: "© Copyright 2026 - Two26 Studio" left; "Handmade by humans.
  Well, digitally" and "Bucharest, Romania" right.
- The footer ends in a **giant cream "TWO26" wordmark cropped by the bottom
  edge**, overflowing the width.

## 11. Design system

- **Colours (source CSS + visual):** vivid orange `#FF5400` (also rendered
  ~`#F76204`), blush/cream backgrounds `#FDF8F5`, `#F8EEE8`, `#F2E3DA`,
  pink tint `#F9E2E1` / `#FAE3E2`, pale peach (unfilled scrub state ~`#F6CDBF`),
  taupe-beige FAQ bars ~`#EDE3D8`, near-black `#111` text/pills, white/cream
  `#FFF6EC` cards.
- **Fonts (exact, from source @font-face):** "MD Nichrome Test" Bold + Dark
  (display, heavy condensed grotesque), "Neue Montreal" Regular/Medium (body).
  Both are commercial — **our clone substitutes free equivalents**: "Archivo"
  (variable, condensed/expanded widths) or "Anton" for display, "Inter" for
  body, loaded from Google Fonts. Type feel: all-caps, tight leading, very
  large display sizes; small uppercase condensed labels.
- **Style rules:** pills everywhere (nav, stickers, CTAs, FAQ), rotated sticker
  pills overlapping headlines, ~16–24px card radii, orange ↗ circle buttons,
  playful self-deprecating copy tone, cats as recurring mascots.

## 12. Work page (`/work`)

- Heading cluster of short brag lines ("A few projects / to brag about / Kind
  of proud" style) plus an intro paragraph (paraphrased in build).
- A project list/grid with **8 projects** — the 6 featured plus **Merci** (Food
  & Beverage) and **LP One** (Automotive & Motorsport) — each row/card showing
  category, name, year 2026 and discipline (Brand Identity / Brand Design),
  with hover image swaps (each project has two images in source: main + hover).
- Same Featured Projects block and footer as Home.

## 13. About page (`/about`)

- Headline: "Small studio, big brand energy" (with "design studio" worked into
  the lines). Intro: independent studio founded in Bucharest by Bogdan and
  Diana Apalaghiei, background across advertising, branding and digital.
- Story blocks: "How we started" (two '90s kids; founded early 2024) and
  "Now we're here" (three-person core team plus collaborators) — paraphrased.
- **Team:** Bogdan Apalaghiei (Creative Partner), Diana Apalaghiei (Creative
  Partner), Andreea Liche (Jr. Designer), plus an "Off the clock / Behind the
  work" photo strip.
- **The Office Rules** — 4 numbered rules (brief is a starting point; good ideas
  need space; pretty is not a strategy; simplify) — paraphrased in build.
- **Capabilities:** a long pill/tag list (~26 items: Brand Strategy, Visual
  Identity, Logo Design, Brand Guidelines, Art Direction, Illustration,
  Iconography, Motion Design, 2D Animation, Packaging Design, Web Design,
  Landing Pages, Key Visuals, Social Media Design, Digital Ads, OOH, Editorial
  Design, Pitch Decks, Catalogues, Menus, Posters, Signage, Merchandise, Brand
  Collateral…).
- Same footer as Home.

## 14. Project detail pages

- One per project (`/work/<slug>`). Not teardown-verified page-by-page in this
  pass; the clone ships **one template detail page** (HeyGluco) with hero,
  gallery shots and next-project link, driven by a small JS data object so the
  other projects can be filled in (see PLAN.md, Phase 3).

## 15. Unobserved / open items

- Mobile layout/menu — research browser was desktop 1920px. We design
  responsive stacking ourselves.
- Whether service icons loop as Lottie on the live page could not be confirmed
  from stills; source loads Lottie JSON per service, so our clone animates
  equivalent SVG icons in place.
- Magnetic-heading offset script exists in source (a dual-heading component);
  no offset shadow was visible in the observed session — we implement the
  dual-layer heading as a subtle scroll/mouse effect, not a static shadow.
- Exact hex values for peach/taupe are eyeballed; orange/blush/cream are from
  source CSS.
