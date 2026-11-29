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