// ===== MENU HAMBURGER =====
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

hamburger.addEventListener("click", function () {
  // On ajoute ou retire la classe "ouvert" pour afficher/cacher le menu
  navLinks.classList.toggle("ouvert");
});

// Fermer le menu quand on clique sur un lien (utile sur mobile)
const liens = document.querySelectorAll(".nav-links a");
liens.forEach(function (lien) {
  lien.addEventListener("click", function () {
    navLinks.classList.remove("ouvert");
  });
});

// ===== VALIDATION DU FORMULAIRE DE RÉSERVATION =====
const form = document.getElementById("formReservation");
const message = document.getElementById("message");

form.addEventListener("submit", function (event) {
  event.preventDefault(); // Empêche le rechargement de la page

  const nom = document.getElementById("nom").value.trim();
  const date = document.getElementById("date").value;
  const personnes = document.getElementById("personnes").value;

  // Réinitialiser le message
  message.textContent = "";
  message.className = "message";

  // Vérification 1 : nom vide
  if (nom === "") {
    afficherMessage("Veuillez saisir votre nom.", "erreur");
    return;
  }

  // Vérification 2 : date vide
  if (date === "") {
    afficherMessage("Veuillez choisir une date.", "erreur");
    return;
  }

  // Vérification 3 : date dans le passé
  const dateChoisie = new Date(date);
  const aujourdHui = new Date();
  aujourdHui.setHours(0, 0, 0, 0);

  if (dateChoisie < aujourdHui) {
    afficherMessage("La date ne peut pas être dans le passé.", "erreur");
    return;
  }

  // Vérification 4 : nombre de personnes
  if (personnes === "" || Number(personnes) < 1) {
    afficherMessage("Veuillez indiquer un nombre de personnes valide.", "erreur");
    return;
  }

  // Si tout est correct
  afficherMessage(
    "Merci " + nom + " ! Votre table pour " + personnes +
    " personne(s) le " + date + " est réservée.",
    "succes"
  );

  form.reset(); // Vider le formulaire
});

// Fonction utilitaire pour afficher un message
function afficherMessage(texte, type) {
  message.textContent = texte;
  message.className = "message " + type;
}
