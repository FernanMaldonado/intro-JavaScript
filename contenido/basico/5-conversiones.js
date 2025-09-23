// Conversiones - Explisitas e Implicitas

// Conversion Explicita
const string = '56'
const integer = parseInt(string)

// console.log(string)
// console.log(integer)

const flotante = parseFloat("3.14159")

// console.log(typeof flotante)// Number

const binario = 1010
const decimal = parseInt(binario, 2)
// console.log(decimal) // 10

const hexa = "CAFE"
const decimalh = parseInt(hexa, 16)
// console.log(decimalh) // 51966

// Conversion Implicita
const resultado = "5" + 5
// console.log(resultado) // '55'
// console.log(typeof resultado) // string

const sumaBolean = "6" + true
// console.log(sumaBolean) // '6true'
// console.log(typeof sumaBolean) // string

const sumaConNumero = 4 + true
//console.log(sumaConNumero) // 5
//console.log(typeof sumaConNumero) // number

const valorString = '5'
const valorNumero = 10
const valorBoolean = true

console.log(valorString + valorNumero ) // '510
console.log(valorString + valorBoolean) // '5true'
console.log(valorString + valorString) // 55

console.log(valorNumero + valorBoolean) // 11
console.log(valorNumero + valorNumero) // 20
console.log(valorNumero + valorString) // 2

console.log(valorBoolean + valorBoolean) // 2
console.log(valorBoolean + valorNumero) // 11
console.log(valorBoolean + valorString) // 'true5'

