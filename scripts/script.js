var larg = document.getElementById("larg");
var alt = document.getElementById("alt");
var blackout = document.getElementById("blackout");

alt.focus();

document.getElementById("blackout-sim").addEventListener("change", () => {
    if (document.getElementById("blackout-sim").checked) {
        
    }
})


function confirmar() {
    if (alt.value === "" || larg.value === "") {
        alert("Por favor, preencha ambos os campos de largura e altura.");
        return;
    }
    var area = larg.value * alt.value;
    alert("A área da parede é: " + area + " metros quadrados.");

    alt.value = "";
    larg.value = "";  
} 