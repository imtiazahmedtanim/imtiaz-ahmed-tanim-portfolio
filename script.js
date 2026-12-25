document.documentElement.classList.add('js');
const $ = s => document.querySelectorAll(s);
const menu = document.getElementById('menu'), nav = document.getElementById('nav');
const setMenu = open => { nav.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); menu.textContent = open ? 'Close' : 'Menu'; };
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', e => { if (e.target.matches('a')) setMenu(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });


// Highlight the section currently being read
const sections = [...$('main section')].filter(s => s.id && nav.querySelector(`a[href="#${s.id}"]`));
const spy = () => {
  if (!sections.length) return;
  let current = sections.filter(s => s.getBoundingClientRect().top <= 140).pop() || sections[0];
  if (innerHeight + scrollY >= document.body.scrollHeight - 4) current = sections[sections.length - 1];
  $('nav a').forEach(a => a.classList.toggle('active', a.hash === '#' + current.id));
};
addEventListener('scroll', spy, { passive: true });
spy();

if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(list => list.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: 0.1 });
  $('.reveal').forEach(el => io.observe(el));
} else $('.reveal').forEach(el => el.classList.add('in'));

const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();
