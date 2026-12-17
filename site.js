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
