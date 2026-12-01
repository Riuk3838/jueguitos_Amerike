document.addEventListener('DOMContentLoaded', () => {
  const heroImage = document.getElementById('heroImage');
  const isStudiosPage = document.body.classList.contains('page-studios');

  const gameSlides = [
    'img/makeitagain-logo.png',
    'img/OMTtitle.png',
    'img/Abducción Disco.png',
    'img/chess-of-memory.png',
    'img/GWicon.png'
  ];

  const studioSlides = [
    'img/RockLeek-logo.png',
    'img/OMTlogo.png',
    'img/M&Mstudio.jpg',
    'img/vongola-entertaimer.png',
    'img/double-indie.png'
  ];

  const slides = isStudiosPage ? studioSlides : gameSlides;
  let currentSlide = 0;

  if (heroImage && slides.length > 1) {
    setInterval(() => {
      heroImage.style.opacity = '0';
      setTimeout(() => {
        currentSlide = (currentSlide + 1) % slides.length;
        heroImage.src = slides[currentSlide];
        heroImage.style.opacity = '0.34';
      }, 400);
    }, 4000);
  }
});