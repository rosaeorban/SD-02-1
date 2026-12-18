// Refer to Task 6 in your Instructions to complete this task

const prompt = require("prompt-sync")();

const limite = Number(prompt("¿Cuántas líneas quieres generar? "));
const resultados = [];

for (let i = 1; i <= limite; i++) {
  let salida = "";
  if (i % 3 === 0) salida += "Fizz";
  if (i % 5 === 0) salida += "Buzz";
  if (i % 7 === 0) salida += "Woof";

  resultados.push(salida || i);
}

console.log(resultados);