document.addEventListener('DOMContentLoaded', () => {
  const themeToggleBtn = document.getElementById('themeToggle');
  const themeIcon = themeToggleBtn.querySelector('.btn-theme__icon');
  const themeText = themeToggleBtn.querySelector('.btn-theme__text');

  const savedTheme = localStorage.getItem('site-theme') || 'light';
  if (savedTheme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
    themeIcon.textContent = '☀️';
    themeText.textContent = 'Светлая';
  }

  themeToggleBtn.addEventListener('click', () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';

    if (isDark) {
      document.documentElement.removeAttribute('data-theme');
      localStorage.setItem('site-theme', 'light');
      themeIcon.textContent = '🌙';
      themeText.textContent = 'Темная';
    } else {
      document.documentElement.setAttribute('data-theme', 'dark');
      localStorage.setItem('site-theme', 'dark');
      themeIcon.textContent = '☀️';
      themeText.textContent = 'Светлая';
    }
  });

  const track = document.getElementById('carouselTrack');
  const prevBtn = document.getElementById('carouselPrev');
  const nextBtn = document.getElementById('carouselNext');
  const counter = document.getElementById('carouselCounter');

  if (track && prevBtn && nextBtn) {
    const slideCount = track.children.length;
    let currentIndex = 0;

    function showSlide(index) {
      if (index < 0) {
        index = 0;
      } else if (index >= slideCount) {
        index = slideCount - 1;
      }

      currentIndex = index;
      track.style.left = `-${currentIndex * 100}%`;

      if (counter) {
        counter.textContent = `${currentIndex + 1} / ${slideCount}`;
      }

      prevBtn.disabled = currentIndex === 0;
      nextBtn.disabled = currentIndex === slideCount - 1;
    }

    prevBtn.addEventListener('click', () => {
      if (currentIndex > 0) {
        showSlide(currentIndex - 1);
      }
    });

    nextBtn.addEventListener('click', () => {
      if (currentIndex < slideCount - 1) {
        showSlide(currentIndex + 1);
      }
    });

    showSlide(0);
  }
});
