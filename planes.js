// Cambia aquí sus planes: [posición x, posición y, mensaje]
const planes = [
  [50, 30, '💍 Nuestra boda: el día en que diremos “sí, acepto”.'],
  [75, 15, '🌹 Muchas más citas románticas, solos tú y yo.'],
  [92, 40, '🧩 Seguir armando figuritas juntos.'],
  [50, 88, '🌙 Más noches juntos, abrazados hasta dormir.'],
  [8, 40, '✈️ Viajar y conocer lugares nuevos de la manita.'],
  [25, 15, '🏡 Tener nuestro propio hogar.']
];
const mapa = document.getElementById('mapa');
const deseo = document.getElementById('deseo');
const encendidas = new Set();

planes.forEach(([x, y, texto], i) => {
  const estrella = document.createElement('button');
  estrella.type = 'button';
  estrella.className = 'estrella';
  estrella.textContent = '★';
  estrella.setAttribute('aria-label', 'Sueño ' + (i + 1));
  estrella.style.left = x + '%';
  estrella.style.top = y + '%';
  estrella.style.animationDelay = i * 0.3 + 's';
  estrella.onclick = () => {
    estrella.classList.add('encendida');
    encendidas.add(i);
    chispas(x, y);
    mostrar(texto);
    if (encendidas.size === planes.length && !mapa.classList.contains('completo')) {
      mapa.classList.add('completo');
      setTimeout(() => mostrar('Y todo esto, contigo. ¡Te amo! ❤️'), 3000);
    }
  };
  mapa.appendChild(estrella);
});

function mostrar(texto) {
  deseo.textContent = texto;
  deseo.classList.remove('nuevo');
  void deseo.offsetWidth; // reinicia la animación
  deseo.classList.add('nuevo');
}

function chispas(x, y) {
  for (let i = 0; i < 10; i++) {
    const chispa = document.createElement('span');
    const angulo = (i / 10) * Math.PI * 2;
    chispa.className = 'chispa';
    chispa.textContent = '✦';
    chispa.style.left = x + '%';
    chispa.style.top = y + '%';
    chispa.style.setProperty('--x', Math.cos(angulo) * 60 + 'px');
    chispa.style.setProperty('--y', Math.sin(angulo) * 60 + 'px');
    chispa.onanimationend = () => chispa.remove();
    mapa.appendChild(chispa);
  }
}

// Estrellitas del fondo
for (let i = 0; i < 80; i++) {
  const punto = document.createElement('span');
  punto.style.left = Math.random() * 100 + '%';
  punto.style.top = Math.random() * 100 + '%';
  punto.style.animationDelay = Math.random() * 3 + 's';
  document.getElementById('fondo').appendChild(punto);
}