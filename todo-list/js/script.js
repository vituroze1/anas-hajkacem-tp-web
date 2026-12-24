
const formAjout = document.getElementById("formAjout");
const inputTache = document.getElementById("nouvelleTache");
const listeTaches = document.getElementById("listeTaches");
const messageVide = document.getElementById("messageVide");
const compteur = document.getElementById("compteur");
const boutonsFiltre = document.querySelectorAll(".filtre");



let taches = JSON.parse(localStorage.getItem("taches")) || [];
let filtreActif = "toutes"; 


function sauvegarder() {
  localStorage.setItem("taches", JSON.stringify(taches));
}


function afficherTaches() {
  
  listeTaches.innerHTML = "";

 
  let tachesAffichees = taches;
  if (filtreActif === "actives") {
    tachesAffichees = taches.filter(function (t) { return !t.terminee; });
  } else if (filtreActif === "terminees") {
    tachesAffichees = taches.filter(function (t) { return t.terminee; });
  }


  if (tachesAffichees.length === 0) {
    messageVide.classList.remove("cache");
  } else {
    messageVide.classList.add("cache");
  }

  
  tachesAffichees.forEach(function (tache) {
    const li = document.createElement("li");
    li.className = "tache" + (tache.terminee ? " terminee" : "");
    li.dataset.id = tache.id;

    
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = tache.terminee;
    checkbox.setAttribute("aria-label", "Marquer comme terminée");
    checkbox.addEventListener("change", function () {
      basculerTache(tache.id);
    });

    
    const texte = document.createElement("span");
    texte.className = "texte";
    texte.textContent = tache.texte;

   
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

  
  const restantes = taches.filter(function (t) { return !t.terminee; }).length;
  compteur.textContent = restantes + (restantes > 1 ? " tâches restantes" : " tâche restante");
}


function ajouterTache(texte) {
  const nouvelleTache = {
    id: Date.now(),        
    texte: texte,
    terminee: false
  };
  taches.push(nouvelleTache);
  sauvegarder();
  afficherTaches();
}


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


function supprimerTache(id) {
  taches = taches.filter(function (t) { return t.id !== id; });
  sauvegarder();
  afficherTaches();
}


formAjout.addEventListener("submit", function (event) {
  event.preventDefault();
  const texte = inputTache.value.trim();

  
  if (texte === "") {
    inputTache.focus();
    return;
  }

  ajouterTache(texte);
  inputTache.value = "";
  inputTache.focus();
});


boutonsFiltre.forEach(function (bouton) {
  bouton.addEventListener("click", function () {
    
    boutonsFiltre.forEach(function (b) { b.classList.remove("actif"); });
   
    bouton.classList.add("actif");
   
    filtreActif = bouton.dataset.filtre;
    afficherTaches();
  });
});


afficherTaches();
