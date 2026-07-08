// 1.1
const game = {title: 'The Last of Us 2', gender: ['action', 'zombie', 'survival'], year: 2020};

// Extracción de variables
const { title, gender, year } = game;

console.log(title);  // 'The Last of Us 2'
console.log(gender); // ['action', 'zombie', 'survival']
console.log(year);   // 2020


// 1.2
const fruits = ['Banana', 'Strawberry', 'Orange'];

// Asignación por posición
const [fruit1, fruit2, fruit3] = fruits;

console.log(fruit1); // 'Banana'
console.log(fruit2); // 'Strawberry'
console.log(fruit3); // 'Orange'


// 1.3
const animalFunction = () => {
    return {name: 'Bengal Tiger', race: 'Tiger'} 
};

// Desestructuramos el objeto que devuelve la función
const { name, race } = animalFunction();

console.log(name); // 'Bengal Tiger'
console.log(race); // 'Tiger'


// 1.4
const car = {name: 'Mazda 6', itv: [2015, 2011, 2020] };

// Paso 1: Extraer name e itv
const { name, itv } = car;

// Paso 2: Extraer los años del array itv
const [year1, year2, year3] = itv;

console.log(name);  // 'Mazda 6'
console.log(itv);   // [2015, 2011, 2020]
console.log(year1); // 2015
console.log(year2); // 2011
console.log(year3); // 2020