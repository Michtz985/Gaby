const portada = document.getElementById("portada");
const contenido = document.getElementById("contenido");
const formClave = document.getElementById("formClave");
const clave = document.getElementById("clave");
const error = document.getElementById("error");

// "tu eres mi camino" en hexadecimal
const CLAVE_HEX = "74752065726573206d692063616d696e6f";

const aHex = texto =>
  Array.from(new TextEncoder().encode(texto), b => b.toString(16).padStart(2, "0")).join("");

formClave.addEventListener("submit", e => {
  e.preventDefault();

  // Ignora mayúsculas, acentos y espacios de más
  const texto = clave.value
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .toLowerCase().trim().replace(/\s+/g, " ");

  if (aHex(texto) !== CLAVE_HEX && texto.replace(/ /g, "") !== CLAVE_HEX) {
    error.textContent = "Esa no es, inténtalo otra vez 💕";
    clave.select();
    return;
  }

  clave.blur();
  portada.classList.add("desaparece");
  setTimeout(() => {
    portada.hidden = true;
    contenido.hidden = false;
    contenido.focus();
    window.scrollTo(0, 0);
  }, 800);
   sessionStorage.setItem("abierto", "si");
});

// Si volvemos desde otra página (#menu), saltamos la portada
if (window.location.hash === "#menu" || sessionStorage.getItem("abierto")) 
  {  portada.hidden = true;
  contenido.hidden = false;
}