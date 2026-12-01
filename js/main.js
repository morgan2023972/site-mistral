document.addEventListener("DOMContentLoaded", () => {
  const burger = document.querySelector(".burger");
  const navLinks = document.querySelector(".nav-links");
  if (burger && navLinks) {
    burger.addEventListener("click", () => navLinks.classList.toggle("open"));
  }

  const yearEls = document.querySelectorAll("[data-year]");
  yearEls.forEach((el) => {
    el.textContent = new Date().getFullYear();
  });

  const forms = document.querySelectorAll("form[data-lead]");
  forms.forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const status = form.querySelector(".form-status");
      const consent = form.querySelector('input[type="checkbox"][required]');
      if (!consent.checked) {
        status.textContent = "Merci de cocher la case de consentement.";
        status.classList.add("error");
        status.style.display = "block";
        return;
      }
      const data = Object.fromEntries(new FormData(form).entries());
      console.info("Lead soumis (à brancher sur votre outil de prospection) :", data);
      form.reset();
      status.textContent = "Merci ! Votre demande est bien enregistrée. Je vous réponds sous 24 h ouvrées.";
      status.classList.remove("error");
      status.style.display = "block";
    });
  });

  const cookieBanner = document.getElementById("cookie-banner");
  if (cookieBanner) {
    if (!localStorage.getItem("cookies-choice")) {
      setTimeout(() => cookieBanner.classList.add("visible"), 800);
    }
    cookieBanner.querySelectorAll("[data-cookie-choice]").forEach((btn) => {
      btn.addEventListener("click", () => {
        localStorage.setItem("cookies-choice", btn.dataset.cookieChoice);
        cookieBanner.classList.remove("visible");
      });
    });
  }
});
