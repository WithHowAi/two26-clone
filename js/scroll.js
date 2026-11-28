/* Two26 Clone — scroll.js: Lenis + GSAP ScrollTrigger effects.
   DEVIATION NOTE: The original uses a fixed-body virtual scroll container.
   This clone deliberately uses NORMAL document scroll with Lenis smoothing
   instead — simpler, more robust across browsers/mobile, same visual result. */
(function () {
  "use strict";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (typeof gsap === "undefined") {
    document.querySelectorAll(".reveal").forEach(function (el) { el.style.opacity = 1; el.style.transform = "none"; });
    return;
  }
  gsap.registerPlugin(ScrollTrigger);

  var lenis = null;
  if (typeof Lenis !== "undefined" && !reduce) {
    lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
    gsap.ticker.lagSmoothing(0);
  }

  /* About scrub — pinned, continuous LETTER-by-letter sweep:
     #FFA97F (unfilled) -> #FF4D00 (leading edge, wobbly) -> #3A1C0D -> #111 (settled).
     The section pins for ~2.6 viewport heights; a short hold at full black
     runs before the pin releases. Lenis runs on the window scroller, so
     ScrollTrigger pinning uses the default pinType (fixed) — no scrollerProxy. */
  var para = document.querySelector(".scrub-para");
  if (para) {
    /* Split into word wrappers (nowrap) containing per-character spans,
       preserving the single spaces between words. */
    var words = para.textContent.trim().split(/\s+/);
    para.innerHTML = words.map(function (w) {
      return '<span class="w">' + w.split("").map(function (c) {
        return '<span class="ch">' + c + "</span>";
      }).join("") + "</span>";
    }).join(" ");
    var chars = Array.prototype.slice.call(para.querySelectorAll(".ch"));
    var stickers = gsap.utils.toArray(".scrub-sticker");
    var stickerRots = [-5, 7, -5];
    var isMobile = window.matchMedia("(max-width: 860px)").matches;

    if (reduce) {
      /* No pin, no sweep — everything settled, stickers shown. */
      chars.forEach(function (s) { s.style.color = "#111111"; });
      stickers.forEach(function (st, i) {
        st.style.opacity = "1";
        st.style.transform = "rotate(" + stickerRots[i] + "deg)";
      });
    } else {
      var STEP = 0.06;
      var fillDur = (chars.length - 1) * STEP + 0.42; /* last char settles here */
      var tl = gsap.timeline({
        scrollTrigger: {
          trigger: ".about-teaser",
          start: "top top",
          end: "+=260%",
          scrub: 0.4,
          pin: true,
          anticipatePin: 1
        }
      });
      chars.forEach(function (s, i) {
        var rot = ((i * 37) % 9) - 4;        /* deterministic wobble: -4..+4 deg */
        var yOff = ((i * 53) % 7) - 3;       /* deterministic wobble: -3..+3 %  */
        var pos = i * STEP;
        tl.to(s, { color: "#FF4D00", rotation: rot, yPercent: yOff, duration: .18, ease: "none" }, pos)
          .to(s, { color: "#3A1C0D", duration: .12, ease: "none" }, pos + .18)
          .to(s, { color: "#111111", rotation: 0, yPercent: 0, duration: .12, ease: "none" }, pos + .30);
      });
      if (isMobile) {
        /* Mobile fallback: stickers are a static row under the text (CSS),
           so just show them — no timeline pop-ins. */
        stickers.forEach(function (st, i) {
          gsap.set(st, { opacity: 1, scale: 1, rotation: stickerRots[i] });
        });
      } else {
        /* Stickers pop in as the fill passes their spot in the text. */
        [0.32, 0.62, 0.97].forEach(function (frac, i) {
          if (!stickers[i]) return;
          tl.fromTo(stickers[i],
            { scale: 0, opacity: 0, rotation: stickerRots[i] * 3 },
            { scale: 1, opacity: 1, rotation: stickerRots[i], duration: .4, ease: "back.out(2)" },
            frac * fillDur);
        });
      }
      tl.to({}, { duration: .5 }); /* hold at full black before release */
    }
  }

  /* Horizontal project strip translating left on scroll */
  var strip = document.getElementById("strip");
  if (strip && !reduce) {
    gsap.to(strip, {
      x: function () { return -(strip.scrollWidth - window.innerWidth + 40); },
      ease: "none",
      scrollTrigger: { trigger: ".strip-sec", start: "top bottom", end: "bottom top", scrub: .6 }
    });
  }

  /* Services winding path draw on scroll (stroke-dashoffset scrub) */
  var path = document.getElementById("svc-path");
  if (path) {
    var len = 4000;
    try { len = path.getTotalLength(); } catch (e) { /* keep fallback */ }
    path.style.strokeDasharray = len;
    path.style.strokeDashoffset = reduce ? 0 : len;
    if (!reduce) {
      gsap.to(path, {
        strokeDashoffset: 0, ease: "none",
        scrollTrigger: { trigger: ".services-sec", start: "top 70%", end: "bottom 60%", scrub: .5 }
      });
    }
  }

  /* Section reveals */
  gsap.utils.toArray(".reveal").forEach(function (el) {
    if (reduce) { gsap.set(el, { opacity: 1, y: 0 }); return; }
    gsap.to(el, {
      opacity: 1, y: 0, duration: .9, ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 88%" }
    });
  });

  /* Marquee straighten on scroll */
  var band = document.querySelector(".marquee-band");
  if (band && !reduce) {
    gsap.to(band, {
      y: -14, scale: 1.02, ease: "none",
      scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: .5 }
    });
  }

  /* Hero headline intro */
  var h1 = document.querySelector(".hero h1");
  if (h1 && !reduce) {
    gsap.from(h1, { y: 70, opacity: 0, duration: 1, ease: "power3.out", delay: .95 });
    gsap.from(".hero .sticker", { scale: 0, stagger: .12, duration: .55, ease: "back.out(2.2)", delay: 1.4 });
  }
})();
