const FOTO = 'img/romp.jpg'; // cambia aquí tu foto
const tablero = document.getElementById('tablero');
const mensaje = document.getElementById('mensaje');
let orden = [];
let elegida = null;

const resuelto = () => orden.every((pieza, i) => pieza === i);

function dibujar() {
  tablero.innerHTML = '';
  orden.forEach((pieza, lugar) => {
    const boton = document.createElement('button');
    boton.type = 'button';
    boton.className = 'pieza' + (lugar === elegida ? ' elegida' : '');
    boton.setAttribute('aria-label', 'Pieza en la posición ' + (lugar + 1));
    const img = document.createElement('img');
    img.src = FOTO;
    img.alt = '';
    img.style.left = -(pieza % 3) * 100 + '%';
    img.style.top = -Math.floor(pieza / 3) * 100 + '%';
    boton.appendChild(img);
    boton.onclick = () => tocar(lugar);
    tablero.appendChild(boton);
  });
  tablero.classList.toggle('listo', resuelto());
  mensaje.hidden = !resuelto();
}

function tocar(lugar) {
  if (resuelto()) return;
  if (elegida === null) {
    elegida = lugar;
  } else {
    [orden[elegida], orden[lugar]] = [orden[lugar], orden[elegida]];
    elegida = null;
  }
  dibujar();
}

function mezclar() {
  orden = [0, 1, 2, 3, 4, 5, 6, 7, 8];
  do {
    for (let i = orden.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [orden[i], orden[j]] = [orden[j], orden[i]];
    }
  } while (resuelto());
  elegida = null;
  dibujar();
}

document.getElementById('otra').onclick = mezclar;
mezclar();

// Corazones que caen detrás del mensaje
for (let i = 0; i < 30; i++) {
  const corazon = document.createElement('span');
  corazon.className = 'corazon';
  corazon.textContent = ['❤️', '💕', '💖'][i % 3];
  corazon.setAttribute('aria-hidden', 'true');
  corazon.style.left = Math.random() * 100 + '%';
  corazon.style.fontSize = 16 + Math.random() * 24 + 'px';
  corazon.style.animationDuration = 3 + Math.random() * 3 + 's';
  corazon.style.animationDelay = 1 + Math.random() * 3 + 's';
  mensaje.appendChild(corazon);
}

document.getElementById('cerrar').onclick = () => (mensaje.hidden = true);