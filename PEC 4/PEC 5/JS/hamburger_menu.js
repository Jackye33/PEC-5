document.addEventListener('DOMContentLoaded', () => {
  
  const menuBtn = document.querySelector('.header__menu');
  const navOverlay = document.querySelector('.nav-overlay');
  const navLinks = document.querySelectorAll('.nav-overlay__link');

  // Controllo di sicurezza: eseguiamo solo se gli elementi esistono nella pagina
  if (!menuBtn || !navOverlay) return;

  // Funzione centralizzata per aprire/chiudere il menu
  function toggleMenu(forceClose = false) {
    const isCurrentlyOpen = navOverlay.classList.contains('open');
    const shouldOpen = forceClose ? false : !isCurrentlyOpen;

    menuBtn.classList.toggle('open', shouldOpen);
    navOverlay.classList.toggle('open', shouldOpen);
    document.body.classList.toggle('no-scroll', shouldOpen);
  }

  // Evento 1: Click sul pulsante hamburger
  menuBtn.addEventListener('click', () => {
    toggleMenu();
  });

  // Evento 2: Click su uno qualsiasi dei link del menu mobile (chiude il menu)
  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      toggleMenu(true);
    });
  });

  // Evento 3: Click sullo sfondo scuro dell'overlay (fuori dai link)
  navOverlay.addEventListener('click', (event) => {
    if (event.target === navOverlay) {
      toggleMenu(true);
    }
  });

  // Evento 4: Chiusura con il tasto ESC della tastiera
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && navOverlay.classList.contains('open')) {
      toggleMenu(true);
    }
  })
});