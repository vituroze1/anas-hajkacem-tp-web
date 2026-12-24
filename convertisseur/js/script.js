
// ===== DÉFINITION DES CATÉGORIES ET UNITÉS =====
// Chaque catégorie contient un objet "unites" avec les facteurs par rapport à l'unité de base.
const categories = {
  longueur: {
    base: "m",
    unites: {
      m: { nom: "Mètre (m)", facteur: 1 },
      km: { nom: "Kilomètre (km)", facteur: 1000 },
      cm: { nom: "Centimètre (cm)", facteur: 0.01 },
      mm: { nom: "Millimètre (mm)", facteur: 0.001 },
      mi: { nom: "Mile (mi)", facteur: 1609.34 }
    }
  },
  masse: {
    base: "kg",
    unites: {
      kg: { nom: "Kilogramme (kg)", facteur: 1 },
      g: { nom: "Gramme (g)", facteur: 0.001 },
      mg: { nom: "Milligramme (mg)", facteur: 0.000001 },
      t: { nom: "Tonne (t)", facteur: 1000 },
      lb: { nom: "Livre (lb)", facteur: 0.453592 }
    }
  },
  temperature: {
    // Pour la température, la conversion n'est pas multiplicative : on gère à part
    unites: {
      C: { nom: "Celsius (°C)" },
      F: { nom: "Fahrenheit (°F)" },
      K: { nom: "Kelvin (K)" }
    }
  }
};

// ===== SÉLECTION DES ÉLÉMENTS =====
const selectCategorie = document.getElementById("categorie");
const inputValeur = document.getElementById("valeur");
const selectDepart = document.getElementById("uniteDepart");
const selectArrivee = document.getElementById("uniteArrivee");
const btnInverser = document.getElementById("btnInverser");
const btnConvertir = document.getElementById("btnConvertir");
const messageErreur = document.getElementById("messageErreur");
const valeurResultat = document.getElementById("valeurResultat");

// ===== REMPLIR LES LISTES D'UNITÉS =====
function remplirUnites() {
  const categorie = categories[selectCategorie.value];
  const unites = categorie.unites;

  // Vider les deux listes
  selectDepart.innerHTML = "";
  selectArrivee.innerHTML = "";

  // Ajouter chaque unité dans les deux listes
  for (const code in unites) {
    const optionDepart = document.createElement("option");
    optionDepart.value = code;
    optionDepart.textContent = unites[code].nom;
    selectDepart.appendChild(optionDepart);

    const optionArrivee = document.createElement("option");
    optionArrivee.value = code;
    optionArrivee.textContent = unites[code].nom;
    selectArrivee.appendChild(optionArrivee);
  }

  // Choisir par défaut : 1ère unité pour départ, 2ème pour arrivée
  selectDepart.selectedIndex = 0;
  selectArrivee.selectedIndex = 1;

  // Réinitialiser
  valeurResultat.textContent = "—";
  messageErreur.textContent = "";
}

// ===== CONVERSION TEMPÉRATURE =====
function convertirTemperature(valeur, de, vers) {
  // D'abord convertir en Celsius
  let celsius;
  if (de === "C") {
    celsius = valeur;
  } else if (de === "F") {
    celsius = (valeur - 32) * 5 / 9;
  } else { // K
    celsius = valeur - 273.15;
  }

  // Ensuite convertir vers l'unité cible
  if (vers === "C") {
    return celsius;
  } else if (vers === "F") {
    return celsius * 9 / 5 + 32;
  } else { // K
    return celsius + 273.15;
  }
}

// ===== FONCTION PRINCIPALE DE CONVERSION =====
function convertir() {
  messageErreur.textContent = "";

  // 1. Vérifier la valeur (vide ou non numérique)
  const texte = inputValeur.value.trim().replace(",", ".");
  if (texte === "") {
    messageErreur.textContent = "Veuillez saisir une valeur.";
    valeurResultat.textContent = "—";
    return;
  }

  const valeur = Number(texte);
  if (isNaN(valeur)) {
    messageErreur.textContent = "Veuillez saisir un nombre valide.";
    valeurResultat.textContent = "—";
    return;
  }

  const catNom = selectCategorie.value;
  const de = selectDepart.value;
  const vers = selectArrivee.value;

  let resultat;

  // 2. Calcul selon la catégorie
  if (catNom === "temperature") {
    resultat = convertirTemperature(valeur, de, vers);
  } else {
    // Longueur et masse : facteur multiplicatif
    const facteurDepart = categories[catNom].unites[de].facteur;
    const facteurArrivee = categories[catNom].unites[vers].facteur;
    resultat = (valeur * facteurDepart) / facteurArrivee;
  }

  // 3. Arrondi lisible (6 décimales max, sans zéros inutiles)
  const arrondi = Number(resultat.toFixed(6));

  // 4. Afficher le résultat
  valeurResultat.textContent = arrondi + " " + vers;
}

// ===== ÉVÉNEMENTS =====
selectCategorie.addEventListener("change", remplirUnites);

btnConvertir.addEventListener("click", convertir);

// Touche Entrée dans le champ valeur déclenche la conversion
inputValeur.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    convertir();
  }
});

// Bouton pour inverser les unités
btnInverser.addEventListener("click", function () {
  const temp = selectDepart.value;
  selectDepart.value = selectArrivee.value;
  selectArrivee.value = temp;

  // Si un résultat est déjà affiché, on reconvertit immédiatement
  if (valeurResultat.textContent !== "—") {
    convertir();
  }
});

// ===== INITIALISATION =====
remplirUnites();
