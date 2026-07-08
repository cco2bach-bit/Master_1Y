const toys19 = [
    {id: 5, name: 'Transformers'},
    {id: 11, name: 'LEGO'},
    {id: 23, name: 'Hot Wheels'},
    {id: 40, name: 'Rascador de gato'},
    {id: 40, name: 'FurReal Friends gato interactivo'},
    {id: 60, name: 'Nerf Blaster'},
    {id: 71, name: 'Sylvanian Families - Familia gato'}
];

let toysWithoutCat = []; // Creo un nuevo array vacío

for (const toy of toys19) {
  // Si el nombre del juguete NO incluye "gato", se guarda
  if (!toy.name.includes("gato")) {
    toysWithoutCat.push(toy);
  }
}

console.log(toysWithoutCat);