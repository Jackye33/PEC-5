document.addEventListener('DOMContentLoaded', () => {
  const lightboxes = document.querySelectorAll('.lightbox');
  if (lightboxes.length === 0) return;

  // Funzione per aprire una specifica lightbox
  function openLightbox(lightbox) {
    // Chiude eventuali altre lightbox aperte
    lightboxes.forEach((lb) => {
      lb.classList.remove('open');
    });

    lightbox.classList.add('open');
    document.body.classList.add('no-scroll');
  }

  // Funzione per chiudere tutte le lightbox
  function closeAllLightboxes() {
    lightboxes.forEach((lb) => {
      lb.classList.remove('open');
    });
    document.body.classList.remove('no-scroll');
  }

  // 1. Intercetta tutti i link che puntano all'id di una lightbox (es. href="#articolo-1")
  lightboxes.forEach((lightbox) => {
    const id = lightbox.id;
    if (!id) return;

    const triggers = document.querySelectorAll(`a[href="#${id}"]`);
    triggers.forEach((trigger) => {
      trigger.addEventListener('click', (event) => {
        event.preventDefault(); // Evita che l'URL cambi e che la pagina salti
        openLightbox(lightbox);
      });
    });

    // 2. Chiusura cliccando sul pulsante X
    const closeBtn = lightbox.querySelector('.lightbox__close');
    if (closeBtn) {
      closeBtn.addEventListener('click', (event) => {
        event.preventDefault();
        closeAllLightboxes();
      });
    }

    // 3. Chiusura cliccando sullo sfondo nero fuori dal riquadro dell'articolo
    lightbox.addEventListener('click', (event) => {
      if (event.target === lightbox) {
        closeAllLightboxes();
      }
    });
  });

  // 4. Chiusura premendo il tasto ESC
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      const hasOpenLightbox = document.querySelector('.lightbox.open');
      if (hasOpenLightbox) {
        closeAllLightboxes();
      }
    }
  });
});