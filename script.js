// Theme + mobile nav
(function(){
  const root = document.documentElement;
  const select = document.getElementById('theme-select');
  const saved = localStorage.getItem('theme') || 'auto';
  root.setAttribute('data-theme', saved);
  if (select) select.value = saved;
  if (select) select.addEventListener('change', () => {
    const val = select.value;
    root.setAttribute('data-theme', val);
    localStorage.setItem('theme', val);
  });

  const toggle = document.querySelector('.nav-toggle');
  const menu = document.getElementById('menu');
  if (toggle && menu){
    toggle.addEventListener('click', () => {
      const expanded = toggle.getAttribute('aria-expanded') === 'true' || false;
      toggle.setAttribute('aria-expanded', String(!expanded));
      menu.classList.toggle('open');
    });
  }
})();