import Swiper from '../vendor/swiper.min.js';
import vars from '../_vars';

document.addEventListener('DOMContentLoaded', () => {
  const catalogSlider = new Swiper('.hero-catalog__slider', {
    loop: true,               // Зацикливание слайдов
    slidesPerView: 1,         // Показывать один слайд за раз
    navigation: {
      nextEl: '.hero-next-btn',
      prevEl: '.hero-prev-btn',
    },
    pagination: {
      el: '.hero-pag',        // Пагинация (если нужна)
      type: 'bullets',
      clickable: true,
    },
  });
});
