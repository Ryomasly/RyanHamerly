(function () {
  var toggle = document.querySelector(".nav-toggle");
  var links = document.querySelector("#nav-links");

  function setOpen(open) {
    if (!toggle || !links) return;
    links.classList.toggle("is-open", open);
    document.body.classList.toggle("nav-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    var label = toggle.querySelector(".nav-toggle-label");
    if (label) label.textContent = open ? "Close menu" : "Open menu";
  }

  if (toggle && links) {
    toggle.addEventListener("click", function () {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });
    links.addEventListener("click", function (event) {
      var link = event.target.closest("a");
      if (!link) return;
      var href = link.getAttribute("href");
      if (!href || href.charAt(0) !== "#") return;
      event.preventDefault();
      setOpen(false);
      var target = document.querySelector(href);
      if (!target) return;
      var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      target.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
      if (history.pushState) history.pushState(null, "", href);
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var revealables = document.querySelectorAll(".reveal");
  if (!reduced && "IntersectionObserver" in window && revealables.length) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    revealables.forEach(function (el) {
      var rect = el.getBoundingClientRect();
      var inView = rect.top < window.innerHeight * 0.92 && rect.bottom > 0;
      el.classList.add("reveal-pending");
      if (inView) el.classList.add("is-in");
      else observer.observe(el);
    });
  }

  var navAnchors = Array.prototype.slice.call(
    document.querySelectorAll('#nav-links a[href^="#"]')
  );
  var sections = navAnchors
    .map(function (anchor) {
      return document.querySelector(anchor.getAttribute("href"));
    })
    .filter(Boolean);

  if (sections.length && navAnchors.length) {
    var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    function setCurrent() {
      var currentId = null;
      sections.forEach(function (section) {
        var rect = section.getBoundingClientRect();
        var line = Math.max(120, Math.round(window.innerHeight * 0.28));
        if (rect.top <= line && rect.bottom > line) currentId = section.id;
      });
      navAnchors.forEach(function (anchor) {
        if (anchor.getAttribute("href") === "#" + currentId) {
          anchor.setAttribute("aria-current", "location");
        } else {
          anchor.removeAttribute("aria-current");
        }
      });
    }
    setCurrent();
    window.addEventListener("scroll", setCurrent, { passive: true });
    window.addEventListener("hashchange", function () {
      if (reduceMotion) setCurrent();
      else window.setTimeout(setCurrent, 400);
    });
  }
})();
