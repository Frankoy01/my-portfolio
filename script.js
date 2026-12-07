(() => {
  'use strict';
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const announce = message => { $('#announcement').textContent = message; };
  const themeButton = $('.theme-toggle');
  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    themeButton.setAttribute('aria-label', `Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`);
    $('meta[name="theme-color"]').content = theme === 'dark' ? '#0c0e12' : '#f4f5f7';
  }
  try { const saved = localStorage.getItem('frank-theme'); if (['light', 'dark'].includes(saved)) applyTheme(saved); } catch { /* Storage can be disabled. */ }
  themeButton.addEventListener('click', () => {
    const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(theme);
    try { localStorage.setItem('frank-theme', theme); } catch { /* Theme still works without persistence. */ }
  });
  function updateTime() {
    const now = new Date();
    $('.local-time').dateTime = now.toISOString();
    $('.local-time').textContent = new Intl.DateTimeFormat('en-PH', { timeZone: 'Asia/Manila', hour: '2-digit', minute: '2-digit', hour12: true }).format(now);
    $('#year').textContent = new Intl.DateTimeFormat('en', { timeZone: 'Asia/Manila', year: 'numeric' }).format(now);
  }
  updateTime(); setInterval(updateTime, 60000);
  const menuButton = $('.menu-toggle');
  function closeMenu() { $('#mobile-nav').hidden = true; menuButton.setAttribute('aria-expanded', 'false'); menuButton.setAttribute('aria-label', 'Open navigation'); }
  menuButton.addEventListener('click', () => {
    const opening = $('#mobile-nav').hidden;
    $('#mobile-nav').hidden = !opening;
    menuButton.setAttribute('aria-expanded', String(opening));
    menuButton.setAttribute('aria-label', opening ? 'Close navigation' : 'Open navigation');
  });
  $$('#mobile-nav a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('click', event => { if (!$('.site-header').contains(event.target)) closeMenu(); });
  window.matchMedia('(min-width: 761px)').addEventListener('change', event => { if (event.matches) closeMenu(); });
  $$('.filter').forEach(button => button.addEventListener('click', () => {
    $$('.filter').forEach(item => { const active = item === button; item.classList.toggle('active', active); item.setAttribute('aria-pressed', String(active)); });
    let visible = 0;
    $$('.project').forEach(project => {
      project.hidden = button.dataset.filter !== 'all' && project.dataset.category !== button.dataset.filter;
      if (!project.hidden) visible++;
    });
    announce(`${visible} projects shown.`);
  }));
  const projects = {
    wellfinder: {
      title: 'WellFinder', category: 'Capstone research · In development',
      lede: 'A community-focused approach to water-source mapping and reporting in Jordan, Guimaras.',
      body: '<h3>The question</h3><p>How can documented water-source information and community contributions be organized into a more useful local resource?</p><h3>The direction</h3><p>WellFinder brings together a citizen mobile application, a review dashboard, and a shared backend. Its scope includes map-based information, resident reports and corrections, review decisions, contribution histories, and offline report workflows.</p><h3>What I’m working through</h3><ul><li>React Native and Expo for the mobile experience.</li><li>Supabase for authentication and application data.</li><li>GIS mapping and the connection between place and useful information.</li><li>Clear contribution and review flows, including feedback when a report cannot sync.</li></ul><h3>Why it matters to me</h3><p>It gives technical decisions a practical context: helping people find and contribute information about community water sources.</p>',
      note: 'This is a student research project in development. The portfolio image is a screenshot of the actual WellFinder dashboard login page; it does not show live monitoring data or verified study results.'
    },
    shoe: {
      image: 'assets/shoe-design.webp', imageAlt: 'Shoe-shopping interface design concept', title: 'A better first step', category: 'Interface design · Concept',
      lede: 'A shoe-shopping interface that explores how familiar choices can make returning to an app feel easier.',
      body: '<h3>The exploration</h3><p>A visual concept for bringing sign-in, shopping preferences, and recognizable product choices into a focused interface.</p><h3>Design priorities</h3><ul><li>A clear visual hierarchy with an obvious next step.</li><li>Familiar patterns that reduce the effort of getting started.</li><li>Consistent spacing and an identity that feels connected to the product.</li></ul><h3>The takeaway</h3><p>A screen can look simple and still carry a lot of decisions. The work is deciding what deserves attention first.</p>',
      note: 'A personal interface design concept from my existing portfolio, presented as design work rather than a released shopping application.'
    },
    pharmacy: {
      image: 'assets/pharmacy-design.webp', imageAlt: 'Pharmacy interface design concept', title: 'Care, made clearer', category: 'Interface design · Concept',
      lede: 'An interface exploration for organizing pharmacy and everyday-care essentials.',
      body: '<h3>The exploration</h3><p>A pharmacy-app concept that uses recognizable categories, a clear sign-in experience, and an approachable visual structure.</p><h3>Design priorities</h3><ul><li>Keep medicine and care categories easy to distinguish.</li><li>Make navigation feel familiar and readable.</li><li>Give the screen a calm hierarchy without hiding useful choices.</li></ul><h3>The takeaway</h3><p>Good visual design should help someone understand what they can do next.</p>',
      note: 'A personal interface design concept from my existing portfolio, presented as design work rather than a released application.'
    },
    portfolio: {
      title: 'A corner of the internet', category: 'Web development · Personal',
      lede: 'A portfolio that introduces the work and leaves a little room for the person doing it.',
      body: '<h3>The build</h3><p>A responsive HTML, CSS, and JavaScript website deployed on Vercel, using existing portrait and interface assets.</p><h3>The details</h3><ul><li>Filterable projects and keyboard-accessible project notes.</li><li>A quick-navigation palette: press Control/Command + K, or /.</li><li>Light and dark themes, with a saved preference when browser storage is available.</li><li>A live Guimaras clock, a local command-line playground, and an optional “after hours” personality mode.</li><li>An actual WellFinder dashboard login screenshot with a full-size viewer.</li><li>Reduced-motion support, visible focus states, and mobile navigation.</li></ul><h3>The philosophy</h3><p>Make it useful, give it a point of view, and let the details earn their place.</p>',
      note: 'The source is public on GitHub.', link: 'https://github.com/Frankoy01/my-portfolio'
    }
  };
  const projectDialog = $('#project-dialog');
  let projectOpener;
  $$('[data-project]').forEach(button => button.addEventListener('click', () => {
    const project = projects[button.dataset.project];
    if (!project) return;
    projectOpener = button;
    $('#project-dialog-content').innerHTML = `<p class="eyebrow muted">${project.category}</p><h2 id="dialog-title">${project.title}</h2><p class="dialog-lede">${project.lede}</p>${project.image ? `<img class="dialog-image" src="${project.image}" alt="${project.imageAlt}" width="736" height="981">` : ''}<div class="dialog-body">${project.body}</div><p class="dialog-footnote">${project.note}</p>${project.link ? `<a class="dialog-link" href="${project.link}" target="_blank" rel="noopener noreferrer">View the source on GitHub</a>` : ''}`;
    projectDialog.showModal(); projectDialog.scrollTop = 0;
    $('.close-dialog', projectDialog).focus();
  }));
  projectDialog.addEventListener('close', () => projectOpener?.focus());
  $$('dialog').forEach(dialog => {
    $$('.close-dialog', dialog).forEach(button => button.addEventListener('click', () => dialog.close()));
    dialog.addEventListener('click', event => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
    });
  });
  const commandDialog = $('#command-dialog');
  const commandInput = $('#command-input');
  const commandLinks = $$('#command-results a');
  $('.command-trigger kbd').textContent = /Mac|iPhone|iPad/.test(navigator.platform) ? '⌘ K' : 'Ctrl K';
  function filterCommands() {
    const query = commandInput.value.trim().toLowerCase();
    commandLinks.forEach(link => { link.hidden = !link.dataset.command.includes(query); });
    $('#command-empty').hidden = commandLinks.some(link => !link.hidden);
  }
  function openCommands() {
    if (projectDialog.open) projectDialog.close();
    closeMenu(); commandInput.value = ''; filterCommands();
    if (!commandDialog.open) commandDialog.showModal();
    commandInput.focus();
  }
  $('.command-trigger').addEventListener('click', openCommands);
  commandInput.addEventListener('input', filterCommands);
  commandInput.addEventListener('keydown', event => {
    if (event.key === 'ArrowDown') { event.preventDefault(); commandLinks.find(link => !link.hidden)?.focus(); }
    if (event.key === 'Enter' && !event.isComposing) { event.preventDefault(); commandLinks.find(link => !link.hidden)?.click(); }
  });
  commandLinks.forEach(link => link.addEventListener('click', () => {
    commandDialog.close();
    const section = $(link.getAttribute('href'));
    requestAnimationFrame(() => {
      section.scrollIntoView({ behavior: reducedMotion.matches ? 'instant' : 'smooth' });
      section.setAttribute('tabindex', '-1'); section.focus({ preventScroll: true });
    });
  }));
  document.addEventListener('keydown', event => {
    if (event.isComposing) return;
    const typing = /INPUT|TEXTAREA|SELECT/.test(event.target.tagName) || event.target.isContentEditable;
    if (((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') || (event.key === '/' && !typing && !projectDialog.open)) {
      event.preventDefault(); if (commandDialog.open) commandDialog.close(); else openCommands();
    }
    if (event.key === 'Escape') closeMenu();
  });
  const thoughts = {
    normal: [
      ['I like making things better.<br><em>Then checking if they actually are.</em>', 'Curiosity is the starting point. Following through is the work.'],
      ['Good questions make<br><em>better starting points.</em>', 'I care about how an interface looks, what a system does, and whether the two agree.'],
      ['Useful first.<br><em>Thoughtful all the way through.</em>', 'The small details matter most when someone is actually trying to use the thing.']
    ],
    after: [
      ['“One last revision” is<br><em>a recurring character.</em>', 'final_final_v7 is a process. Please respect the creative journey.'],
      ['Apparently “go ahead” is my<br><em>project management methodology.</em>', 'A short message. A surprisingly ambitious scope.'],
      ['If the reference is a 404,<br><em>the paragraph is unemployed.</em>', 'Research habit: check the source before getting attached to the sentence.'],
      ['The map pin moved two pixels.<br><em>Yes, I noticed.</em>', 'Details matter. Some of them may need an intervention.'],
      ['Make it professional.<br><em>But make it sound like a human.</em>', 'Possibly my most consistent requirement, right after “double-check it.”']
    ]
  };
  let afterHours = false, thoughtIndex = 0;
  function renderThought() {
    const thought = thoughts[afterHours ? 'after' : 'normal'][thoughtIndex];
    $('#personality-quote').innerHTML = thought[0];
    $('#personality-caption').textContent = thought[1];
    $('#personality-tag').textContent = afterHours ? 'Default setting: just one more revision' : 'Default setting: curious';
    $('#personality-switch').setAttribute('aria-checked', String(afterHours));
    announce(`${afterHours ? 'After hours' : 'Work mode'}: ${$('#personality-quote').innerText.replace(/\s+/g, ' ')}`);
  }
  $('#personality-switch').addEventListener('click', () => { afterHours = !afterHours; thoughtIndex = 0; renderThought(); });
  $('#next-thought').addEventListener('click', () => { thoughtIndex = (thoughtIndex + 1) % thoughts[afterHours ? 'after' : 'normal'].length; renderThought(); });
  $('#back-top').addEventListener('click', () => { window.scrollTo({ top: 0, behavior: reducedMotion.matches ? 'instant' : 'smooth' }); $('.site-header .wordmark').focus({ preventScroll: true }); });
  let scrollPending = false;
  function updateProgress() {
    const range = document.documentElement.scrollHeight - window.innerHeight;
    $('.reading-progress').style.width = `${range > 0 ? Math.min(100, Math.max(0, window.scrollY / range * 100)) : 0}%`;
    scrollPending = false;
  }
  window.addEventListener('scroll', () => { if (!scrollPending) { scrollPending = true; requestAnimationFrame(updateProgress); } }, { passive: true });
  window.addEventListener('resize', updateProgress); updateProgress();
})();
