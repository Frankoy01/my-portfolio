(() => {
  'use strict';
  const root = document.documentElement;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const roomy = window.matchMedia('(min-width: 700px) and (min-height: 690px)');
  const typedRole = document.getElementById('typed-role');
  const roles = ['Web & mobile developer.', 'Vibe coder.', 'Fourth-year IT student.'];
  let timer, roleIndex = 0, letters = roles[0].length, deleting = true;
  function typeRole() {
    clearTimeout(timer);
    if (reduced.matches) { typedRole.textContent = roles[0]; return; }
    if (document.hidden) return;
    const role = roles[roleIndex];
    typedRole.textContent = role.slice(0, letters);
    if (deleting) {
      if (letters > 0) { letters--; timer = setTimeout(typeRole, 42); }
      else { deleting = false; roleIndex = (roleIndex + 1) % roles.length; timer = setTimeout(typeRole, 250); }
    } else {
      if (letters < role.length) { letters++; timer = setTimeout(typeRole, 85); }
      else { deleting = true; timer = setTimeout(typeRole, 2300); }
    }
  }
  timer = setTimeout(typeRole, 2400);
  document.addEventListener('visibilitychange', () => {
    clearTimeout(timer);
    if (!document.hidden) timer = setTimeout(typeRole, 500);
  });
  const story = document.getElementById('story');
  const sticky = story.querySelector('.story-sticky');
  const scenes = [...story.querySelectorAll('[data-scene]')];
  const controls = [...story.querySelectorAll('[data-story-jump]')];
  let current = -1, pending = false;
  function updateStory() {
    pending = false;
    if (!root.classList.contains('story-motion')) return;
    const top = parseFloat(getComputedStyle(sticky).top) || 0;
    const travel = Math.max(1, story.offsetHeight - sticky.offsetHeight);
    const distance = top - story.getBoundingClientRect().top;
    const progress = Math.max(0, Math.min(1, distance / travel));
    const index = Math.min(scenes.length - 1, Math.floor(progress * scenes.length));
    story.style.setProperty('--story-progress', String(progress));
    if (index === current) return;
    current = index;
    scenes.forEach((scene, i) => scene.classList.toggle('is-active', i === index));
    controls.forEach((control, i) => {
      control.classList.toggle('active', i === index);
      control.setAttribute('aria-pressed', String(i === index));
    });
  }
  function configure() {
    const enabled = !reduced.matches && roomy.matches;
    root.classList.toggle('story-motion', enabled);
    current = -1;
    if (enabled) updateStory();
    clearTimeout(timer);
    if (reduced.matches) typedRole.textContent = roles[0];
    else if (!document.hidden) timer = setTimeout(typeRole, 1200);
  }
  function schedule() {
    if (pending) return;
    pending = true; requestAnimationFrame(updateStory);
  }
  controls.forEach(control => control.addEventListener('click', () => {
    if (!root.classList.contains('story-motion')) return;
    const index = Number(control.dataset.storyJump);
    const top = parseFloat(getComputedStyle(sticky).top) || 0;
    const travel = Math.max(1, story.offsetHeight - sticky.offsetHeight);
    const destination = story.getBoundingClientRect().top + window.scrollY - top + travel * ((index + .35) / scenes.length);
    window.scrollTo({top:destination, behavior:reduced.matches ? 'instant' : 'smooth'});
  }));
  window.addEventListener('scroll', schedule, {passive:true});
  window.addEventListener('resize', schedule);
  reduced.addEventListener('change', configure);
  roomy.addEventListener('change', configure);
  configure();
})();
