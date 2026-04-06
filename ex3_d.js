function verificarTriangulo() {
    var inLadoA = document.getElementById("inLadoA");
    var inLadoB = document.getElementById("inLadoB");
    var inLadoC = document.getElementById("inLadoC");
    var outResposta = document.getElementById("outResposta");

    var a = Number(inLadoA.value);
    var b = Number(inLadoB.value);
    var c = Number(inLadoC.value);

    if (a == 0 || b == 0 || c == 0 || isNaN(a) || isNaN(b) || isNaN(c)) {
        alert("Informe valores válidos...");
        return;
    }

    if (a < b + c && b < a + c && c < a + b) {

        if (a == b && b == c) {
            outResposta.textContent = "Triângulo Equilátero";
        } else if (a == b || a == c || b == c) {
            outResposta.textContent = "Triângulo Isósceles";
        } else {
            outResposta.textContent = "Triângulo Escaleno";
        }

    } else {
        outResposta.textContent = "Não forma um triângulo";
    }
}

var btVerificar = document.getElementById("btVerificar");
btVerificar.addEventListener("click", verificarTriangulo);