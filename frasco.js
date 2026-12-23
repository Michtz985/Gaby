// Cambia o agrega razones aquí; el frasco pone un corazón por cada una
const razones = [
  'Tu forma de ser.',
  'El amor que me demuestras.',
  'Lo linda que eres con el mundo.',
  'Tú en todos los sentidos, en lo sentimental y en lo físico.',
  'Tus consejos y enseñanzas.',
 'Tu voz y ojos tan dulces amor.',
  'La forma en la que te esfuerzas todos los dias amor',
    'Me haces sentir feliz y orgulloso amor.',




];
const colores = ['❤️', '💖', '💜', '🧡', '💛'];
const frasco = document.getElementById('frasco');
const vidrio = document.getElementById('vidrio');
const papel = document.getElementById('papel');
const guia = document.getElementById('guia');
const repetir = document.getElementById('repetir');
let siguiente = 0;
let ocupado = false;

function animar(elemento, clase) {
  elemento.classList.remove(clase);
  void elemento.offsetWidth; // reinicia la animación
  elemento.classList.add(clase);
}

function llenar() {
  siguiente = 0;
  vidrio.innerHTML = '';
  razones.forEach((_, i) => {
    const corazon = document.createElement('span');
    corazon.textContent = colores[i % colores.length];
    corazon.style.animationDelay = i * 0.25 + 's';
    vidrio.appendChild(corazon);
  });
  frasco.classList.remove('vacio');
  papel.hidden = repetir.hidden = true;
  guia.textContent = 'Toca el frasco para sacar una razón.';
}

frasco.addEventListener('click', () => {
  if (ocupado || siguiente >= razones.length) return;
  ocupado = true;
  animar(frasco, 'sacudir');
  setTimeout(() => {
    vidrio.lastElementChild.remove();
    papel.hidden = false;
    papel.textContent = razones[siguiente++];
    animar(papel, 'sale');
    guia.textContent = 'Razón ' + siguiente + ' de ' + razones.length;
    if (siguiente === razones.length) {
      setTimeout(() => {
        frasco.classList.remove('sacudir');
        frasco.classList.add('vacio');
        papel.textContent = 'Y mil razones más que no caben en un frasco. ¡Te amo! ❤️';
        animar(papel, 'sale');
        repetir.hidden = false;
      }, 3000);
    }
    ocupado = false;
  }, 600);
});

repetir.addEventListener('click', llenar);
llenar();