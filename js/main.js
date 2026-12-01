/* Amer Web — interactions (aucune donnée saisie n'est loggée) */
(function () {
  "use strict";

  /* Menu mobile : aria-expanded, libellé changeant, fermeture avec Échap */
  var menuButton = document.querySelector("[data-menu-button]");
  var menu = document.querySelector("[data-menu]");

  if (menuButton && menu) {
    var setOpen = function (open) {
      menuButton.setAttribute("data-open", open ? "true" : "false");
      menuButton.setAttribute("aria-expanded", open ? "true" : "false");
      menu.setAttribute("data-open", open ? "true" : "false");
    };

    setOpen(false);

    menuButton.addEventListener("click", function () {
      setOpen(menuButton.getAttribute("aria-expanded") !== "true");
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        menuButton.focus();
      }
    });
  }

  /* Formulaire de contact : honeypot + délai minimal, POST vers /api/contact.php */
  var form = document.querySelector("[data-contact]");

  if (form) {
    var status = form.querySelector("[data-status]");
    var openedAt = Date.now();
    var MIN_FILL_MS = 3000;

    var showStatus = function (message) {
      status.textContent = message;
    };

    var markInvalid = function (field, invalid) {
      if (field) {
        field.setAttribute("aria-invalid", invalid ? "true" : "false");
      }
    };

    form.querySelectorAll("input, textarea").forEach(function (field) {
      field.addEventListener("input", function () {
        markInvalid(field, false);
        showStatus("");
      });
      field.addEventListener("invalid", function () {
        markInvalid(field, true);
      });
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      /* Champ piège rempli : robot, on ignore silencieusement */
      if (form.elements.website && form.elements.website.value !== "") {
        return;
      }

      /* Rempli trop vite : on n'envoie pas et on ne révèle pas le piège */
      if (Date.now() - openedAt < MIN_FILL_MS) {
        showStatus("Votre demande n\u2019a pas pu \u00eatre envoy\u00e9e. V\u00e9rifiez les champs puis r\u00e9essayez.");
        return;
      }

      var submitButton = form.querySelector("button[type='submit']");
      if (submitButton) {
        submitButton.disabled = true;
      }

      fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" }
      })
        .then(function (response) {
          if (!response.ok) {
            throw new Error("http " + response.status);
          }
          window.location.assign("/contact/merci/");
        })
        .catch(function () {
          if (submitButton) {
            submitButton.disabled = false;
          }
          showStatus(
            "L\u2019envoi a \u00e9chou\u00e9. V\u00e9rifiez votre connexion puis r\u00e9essayez, ou \u00e9crivez-moi directement \u00e0 contact@[domaine]."
          );
        });
    });
  }

  /* Année du pied de page */
  var year = document.querySelector("[data-year]");
  if (year) {
    year.textContent = String(new Date().getFullYear());
  }
})();
