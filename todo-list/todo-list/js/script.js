// ===== SÉLECTION DES ÉLÉMENTS =====
const formAjout = document.getElementById("formAjout");
const inputTache = document.getElementById("nouvelleTache");
const listeTaches = document.getElementById("listeTaches");
const messageVide = document.getElementById("messageVide");
const compteur = document.getElementById("compteur");
const boutonsFiltre = document.querySelectorAll(".filtre");

// ===== ÉTAT DE L'APPLICATION =====
// On récupère les tâches depuis localStorage (ou un tableau vide)
let taches = JSON.parse(localStorage.getItem("taches")) || [];
let filtreActif = "toutes"; // "toutes" | "actives" | "terminees"

// ===== FONCTION : SAUVEGARDER DANS LOCALSTORAGE =====
function sauvegarder() {
  localStorage.setItem("taches", JSON.stringify(taches));
}

// ===== FONCTION : AFFICHER LES TÂCHES =====
function afficherTaches() {
  // Vider la liste avant de la reconstruire
  listeTaches.innerHTML = "";

  // Filtrer selon le bouton actif
  let tachesAffichees = taches;
  if (filtreActif === "actives") {
    tachesAffichees = taches.filter(function (t) { return !t.terminee; });
  } else if (filtreActif === "terminees") {
    tachesAffichees = taches.filter(function (t) { return t.terminee; });
  }

  // Afficher ou masquer le message "Aucune tâche"
  if (tachesAffichees.length === 0) {
    messageVide.classList.remove("cache");
  } else {
    messageVide.classList.add("cache");
  }

  // Créer un <li> pour chaque tâche
  tachesAffichees.forEach(function (tache) {
    const li = document.createElement("li");
    li.className = "tache" + (tache.terminee ? " terminee" : "");
    li.dataset.id = tache.id;

    // Checkbox pour marquer comme terminée
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = tache.terminee;
    checkbox.setAttribute("aria-label", "Marquer comme terminée");
    checkbox.addEventListener("change", function () {
      basculerTache(tache.id);
    });

    // Texte de la tâche
    const texte = document.createElement("span");
    texte.className = "texte";
    texte.textContent = tache.texte;

    // Bouton supprimer
    const btnSuppr = document.createElement("button");
    btnSuppr.className = "btn-supprimer";
    btnSuppr.textContent = "🗑️";
    btnSuppr.setAttribute("aria-label", "Supprimer la tâche");
    btnSuppr.addEventListener("click", function () {
      supprimerTache(tache.id);
    });

    li.appendChild(checkbox);
    li.appendChild(texte);
    li.appendChild(btnSuppr);
    listeTaches.appendChild(li);
  });

  // Mettre à jour le compteur (tâches non terminées)
  const restantes = taches.filter(function (t) { return !t.terminee; }).length;
  compteur.textContent = restantes + (restantes > 1 ? " tâches restantes" : " tâche restante");
}

// ===== FONCTION : AJOUTER UNE TÂCHE =====
function ajouterTache(texte) {
  const nouvelleTache = {
    id: Date.now(),        // identifiant unique
    texte: texte,
    terminee: false
  };
  taches.push(nouvelleTache);
  sauvegarder();
  afficherTaches();
}

// ===== FONCTION : BASCULER (terminée / non terminée) =====
function basculerTache(id) {
  taches = taches.map(function (t) {
    if (t.id === id) {
      return { id: t.id, texte: t.texte, terminee: !t.terminee };
    }
    return t;
  });
  sauvegarder();
  afficherTaches();
}

// ===== FONCTION : SUPPRIMER UNE TÂCHE =====
function supprimerTache(id) {
  taches = taches.filter(function (t) { return t.id !== id; });
  sauvegarder();
  afficherTaches();
}

// ===== ÉVÉNEMENT : SOUMISSION DU FORMULAIRE =====
formAjout.addEventListener("submit", function (event) {
  event.preventDefault();
  const texte = inputTache.value.trim();

  // Refuser une tâche vide
  if (texte === "") {
    inputTache.focus();
    return;
  }

  ajouterTache(texte);
  inputTache.value = "";
  inputTache.focus();
});

// ===== ÉVÉNEMENT : FILTRES =====
boutonsFiltre.forEach(function (bouton) {
  bouton.addEventListener("click", function () {
    // Retirer "actif" de tous les boutons
    boutonsFiltre.forEach(function (b) { b.classList.remove("actif"); });
    // Ajouter "actif" au bouton cliqué
    bouton.classList.add("actif");
    // Mettre à jour le filtre actif
    filtreActif = bouton.dataset.filtre;
    afficherTaches();
  });
});

// ===== INITIALISATION AU CHARGEMENT =====
afficherTaches();
