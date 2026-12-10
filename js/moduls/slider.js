import Swiper from 'swiper';
import { Navigation } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/navigation';

export function initSlider() {
  const sliders = document.querySelectorAll('.gallery__slider');

  sliders.forEach((sliderEl) => {
    if (!sliderEl) return;

    new Swiper(sliderEl, {
      modules: [Navigation],
      loop: true,
      navigation: {
        nextEl: '.gallery__btn--next',
        prevEl: '.gallery__btn--prev',
      },
      spaceBetween: 15,
      
      on: {
        init(swiper) {
          updateCounter(swiper);
        },
        slideChange(swiper) {
          updateCounter(swiper);
        }
      }
    });
  });
}

function updateCounter(swiper) {
  const activeSlide = swiper.slides[swiper.activeIndex];
  if (!activeSlide) return;

  const counterEl = activeSlide.querySelector('.gallery__counter');
  if (!counterEl) return;

  const totalSlides = swiper.slides.filter(
    slide => !slide.classList.contains('swiper-slide-duplicate')
  ).length;
  
  const current = swiper.realIndex + 1;

  counterEl.textContent = `${current} / ${totalSlides}`;
}