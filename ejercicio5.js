// Ejercicio 5

function rollDice(faces) {
  return Math.floor(Math.random(faces) * 6) + 1;
}

console.log(rollDice(5));