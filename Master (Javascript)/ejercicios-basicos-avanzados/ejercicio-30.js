const tracks = [
  { title: 'Enter Sandman', genre: 'Metal' },
  { title: 'Back in Black', genre: 'Rock' },
  { title: 'Bohemian Rhapsody', genre: 'Rock' },
  { title: 'Blinding Lights', genre: 'Pop' },
  { title: 'Old Town Road', genre: 'Country' },
  { title: 'Smells Like Teen Spirit', genre: 'Grunge' },
  { title: 'Bad Guy', genre: 'Pop' },
  { title: 'Thunderstruck', genre: 'Rock' },
  { title: 'Hotel California', genre: 'Rock' },
  { title: 'Stairway to Heaven', genre: 'Rock' }
];

let tracksByGenre = {};

for (const track of tracks) {
  let genre = track.genre;

  // Si el género no existe en el objeto, se inicializa
  if (!tracksByGenre[genre]) {
    tracksByGenre[genre] = [];
  }

  // Añado la canción a su género
  tracksByGenre[genre].push(track);
}

console.log(tracksByGenre);