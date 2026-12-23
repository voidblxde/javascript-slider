'use strict';

const slides = [
  {
    title: 'Rostov-on-Don, Admiral',
    city: 'Rostov-on-Don\nLCD admiral',
    area: '81 m²',
    time: '3.5 months',
    cost: 'Upon request',
    image: 'assets/project1.jpg',
    alt: 'Two armchairs beside a panoramic window overlooking the river'
  },
  {
    title: 'Sochi Thieves',
    city: 'Sochi\nThieves',
    area: '105 m²',
    time: '4 months',
    cost: 'Upon request',
    image: 'assets/project2.jpg',
    alt: 'Dining area with blue chairs and a geometric accent wall'
  },
  {
    title: 'Rostov-on-Don, Patriotic',
    city: 'Rostov-on-Don\nPatriotic',
    area: '93 m²',
    time: '3 months',
    cost: 'Upon request',
    image: 'assets/project3.jpg',
    alt: 'Open-plan living room with white shelves and a low coffee table'
  }
];

const slider = document.querySelector('.slider');
const photo = slider.querySelector('.slider__photo');
const fields = slider.querySelectorAll('[data-field]');
const links = slider.querySelector('.slider__links');
const dots = slider.querySelector('.slider__dots');
let current = 0;

function showSlide(index) {
  current = (index + slides.length) % slides.length;
  const slide = slides[current];
  photo.src = slide.image;
  photo.alt = slide.alt;
  fields.forEach(field => {
    field.textContent = slide[field.dataset.field];
  });

  slides.forEach((_, i) => {
    const active = i === current;
    for (const control of [links.children[i], dots.children[i]]) {
      control.classList.toggle('is-active', active);
      control.setAttribute('aria-current', String(active));
    }
  });
}

slides.forEach((slide, index) => {
  const link = document.createElement('a');
  link.href = '#project';
  link.textContent = slide.title;
  link.addEventListener('click', event => {
    event.preventDefault();
    showSlide(index);
  });
  links.append(link);

  const dot = document.createElement('button');
  dot.type = 'button';
  dot.className = 'slider__dot';
  dot.setAttribute('aria-label', `Show ${slide.title}`);
  dot.addEventListener('click', () => showSlide(index));
  dots.append(dot);
});

slider.querySelector('.slider__prev').addEventListener('click', () => showSlide(current - 1));
slider.querySelector('.slider__next').addEventListener('click', () => showSlide(current + 1));
showSlide(0);
