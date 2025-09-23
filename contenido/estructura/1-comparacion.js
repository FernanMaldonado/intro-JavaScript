/**
 * Operadores de comparacion
 */

// ==  : igual
// === : comparar igualdad en el valor y en tipo de dato
// !+  : Diferente , devuelve true o false
// !== : diferente en valor y tipo de dato
// <   : mayor
// >   : menor
// <=  : mayor o igual
// >=  : menor o igual

const a = 10;
const b = 20;
const c = "10";

console.log(a == b) // false
console.log(a === c) // false
console.log(a == c) // true
console.log(a != c) // false -> si son iguales
console.log(a !== c) // true