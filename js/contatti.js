/* Modulo "Alziamo la saracinesca?" — invio tramite Web3Forms (servizio gratuito).
   Per attivarlo: richiedere la chiave su https://web3forms.com con l'email che deve
   ricevere le richieste e incollarla qui sotto (la chiave è pubblica per natura). */
(function () {
  var ACCESS_KEY = "01019566-48fe-4a1d-8bef-20c5ff774890";
  var ENDPOINT = "https://api.web3forms.com/submit";

  var form = document.getElementById("modulo");
  var grazie = document.getElementById("grazie");
  var esito = document.getElementById("esito");
  var ricomincia = document.getElementById("ricomincia");
  if (!form) return;

  function mostra(testo) {
    esito.textContent = testo;
    esito.hidden = false;
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    esito.hidden = true;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    if (ACCESS_KEY.indexOf("INSERISCI") === 0) {
      mostra("Il modulo non è ancora attivo. Scrivici a info@ilvetrinista.it.");
      return;
    }
    form.elements.access_key.value = ACCESS_KEY;
    var bottone = form.querySelector('button[type="submit"]');
    bottone.disabled = true;
    bottone.textContent = "Invio in corso…";
    fetch(ENDPOINT, { method: "POST", headers: { Accept: "application/json" }, body: new FormData(form) })
      .then(function (r) { return r.json(); })
      .then(function (dati) {
        if (!dati.success) throw new Error(dati.message || "errore");
        form.reset();
        form.hidden = true;
        grazie.hidden = false;
        grazie.focus && grazie.setAttribute("tabindex", "-1");
        grazie.focus && grazie.focus();
      })
      .catch(function () {
        mostra("Non siamo riusciti a inviare il messaggio. Riprova tra poco o scrivici a info@ilvetrinista.it.");
      })
      .then(function () {
        bottone.disabled = false;
        bottone.textContent = "Invia la richiesta";
      });
  });

  if (ricomincia) {
    ricomincia.addEventListener("click", function () {
      grazie.hidden = true;
      form.hidden = false;
      form.querySelector("input, textarea").focus();
    });
  }
})();
