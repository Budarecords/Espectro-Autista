function calcular() {
let total = 0;
total += parseInt(document.getElementById("q1").value);

let nivel = "";
if (total <= 24) nivel = "Muy bajo";
else if (total <= 48) nivel = "Bajo";
else if (total <= 72) nivel = "Moderado";
else if (total <= 96) nivel = "Alto";
else nivel = "Muy alto";

document.getElementById("resultado").innerHTML =
"Puntaje: " + total + " | Nivel: " + nivel;
}
