/* Simbología · Irán — interactivity */
(function () {
  "use strict";

  /* ---------- Scroll progress bar ---------- */
  var bar = document.getElementById("progress-bar");
  function updateProgress() {
    var h = document.documentElement;
    var scrolled = h.scrollTop / (h.scrollHeight - h.clientHeight);
    if (bar) bar.style.width = (scrolled * 100) + "%";
  }
  window.addEventListener("scroll", updateProgress, { passive: true });
  updateProgress();

  /* ---------- Mobile nav toggle ---------- */
  var toggle = document.getElementById("nav-toggle");
  var nav = document.querySelector(".nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---------- Reveal-on-scroll ---------- */
  var revealEls = [];
  document.querySelectorAll(
    ".scrolly-text, .scrolly-visual, .block-inner > *, .g-item, .card, .dual-item, .tl-col"
  ).forEach(function (el) {
    el.classList.add("reveal");
    revealEls.push(el);
  });

  if ("IntersectionObserver" in window) {
    var revealObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          revealObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    revealEls.forEach(function (el) { revealObs.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---------- Active section in nav ---------- */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".nav a"));
  var sections = navLinks
    .map(function (a) { return document.querySelector(a.getAttribute("href")); })
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    var navObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var id = entry.target.id;
          navLinks.forEach(function (a) {
            a.classList.toggle("active", a.getAttribute("href") === "#" + id);
          });
        }
      });
    }, { threshold: 0.4, rootMargin: "-30% 0px -50% 0px" });
    sections.forEach(function (s) { navObs.observe(s); });
  }

  /* ---------- Lightbox ---------- */
  var lb = document.getElementById("lightbox");
  var lbImg = lb ? lb.querySelector("img") : null;
  var lbCap = lb ? lb.querySelector(".lightbox-caption") : null;
  var lbClose = lb ? lb.querySelector(".lightbox-close") : null;

  function openLightbox(src, alt, caption) {
    if (!lb) return;
    lbImg.src = src;
    lbImg.alt = alt || "";
    lbCap.textContent = caption || alt || "";
    lb.classList.add("open");
    lb.setAttribute("aria-hidden", "false");
  }
  function closeLightbox() {
    if (!lb) return;
    lb.classList.remove("open");
    lb.setAttribute("aria-hidden", "true");
    lbImg.src = "";
  }
  if (lb) {
    // Any image inside a figure (except the hero & map screenshot are fine too) is zoomable
    document.querySelectorAll("figure img, .compare img, .map-photo img").forEach(function (img) {
      img.addEventListener("click", function () {
        var fig = img.closest("figure");
        var cap = fig ? fig.querySelector("figcaption") : null;
        openLightbox(img.src, img.alt, cap ? cap.textContent : img.alt);
      });
    });
    lbClose.addEventListener("click", closeLightbox);
    lb.addEventListener("click", function (e) {
      if (e.target === lb) closeLightbox();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeLightbox();
    });
  }

  /* ---------- Leaflet map ---------- */
  var mapEl = document.getElementById("map");
  if (mapEl && window.L) {
    // Plaza de la Revolución (Maydan-e Enqelab), Tehran
    var plaza = [35.7008, 51.3940];
    // University of Tehran main campus (just north)
    var university = [35.7039, 51.3934];

    var map = L.map("map", { scrollWheelZoom: false }).setView(plaza, 16);

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);

    // enable wheel zoom only after click (so the page can scroll over the map)
    map.on("click", function () { map.scrollWheelZoom.enable(); });
    map.on("mouseout", function () { map.scrollWheelZoom.disable(); });

    var redIcon = L.divIcon({
      className: "",
      html: '<div style="width:18px;height:18px;border-radius:50%;background:#c2362f;border:3px solid #fff;box-shadow:0 0 0 2px rgba(0,0,0,.3)"></div>',
      iconSize: [18, 18],
      iconAnchor: [9, 9]
    });

    L.marker(plaza, { icon: redIcon }).addTo(map)
      .bindPopup(
        "<strong>Plaza de la Revolución</strong><br>" +
        "Maydān-e Enqelāb, Teherán.<br>" +
        "Lugar donde se instaló el cartel. Zona central y muy concurrida, símbolo de la Revolución Islámica de 1979 (antes albergaba una estatua monárquica)."
      )
      .openPopup();

    L.marker(university).addTo(map)
      .bindPopup(
        "<strong>Universidad de Teherán</strong><br>" +
        "Junto a la plaza, cerca de editoriales y librerías —mencionada en el análisis."
      );
  }
})();
