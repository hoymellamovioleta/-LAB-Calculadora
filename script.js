//Definir funciones
function suma(num1,num2){
    return num1 + num2;
}

function resta(num1,num2){
    return num1 - num2;
}

function multiplicar(num1,num2){
    return num1 * num2;
}
function dividir(num1, num2){
    return num1/num2;
}
//INPUT
let numero1 = parseFloat(prompt("Ingresa el primer número:"));
let numero2 = parseFloat(prompt("Ingresa el segundo número:"));

//Llamado de funciones
let resultadoSum = suma(numero1,numero2);
console.log("La suma es:", resultadoSum.toFixed(2));

let resultadoRes = resta(numero1,numero2);
console.log("La resta es:", resultadoRes.toFixed(2));

let resultadoMul = multiplicar(numero1,numero2);
console.log("La multiplicación es:", resultadoMul.toFixed(2));

let resultadoDiv = dividir(numero1,numero2);
console.log("La división es:", resultadoDiv.toFixed(2));





