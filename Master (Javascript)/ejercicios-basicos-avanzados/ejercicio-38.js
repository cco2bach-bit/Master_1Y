const users38 = [
  { name: "Alberto", favoritesSounds: { waves: { format: "mp3", volume: 50 }, rain: { format: "ogg", volume: 60 }, firecamp: { format: "mp3", volume: 80 } } },
  { name: "Antonio", favoritesSounds: { waves: { format: "mp3", volume: 30 }, shower: { format: "ogg", volume: 55 }, train: { format: "mp3", volume: 60 } } },
  { name: "Santiago", favoritesSounds: { shower: { format: "mp3", volume: 50 }, train: { format: "ogg", volume: 60 }, firecamp: { format: "mp3", volume: 80 } } },
  { name: "Laura", favoritesSounds: { waves: { format: "mp3", volume: 67 }, wind: { format: "ogg", volume: 35 }, firecamp: { format: "mp3", volume: 60 } } },
];

// Necesito saber la suma total y cuántos sonidos hay en total para hacer la media
let totalVolume = 0;
let totalSounds = 0;

// Uso for...of para iterar mi array principal
for (const user of users38) {
  // Uso for...in porque favoritesSounds es un objeto, no un array
  for (const soundKey in user.favoritesSounds) {
    // Sumo el volumen accediendo a cada propiedad
    totalVolume += user.favoritesSounds[soundKey].volume;
    // Sumo uno a mi contador de sonidos
    totalSounds++;
  }
}

console.log("La media de volumen es:", totalVolume / totalSounds);