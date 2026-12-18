// Refer to Task 7 in your Instructions to complete this task
const prompt = require("prompt-sync")();
let buzzWords = [
    "Fizz",
    "Buzz",
    "Woof",
    "Bark",
    "Awoo",
    "Bang"
  ];
  
const limite = Number(prompt("¿Cuántas líneas quieres generar? "));
const resultados = [];

for (let i = 1; i <= limite; i++) {
  let salida = "";
  if (i % 3 === 0) salida += buzzWords[0];  // "Fizz"
  if (i % 5 === 0) salida += buzzWords[1];  // "Buzz"
  if (i % 7 === 0) salida += buzzWords[2];  // "Woof"

  // Palabras propias para primos más grandes
  if (i % 11 === 0) salida += buzzWords[3]; // "Bark"
  if (i % 13 === 0) salida += buzzWords[4]; // "Awoo"
  if (i % 17 === 0) salida += buzzWords[5]; // "Bang"

  resultados.push(salida || i);
}

console.log(resultados);