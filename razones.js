const tarjetas = document.querySelectorAll(".razon");
const final = document.getElementById("final");

tarjetas.forEach((tarjeta) => {
  tarjeta.addEventListener("click", () => {
    // Cambiamos el corazón por la razón
    tarjeta.textContent = tarjeta.dataset.razon;
    tarjeta.classList.add("abierta");

    // Si ya se abrieron todas, mostramos el mensaje final
    if (document.querySelectorAll(".abierta").length === tarjetas.length) {
      final.textContent = "Y muchas más que sigo descubriendo ♥";
    }
  });
});