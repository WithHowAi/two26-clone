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

  /* Word-by-word About scrub: peach -> orange -> black */
  var para = document.querySelector(".scrub-para");
  if (para) {
    var words = para.textContent.trim().split(/\s+/);
    para.innerHTML = words.map(function (w) { return '<span class="w">' + w + "</span>"; }).join(" ");
    var spans = para.querySelectorAll(".w");
    if (reduce) {
      spans.forEach(function (s) { s.style.color = "#111"; });
    } else {
      var tl = gsap.timeline({
        scrollTrigger: { trigger: para, start: "top 80%", end: "bottom 45%", scrub: .4 }
      });
      spans.forEach(function (s, i) {
        tl.to(s, { color: "#FF5400", rotate: -2, duration: .4, ease: "none" }, i * .35)
          .to(s, { color: "#111111", rotate: 0, duration: .4, ease: "none" }, i * .35 + .45);
      });
    }
    gsap.utils.toArray(".about-stickers .sticker").forEach(function (st, i) {
      gsap.from(st, {
        scale: 0, rotate: -14, ease: "back.out(2)", duration: .5,
        scrollTrigger: { trigger: para, start: "top " + (62 - i * 6) + "%" }
      });
    });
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
