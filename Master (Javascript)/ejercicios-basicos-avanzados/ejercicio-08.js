const avengers = ["Hulk", "Thor", "Iron Man", "Captain A.", "Spiderman", "Captain M."];

function findLongestWord(stringList) {
  let longestWord = "";
  
  for (let i = 0; i < stringList.length; i++) {
      // Uso > (estrictamente mayor) para que si hay empate, se quede con el primero que encontró.
      if (stringList[i].length > longestWord.length) {
          longestWord = stringList[i];
      }
  }
  
  return longestWord;
}

console.log(findLongestWord(avengers)); // Imprime "Captain A."