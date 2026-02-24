var larg = document.getElementById("larg");
var alt = document.getElementById("alt");
var blackout = document.getElementById("blackout");
var blackoutSim = document.getElementById("blackout-sim");
var blackoutNao = document.getElementById("blackout-nao");

blackoutSim.addEventListener("change", () => {
    if (blackoutSim.checked) {
        blackout.classList.remove("oculto");
    }
})

blackoutNao.addEventListener("change", () => {
    if (blackoutNao.checked) {
        blackout.classList.add("oculto");
    }
})

function confirmar() {
    if (alt.value === "" || larg.value === "") {
        alert("Por favor, preencha ambos os campos de largura e altura.");
        return;
    }
    var area = larg.value * alt.value;
    //teste
    alert("A área da parede é: " + area + " metros quadrados.");

    alt.value = "";
    larg.value = "";  
} 