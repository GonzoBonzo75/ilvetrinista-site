/* Confronto "prima e dopo": la maniglia segue il cursore (o il dito) e i tasti freccia. */
(function () {
  document.querySelectorAll(".pd").forEach(function (box) {
    var r = box.querySelector('input[type="range"]');
    if (!r) return;
    function aggiorna() { box.style.setProperty("--pos", r.value + "%"); }
    r.addEventListener("input", aggiorna);
    aggiorna();
  });
})();
