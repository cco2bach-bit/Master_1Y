const names = ['Peter', 'Steve', 'Tony', 'Natasha', 'Clint', 'Logan', 'Xabier', 'Bruce', 'Peggy', 'Jessica', 'Marc'];

function nameFinder(nameList, nameToFind) {
 
  let index = nameList.indexOf(nameToFind);

  if (index !== -1) {
    // Si existe, devolvemos true y la posición usando un objeto o un array
    return { existe: true, posicion: index };
  } else {
    // Si no existe, devolvemos simplemente false
    return false;
  }
}

console.log(nameFinder(names, "Logan")); // Devolverá { existe: true, posicion: 5 }
console.log(nameFinder(names, "Batman")); // Devolverá false