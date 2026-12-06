/* Spore print generator, nav and publication filter.
   No dependencies. */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Spore print ----------
     A real print is a disk of deposited spores with pale radial
     lines where the gill edges sat over the paper, a bare centre
     under the stipe and a soft, uneven outer margin. */
  var svg = document.getElementById("spore-print");
  if (svg) {
    var NS = "http://www.w3.org/2000/svg";
    var R = 190;          // cap radius
    var STIPE = 20;       // bare centre
    var el = function (name, attrs) {
      var n = document.createElementNS(NS, name);
      for (var k in attrs) n.setAttribute(k, attrs[k]);
      return n;
    };
    var rand = function (a, b) { return a + Math.random() * (b - a); };

    var defs = el("defs", {});
    // Density falls off toward the margin and near the stipe.
    var grad = el("radialGradient", { id: "deposit", cx: "0", cy: "0", r: R, gradientUnits: "userSpaceOnUse" });
    [[0, 0.15], [0.14, 0.55], [0.32, 0.95], [0.72, 0.9], [0.92, 0.55], [1, 0]].forEach(function (s) {
      grad.appendChild(el("stop", { offset: s[0], "stop-color": "#3b2433", "stop-opacity": s[1] }));
    });
    defs.appendChild(grad);

    // Uneven margin via a noisy outline.
    var pts = [], N = 180, phase1 = rand(0, 6.28), phase2 = rand(0, 6.28);
    for (var i = 0; i < N; i++) {
      var t = (i / N) * Math.PI * 2;
      var r = R * (0.95 + 0.025 * Math.sin(t * 3 + phase1) + 0.018 * Math.sin(t * 7 + phase2) + rand(-0.006, 0.006));
      pts.push((Math.cos(t) * r).toFixed(1) + "," + (Math.sin(t) * r).toFixed(1));
    }
    var clip = el("clipPath", { id: "margin" });
    clip.appendChild(el("polygon", { points: pts.join(" ") }));
    defs.appendChild(clip);

    // Growing reveal mask: the print "drops" outward from the stipe.
    var mask = el("mask", { id: "reveal" });
    var revealCircle = el("circle", { cx: 0, cy: 0, r: reduceMotion ? R + 20 : 0, fill: "#fff" });
    mask.appendChild(revealCircle);
    defs.appendChild(mask);
    svg.appendChild(defs);

    var g = el("g", { "clip-path": "url(#margin)", mask: "url(#reveal)" });
    g.appendChild(el("circle", { cx: 0, cy: 0, r: R, fill: "url(#deposit)" }));

    // Gills: full-length lamellae with shorter lamellulae between them.
    var lines = el("g", { stroke: "#f5f6f3", "stroke-linecap": "round" });
    var GILLS = Math.round(rand(64, 84));
    for (var j = 0; j < GILLS * 4; j++) {
      var a = (j / (GILLS * 4)) * Math.PI * 2 + rand(-0.004, 0.004);
      var tier = j % 4 === 0 ? 0 : (j % 2 === 0 ? 1 : 2);
      var r0 = [STIPE + 4, R * 0.42, R * 0.68][tier] + rand(-4, 4);
      var w = [rand(1.3, 1.9), rand(1.0, 1.5), rand(0.7, 1.1)][tier];
      // gills thin toward the margin: draw as two strokes
      lines.appendChild(el("line", {
        x1: (Math.cos(a) * r0).toFixed(2), y1: (Math.sin(a) * r0).toFixed(2),
        x2: (Math.cos(a) * R).toFixed(2), y2: (Math.sin(a) * R).toFixed(2),
        "stroke-width": w.toFixed(2), "stroke-opacity": rand(0.55, 0.95).toFixed(2)
      }));
    }
    g.appendChild(lines);
    g.appendChild(el("circle", { cx: 0, cy: 0, r: STIPE, fill: "#f5f6f3" }));
    svg.appendChild(g);

    if (!reduceMotion) {
      var start = null, DUR = 1800;
      var step = function (ts) {
        if (start === null) start = ts;
        var p = Math.min((ts - start) / DUR, 1);
        var eased = 1 - Math.pow(1 - p, 3);
        revealCircle.setAttribute("r", (eased * (R + 20)).toFixed(1));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }
  }

  /* ---------- Mobile nav ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.textContent = open ? "Close" : "Menu";
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.textContent = "Menu";
      }
    });
  }

  /* ---------- Current section in nav ---------- */
  if ("IntersectionObserver" in window && nav) {
    var links = {};
    nav.querySelectorAll("a").forEach(function (a) { links[a.getAttribute("href").slice(1)] = a; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting && links[en.target.id]) {
          Object.keys(links).forEach(function (k) { links[k].removeAttribute("aria-current"); });
          links[en.target.id].setAttribute("aria-current", "true");
        }
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    document.querySelectorAll("main section[id]").forEach(function (s) { io.observe(s); });
  }

  /* ---------- Publication filter ---------- */
  var pubSection = document.getElementById("publications");
  if (pubSection) {
    pubSection.querySelectorAll(".filter button").forEach(function (btn) {
      btn.addEventListener("click", function () {
        pubSection.querySelectorAll(".filter button").forEach(function (b) { b.setAttribute("aria-pressed", "false"); });
        btn.setAttribute("aria-pressed", "true");
        pubSection.classList.toggle("pubs-filtered", btn.dataset.filter === "first");
      });
    });
  }

  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
})();
