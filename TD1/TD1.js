class Temp{
    "use strict";

    constructor(){
        this.A_aleatoire=[];
        this.O_valeur=document.getElementById("modif");
        this.O_phrase=document.getElementById("modification");
        this.O_his = document.getElementById("historique");
        this.A_ajout = [];
        this.timer=null;
    }


    getRandomInt(min, max){
        min =Math.ceil(min)
        max = Math.floor(max)
        return Math.floor(Math.random() * (max - min)) + min;
    }

    demarrer(){
        for (let I_i=0; I_i<20; I_i++){
            this.A_aleatoire[I_i] = this.getRandomInt(-10, 40);
        console.log(this.A_aleatoire);
        this.timer=setInterval(()=>this.parcours(), 2000);
    }
    }

    //var A_aleatoire =[];

    //var O_valeur = document.getElementById("modif");


    parcours(){
        this.O_valeur.innerHTML = this.A_aleatoire[0];
        var I_i=0;
        if (I_i>=this.A_aleatoire.length){
            return;
        }
        this.O_valeur.innerHTML = this.A_aleatoire[I_i];
        this.couleur();
        this.message();
        this.historique(I_i);
        I_i++;
    }

    couleur(){
        if (this.O_valeur.innerHTML<0){
            this.O_valeur.setAttribute("class", "bordure-bleue");
        }
        else if (this.O_valeur.innerHTML>=0 && this.O_valeur.innerHTML<20){
            this.O_valeur.setAttribute("class", "bordure-verte");
        }
        else if (this.O_valeur.innerHTML>=20 && this.O_valeur.innerHTML<30){
            this.O_valeur.setAttribute("class","bordure-orange");
        }
        else {
            this.O_valeur.setAttribute("class", "bordure-rouge");
        }
    }

    //var O_phrase = document.getElementById("modification");
    message(){
        if (this.O_valeur.innerHTML<0){
            this.O_phrase.innerHTML = "Brrrrrrr, un peu froid ce matin, mets ta cagoule !";

        }
        else if (this.O_valeur.innerHTML >30){
            this.O_phrase.innerHTML = "Caliente ! Vamos a la playa, ho hoho hoho !!";
        }
        else{
            this.O_phrase.innerHTML ="";
        }
    }


    //var O_his = document.getElementById("historique");
    //var A_ajout = [];
    historique(I_i){
        this.A_ajout[I_i]=this.O_valeur.innerHTML;
        console.log(this.A_ajout);
        this.O_his.innerHTML = this.A_ajout;

    }

}

document.addEventListener('DOMContentLoaded', ()=>{
    const app = new Temp();
    app.demarrer();
});



