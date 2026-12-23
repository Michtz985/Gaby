// Al tocar una polaroid, se voltea (y al tocarla otra vez, regresa)
document.querySelectorAll(".polaroid").forEach((foto) => {
  foto.addEventListener("click", () => foto.classList.toggle("volteada"));
});