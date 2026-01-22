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

for (let I_i=0; I_i<A_aleatoire.length ; I_i++){
    const S_content = O_valeur.innerHTML;
    O_valeur.innerHTML = A_aleatoire[I_i];
}
