
// ===== CONSTANTES DU JEU =====
const CHOIX = ["pierre", "feuille", "ciseaux"];

const EMOJIS = {
  pierre: "✊",
  feuille: "✋",
  ciseaux: "✌️"
};

// Règle : choisit gagne contre ...
const GAGNANTS = {
  pierre: "ciseaux",   // pierre bat ciseaux
  feuille: "pierre",   // feuille bat pierre
  ciseaux: "feuille"   // ciseaux bat feuille
};

// ===== ÉTAT DU JEU =====
let scoreJoueur = 0;
let scoreOrdinateur = 0;
let mancheTerminee = false;

// ===== ÉLÉMENTS DOM =====
const scoreJoueurEl = document.getElementById("scoreJoueur");
const scoreOrdinateurEl = document.getElementById("scoreOrdinateur");
const choixJoueurAffiche = document.getElementById("choixJoueurAffiche");
const choixOrdiAffiche = document.getElementById("choixOrdiAffiche");
const resultatManche = document.getElementById("resultatManche");
const boutonsChoix = document.querySelectorAll(".btn-choix");
const btnReinitialiser = document.getElementById("btnReinitialiser");
const historiqueEl = document.getElementById("historique");

// ===== FONCTION : CHOIX ALÉATOIRE DE L'ORDINATEUR =====
function choixOrdinateur() {
  const index = Math.floor(Math.random() * 3);
  return CHOIX[index];
}

// ===== FONCTION : DÉTERMINER LE GAGNANT =====
// Retourne "gagne", "perdu" ou "egalite" du point de vue du joueur
function determinerResultat(joueur, ordi) {
  if (joueur === ordi) return "egalite";
  if (GAGNANTS[joueur] === ordi) return "gagne";
  return "perdu";
}

// ===== FONCTION : AJOUTER UNE LIGNE À L'HISTORIQUE =====
function ajouterHistorique(joueur, ordi, resultat) {
  const li = document.createElement("li");
  li.className = resultat;

  const texte = document.createElement("span");
  texte.textContent =
    EMOJIS[joueur] + " vs " + EMOJIS[ordi] + " — " +
    (resultat === "gagne" ? "Vous gagnez" : resultat === "perdu" ? "Vous perdez" : "Égalité");

  li.appendChild(texte);
  // Insérer au début (plus récent en haut)
  historiqueEl.insertBefore(li, historiqueEl.firstChild);
}

// ===== FONCTION : JOUER UNE MANCHE =====
function jouer(choixJoueur) {
  if (mancheTerminee) return;

  const choixOrdi = choixOrdinateur();
  const resultat = determinerResultat(choixJoueur, choixOrdi);

  // Mettre à jour l'affichage des choix avec petite animation
  choixJoueurAffiche.textContent = EMOJIS[choixJoueur];
  choixOrdiAffiche.textContent = EMOJIS[choixOrdi];
  choixJoueurAffiche.classList.remove("animation");
  choixOrdiAffiche.classList.remove("animation");
  void choixJoueurAffiche.offsetWidth; // force le reflow
  choixJoueurAffiche.classList.add("animation");
  choixOrdiAffiche.classList.add("animation");

  // Mettre à jour le résultat
  resultatManche.classList.remove("gagne", "perdu", "egalite");
  if (resultat === "gagne") {
    scoreJoueur++;
    resultatManche.textContent = "🎉 Vous gagnez cette manche !";
    resultatManche.classList.add("gagne");
  } else if (resultat === "perdu") {
    scoreOrdinateur++;
    resultatManche.textContent = "😢 Vous perdez cette manche...";
    resultatManche.classList.add("perdu");
  } else {
    resultatManche.textContent = "🤝 Égalité !";
    resultatManche.classList.add("egalite");
  }

  // Mettre à jour les scores
  scoreJoueurEl.textContent = scoreJoueur;
  scoreOrdinateurEl.textContent = scoreOrdinateur;

  // Ajouter à l'historique
  ajouterHistorique(choixJoueur, choixOrdi, resultat);

  // Vérifier si quelqu'un a atteint 5 points
  if (scoreJoueur === 5 || scoreOrdinateur === 5) {
    mancheTerminee = true;
    if (scoreJoueur === 5) {
      resultatManche.textContent = "🏆 Félicitations ! Vous avez gagné le match (5 points) !";
      resultatManche.className = "resultat-manche gagne";
    } else {
      resultatManche.textContent = "💻 L'ordinateur a gagné le match (5 points).";
      resultatManche.className = "resultat-manche perdu";
    }
    // Désactiver les boutons
    boutonsChoix.forEach(function (btn) { btn.disabled = true; });
  }
}

// ===== FONCTION : RÉINITIALISER LE JEU =====
function reinitialiser() {
  scoreJoueur = 0;
  scoreOrdinateur = 0;
  mancheTerminee = false;

  scoreJoueurEl.textContent = "0";
  scoreOrdinateurEl.textContent = "0";
  choixJoueurAffiche.textContent = "❔";
  choixOrdiAffiche.textContent = "❔";
  resultatManche.textContent = "Choisissez une option pour commencer";
  resultatManche.className = "resultat-manche";
  historiqueEl.innerHTML = "";

  boutonsChoix.forEach(function (btn) { btn.disabled = false; });
}

// ===== ÉVÉNEMENTS =====
boutonsChoix.forEach(function (bouton) {
  bouton.addEventListener("click", function () {
    jouer(bouton.dataset.choix);
  });
});

btnReinitialiser.addEventListener("click", reinitialiser);
