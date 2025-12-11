
let titoloInput = document.getElementById(`titolo`);
let paragrafoInput = document.getElementById(`paragrafo`);
let articoliContainer = document.getElementById(`articoli-container`);
let creaBtn = document.getElementById(`creaBtn`);

creaBtn.addEventListener(`click` , function(){
    let titolo = titoloInput.value.trim();
    let paragrafo = paragrafoInput.value.trim();

    if (titolo == `` || paragrafo == ``){
        alert(`Devi riempire sia il titolo che il paragrafo!`);
        return
    }
    }

let nuovoArticolo = document.creatElement(`div`);
nuovoArticolo.classList.add(`articolo`);

)