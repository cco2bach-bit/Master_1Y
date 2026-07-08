{
  const streamers = [
    {name: 'Rubius', age: 32, gameMorePlayed: 'Minecraft'},
    {name: 'Ibai', age: 25, gameMorePlayed: 'League of Legends'},
    {name: 'Reven', age: 43, gameMorePlayed: 'League of Legends'},
    {name: 'AuronPlay', age: 33, gameMorePlayed: 'Among Us'}
  ];

  const inputEl = document.querySelector('input[data-function="toFilterStreamers"]');
  
  if (inputEl) {
    inputEl.addEventListener('input', (event) => {
      const text = event.target.value.toLowerCase();
      const filtered = streamers.filter(streamer => streamer.name.toLowerCase().includes(text));
      console.log('5.1 | Filtrado en tiempo real:', filtered);
    });
  }
}