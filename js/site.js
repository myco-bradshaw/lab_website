/* Spore print generator, nav and publication filter.
   No dependencies. */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Spore prints ----------
     A real print is a disk of deposited spores with pale radial
     lines where the gill edges sat over the paper, a bare centre
     under the stipe and a soft, uneven outer margin.
     Any <svg class="spore-print"> gets one; add data-animate to
     have it spread outward on load. */
  var NS = "http://www.w3.org/2000/svg";
  var el = function (name, attrs) {
    var n = document.createElementNS(NS, name);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    return n;
  };
  var rand = function (a, b) { return a + Math.random() * (b - a); };

  function drawPrint(svg, idx) {
    var R = 190, STIPE = 20, id = "sp" + idx;
    var ink = svg.dataset.ink || "#3b2433";
    var gap = svg.dataset.gap || "#f5f6f3";
    var animate = svg.hasAttribute("data-animate") && !reduceMotion;
    var defs = el("defs", {});

    var grad = el("radialGradient", { id: id + "g", cx: "0", cy: "0", r: R, gradientUnits: "userSpaceOnUse" });
    [[0, 0.15], [0.14, 0.55], [0.32, 0.95], [0.72, 0.9], [0.92, 0.55], [1, 0]].forEach(function (s) {
      grad.appendChild(el("stop", { offset: s[0], "stop-color": ink, "stop-opacity": s[1] }));
    });
    defs.appendChild(grad);

    var pts = [], N = 180, p1 = rand(0, 6.28), p2 = rand(0, 6.28);
    for (var i = 0; i < N; i++) {
      var t = (i / N) * Math.PI * 2;
      var r = R * (0.95 + 0.025 * Math.sin(t * 3 + p1) + 0.018 * Math.sin(t * 7 + p2) + rand(-0.006, 0.006));
      pts.push((Math.cos(t) * r).toFixed(1) + "," + (Math.sin(t) * r).toFixed(1));
    }
    var clip = el("clipPath", { id: id + "c" });
    clip.appendChild(el("polygon", { points: pts.join(" ") }));
    defs.appendChild(clip);

    var mask = el("mask", { id: id + "m" });
    var reveal = el("circle", { cx: 0, cy: 0, r: animate ? 0 : R + 20, fill: "#fff" });
    mask.appendChild(reveal);
    defs.appendChild(mask);
    svg.appendChild(defs);

    var g = el("g", { "clip-path": "url(#" + id + "c)", mask: "url(#" + id + "m)" });
    g.appendChild(el("circle", { cx: 0, cy: 0, r: R, fill: "url(#" + id + "g)" }));

    // Gills: full-length lamellae with shorter lamellulae between them.
    var lines = el("g", { stroke: gap, "stroke-linecap": "round" });
    var GILLS = Math.round(rand(64, 84));
    for (var j = 0; j < GILLS * 4; j++) {
      var a = (j / (GILLS * 4)) * Math.PI * 2 + rand(-0.004, 0.004);
      var tier = j % 4 === 0 ? 0 : (j % 2 === 0 ? 1 : 2);
      var r0 = [STIPE + 4, R * 0.42, R * 0.68][tier] + rand(-4, 4);
      var w = [rand(1.3, 1.9), rand(1.0, 1.5), rand(0.7, 1.1)][tier];
      lines.appendChild(el("line", {
        x1: (Math.cos(a) * r0).toFixed(2), y1: (Math.sin(a) * r0).toFixed(2),
        x2: (Math.cos(a) * R).toFixed(2), y2: (Math.sin(a) * R).toFixed(2),
        "stroke-width": w.toFixed(2), "stroke-opacity": rand(0.55, 0.95).toFixed(2)
      }));
    }
    g.appendChild(lines);
    g.appendChild(el("circle", { cx: 0, cy: 0, r: STIPE, fill: gap }));
    svg.appendChild(g);

    if (animate) {
      var start = null, DUR = 1800;
      var step = function (ts) {
        if (start === null) start = ts;
        var p = Math.min((ts - start) / DUR, 1);
        reveal.setAttribute("r", ((1 - Math.pow(1 - p, 3)) * (R + 20)).toFixed(1));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }
  }
  document.querySelectorAll("svg.spore-print").forEach(drawPrint);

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
