/**
 * Fernando Alexander Maldonado Peñate 
 * Fecha: 2025-09-23
 * 2024021
 * Mayor de Edad
 * 
 * 
 * Crea una función que reciba dos números y retorne el número mayor.
 */

const PrimerNumero = parseInt(prompt("Ingrese el primer numero Para determinar cual es mayor"));
const SegundoNumero = parseInt(prompt("Ingrese el segundo numero Para determinar cual es mayor"));

if (PrimerNumero == SegundoNumero) {
    console.log("Los Numeros son iguales");
}else if (PrimerNumero > SegundoNumero) {
    console.log(`El numero mayor es: ${PrimerNumero}`);
}else if (SegundoNumero > PrimerNumero) {
    console.log(`El numero mayor es: ${SegundoNumero}`);
}else{
    console.log("Error al ingresar los numeros, No son validos");
}