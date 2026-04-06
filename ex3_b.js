function verificarVelocidade() {
    var inPermitida = document.getElementById("inPermitida");
    var inCondutor = document.getElementById("inCondutor");
    var outResposta = document.getElementById("outResposta");

    var permitida = Number(inPermitida.value);
    var condutor = Number(inCondutor.value);

    if (permitida == 0 || condutor == 0 || isNaN(permitida) || isNaN(condutor)) {
        alert("Informe valores válidos...");
        return;
    }

    if (condutor <= permitida) {
        outResposta.textContent = "Sem Multa";
    } else if (condutor <= permitida * 1.2) {
        outResposta.textContent = "Multa Leve";
    } else {
        outResposta.textContent = "Multa Grave";
    }
}

var btVerificar = document.getElementById("btVerificar");
btVerificar.addEventListener("click", verificarVelocidade);