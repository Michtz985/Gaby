const sobre = document.getElementById('sobre');
const hoja = document.getElementById('hoja');
let tiempo = 0.9; // segundos antes de la primera letra

// Cada letra aparece con su propio retraso, sin mover el resto del texto
hoja.querySelectorAll('p').forEach(p => {
  const palabras = p.textContent.trim().split(/\s+/);
  p.textContent = '';
  palabras.forEach(palabra => {
    const grupo = document.createElement('span');
    grupo.className = 'palabra';
    for (const caracter of palabra) {
      const letra = document.createElement('span');
      letra.className = 'letra';
      letra.textContent = caracter;
      letra.style.animationDelay = tiempo + 's';
      tiempo += 0.04; // velocidad: menor es más rápido
      grupo.appendChild(letra);
    }
    p.append(grupo, ' ');
  });
  tiempo += 0.4; // pausa entre párrafos
});

sobre.addEventListener('click', () => {
  sobre.classList.add('abriendo');
  setTimeout(() => {
    sobre.hidden = true;
    hoja.hidden = false;
  }, 500);
});

// Tocar la carta muestra todo el texto de una vez
hoja.addEventListener('click', () => hoja.classList.add('completa'));