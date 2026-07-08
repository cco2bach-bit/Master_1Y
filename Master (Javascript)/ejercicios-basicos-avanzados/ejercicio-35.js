const mutants = [
  { name: 'Wolverine', power: 'regeneration' },
  { name: 'Magneto', power: 'magnetism' },
  { name: 'Professor X', power: 'telepathy' },
  { name: 'Jean Grey', power: 'telekinesis' },
  { name: 'Rogue', power: 'power absorption' },
  { name: 'Storm', power: 'weather manipulation' },
  { name: 'Mystique', power: 'shape-shifting' },
  { name: 'Beast', power: 'superhuman strength' },
  { name: 'Colossus', power: 'steel skin' },
  { name: 'Nightcrawler', power: 'teleportation' },
  { name: 'Deadpool', power: 'regeneration' } // Añadido para probar poderes repetidos
];

function findMutantByPower(mutants, power) {
  // Preparo mi array para guardar a los mutantes que coincidan
  let foundMutants = [];

  for (const mutant of mutants) {
    if (mutant.power === power) {
      foundMutants.push(mutant.name);
    }
  }

  // Compruebo si mi array guardó algo o sigue vacío
  if (foundMutants.length > 0) {
    return "He encontrado a estos mutantes con el poder de " + power + ": " + foundMutants.join(", ");
  } else {
    return "No he encontrado a ningún mutante con ese poder.";
  }
}

console.log(findMutantByPower(mutants, "regeneration"));