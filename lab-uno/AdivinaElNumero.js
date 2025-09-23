/**
 * 
 * Fernando Alexander Maldonado Peñate 
 * Fecha: 2025-09-23
 * 2024021
 * Mayor de Edad
 * 
 * Escribe un programa que genere un número aleatorio entre 1 y 100,
 * y pida al usuario que lo adivine, dándole pistas de si su intento es
 * mayor o menor.
 * 
 */

const numeroSecreto = Math.floor(Math.random() * 100 + 1);
let numeroUsuario = parseInt(prompt("Ingresa un número entre 1 y 100:"));

while (numeroUsuario !== numeroSecreto) {
    if (numeroUsuario > numeroSecreto) {
        console.log("El número que ingresaste es MAYOR al número secreto.");
    } else if (numeroUsuario < numeroSecreto) {
        console.log("El número que ingresaste es MENOR al número secreto.");
    } else {
        console.log("Número no válido, solo números de 1 al 100.");
    }
    // Intentar de nuevo
    numeroUsuario = parseInt(prompt("Intenta de nuevo:"));
}

console.log(" ¡Correcto! Has adivinado el número secreto: " + numeroSecreto);
