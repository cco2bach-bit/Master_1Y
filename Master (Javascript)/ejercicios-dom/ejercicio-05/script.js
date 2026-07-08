const albums = [
  "De Mysteriis Dom Sathanas",
  "Reign of Blood",
  "Ride the Lightning",
  "Painkiller",
  "Iron Fist",
];

// 1. Seleccionamos el contenedor donde vamos a inyectar la lista
const container = document.querySelector("#app-container");

// 2. Creamos el elemento <ul> y le añadimos la clase que hemos preparado en el CSS
const ulAlbums = document.createElement("ul");
ulAlbums.className = "album-list";

// 3. Recorremos el array y creamos un <li> por cada álbum
albums.forEach(album => {
    const li = document.createElement("li");
    li.textContent = album;
    
    // Metemos el <li> dentro del <ul>
    ulAlbums.appendChild(li);
});

// 4. Finalmente, inyectamos el <ul> completo en el contenedor del HTML
container.appendChild(ulAlbums);