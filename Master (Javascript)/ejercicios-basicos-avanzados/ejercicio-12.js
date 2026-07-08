const duplicates = ['sushi', 'pizza', 'burger', 'potatoe', 'pasta', 'ice-cream', 'pizza', 'chicken', 'onion rings', 'pasta', 'soda'];

function removeDuplicates(list) {
  let uniqueArray = []; 

  for (let i = 0; i < list.length; i++) {
    // Usamos el operador de negación (!) con includes
    // "Si el array único NO incluye todavía esta comida, métela"
    if (!uniqueArray.includes(list[i])) {
      uniqueArray.push(list[i]);
    }
  }

  return uniqueArray;
}

console.log(removeDuplicates(duplicates)); 
// Devolverá el array sin las pizzas ni pastas repetidas