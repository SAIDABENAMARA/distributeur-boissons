// function pour afficher les boissons en alarte 

// récupérer les boissons une par une (foreach)
// si (if) il est dispo foreach j'envoie dans un tebleau "boissons dispo"
//  sinon (else) est indispo j'envoie dans un tableu boissons indispo




let boissons = [
  {
    nom: "Coca",
    prix: 1.50,
    disponible: true,
  },
  {
    nom: "Café",
    prix: 0.90,
    disponible: true,
  },
  {
    nom: "Thé",
    prix: 0.50,
    disponible: false,
  },
  {
    nom: "Jus d'orange",
    prix: 1,
    disponible: true,
  },
  {
    nom: "Matcha",
    prix: 1.30,
    disponible: false,
  }
]
 
/*
console.log("Boissons disponible:")
boissons.forEach(boisson =>{
    if(boisson.disponible===true){
        console.log(`${boisson.nom}- ${boisson.prix} €`)
    }
})
 
 
console.log("Boissons indisponibles :")
boissons.forEach(boisson=> {
    if(boisson.disponible===false){
        console.log(`${boisson.nom}- ${boisson.prix} €`)
    }
})
    
 let dispo = []
 let pasdispo = []
 boissons.forEach(boisson=>{
    if(boisson.disponible===true){

        dispo.push(boisson)

    }else{
        pasdispo.push(boisson)
    }
 })
 console.log(boissonsdispo)
 console.log(pasdispo)


 
 let boissonsdispo = [
  { nom: "Coca", prix: 1.50, disponible: true },
  { nom: "Café", prix: 0.90, disponible: true },
  { nom: "Jus d'orange", prix: 1, disponible: true },
 
];

 */