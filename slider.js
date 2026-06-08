document.addEventListener('DOMContentLoaded', function() {
  const slider = document.querySelector('.slider-wrapper'); // контейнер с прокруткой
  const prevBtn = document.querySelector('.slider-prev');
  const nextBtn = document.querySelector('.slider-next');

  if (!slider) {
    console.error('Слайдер не найден');
    return;
  }
  if (!prevBtn || !nextBtn) {
    console.error('Кнопки не найдены');
    return;
  }

  // Убираем стандартное поведение кнопок, если они внутри формы
  prevBtn.addEventListener('click', function(e) {
    e.preventDefault();
    slider.scrollBy({ left: -300, behavior: 'smooth' });
  });
  nextBtn.addEventListener('click', function(e) {
    e.preventDefault();
    slider.scrollBy({ left: 300, behavior: 'smooth' });
  });
});
// Второй слайдер (желтый блок)
document.addEventListener('DOMContentLoaded', function() {
  const sliderDesires = document.querySelector('.slider-wrapper-desires');
  const prevDesires = document.querySelector('.slider-prev-desires');
  const nextDesires = document.querySelector('.slider-next-desires');

  if (!sliderDesires) {
    console.error('Слайдер .slider-wrapper-desires не найден');
    return;
  }
  if (!prevDesires || !nextDesires) {
    console.error('Кнопки слайдера желаний не найдены');
    return;
  }

  prevDesires.addEventListener('click', function(e) {
    e.preventDefault();
    sliderDesires.scrollBy({ left: -300, behavior: 'smooth' });
  });

  nextDesires.addEventListener('click', function(e) {
    e.preventDefault();
    sliderDesires.scrollBy({ left: 300, behavior: 'smooth' });
  });
});