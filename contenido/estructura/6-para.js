/**
 * 
 * For ciclo
 * 
 */

// for | for-of | for-in

let lista = ["eat","sleep","code","repeat"];

for(let i = 0; i < lista.length;i++){
    console.log(lista[i]);
}

//for of

let canasta = ["manzana","pera","platano"];

for (fruta of canasta){
    console.log(fruta)
}

// for-in iterar sobre las propiedades

const listaDeCompras = {
    nombre : "Manzana",
    costo : 16,
    cantidad : 12,
    marca : "Coca cola"
}
console.log("------------------------------------------")

for ( fruta in listaDeCompras){
    console.log(fruta)
}

console.log("------------------------------------------")

for (fruta in listaDeCompras){
    console.log(`${fruta} : ${listaDeCompras[fruta]}`)
}

console.log("------------------------------------------")

for (fruta of listaDeCompras){
     console.log(fruta)
}