document.addEventListener("DOMContentLoaded", () => {
  const slider = document.querySelectorAll(".slider");
  const btnPrev = document.getElementById("prev-button");
  const btnNext = document.getElementById("next-button");
  const dotsContainer = document.getElementById("carousel-dots");

  let currentSlide = 0;

  // Criação dinâmica das bolinhas
  slider.forEach((_, index) => {
    const dot = document.createElement("span");
    dot.classList.add("dot");
    if (index === 0) dot.classList.add("active");
    dot.addEventListener("click", () => goToSlide(index));
    dotsContainer.appendChild(dot);
  });

  const dots = document.querySelectorAll(".dot");

  function hideSlider() {
    slider.forEach(item => item.classList.remove("on"));
    dots.forEach(dot => dot.classList.remove("active"));
  }

  function showSlider() {
    hideSlider();
    slider[currentSlide].classList.add("on");
    dots[currentSlide].classList.add("active");
  }

  function nextSlider() {
    currentSlide = (currentSlide + 1) % slider.length;
    showSlider();
  }

  function prevSlider() {
    currentSlide = (currentSlide - 1 + slider.length) % slider.length;
    showSlider();
  }

  function goToSlide(index) {
    currentSlide = index;
    showSlider();
  }

  if (btnNext && btnPrev) {
    btnNext.addEventListener("click", nextSlider);
    btnPrev.addEventListener("click", prevSlider);
  }

  // Slide automático a cada 4 segundos
  setInterval(nextSlider, 6000);

  // Exibir o primeiro slide ao carregar
  showSlider();
});
