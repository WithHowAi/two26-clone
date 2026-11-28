/* Two26 Clone — webgl.js: Three.js hero rings scene.
   Thin orange rings drifting slowly behind the hero illustration, with
   scroll parallax. Graceful fallback: hide canvas if WebGL unavailable.
   Pauses when the hero is off-screen (IntersectionObserver). */
(function () {
  "use strict";
  var canvas = document.getElementById("webgl-rings");
  if (!canvas) return;
  if (typeof THREE === "undefined") { canvas.style.display = "none"; return; }

  var renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
  } catch (e) {
    canvas.style.display = "none";
    return;
  }
  if (!renderer.getContext()) { canvas.style.display = "none"; return; }

  var scene = new THREE.Scene();
  var camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
  camera.position.z = 14;

  var mat = new THREE.MeshBasicMaterial({ color: 0xff5400, transparent: true, opacity: 0.55, side: THREE.DoubleSide });
  var rings = [];
  var specs = [
    { x: -8.5, y: 1.5, r: 3.4 }, { x: 8.5, y: 2.2, r: 2.8 }, { x: -7.2, y: -2.6, r: 2.1 },
    { x: 7.4, y: -2.2, r: 3.8 }, { x: 0, y: 3.4, r: 1.5 }, { x: -10.5, y: -0.5, r: 1.8 }
  ];
  specs.forEach(function (s, i) {
    var geo = new THREE.TorusGeometry(s.r, 0.022, 8, 128);
    var mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(s.x, s.y, -i * 0.4);
    mesh.rotation.x = 0.25 + i * 0.12;
    mesh.userData.baseY = s.y;
    mesh.userData.speed = 0.12 + i * 0.05;
    scene.add(mesh);
    rings.push(mesh);
  });

  function resize() {
    var hero = canvas.parentElement;
    var w = hero.clientWidth, h = hero.clientHeight;
    renderer.setSize(w, h, false);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  resize();
  window.addEventListener("resize", resize);

  var visible = true;
  new IntersectionObserver(function (entries) {
    visible = entries[0].isIntersecting;
  }, { threshold: 0.02 }).observe(canvas.parentElement);

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var clock = new THREE.Clock();
  (function loop() {
    requestAnimationFrame(loop);
    if (!visible) return;
    var t = reduce ? 0 : clock.getElapsedTime();
    var parallax = window.scrollY * 0.0016;
    rings.forEach(function (r, i) {
      r.rotation.z = t * r.userData.speed * 0.4;
      r.rotation.y = Math.sin(t * r.userData.speed + i) * 0.22;
      r.position.y = r.userData.baseY + Math.sin(t * 0.5 + i * 1.7) * 0.18 + parallax * (1 + i * 0.22);
    });
    renderer.render(scene, camera);
  })();
})();
