function calcularParquimetro() {
    var inValor = document.getElementById("inValor");
    var outTempo = document.getElementById("outTempo");
    var outTroco = document.getElementById("outTroco");

    var valor = Number(inValor.value);

    if (valor == 0 || isNaN(valor)) {
        alert("Informe um valor válido...");
        return;
    }

    var tempo;
    var troco;

    if (valor < 1.00) {
        outTempo.textContent = "Valor insuficiente";
        outTroco.textContent = "";
        return;
    } else if (valor < 1.75) {
        tempo = 30;
        troco = valor - 1.00;
    } else if (valor < 3.00) {
        tempo = 60;
        troco = valor - 1.75;
    } else {
        tempo = 120;
        troco = valor - 3.00;
    }

    outTempo.textContent = "Tempo: " + tempo + " min";
    outTroco.textContent = "Troco R$: " + troco.toFixed(2);
}

var btCalcular = document.getElementById("btCalcular");
btCalcular.addEventListener("click", calcularParquimetro);