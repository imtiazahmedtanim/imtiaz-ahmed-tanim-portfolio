const box = document.getElementById('box');
const shots = [...document.querySelectorAll('.shot')];
let index = 0;
const show = i => {
  index = (i + shots.length) % shots.length;
  const shot = shots[index];
  const img = box.querySelector('img');
  img.src = shot.href;
  img.alt = shot.querySelector('img').alt;
  box.querySelector('p').textContent = `${shot.dataset.title} (${index + 1} of ${shots.length})`;
};
shots.forEach((shot, i) => shot.addEventListener('click', e => {
  if (!box.showModal) return;
  e.preventDefault();
  show(i);
  box.showModal();
}));
box.addEventListener('click', e => {
  const go = e.target.dataset.go;
  if (go === '0' || e.target === box) box.close();
  else if (go) show(index + Number(go));
});
box.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight') show(index + 1);
  if (e.key === 'ArrowLeft') show(index - 1);
});
