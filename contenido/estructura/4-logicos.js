/**
 * OPERADORES LÓGICOS
 */
//AND, OR, NOT - Y, O, NO
 
//AND (&&) : true si todas las condiciones son verdaderas
//OR (||)  : true si al menos una de las condiciones es verdadera
//NOT (!)  : invierte el valor de verdad
 
const a = 10;
const b = 20;
const c = "10";
 
//AND
console.log(a == b && a === c) //true
console.log(a != b && b === c) //false
console.log(a === c) //false
 
//OR
console.log(a < b || b < c) //true
console.log(a > b || b < c) //true
console.log(a > b || b > c) //false
 
//NOT
console.log(!(a < b)) //false
console.log(!(a > b)) //true    
 