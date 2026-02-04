class Temp{
    "use strict";

    constructor(){
        this.A_aleatoire=[];
        this.O_valeur=document.getElementById("modif");
        this.O_phrase=document.getElementById("modification");
        this.O_his = document.getElementById("liste-historique");
        this.O_table = document.getElementById("table-historique");
        this.A_ajout = [];
        this.timer=null;
        this.I_i=0;
        this.onglets = document.querySelectorAll("button");
        this.panneaux = document.querySelectorAll("section");

    }


    getRandomInt(min, max){
        min =Math.ceil(min)
        max = Math.floor(max)
        return Math.floor(Math.random() * (max - min)) + min;
    }

    parcours(){
        console.log("fonction parcours appelé");
        if (this.I_i>=this.A_aleatoire.length){
            return;
        }
        this.O_valeur.innerHTML = this.A_aleatoire[this.I_i];
        this.couleur();
        this.message();
        this.historique(this.I_i);
        ++ this.I_i;
        
    }



    demarrer(){
        for (let I_i=0; I_i<20; I_i++){
            this.A_aleatoire[I_i] = this.getRandomInt(-10, 40);

        }
        console.log(this.A_aleatoire);

        this.timer=setInterval(()=>this.parcours(), 500);

        console.log("appel parcours");
    
    }

    //var A_aleatoire =[];

    //var O_valeur = document.getElementById("modif");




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
        this.afficherhistorique(this.O_valeur.innerHTML);

    }

    afficherhistorique(valeur){
        console.log("fonction afficher historique");
        const ligne = document.createElement("tr");
        const celluleTemp = document.createElement("td");

        celluleTemp.textContent = valeur + "°C";

        ligne.appendChild(celluleTemp);

        this.O_table.prepend(ligne);

    }

    initOnglets() {
        this.onglets.forEach(onglet => {
            onglet.addEventListener('click', (e) => {
                this.onglets.forEach(t => {
                    t.setAttribute('aria-selected', 'false');
                    t.setAttribute('tabindex', '-1');
                });
                this.panneaux.forEach(p => p.classList.add('hidden'));
                const target = e.target;
                const panelId = target.getAttribute('aria-controls');
                target.setAttribute('aria-selected', 'true');
                target.setAttribute('tabindex', '0');
                document.getElementById(panelId).classList.remove('hidden');
            });
        });
    }

}


document.addEventListener('DOMContentLoaded', ()=>{
    const app = new Temp();
    app.initOnglets();
    app.demarrer();
});



