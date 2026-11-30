const depenses = [
    {
        id:1,
         libelle:"taxi",
         montant: 500,
         categorie: "transport",
         date: "2026-11-26"   
    },
    {
        id:2,
        libelle: "repas",
        montant: 1500,
        categorie: "nourriture",
        date: "2026-11-26"
    }
]
console.log(depenses)
function afficherDepenses(liste){
const listeDepenses = document.getElementById("liste-depenses")
//on vide la liste d'abord, sinon les dépenses s'ajouteraient à celles déjà affichées ».
listeDepenses.innerHTML = ""
for(let i = 0; i < liste.length; i++){
    const depense = liste[i]
    const depense1 = document.createElement("li")
    depense1.textContent = `${depense.libelle} - ${depense.montant} FCFA (${depense.categorie})`
    listeDepenses.appendChild(depense1)
}
} 
afficherDepenses(depenses)
const formulaireDepenses = document.getElementById("formulaire-depenses")
formulaireDepenses.addEventListener("submit", (event)=>{
    event.preventDefault();
    // je recupere tout les elements du formulaire entres par l'utlisateur et je les stockes dans un objet 
    const libelle = document.getElementById("libelle").value
    const montant = parseInt(document.getElementById("montant").value)
    const categorie = document.getElementById("categorie").value
    const date = document.getElementById("date").value
    const nouvelleDepense = {id: Date.now(), libelle: libelle, montant:montant, categorie:categorie, date:date}
    console.log(nouvelleDepense)
    depenses.push(nouvelleDepense)
    afficherDepenses(depenses)
    formulaireDepenses.reset()
})