// Ejercicio 4

// 4.1

function findArrayIndex(array, text) {
  let index = 0;
  for (const character of array) {
    if (character === text) {
      return index;
    }
    index++;
  }
  return -1;
}

const mainCharacters = [
  "Luke",
  "Leia",
  "Han Solo",
  "Chewbacca",
  "Rey",
  "Anakin",
  "Obi-Wan",
];

console.log(findArrayIndex(mainCharacters, "Anakin"));
console.log(findArrayIndex(mainCharacters, "Darth Vader"));

// 4.2

function removeItem(array, text) {
  let index = findArrayIndex(array, text);
  if (index !== -1) {
    array.splice(index, 1);
  }
  return array;
}

console.log(removeItem(mainCharacters, "Anakin"));