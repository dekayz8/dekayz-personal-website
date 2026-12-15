// Keep controls functional when the CDN is offline.
const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
const effects = () => window.jQuery && !motion.matches;

function bind(element, event, handler) {
  if (window.jQuery) window.jQuery(element).on(event, handler);
  else element.addEventListener(event, handler);
}

// Scramble one name at a time without changing the width of the header.
const aliases = document.querySelector('.aliases');
const names = [...aliases.children];
let nextName = 0;
let cycle, frame;
function animateNames(running) {
  clearInterval(cycle);
  clearInterval(frame);
  names.forEach(name => name.removeAttribute('data-scramble'));
  if (!running) return;
  cycle = setInterval(() => {
    const name = names[nextName++ % names.length];
    const text = name.textContent;
    let step = 0;
    clearInterval(frame);
    frame = setInterval(() => {
      name.dataset.scramble = text.slice(0, step) + text.slice(step).replace(/[^ ,]/g,
        () => '*+/#0123456789'[Math.floor(Math.random() * 14)]);
      if (++step > text.length) {
        clearInterval(frame);
        name.removeAttribute('data-scramble');
      }
    }, 50);
  }, 2400);
}
motion.addEventListener('change', () => animateNames(!motion.matches));
animateNames(!motion.matches);

const production = document.querySelector('#production');
if (production) {
  const releases = [...document.querySelectorAll('article')];
  if (location.hash === '#random') {
    const clubReleases = document.querySelectorAll('#club ~ article');
    const chosen = clubReleases[Math.floor(Math.random() * clubReleases.length)];
    location.replace('#' + chosen.id);
    window.addEventListener('load', () => chosen.scrollIntoView(), {once:true});
  }
  const panels = [];
  releases.forEach(release => {
    const list = release.querySelector('ol');
    if (list.children.length < 2) return;
    const title = release.querySelector('h3');
    const toggle = document.createElement('button');
    toggle.className = 'track-toggle';
    toggle.textContent = title.textContent;
    title.replaceChildren(toggle);
    list.id = release.id + '-tracks';
    toggle.setAttribute('aria-controls', list.id);
    toggle.setAttribute('aria-expanded', 'true');
    function expand(open) {
      toggle.setAttribute('aria-expanded', String(open));
      if (effects()) window.jQuery(list).stop(true,true)[open ? 'slideDown' : 'slideUp'](200);
      else list.style.display = open ? '' : 'none';
    }
    bind(toggle, 'click', () => expand(toggle.getAttribute('aria-expanded') !== 'true'));
    panels.push({toggle, expand});
  });
  document.querySelectorAll('li .producer').forEach(el => el.closest('li').classList.add('mine'));
  production.hidden = false;
  bind(production, 'click', () => {
    const active = production.getAttribute('aria-pressed') !== 'true';
    production.setAttribute('aria-pressed', String(active));
    document.body.classList.toggle('highlight', active);
    panels.forEach(panel => {
      if (active) panel.wasOpen = panel.toggle.getAttribute('aria-expanded') === 'true';
      panel.expand(active || panel.wasOpen);
    });
  });
}

const viewer = document.querySelector('dialog');
if (viewer) {
  const tiles = [...document.querySelectorAll('.gallery a')];
  const images = tiles.filter(tile => tile.id !== 'jonas');
  let works = images;
  const filters = document.querySelector('#filters');
  filters.hidden = false;
  for (const button of filters.children) {
    button.setAttribute('aria-pressed', String(button.dataset.filter === 'all'));
    bind(button, 'click', () => {
      for (const option of filters.children) option.setAttribute('aria-pressed', String(option === button));
      const category = button.dataset.filter;
      const matches = tile => category === 'all' || tile.dataset.category.split(' ').includes(category);
      works = images.filter(matches);
      tiles.forEach(tile => {
        const visible = matches(tile);
        if (effects()) window.jQuery(tile).stop(true,true)[visible ? 'fadeIn' : 'fadeOut'](150);
        else tile.style.display = visible ? '' : 'none';
      });
    });
  }
  const [previous, next, closeButton] = viewer.querySelectorAll('button');
  const image = viewer.querySelector('img');
  let index = 0;

  function show(number) {
    if (!works.length) return;
    previous.hidden = next.hidden = works.length < 2;
    index = (number + works.length) % works.length;
    const work = works[index];
    image.src = work.href;
    image.alt = work.querySelector('img').alt;
    viewer.querySelector('.original').href = work.href;
    viewer.querySelector('.caption span').textContent = work.querySelector('span').textContent.replace(' ↗', '');
    if (!viewer.open) viewer.showModal();
  }

  previous.onclick = () => show(index - 1);
  next.onclick = () => show(index + 1);
  closeButton.onclick = () => viewer.close();
  viewer.onclick = event => {
    if (event.target === viewer) viewer.close();
  };
  viewer.onkeydown = event => {
    if (event.key === 'ArrowLeft') previous.click();
    if (event.key === 'ArrowRight') next.click();
  };
  works.forEach((work, i) => {
    work.onclick = event => {
      event.preventDefault();
      if (works.includes(work)) show(works.indexOf(work));
    };
    if (location.hash === '#' + work.id) show(i);
  });
}
