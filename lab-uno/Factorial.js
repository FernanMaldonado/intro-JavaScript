/**
 * Fernando Alexander Maldonado Peñate 
 * Fecha: 2025-09-23
 * 2024021
 * Mayor de Edad
 * 
 * 
 * Escribe una función que reciba un número y calcule su factorial.
 */


const numero = parseInt(prompt("Ingrese un nuevo para Proporcionar el factorial"));

function Factorial(factorial) {
  if (factorial < 0) {
    return "El factorial no está definido para números negativos.";
  }
  let resultado = 1;
  for (let i = 2; i <= factorial; i++) {
    resultado *= i;
  }
  return resultado;
}

console.log("Su numero es :  "+ numero + "   Y su factorial es :   " + Factorial(numero))