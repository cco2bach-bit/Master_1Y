const fruits = ["Strawberry", "Banana", "Orange", "Apple"];

const foodSchedule = [
  { name: "Heura", isVegan: true },
  { name: "Salmon", isVegan: false },
  { name: "Tofu", isVegan: true },
  { name: "Burger", isVegan: false },
  { name: "Rice", isVegan: true },
  { name: "Pasta", isVegan: true },
];

let fruitIndex = 0; // Este será mi contador para las frutas

for (let i = 0; i < foodSchedule.length; i++) {
  if (!foodSchedule[i].isVegan) {
    // Reemplazo el nombre por la fruta correspondiente
    foodSchedule[i].name = fruits[fruitIndex];
    // Ya que ahora es una fruta, lo marco como vegano
    foodSchedule[i].isVegan = true; 
    // Paso a la siguiente fruta para la próxima vez
    fruitIndex++;
  }
}

console.log(foodSchedule);