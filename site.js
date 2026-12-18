// Section index on project pages: built from each section's <h2>, so new projects get it for free.
// Wide screens show it as a sticky column on the left; narrow screens show it as a row of links.
(function () {
  var article = document.querySelector("article.project");
  if (!article) return;
  var heads = article.querySelectorAll("section > h2");
  if (heads.length < 2) return;

  var nav = document.createElement("nav");
  nav.className = "toc";
  nav.setAttribute("aria-label", "On this page");
  var list = document.createElement("ol");
  var links = [];
  var clicked = null;

  function add(label, target) {
    var li = document.createElement("li");
    var a = document.createElement("a");
    a.href = "#" + target.id;
    a.textContent = label;
    li.appendChild(a);
    list.appendChild(li);
    var link = { a: a, target: target };
    // A clicked section stays highlighted even if the page can't scroll it to the top (short last sections).
    a.addEventListener("click", function () { clicked = link; setTimeout(update, 0); });
    links.push(link);
  }

  var title = article.querySelector("h1");
  if (title) { title.id = title.id || "overview"; add("Overview", title); }
  heads.forEach(function (h) {
    var section = h.parentElement;
    var label = h.textContent.trim();
    section.id = section.id || label.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    add(label, section);
  });

  var heading = document.createElement("p");
  heading.className = "toc-title";
  heading.textContent = "On this page";
  nav.appendChild(heading);
  nav.appendChild(list);

  var layout = document.createElement("div");
  layout.className = "with-toc";
  article.parentNode.insertBefore(layout, article);
  layout.appendChild(nav);
  layout.appendChild(article);

  // Highlight the section being read: the last one whose top has scrolled past a line near the top.
  function update() {
    var line = window.innerHeight * 0.3, current = links[0];
    links.forEach(function (l) { if (l.target.getBoundingClientRect().top <= line) current = l; });
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = links[links.length - 1];
    if (clicked) current = clicked;
    links.forEach(function (l) {
      if (l === current) l.a.setAttribute("aria-current", "true"); else l.a.removeAttribute("aria-current");
    });
  }
  var queued = false;
  window.addEventListener("scroll", function () {
    if (queued) return;
    queued = true;
    requestAnimationFrame(function () { queued = false; update(); });
  }, { passive: true });
  window.addEventListener("resize", update);
  ["wheel", "touchmove", "keydown"].forEach(function (type) {
    window.addEventListener(type, function () { clicked = null; }, { passive: true });
  });
  update();
})();

// Scroll reveals (AOS) and tilting project tiles (vanilla-tilt).
// Both are optional: if a library fails to load, or the visitor prefers reduced motion,
// everything is simply shown without animation.
(function () {
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  if (window.AOS && !reduced) {
    // Elements are marked data-reveal in the HTML, and only get AOS's data-aos attribute here,
    // so they're never left hidden when the library isn't available.
    document.querySelectorAll("[data-reveal]").forEach(function (el) {
      el.setAttribute("data-aos", el.getAttribute("data-reveal") || "fade-up");
    });
    AOS.init({ duration: 700, easing: "ease-out-cubic", once: true, offset: 40 });
  }

  if (window.VanillaTilt && !reduced && finePointer) {
    VanillaTilt.init(document.querySelectorAll(".tile"), {
      max: 6, speed: 600, glare: true, "max-glare": 0.12, scale: 1.015
    });
  }
})();
