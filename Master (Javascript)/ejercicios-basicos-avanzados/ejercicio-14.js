const words = ['code', 'repeat', 'eat', 'sleep', 'code', 'enjoy', 'sleep', 'code', 'enjoy', 'sleep', 'code'];

function repeatCounter(list) {
  let countObject = {}; // Objeto vacío para guardar los contadores

  for (let i = 0; i < list.length; i++) {
    let currentWord = list[i];

    // Si la palabra ya existe en nuestro objeto, le sumamos 1
    if (countObject[currentWord]) {
      countObject[currentWord]++;
    } 
    // Si no existe, la creamos y le asignamos el valor 1
    else {
      countObject[currentWord] = 1;
    }
  }

  return countObject;
}

console.log(repeatCounter(words)); 
// Devolverá: { code: 4, repeat: 1, eat: 1, sleep: 3, enjoy: 2 }