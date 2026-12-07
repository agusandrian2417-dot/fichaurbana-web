// Completa enlaces y precios desde config.js.
(function () {
  var C = window.CONFIG || {};
  document.querySelectorAll("[data-enlace]").forEach(function (a) {
    var url = C[a.getAttribute("data-enlace")];
    if (url) a.href = url;
    else if (a.hasAttribute("data-ocultar")) a.hidden = true;
  });
  document.querySelectorAll("[data-precio]").forEach(function (el) {
    var p = (C.precios || {})[el.getAttribute("data-precio")];
    if (p) el.textContent = p;
  });
  // Ko-fi o, si todavía no existe, mensaje por Instagram
  var hayKofi = !!C.kofi;
  document.querySelectorAll("[data-con-kofi]").forEach(function (el) { el.hidden = !hayKofi; });
  document.querySelectorAll("[data-sin-kofi]").forEach(function (el) { el.hidden = hayKofi; });
})();
