const capitals = {
  Spain: 'Madrid',
  France: 'Paris',
  Italy: 'Rome',
  Germany: 'Berlin',
  Portugal: 'Lisbon',
  Poland: 'Warsaw',
  Greece: 'Athens',
  Austria: 'Vienna',
  Hungary: 'Budapest',
  Ireland: 'Dublin'
};

function getCapital(country) {
  // Compruebo si el país existe como propiedad en mi objeto
  if (capitals[country]) {
    return capitals[country];
  } else {
    // Si no existe, devuelvo mi mensaje de error personalizado
    return "Lo siento, no tengo la capital de ese país en mi base de datos.";
  }
}

console.log(getCapital("Spain")); // Devuelve "Madrid"
console.log(getCapital("Japan")); // Devuelve el mensaje de error