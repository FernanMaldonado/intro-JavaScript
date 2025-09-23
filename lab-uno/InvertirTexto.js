/**
 * Fernando Alexander Maldonado Peñate 
 * Fecha: 2025-09-23
 * 2024021
 * Mayor de Edad
 * 
 * 
 * Crea una función que invierta una cadena de texto (ej. "hola" -> "aloh").
 */

const palabra = prompt("Ingrese una palabra para ver su reverso");

function invertirCadena(inverso) {
  return inverso.split('').reverse().join('');
}

console.log("Su palabra normal es : " + palabra +
     "  y su palabra al reverso es :  " + invertirCadena(palabra)); 