{
  // 3.1 Dado el siguiente array, devuelve un array con sus nombres utilizando .map().
  const users1 = [
    {id: 1, name: 'Abel'},
    {id: 2, name: 'Julia'},
    {id: 3, name: 'Pedro'},
    {id: 4, name: 'Amanda'}
  ];
  const namesList = users1.map(user => user.name);
  console.log('3.1 | Lista de nombres:', namesList);

  // 3.2 Devuelve una lista con los nombres cambiados a 'Anacleto' si empiezan por 'A'.
  const users2 = [
    {id: 1, name: 'Abel'},
    {id: 2, name: 'Julia'},
    {id: 3, name: 'Pedro'},
    {id: 4, name: 'Amanda'}
  ];
  const modifiedNames = users2.map(user => user.name.startsWith('A') ? 'Anacleto' : user.name);
  console.log('3.2 | Nombres con Anacleto:', modifiedNames);

  // 3.3 Devuelve una lista con los nombres añadiendo ' (Visitado)' si isVisited = true.
  const cities = [
    {isVisited: true, name: 'Tokyo'},
    {isVisited: false, name: 'Madagascar'},
    {isVisited: true, name: 'Amsterdam'},
    {isVisited: false, name: 'Seul'}
  ];
  const cityNames = cities.map(city => city.isVisited ? `${city.name} (Visitado)` : city.name);
  console.log('3.3 | Ciudades visitadas:', cityNames);
}