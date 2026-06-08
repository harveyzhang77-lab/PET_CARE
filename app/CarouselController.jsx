'use client';

import { useEffect } from 'react';

export default function CarouselController() {
  useEffect(() => {
    const track = document.querySelector('.carousel-track');
    const slides = Array.from(document.querySelectorAll('.carousel-slide'));
    const dots = Array.from(document.querySelectorAll('.carousel-dot'));
    const prevButton = document.querySelector('[data-carousel-prev]');
    const nextButton = document.querySelector('[data-carousel-next]');

    if (!track || slides.length === 0 || !prevButton || !nextButton) {
      return undefined;
    }

    let currentSlide = 0;
    let slideTimer;

    function showSlide(index) {
      currentSlide = (index + slides.length) % slides.length;
      track.style.transform = `translateX(-${currentSlide * 100}%)`;
      dots.forEach((dot, dotIndex) => {
        dot.classList.toggle('active', dotIndex === currentSlide);
      });
    }

    function restartCarousel() {
      window.clearInterval(slideTimer);
      slideTimer = window.setInterval(() => showSlide(currentSlide + 1), 5200);
    }

    const handlePrev = () => {
      showSlide(currentSlide - 1);
      restartCarousel();
    };

    const handleNext = () => {
      showSlide(currentSlide + 1);
      restartCarousel();
    };

    const dotHandlers = dots.map((dot) => {
      const handler = () => {
        showSlide(Number(dot.dataset.carouselDot));
        restartCarousel();
      };
      dot.addEventListener('click', handler);
      return [dot, handler];
    });

    prevButton.addEventListener('click', handlePrev);
    nextButton.addEventListener('click', handleNext);
    restartCarousel();

    return () => {
      window.clearInterval(slideTimer);
      prevButton.removeEventListener('click', handlePrev);
      nextButton.removeEventListener('click', handleNext);
      dotHandlers.forEach(([dot, handler]) => dot.removeEventListener('click', handler));
    };
  }, []);

  return null;
}
