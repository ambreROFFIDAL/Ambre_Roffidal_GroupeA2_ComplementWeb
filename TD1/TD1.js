function getRandomInt(min, max){
    min =Math.ceil(min)
    max = Math.floor(max)
    return Math.floor(Math.random() * (max - min)) + min;
}

var A_aleatoire =[];
for (let I_i=0; I_i<20; I_i++){
    A_aleatoire[I_i] = getRandomInt(-10, 40);

}
console.log(A_aleatoire);

var O_valeur = document.getElementById("modif");
O_valeur.innerHTML = A_aleatoire[0];
var I_i=0;


function parcours(){
    if (I_i>A_aleatoire.length){
        return;
    }
    O_valeur.innerHTML = A_aleatoire[I_i];
    couleur(O_valeur);
    I_i++;
}

function couleur(O_valeur){
    if (O_valeur.innerHTML<0){
        O_valeur.setAttribute("class", "bordure-bleue");
    }
    else if (O_valeur.innerHTML>0 && O_valeur.innerHTML<20){
        O_valeur.setAttribute("class", "bordure-verte");
    }
}

parcours();
setInterval(parcours,2000);

