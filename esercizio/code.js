function Sommamedia() {
    const form = document.getElementById("formArray");
    const ris = document.getElementById("ris");
    
    // Rimuove eventuali risultati precedenti
    if (ris) {
        ris.innerHTML = '';
    }

    // Seleziona tutti gli input numerici all'interno del contenitore 'formArray'
    const inputElements = form.querySelectorAll('input[type="number"].inputArray');
    const numeri = [];
    let somma = 0;

    // Legge i valori, li converte in numeri e calcola la somma
    for (const input of inputElements) {
        const valore = parseFloat(input.value);
        
        // Controllo validità: Se il campo è vuoto o non è un numero valido
        if (isNaN(valore) || input.value.trim() === '') {
            if (ris) {
                alert = "Attenzione numero non valido o valore assente";
            }
            return; 
        }
        
        numeri.push(valore);
        somma += valore;
    }
    const conteggio = numeri.length;
    // Calcola la media (evitando la divisione per zero)
    const media = (conteggio > 0) ? (somma / conteggio) : 0;
    
    // Mostra i risultati
    if (ris) {
        ris.innerHTML = `La somma è di: ${somma}<br> La media è di: ${media}`;
    }
}

function genera(){
    const inputNumeri = document.getElementById("numeri");
    const bottoneGenera = document.getElementById("genera");
    const form = document.getElementById("formArray");
    const ris = document.getElementById("ris");
    
    // Pulisce l'area di generazione e risultati precedenti
    if (form) form.innerHTML = '';
    if (ris) ris.innerHTML = '';

    const N = parseInt(inputNumeri.value);

    // Controllo del numero
    if(isNaN(N) || N < 1 || N > 1000){
        alert("Attenzione: Inserisci un numero intero valido tra 1 e 1000.");
        return;
    }

    // Disabilita l'input principale e il bottone (Correzione: usiamo inputNumeri, non N)
    inputNumeri.disabled = true;
    if (bottoneGenera) {
        bottoneGenera.disabled = true;
    }

    // Genera gli input
    for (let i = 0; i < N; i++) {
        const input = document.createElement("input");
        input.type = "number";
        input.className = "inputArray";
        input.id = "num_" + i; 
        input.placeholder = "Numero " + (i + 1);
        form.appendChild(input);
        form.appendChild(document.createElement("br"));
    }

    // Aggiunge il Bottone Calcola (che chiama Sommamedia)
    const bottoneCalcola = document.createElement("button");
    bottoneCalcola.textContent = "Somma e media";
    bottoneCalcola.type = "button";
    bottoneCalcola.onclick = () => Sommamedia(); 
    form.appendChild(bottoneCalcola);
}