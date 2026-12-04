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
});
