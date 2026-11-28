/* Two26 Clone — main.js: loader, header, overlay, FAQ, deck, marquee, card blob */
(function () {
  "use strict";
  var hasGsap = typeof gsap !== "undefined";

  /* Loader wipe */
  window.addEventListener("load", function () {
    setTimeout(function () {
      var l = document.getElementById("loader");
      if (l) l.classList.add("done");
    }, 900);
  });
  setTimeout(function () { var l = document.getElementById("loader"); if (l) l.classList.add("done"); }, 3500);

  /* Header behaviour */
  var header = document.querySelector("header.site");
  window.addEventListener("scroll", function () {
    if (header) header.classList.toggle("scrolled", window.scrollY > 40);
  }, { passive: true });

  /* Let's Talk overlay with GSAP letter stagger */
  var talk = document.getElementById("talk");
  function splitLetters(el) {
    if (!el || el.dataset.split) return;
    el.dataset.split = "1";
    el.innerHTML = el.textContent.split("").map(function (c) {
      return c === " " ? " " : '<span class="lt">' + c + "</span>";
    }).join("");
  }
  function openTalk(e) {
    if (e) e.preventDefault();
    if (!talk) return;
    var h = talk.querySelector("h2");
    splitLetters(h);
    talk.classList.add("open");
    document.body.style.overflow = "hidden";
    if (hasGsap && h) {
      gsap.fromTo(h.querySelectorAll(".lt"),
        { y: 60, rotate: 8, opacity: 0, color: "#F6CDBF" },
        { y: 0, rotate: 0, opacity: 1, color: "#FFF6EC", duration: .7, stagger: .018, ease: "back.out(1.6)", delay: .25 });
    }
  }
  function closeTalk() {
    if (!talk) return;
    talk.classList.remove("open");
    document.body.style.overflow = "";
  }
  document.querySelectorAll("[data-talk]").forEach(function (b) { b.addEventListener("click", openTalk); });
  document.querySelectorAll("[data-close-talk]").forEach(function (b) { b.addEventListener("click", closeTalk); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeTalk(); });

  /* FAQ accordion — single-open */
  document.querySelectorAll(".faq-item").forEach(function (item) {
    var btn = item.querySelector(".faq-q");
    if (!btn) return;
    btn.addEventListener("click", function () {
      var wasOpen = item.classList.contains("open");
      document.querySelectorAll(".faq-item.open").forEach(function (i) { i.classList.remove("open"); });
      if (!wasOpen) item.classList.add("open");
    });
  });

  /* Testimonial deck — click front card to cycle */
  var deck = document.getElementById("deck");
  if (deck) {
    var cards = Array.prototype.slice.call(deck.querySelectorAll(".tcard"));
    var segs = document.querySelectorAll(".deck-progress i");
    var order = cards.slice();
    function layout() {
      order.forEach(function (c, i) {
        c.style.transform = "rotate(" + (i * -3.5) + "deg) translateY(" + (i * 8) + "px)";
        c.style.zIndex = String(order.length - i);
        c.style.opacity = i > 3 ? "0" : "1";
        c.style.pointerEvents = i === 0 ? "auto" : "none";
      });
      var frontIdx = cards.indexOf(order[0]);
      segs.forEach(function (s, i) { s.classList.toggle("on", i === frontIdx); });
    }
    cards.forEach(function (c) {
      c.addEventListener("click", function () {
        if (order[0] !== c) return;
        order.push(order.shift());
        layout();
      });
    });
    layout();
  }

  /* Marquee loop animation (SVG textPath offset) */
  var mp = document.getElementById("marquee-path-text");
  if (mp) {
    var off = 0;
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduce) {
      (function tick() {
        off = (off + 0.6) % 100;
        mp.setAttribute("startOffset", off + "%");
        requestAnimationFrame(tick);
      })();
    }
  }

  /* Project card hover blob — grows from hover point (CSS fallback of WebGL blob) */
  document.querySelectorAll(".card-art").forEach(function (art) {
    var blob = art.querySelector(".blob");
    if (!blob) return;
    art.addEventListener("pointerenter", function (e) {
      var r = art.getBoundingClientRect();
      blob.style.left = (e.clientX - r.left) + "px";
      blob.style.top = (e.clientY - r.top) + "px";
      blob.style.transition = "transform .7s cubic-bezier(.22,1,.36,1)";
      blob.style.transform = "translate(-50%,-50%) scale(90)";
    });
    art.addEventListener("pointermove", function (e) {
      var r = art.getBoundingClientRect();
      blob.style.left = (e.clientX - r.left) + "px";
      blob.style.top = (e.clientY - r.top) + "px";
    });
    art.addEventListener("pointerleave", function () {
      blob.style.transform = "translate(-50%,-50%) scale(0)";
    });
  });
})();
