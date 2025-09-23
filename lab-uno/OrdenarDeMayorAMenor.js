/**
 * Fernando Alexander Maldonado Peñate 
 * Fecha: 2025-09-23
 * 2024021
 * Mayor de Edad
 * 
 * Escribe un programa que ordene un arreglo de números de menor a
 * mayor.
 */

const ListaNumeros = [2, 3, 4, 2, 1, 3, 4, 3];
const ListaOrdenada = ListaNumeros.sort((a, b) => a - b);

console.log("La lista original:", ListaNumeros);
console.log("La lista ordenada:", ListaOrdenada);
