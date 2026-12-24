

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
 
    unites: {
      C: { nom: "Celsius (°C)" },
      F: { nom: "Fahrenheit (°F)" },
      K: { nom: "Kelvin (K)" }
    }
  }
};


const selectCategorie = document.getElementById("categorie");
const inputValeur = document.getElementById("valeur");
const selectDepart = document.getElementById("uniteDepart");
const selectArrivee = document.getElementById("uniteArrivee");
const btnInverser = document.getElementById("btnInverser");
const btnConvertir = document.getElementById("btnConvertir");
const messageErreur = document.getElementById("messageErreur");
const valeurResultat = document.getElementById("valeurResultat");


function remplirUnites() {
  const categorie = categories[selectCategorie.value];
  const unites = categorie.unites;

  
  selectDepart.innerHTML = "";
  selectArrivee.innerHTML = "";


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

 
  selectDepart.selectedIndex = 0;
  selectArrivee.selectedIndex = 1;

 
  valeurResultat.textContent = "—";
  messageErreur.textContent = "";
}


function convertirTemperature(valeur, de, vers) {
  
  let celsius;
  if (de === "C") {
    celsius = valeur;
  } else if (de === "F") {
    celsius = (valeur - 32) * 5 / 9;
  } else { 
    celsius = valeur - 273.15;
  }


  if (vers === "C") {
    return celsius;
  } else if (vers === "F") {
    return celsius * 9 / 5 + 32;
  } else { 
    return celsius + 273.15;
  }
}


function convertir() {
  messageErreur.textContent = "";

 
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

 
  if (catNom === "temperature") {
    resultat = convertirTemperature(valeur, de, vers);
  } else {
  
    const facteurDepart = categories[catNom].unites[de].facteur;
    const facteurArrivee = categories[catNom].unites[vers].facteur;
    resultat = (valeur * facteurDepart) / facteurArrivee;
  }


  const arrondi = Number(resultat.toFixed(6));

 
  valeurResultat.textContent = arrondi + " " + vers;
}


selectCategorie.addEventListener("change", remplirUnites);

btnConvertir.addEventListener("click", convertir);


inputValeur.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    convertir();
  }
});


btnInverser.addEventListener("click", function () {
  const temp = selectDepart.value;
  selectDepart.value = selectArrivee.value;
  selectArrivee.value = temp;

 
  if (valeurResultat.textContent !== "—") {
    convertir();
  }
});


remplirUnites();
