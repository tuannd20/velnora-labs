const bar = document.getElementById('progress');
const links = [...document.querySelectorAll('aside a')];
const sections = [...document.querySelectorAll('article section')];
function onScroll() {
  const max = document.documentElement.scrollHeight - innerHeight;
  bar.style.width = (max > 0 ? scrollY / max * 100 : 0) + '%';
  let active = 0;
  sections.forEach((s, i) => { if (s.getBoundingClientRect().top < 140) active = i; });
  links.forEach((a, i) => a.classList.toggle('on', i === active));
}
addEventListener('scroll', onScroll, { passive: true });
onScroll();
if (matchMedia('(max-width: 820px)').matches) document.getElementById('toc').open = false;
document.querySelectorAll('.year').forEach(e => e.textContent = new Date().getFullYear());
