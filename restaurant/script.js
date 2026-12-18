const menuToggle = document.getElementById("menu-toggle");
const mainNav = document.getElementById("main-nav");
const navLinks = mainNav.querySelectorAll("a");

const reservationForm = document.getElementById("reservation-form");
const nameInput = document.getElementById("res-name");
const dateInput = document.getElementById("res-date");
const guestsInput = document.getElementById("res-guests");

const nameError = document.getElementById("name-error");
const dateError = document.getElementById("date-error");
const guestsError = document.getElementById("guests-error");
const feedbackEl = document.getElementById("reservation-feedback");

// Empêche de sélectionner une date passée dans le sélecteur
const todayISO = new Date().toISOString().split("T")[0];
dateInput.min = todayISO;

// Menu hamburger (ouverture / fermeture)
menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "✕" : "☰";
});

// Ferme le menu mobile après clic sur un lien
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

// Validation du formulaire de réservation
reservationForm.addEventListener("submit", (event) => {
  event.preventDefault();

  nameError.textContent = "";
  dateError.textContent = "";
  guestsError.textContent = "";
  feedbackEl.textContent = "";
  feedbackEl.className = "feedback";

  const name = nameInput.value.trim();
  const date = dateInput.value;
  const guests = Number(guestsInput.value);
  let isValid = true;

  if (name.length < 2) {
    nameError.textContent = "Veuillez saisir votre nom (au moins 2 caractères).";
    isValid = false;
  }

  if (!date) {
    dateError.textContent = "Veuillez choisir une date de réservation.";
    isValid = false;
  } else if (date < todayISO) {
    dateError.textContent = "La date ne peut pas être dans le passé.";
    isValid = false;
  }

  if (!Number.isInteger(guests) || guests < 1 || guests > 20) {
    guestsError.textContent = "Indiquez un nombre de personnes entre 1 et 20.";
    isValid = false;
  }

  if (!isValid) {
    feedbackEl.textContent = "Veuillez corriger les champs signalés.";
    feedbackEl.classList.add("error");
    return;
  }

  feedbackEl.textContent = `Réservation confirmée pour ${guests} personne(s) au nom de ${name} le ${date}.`;
  feedbackEl.classList.add("success");
  reservationForm.reset();
  guestsInput.value = "2";
});