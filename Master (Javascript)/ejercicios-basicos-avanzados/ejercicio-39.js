const users39 = [
  { name: "Alberto", favoritesSounds: { waves: { format: "mp3", volume: 50 }, rain: { format: "ogg", volume: 60 }, firecamp: { format: "mp3", volume: 80 } } },
  { name: "Antonio", favoritesSounds: { waves: { format: "mp3", volume: 30 }, shower: { format: "ogg", volume: 55 }, train: { format: "mp3", volume: 60 } } },
  { name: "Santiago", favoritesSounds: { shower: { format: "mp3", volume: 50 }, train: { format: "ogg", volume: 60 }, firecamp: { format: "mp3", volume: 80 } } },
  { name: "Laura", favoritesSounds: { waves: { format: "mp3", volume: 67 }, wind: { format: "ogg", volume: 35 }, firecamp: { format: "mp3", volume: 60 } } },
];

// Creo mi objeto donde guardaré los recuentos (ej: { waves: 3, rain: 1... })
let soundCounts = {};

for (const user of users39) {
  for (const soundName in user.favoritesSounds) {
    // Si mi sonido ya existe en el objeto, le sumo 1
    if (soundCounts[soundName]) {
      soundCounts[soundName]++;
    } 
    // Si es la primera vez que veo este sonido, lo creo con el valor 1
    else {
      soundCounts[soundName] = 1;
    }
  }
}

console.log(soundCounts);