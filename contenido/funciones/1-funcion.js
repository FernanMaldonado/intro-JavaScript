/**
 * 
 * Funciones
 * 
 */

function calcularDescuento(precio,descuentoB){
    const descuento = (precio * descuentoB)/100;
    const nuevoPrecio = precio - descuento;
    return nuevoPrecio;
}

const precioOriginal= 1000;
const descuentoA=18;
const precioFinal= calcularDescuento(precioOriginal,descuentoA);

console.log("Precio oRIGINAL   :  " + precioOriginal)
console.log("dESCUENTO   :  " + descuentoA + "%")
console.log("Precio con descuento  :  " + precioFinal)