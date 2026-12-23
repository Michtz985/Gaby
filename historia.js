// CAMBIA ESTA FECHA por el día que empezaron (año-mes-día)
const inicio = new Date('2026-06-26T00:00:00');

// Contador suave: sube rápido y frena al final
const dias = document.getElementById('dias');
const total = Math.max(0, Math.floor((Date.now() - inicio) / 86400000));
let arranque;
function contar(ahora) {
  arranque ??= ahora;
  const t = Math.min(1, (ahora - arranque) / 2000);
  dias.textContent = Math.round(total * (1 - (1 - t) ** 3));
  if (t < 1) requestAnimationFrame(contar);
}
requestAnimationFrame(contar);

// Las tarjetas aparecen al deslizar
const observador = new IntersectionObserver((entradas) => {
  entradas.forEach((entrada) => {
    if (entrada.isIntersecting) {
      entrada.target.classList.add('visible');
      observador.unobserve(entrada.target);
    }
  });
}, { threshold: 0.4 });

document.querySelectorAll('.momento').forEach((m) => {
  m.classList.add('oculto');
  observador.observe(m);
});

// La línea se va pintando conforme bajas
const linea = document.querySelector('.linea');
function pintarLinea() {
  const caja = linea.getBoundingClientRect();
  const avance = (window.innerHeight * 0.75 - caja.top) / caja.height;
  linea.style.setProperty('--avance', Math.min(1, Math.max(0, avance)) * 100 + '%');
}
window.addEventListener('scroll', pintarLinea, { passive: true });
window.addEventListener('resize', pintarLinea);
pintarLinea();

// Lluvia de corazones al tocar el botón final
document.getElementById('continuara').addEventListener('click', () => {
  for (let i = 0; i < 30; i++) {
    const c = document.createElement('span');
    c.className = 'lluvia';
    c.textContent = '♥';
    c.style.left = Math.random() * 95 + 'vw';
    c.style.fontSize = 1 + Math.random() * 2 + 'rem';
    c.style.animationDelay = Math.random() + 's';
    document.body.appendChild(c);
    setTimeout(() => c.remove(), 4200);
  }
});