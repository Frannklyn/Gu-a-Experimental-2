function cpalabra() {
    let palabra = prompt("Ingrese una palabra");
    let c = 0;
    let contador = 0;

while (c < palabra.length) {
  contador = contador + 1;
  c = c + 1;
}

console.log("La palabra tiene " + contador + " letras.");
}
cpalabra();
function cfrase() {
    let texto = prompt("Ingrese una frase:");
    let letra = prompt("Ingrese la letra que desea contar:");
    let c = 0;
    let contador = 0;

while (c < texto.length) {
  if (texto[c].toLowerCase() === letra.toLowerCase()) {
    contador = contador + 1;
  }
  c = c + 1;
}

console.log("La letra " + letra + " aparece " + contador + " veces.");
}
cfrase();
function invertir(){
    let palabra = prompt("Ingrese una palabra para invertir:");
    let invertida = "";
    let c = palabra.length - 1;

while (c >= 0) {
  invertida = invertida + palabra[c];
  c = c - 1;
}

console.log("Texto invertido: " + invertida);
}
invertir();
function compararc() {
    let c1 = prompt("Ingrese el primer apellido:");
    let c2 = prompt("Ingrese el segundo apellido:");

if (c1.length > c2.length) {
  console.log("El apellido " + c1 + " tiene más letras.");
} else if (c2.length > c1.length) {
  console.log("El apellido " + c2 + "' tiene más letras.");
} else {
  console.log("Ambos apellidos tienen la misma cantidad de letras.");
}
}
compararc();
function nombre(){
    let nombre = prompt("Ingrese su nombre completo:");
    let iniciales = "";
    let c = 0;

iniciales = iniciales + nombre[0] + "."; 

while (c < nombre.length) {
    if (nombre[c] === " ") {
    iniciales = iniciales + nombre[c + 1] + ".";
}
    c = c + 1;
}

console.log("Sus iniciales son: " + iniciales);
}
nombre();
function cambio() {
    const entrada = "Programador";
let salida = "";
for (let i = 0; i < entrada.length; i++) {
const caracter = entrada[i];
if (caracter === "o") {
    salida += "#";
} else {
salida += caracter;
}
}
console.log(salida); 
}
cambio();
function palindroma() {
    const palabra = "radar";
    let mensaje = "La palabra '" + palabra + " es un palíndromo.";
    let contador = 0;
for (let posicion = 0; posicion < palabra.length / 2; posicion++) {
    let letraInicial = palabra[posicion];
    let letraFinal = palabra[palabra.length - 1 - posicion];
  if (letraInicial !== letraFinal) {
    contador = contador + 1;
  }
}
if (contador > 0) {
    mensaje = "La palabra '" + palabra + "' no es un palíndromo.";
}
console.log(mensaje);
}
palindroma();
function mayorFrase() {
  let frase1 = "Me gusta el fútbol";
  let frase2 = "Prefiero el baloncesto";

  if (frase1.length > frase2.length) {
    console.log("La frase '" + frase1 + "' tiene más caracteres.");
  } else if (frase2.length > frase1.length) {
    console.log("La frase '" + frase2 + "' tiene más caracteres.");
  } else {
    console.log("Ambas frases tienen la misma cantidad de caracteres.");
  }
}
mayorFrase();
function contarLetra() {
  let texto = "Examen de programación";
  let letra = "m";
  let contador = 0;

  for (let i = 0; i < texto.length; i++) {
    if (texto[i].toLowerCase() === letra.toLowerCase()) {
      contador++;
    }
  }

  console.log("La letra '" + letra + "' aparece " + contador + " veces.");
}

contarLetra();
function dividirOracionSinSplit() {
    let oracion = "Me gusta aprender programación";
    let palabra = "";
    console.log("Palabras separadas:");
  for (let i = 0; i < oracion.length; i++) {
    let caracter = oracion[i];
    if (caracter !== " ") {
    palabra += caracter;
    } else {
    console.log(palabra);
    palabra = ""; 
    }
}
    console.log(palabra);
}
dividirOracionSinSplit();

