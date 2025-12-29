const colores = document.querySelectorAll(".color");
const caja = document.querySelector(".cambiar-color");

colores.forEach(color => {
  const colorValue = color.dataset.color;
  color.style.backgroundColor = colorValue;

  color.addEventListener("click", () => {
    caja.style.backgroundColor = colorValue;
  });
});
