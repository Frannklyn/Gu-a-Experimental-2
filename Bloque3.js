function promedio() {
    let numeros = [5, 7, 9, 3, 6];
    let suma = 0;
for (let i = 0; i < numeros.length; i++) {
    suma = suma + numeros[i];
}
    let promedio = suma / numeros.length;
console.log("El promedio es " + promedio);
}
promedio();
function contarImpares() {
    let numeros = [2, 5, 7, 8, 10];
    let contar = 0;
for (let i = 0; i < numeros.length; i++) {
if (numeros[i] % 2 != 0) {
    contar = contar + 1;
}
}
alert("Cantidad de impares: " + contar);
}
contarImpares();
function mayoresDeEdad() {
    let edades = [15, 22, 18, 30, 12];
    let contar = 0;
for (let i = 0; i < edades.length; i++) {
if (edades[i] >= 18) {
    contar = contar + 1;
}
}
console.log("Mayores de edad: " + contar);
}
mayoresDeEdad();
function buscarValor() {
    let numeros = [4, 8, 15, 23];
    let buscar = parseInt(prompt("Ingresa el número que deseas buscar:"));
    let encontrado = false;
for (let i = 0; i < numeros.length; i++) {
n=numeros[i]
if (n == buscar) {
    encontrado = true;
    valoren=n;
}
}
if (encontrado) {
console.log("El valor "+valoren+" sí existe en el arreglo.");
} 
}
buscarValor();
function concatenarPalabras() {
    let palabras = ["Me", "gusta", "programar"];
    let texto = "";
for (let i = 0; i < palabras.length; i++) {
    texto = texto + palabras[i] + " ";
}
console.log(texto);
}
concatenarPalabras();
function cuboElementos() {
    let numeros = [2, 3, 4];
for (let i = 0; i < numeros.length; i++) {
    let cubo = numeros[i] * numeros[i] * numeros[i];
console.log("Cubo de " + numeros[i] + " = " + cubo);
}
}
cuboElementos();
function tMulti() {
    let num = [3, 5];
    let c = 0;
while (c < num.length) {
    let mult = 1;
console.log("La tabla del " + num[c] + ":");
while (mult <= 10) {
console.log(num[c] * mult);
mult = mult + 1;
}
c = c + 1;
    }
}
tMulti();
function facto() {
    let n = [4, 6];
    let f = [];
    let c = 0;
while (c < n.length) {
    let num = n[c];
    let fact = 1;
    let i = 1;
while (i <= num) {
fact = fact * i;
i = i + 1;
}
f.push(fact);
c = c + 1;
}
console.log("Los valores factoriales son: "+f);
}
facto();
function copy() {
    let a = [3, 8, 11, 14, 25];
    let pares = [];
    let c = 0;
while (c < a.length) {
if (a[c] % 2 === 0) {
pares.push(a[c]);
}
c = c + 1;
}
console.log("Los valores pares son: " +pares);
}
copy();
function sumArreglos() {
    let A = [2, 4, 6];
    let B = [1, 3, 5];
    let C = [];
    let c = 0;
while (c < A.length) {
C.push(A[c] + B[c]);
c = c + 1;
}
console.log("La suma del arreglo A y B es: "+C);
}