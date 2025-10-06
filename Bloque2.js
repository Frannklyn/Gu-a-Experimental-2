function divArreglos() {
    let numeros = [6, 10];
for (let i = 0; i < numeros.length; i++) {
    let num = numeros[i]; 
for (let c = 1; c <= num; c++) {
    if (num % c === 0) {
    console.log("Divisor de " + num + ": " + c);
} else {
console.log(c + " no es divisor de " + num);
}
}
}
}
divArreglos();
function sumaArreglos() {
    let numeros = [6, 12];
for (let i = 0; i < numeros.length; i++) {
    let num = numeros[i];
    let sumaDivisores = 0;
for (let c = 1; c <= num; c++) {
    if (num % c === 0) {
        sumaDivisores += c;
        console.log("Sumando divisor de " + num + " = " + sumaDivisores);
    }
}
}
}
sumaArreglos();
function numPerfectos() {
    let numeros = [6, 10, 28];
let numerosperfectos = [];
for (let i = 0; i < numeros.length; i++) {
    let num = numeros[i];
    let sumaDivisores = 0;
for (let c = 1; c < num; c++) {
if (num % c === 0) {
sumaDivisores += c; 
}
}
if (sumaDivisores === num) {
    numerosperfectos.push(num);
}
}
console.log("Numeros perfectos: " + numerosperfectos.join(", "));
}
numPerfectos();
function numPrimos() {
    let numeros = [7, 18 ,13];
    let numerosprimos = [];
for (let i = 0; i < numeros.length; i++) {
    let num = numeros[i];
if (num < 2) continue; 
    let esPrimo = true; 
for (let c = 2; c < num; c++) {
if (num % c === 0) {
esPrimo = false; 
break;
    }
}
if (esPrimo) {
        numerosprimos.push(num);
    }
}
console.log("Numeros primos: " + numerosprimos.join(", "));
}
numPrimos();
function numFactorial() {
    let numeros = [3 , 5];
for (let i = 0; i < numeros.length; i++) {
    let num = numeros [i];
    let factorial = 1;
for (let c = 1; c <= num; c++) {
     factorial *= c;
    console.log("Factorial de " + num + " = " + factorial);
    }
}
}
numFactorial();
function invertirNum() {
    let numeros = [123, 450]
    let numerosInvertidos = [];
for (let i = 0; i < numeros.length; i++) {
    let num = numeros[i];
    let invertido = Number(String(num).split("").reverse().join(""));
numerosInvertidos.push(invertido);
}
    console.log(numerosInvertidos);
}
invertirNum();