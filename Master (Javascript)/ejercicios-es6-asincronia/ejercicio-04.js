{
  // 4.1 Utiliza .filter() para generar un nuevo array con los valores que sean mayor que 18
  const ages1 = [22, 14, 24, 55, 65, 21, 12, 13, 90];
  const over18 = ages1.filter(age => age > 18);
  console.log('4.1 | Mayores de 18:', over18);

  // 4.2 Utiliza .filter() para generar un nuevo array con los valores que sean par.
  const ages2 = [22, 14, 24, 55, 65, 21, 12, 13, 90];
  const evenAges = ages2.filter(age => age % 2 === 0);
  console.log('4.2 | Edades pares:', evenAges);

  // 4.3 Streamers que tengan el gameMorePlayed = 'League of Legends'.
  const streamers1 = [
    {name: 'Rubius', age: 32, gameMorePlayed: 'Minecraft'},
    {name: 'Ibai', age: 25, gameMorePlayed: 'League of Legends'},
    {name: 'Reven', age: 43, gameMorePlayed: 'League of Legends'},
    {name: 'AuronPlay', age: 33, gameMorePlayed: 'Among Us'}
  ];
  const lolStreamers = streamers1.filter(streamer => streamer.gameMorePlayed === 'League of Legends');
  console.log('4.3 | Streamers de LoL:', lolStreamers);

  // 4.4 Streamers que incluyan el caracter 'u' en su propiedad .name.
  const streamers2 = [
    {name: 'Rubius', age: 32, gameMorePlayed: 'Minecraft'},
    {name: 'Ibai', age: 25, gameMorePlayed: 'League of Legends'},
    {name: 'Reven', age: 43, gameMorePlayed: 'League of Legends'},
    {name: 'AuronPlay', age: 33, gameMorePlayed: 'Among Us'}
  ];
  const uStreamers = streamers2.filter(streamer => streamer.name.toLowerCase().includes('u'));
  console.log('4.4 | Streamers con la "u":', uStreamers);

  // 4.5 Streamers con 'Legends' en su gameMorePlayed. Poner juego a MAYÚSCULAS si age > 35.
  const streamers3 = [
    {name: 'Rubius', age: 32, gameMorePlayed: 'Minecraft'},
    {name: 'Ibai', age: 25, gameMorePlayed: 'League of Legends'},
    {name: 'Reven', age: 43, gameMorePlayed: 'League of Legends'},
    {name: 'AuronPlay', age: 33, gameMorePlayed: 'Among Us'}
  ];
  const filteredLegends = streamers3
    .filter(streamer => streamer.gameMorePlayed.includes('Legends'))
    .map(streamer => {
      if (streamer.age > 35) {
        return { ...streamer, gameMorePlayed: streamer.gameMorePlayed.toUpperCase() };
      }
      return streamer;
    });
  console.log('4.5 | Streamers Legends modificados:', filteredLegends);
}