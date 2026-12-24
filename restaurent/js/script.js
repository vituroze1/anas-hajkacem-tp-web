
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

hamburger.addEventListener("click", function () {
  
  navLinks.classList.toggle("ouvert");
});


const liens = document.querySelectorAll(".nav-links a");
liens.forEach(function (lien) {
  lien.addEventListener("click", function () {
    navLinks.classList.remove("ouvert");
  });
});


const form = document.getElementById("formReservation");
const message = document.getElementById("message");

form.addEventListener("submit", function (event) {
  event.preventDefault(); 

  const nom = document.getElementById("nom").value.trim();
  const date = document.getElementById("date").value;
  const personnes = document.getElementById("personnes").value;

 
  message.textContent = "";
  message.className = "message";

  
  if (nom === "") {
    afficherMessage("Veuillez saisir votre nom.", "erreur");
    return;
  }


  if (date === "") {
    afficherMessage("Veuillez choisir une date.", "erreur");
    return;
  }

  
  const dateChoisie = new Date(date);
  const aujourdHui = new Date();
  aujourdHui.setHours(0, 0, 0, 0);

  if (dateChoisie < aujourdHui) {
    afficherMessage("La date ne peut pas être dans le passé.", "erreur");
    return;
  }


  if (personnes === "" || Number(personnes) < 1) {
    afficherMessage("Veuillez indiquer un nombre de personnes valide.", "erreur");
    return;
  }


  afficherMessage(
    "Merci " + nom + " ! Votre table pour " + personnes +
    " personne(s) le " + date + " est réservée.",
    "succes"
  );

  form.reset(); 
});


function afficherMessage(texte, type) {
  message.textContent = texte;
  message.className = "message " + type;
}
