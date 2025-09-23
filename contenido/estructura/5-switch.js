/**
 * 
 * Estructura de switch
 * 
 */
//Costos de fruta en la tienda

let comprar = "Platano"

switch (comprar){
    case "Naranjas":
        console.log("Cuesta 16 Q una naranja")
        break;
    case "Manzana":
        console.log("Cuesta 3 Q una Manzana")
        break;
    case "Platano":
    case "Pacaya":
        console.log("Cuesta 18 Q ")
        break;
    default:
        console.log(`No se encontro el producto ${comprar}`)
}