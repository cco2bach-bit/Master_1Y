const artists = [
  { name: 'Kurt Cobain', influences: ['The Beatles', 'Pixies', 'Lead Belly'] },
  { name: 'David Bowie', influences: ['Little Richard', 'Chuck Berry', 'The Velvet Underground'] },
  { name: 'Eddie Vedder', influences: ['The Who', 'Neil Young', 'Jim Morrison'] },
  { name: 'Freddie Mercury', influences: ['Liza Minnelli', 'Jimi Hendrix', 'Aretha Franklin'] },
  { name: 'John Lennon', influences: ['Elvis Presley', 'Chuck Berry', 'Buddy Holly'] }
];

// Recorro mi lista principal de artistas
for (const artist of artists) {
  // Por cada artista, recorro su array interno de influencias
  for (const influence of artist.influences) {
    // Imprimo mi resultado concatenando los datos
    console.log(artist.name + " fue influenciado por " + influence);
  }
}