document.addEventListener('DOMContentLoaded', () => {
  const heroSection = document.querySelector('.hero');
  const heroTag = document.getElementById('hero-tag');
  const heroTitle = document.getElementById('hero-title');
  const heroDescription = document.getElementById('hero-description');
  const prevBtn = document.getElementById('hero-prev');
  const nextBtn = document.getElementById('hero-next');

  if (!heroSection || !heroTitle || !prevBtn || !nextBtn) return;

  // 1. Array delle slide (ogni oggetto deve avere il suo description)
  const slides = [
    {
      image: '../IMAGES/bfp.yellow.jpg.webp',
      tag: 'UNDERGROUND CULTURE',
      title: 'DANCING BEYOND CONTROL',
      description: 'In the world of free parties, music becomes more than entertainment: it is a declaration of freedom, community, and self-expression. Hidden from commercial circuits and rigid regulations, these gatherings create temporary spaces where people connect through sound, creativity, and collective energy.'
    },
    {
      image: '../IMAGES/israel.webp',
      tag: 'RIGHT WING PARTIES',
      title: 'WHAT IS GOING ON IN EUROPE?',
      description: 'An exploration of shifting political landscapes, grassroots movements, and independent journalism analyzing the rise of new political forces across Europe.'
    },
    {
      image: '../IMAGES/hero-renaissancia.webp',
      tag: 'CULTURE & LITERATURE',
      title: 'ARTISTIC RENAISSANCE',
      description: 'Discover how emerging visual artists, independent zines, and underground collectives are reshaping contemporary culture away from mainstream circuits.'
    }
  ];

  let currentSlide = 0;

  // 2. Aggiorna background-image e tutti i testi dentro il setTimeout
  function updateHero(index) {
    heroSection.classList.add('is-changing');

    setTimeout(() => {
      const slide = slides[index];
      heroSection.style.backgroundImage = `linear-gradient(rgba(0, 0, 0, 0.55), rgba(0, 0, 0, 0.75)), url('${slide.image}')`;
      if (heroTag) heroTag.textContent = slide.tag;
      heroTitle.textContent = slide.title;
      if (heroDescription) heroDescription.textContent = slide.description;

      heroSection.classList.remove('is-changing');
    }, 200);
  }

  // 3. Eventi click sulle frecce
  nextBtn.addEventListener('click', () => {
    currentSlide = (currentSlide + 1) % slides.length;
    updateHero(currentSlide);
  });

  prevBtn.addEventListener('click', () => {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    updateHero(currentSlide);
  });

  // 4. Supporto Swipe su Mobile
  let touchStartX = 0;

  heroSection.addEventListener('touchstart', (e) => {
    touchStartX = e.touches[0].clientX;
  }, { passive: true });

  heroSection.addEventListener('touchend', (e) => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) {
      currentSlide = diff > 0
        ? (currentSlide + 1) % slides.length
        : (currentSlide - 1 + slides.length) % slides.length;
      updateHero(currentSlide);
    }
  });
});