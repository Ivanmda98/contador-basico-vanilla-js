// Inicio contador
let counter = 0;

//Obtener elementos del DOM
const counterValue = document.getElementById("numero");
const incrementBtn = document.getElementById("sumar");
const decrementBtn = document.getElementById("restar");
const resetBtn = document.getElementById("reiniciar");

// Agregar manejadores de eventos de los botones

incrementBtn.addEventListener("click", () => {
  counter ++;
  if(counter === 10) {
    counterValue.style.color = "#fde68a";
  }
  updateCounter();
});

decrementBtn.addEventListener("click", () => {
  counter <= 0 ? counter = 0 : counter --;
  if(counter < 10) {
    counterValue.style.color = "#000";
  }
  updateCounter();
});

resetBtn.addEventListener("click", () => {
  counter = 0;
  updateCounter();
});

//Funcion para actualizar el valor del contador en el DOM
const updateCounter = () => {
  counterValue.textContent = counter;
}