/**
 * Fernando Alexander Maldonado Peñate 
 * Fecha: 2025-09-23
 * 2024021
 * Mayor de Edad
 * 
 * 
 * Escribe un programa que solicite la edad de un usuario y determine si
 *  es mayor de edad (18 años o más).
 */

const edad = parseInt(prompt("Ingresa tu edad para determinar si es Mayor o Menor de Edad"));

if (edad >= 18) {
    console.log("Eres mayor de edad");
}else if (edad < 18) {
    console.log("Eres menor de edad");
}else{
    console.log("Error al ingresar la edad");
}