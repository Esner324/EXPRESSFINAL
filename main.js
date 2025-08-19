
const pages = document.querySelectorAll('.page');
const links = document.querySelectorAll('.menu a');

// Función para cambiar sección activa
links.forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    pages.forEach(p => p.classList.remove('active'));
    target.classList.add('active');

    links.forEach(l => l.classList.remove('active'));
    link.classList.add('active');

    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});
