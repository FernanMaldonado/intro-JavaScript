const numeroSecreto = Math.floor(Math.random() * 10 + 1);
const numeroJugador = parseInt(prompt("Adivina el numeri secreto en 1 y 10"));

if(numeroSecreto == numeroJugador){
    console.log("!Felicidades adivinast el numero")
}else if (numeroJugador < numeroSecreto){
    console.log("EL numero es muy bajo")
}else{
    console.log("Es muy alto intentalod e nuevo")
}