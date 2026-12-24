

const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

hamburger.addEventListener("click", function () {
  navLinks.classList.toggle("ouvert");
});


document.querySelectorAll(".nav-links a").forEach(function (lien) {
  lien.addEventListener("click", function () {
    navLinks.classList.remove("ouvert");
  });
});


const btnTheme = document.getElementById("btnTheme");


if (localStorage.getItem("theme") === "sombre") {
  document.body.classList.add("sombre");
  btnTheme.textContent = "☀️";
}

btnTheme.addEventListener("click", function () {
  document.body.classList.toggle("sombre");

  if (document.body.classList.contains("sombre")) {
    btnTheme.textContent = "☀️";
    localStorage.setItem("theme", "sombre");
  } else {
    btnTheme.textContent = "🌙";
    localStorage.setItem("theme", "clair");
  }
});


const btnHaut = document.getElementById("btnHaut");

window.addEventListener("scroll", function () {
  if (window.scrollY > 300) {
    btnHaut.classList.add("visible");
  } else {
    btnHaut.classList.remove("visible");
  }
});

btnHaut.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});


window.addEventListener("load", function () {
  document.querySelectorAll(".barre-remplie").forEach(function (barre) {
    const niveau = barre.dataset.niveau;
    
    setTimeout(function () {
      barre.style.width = niveau + "%";
    }, 200);
  });
});


const formContact = document.getElementById("formContact");
const messageForm = document.getElementById("messageForm");

formContact.addEventListener("submit", function (event) {
  event.preventDefault();

  const nom = document.getElementById("nom").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  messageForm.textContent = "";
  messageForm.className = "message";

  if (nom === "") {
    afficherMessageForm("Veuillez saisir votre nom.", "erreur");
    return;
  }

  
  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!regexEmail.test(email)) {
    afficherMessageForm("Veuillez saisir un email valide.", "erreur");
    return;
  }

  if (message.length < 10) {
    afficherMessageForm("Le message doit contenir au moins 10 caractères.", "erreur");
    return;
  }

  afficherMessageForm("Merci " + nom + " ! Votre message a bien été envoyé (simulation).", "succes");
  formContact.reset();
});

function afficherMessageForm(texte, type) {
  messageForm.textContent = texte;
  messageForm.className = "message " + type;
}
