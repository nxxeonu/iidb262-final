const progress = document.querySelector('.progress span');
const updateProgress = () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
};
window.addEventListener('scroll', updateProgress, { passive: true });
updateProgress();

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

const toggle = document.querySelector('.menu-toggle');
const panel = document.querySelector('.menu-panel');
function closeMenu() {
  toggle.setAttribute('aria-expanded', 'false');
  panel.classList.remove('open');
  panel.setAttribute('aria-hidden', 'true');
}
toggle.addEventListener('click', () => {
  const open = toggle.getAttribute('aria-expanded') !== 'true';
  toggle.setAttribute('aria-expanded', String(open));
  panel.classList.toggle('open', open);
  panel.setAttribute('aria-hidden', String(!open));
});
panel.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
