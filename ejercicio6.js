// Ejercicio 6

const fantasticFour = [
  "La antorcha humana",
  "Mr. Fantástico",
  "La mujer invisible",
  "La cosa",
];

function swap(array, param1, param2) {
  let change = array[param1];
  array[param1] = array [param2];
  array[param2] = change;
  return array;
}

console.log(swap(fantasticFour, 0, 2));