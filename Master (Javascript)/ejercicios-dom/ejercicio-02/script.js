// 2.1 Inserta dinámicamente en un html un div vacío con javascript.
const emptyDiv = document.createElement("div");
document.body.appendChild(emptyDiv);

// 2.2 Inserta dinámicamente en un html un div que contenga una p con javascript.
const divWithP = document.createElement("div");
const pInsideDiv = document.createElement("p");
divWithP.appendChild(pInsideDiv);
document.body.appendChild(divWithP);

// 2.3 Inserta dinámicamente en un html un div que contenga 6 p utilizando un loop con javascript.
const divWith6P = document.createElement("div");
for (let i = 0; i < 6; i++) {
    const p = document.createElement("p");
    divWith6P.appendChild(p);
}
document.body.appendChild(divWith6P);

// 2.4 Inserta dinámicamente con javascript en un html una p con el texto 'Soy dinámico!'.
const dynamicP = document.createElement("p");
dynamicP.textContent = "Soy dinámico!";
document.body.appendChild(dynamicP);

// 2.5 Inserta en el h2 con la clase .fn-insert-here el texto 'Wubba Lubba dub dub'.
const insertH2 = document.querySelector(".fn-insert-here");
insertH2.textContent = "Wubba Lubba dub dub";

// 2.6 Basándote en el siguiente array crea una lista ul > li con los textos del array.
const apps = ['Facebook', 'Netflix', 'Instagram', 'Snapchat', 'Twitter'];
const ulApps = document.createElement("ul");

apps.forEach(app => {
    const li = document.createElement("li");
    li.textContent = app;
    ulApps.appendChild(li);
});
document.body.appendChild(ulApps);

// 2.7 Elimina todos los nodos que tengan la clase .fn-remove-me
const nodesToRemove = document.querySelectorAll(".fn-remove-me");
nodesToRemove.forEach(node => node.remove());

// 2.8 Inserta una p con el texto 'Voy en medio!' entre los dos div.
// Utilizamos insertBefore: inserta el elemento antes del segundo div.
const pInMiddle = document.createElement("p");
pInMiddle.textContent = "Voy en medio!";
const allDivs = document.querySelectorAll("div");
document.body.insertBefore(pInMiddle, allDivs[1]); 

// 2.9 Inserta p con el texto 'Voy dentro!', dentro de todos los div con la clase .fn-insert-here
const divsInsertHere = document.querySelectorAll("div.fn-insert-here");
divsInsertHere.forEach(div => {
    const pInside = document.createElement("p");
    pInside.textContent = "Voy dentro!";
    div.appendChild(pInside);
});