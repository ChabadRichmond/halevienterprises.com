/* Halevi Enterprises */
(function () {
  "use strict";

  /* The header is clear over the hero photograph and turns solid on scroll */
  var header = document.querySelector("[data-header]");
  if (!header) return;

  function update() {
    header.classList.toggle("header--solid", window.scrollY > 40);
  }

  window.addEventListener("scroll", update, { passive: true });
  update();
})();
