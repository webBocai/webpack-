const h = document.querySelector('.used-class');
const btn = document.querySelector('.btn');
btn.addEventListener('click', () => {
  h.classList.add('is-active');
});
