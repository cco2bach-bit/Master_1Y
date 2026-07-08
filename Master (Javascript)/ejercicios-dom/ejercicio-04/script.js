// 1.1 Añade un botón a tu html con el id btnToClick y en tu javascript añade el evento click
// (En lugar de editar el HTML a mano, lo podemos inyectar con JS directamente)
const btn = document.createElement("button");
btn.id = "btnToClick";
btn.textContent = "Haz click aquí";
document.body.appendChild(btn);

btn.addEventListener("click", (event) => {
    console.log("Información del evento click:", event);
});

// 1.2 Añade un evento 'focus' que ejecute un console.log con el valor del input.
// (El evento focus se dispara cuando el usuario hace clic DENTRO de la caja de texto)
const focusInput = document.querySelector(".focus");
focusInput.addEventListener("focus", (event) => {
    console.log("Valor al hacer focus:", event.target.value);
});

// 1.3 Añade un evento 'input' que ejecute un console.log con el valor del input.
// (El evento input se dispara CADA VEZ que el usuario teclea algo dentro de la caja de texto)
const valueInput = document.querySelector(".value");
valueInput.addEventListener("input", (event) => {
    console.log("Valor actual del input:", event.target.value);
});