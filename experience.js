(() => {
  'use strict';
  const $ = selector => document.querySelector(selector);
  const $$ = selector => [...document.querySelectorAll(selector)];
  const announce = message => { $('#announcement').textContent = message; };
  const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');

  const portraitButton = $('#portrait-color');
  portraitButton.addEventListener('click', () => {
    const enabled = !$('.hero-stage').classList.contains('portrait-in-color');
    $('.hero-stage').classList.toggle('portrait-in-color', enabled);
    portraitButton.setAttribute('aria-pressed', String(enabled));
    portraitButton.setAttribute('aria-label', enabled ? 'Show portrait in monochrome' : 'Show portrait in color');
    portraitButton.querySelector('span').textContent = enabled ? 'Back to monochrome?' : 'A little color?';
  });

  // These sample records drive an interface demonstration only.
  const sources = {
    'well-a': {name:'Community deepwell A',type:'Deepwell · Sample record',note:'A sample detail card for a mapped community source.'},
    'well-b': {name:'Community deepwell B',type:'Deepwell · Sample record',note:'A second sample source, showing how locations can be explored.'},
    spring: {name:'Community spring',type:'Spring · Sample record',note:'A source-type example. These are illustrative records, not live locations.'}
  };
  const sourcePins = $$('.source-pin');
  let selectedSource = 'well-a';
  function selectSource(id, shouldAnnounce = true) {
    const source = sources[id];
    if (!source) return;
    selectedSource = id;
    sourcePins.forEach(pin => {
      const selected = pin.dataset.source === id;
      pin.classList.toggle('selected', selected);
      pin.setAttribute('aria-pressed', String(selected));
    });
    $('#sample-source-name').textContent = source.name;
    $('#sample-source-type').textContent = source.type;
    $('#sample-source-note').textContent = source.note;
    if (shouldAnnounce) announce(`${source.name} selected. Illustrative record.`);
  }
  sourcePins.forEach(pin => pin.addEventListener('click', () => selectSource(pin.dataset.source)));
  $$('[data-source-filter]').forEach(button => button.addEventListener('click', () => {
    const filter = button.dataset.sourceFilter;
    $$('[data-source-filter]').forEach(item => {
      const active = item === button;
      item.classList.toggle('active', active); item.setAttribute('aria-pressed', String(active));
    });
    sourcePins.forEach(pin => { pin.hidden = filter !== 'all' && pin.dataset.sourceType !== filter; });
    if (sourcePins.find(pin => pin.dataset.source === selectedSource)?.hidden) {
      selectSource(sourcePins.find(pin => !pin.hidden).dataset.source, false);
    }
    announce(`${sourcePins.filter(pin => !pin.hidden).length} sample sources shown.`);
  }));

  const steps = {
    question: {
      kicker:'Curiosity before code',glyph:'?',title:'A clearer question is a better starting point.',
      copy:'For WellFinder, the question starts with how people find and contribute water-source information. Understanding that context gives the interface a reason to exist.',
      footnote:'Research habit: check the source, then write the sentence.',labels:['CONTEXT','PEOPLE']
    },
    connect: {
      kicker:'Think beyond the screen',glyph:'{ }',title:'Every interface is part of a bigger system.',
      copy:'A report has to move from someone’s phone to a review process, a decision, and a useful history. I care about the connections between those steps as much as the screen in front of them.',
      footnote:'Questions I ask: who contributes, who reviews, and what happens next?',labels:['INPUT','REVIEW']
    },
    make: {
      kicker:'Turn ideas into something testable',glyph:'</>',title:'Make the idea concrete enough to question.',
      copy:'Interfaces, prototypes, code, and diagrams help expose the assumptions hidden in a paragraph. Once an idea has a shape, it becomes easier to see what is confusing or missing.',
      footnote:'A useful prototype invites specific feedback.',labels:['IDEA','INTERFACE']
    },
    refine: {
      kicker:'Iteration with intent',glyph:'↻',title:'The next revision should earn its place.',
      copy:'I revisit both the big picture and the small details: whether the flow makes sense, whether the wording fits, and whether someone can see what they are typing. Better should mean something specific.',
      footnote:'Yes, I will ask you to double-check it.',labels:['OBSERVE','REFINE']
    }
  };
  $$('[data-step]').forEach(button => button.addEventListener('click', () => {
    const step = steps[button.dataset.step];
    $$('[data-step]').forEach(item => {
      const active = item === button;
      item.classList.toggle('active', active); item.setAttribute('aria-pressed', String(active));
    });
    $('#process-kicker').textContent = step.kicker;
    $('#process-glyph').textContent = step.glyph;
    $('#process-title').textContent = step.title;
    $('#process-copy').textContent = step.copy;
    $('#process-footnote').textContent = step.footnote;
    $$('.art-label').forEach((label, index) => { label.textContent = step.labels[index]; });
  }));

  const terminalOutput = $('#terminal-output');
  const terminalInput = $('#terminal-input');
  const history = [];
  let historyIndex = 0, roastIndex = 0;
  const roasts = [
    '“Go ahead.” — Frank, moments before adding three more requirements.\n\nShort message. Ambitious roadmap.',
    'Your final draft has a final draft.\nIts name is final_final_v7, and it would like a little privacy.',
    'The UI moved two pixels.\nFrank has opened an investigation.',
    'A 404 reference? The paragraph has been asked to surrender its ID badge.',
    '“Make it professional, but human.”\nThe most consistent acceptance criterion in the repository.'
  ];
  const responses = {
    help:'AVAILABLE COMMANDS\n\nabout       The human behind this website\nprojects    A short look at the work\nstack       The current toolbox\nnow         What I’m focused on\nprinciples  A few operating principles\nroast       A friendly, slightly too accurate observation\nclear       Start with a clean terminal\n\nUse ↑ and ↓ to revisit your commands.',
    about:'Frank Armand\nFourth-year BS Information Technology student\nGuimaras State University / Philippines\n\nInterested in useful software, considered interfaces, and the relationship between systems and the people using them.',
    projects:'WellFinder — a GIS-based community water-source mapping and reporting capstone, in development.\n\nShoe shopping & pharmacy interfaces — visual design concepts.\n\nThis portfolio — a little code, a point of view, and one more revision.',
    stack:'BUILD      React Native / Expo / TypeScript / HTML / CSS / JavaScript\nCONNECT    Supabase / authentication / GIS / offline workflows\nSHAPE      Figma / prototyping / photography / multimedia\nTHINK      System flows / research / AI-assisted iteration\n\nA working toolkit, not a claim to have mastered everything.',
    now:'Currently: developing WellFinder and refining the research and interfaces around it.\n\nOngoing: asking better questions, checking the sources, and learning through the work.',
    principles:'Useful before decorative.\nClear before clever.\nVerify the reference.\nThink through the whole flow.\nUse AI thoughtfully. Own the result.\n\nAnd occasionally: yes, fix the spacing.'
  };
  function addLine(text, className) {
    const line = document.createElement('p');
    line.className = className;
    line.textContent = text;
    terminalOutput.append(line);
  }
  function runCommand(raw) {
    const input = raw.trim().slice(0, 100);
    if (!input) { terminalInput.focus({preventScroll:true}); return; }
    const command = input.toLowerCase();
    history.push(input); if (history.length > 50) history.shift(); historyIndex = history.length;
    if (command === 'clear') {
      terminalOutput.replaceChildren();
      addLine('Clean slate. Same curiosity. Type help to start again.', 'terminal-muted');
    } else {
      addLine(`~ / ${input}`, 'terminal-command');
      const response = command === 'roast' ? roasts[roastIndex++ % roasts.length] : responses[command];
      addLine(response || `Unknown command: ${input}\nTry help, about, projects, stack, now, principles, roast, or clear.`, 'terminal-response');
      // Keep the toy small, even after repeated visits.
      while (terminalOutput.children.length > 45) terminalOutput.firstElementChild.remove();
    }
    terminalInput.value = '';
    terminalOutput.scrollTop = terminalOutput.scrollHeight;
  }
  $('#terminal-form').addEventListener('submit', event => {
    event.preventDefault();
    if (terminalInput.dataset.composing === 'true') return;
    runCommand(terminalInput.value);
  });
  terminalInput.addEventListener('compositionstart', () => { terminalInput.dataset.composing = 'true'; });
  terminalInput.addEventListener('compositionend', () => { terminalInput.dataset.composing = 'false'; });
  terminalInput.addEventListener('keydown', event => {
    if (event.isComposing || !['ArrowUp','ArrowDown'].includes(event.key)) return;
    event.preventDefault();
    historyIndex = Math.max(0, Math.min(history.length, historyIndex + (event.key === 'ArrowUp' ? -1 : 1)));
    terminalInput.value = history[historyIndex] || '';
    terminalInput.setSelectionRange(terminalInput.value.length, terminalInput.value.length);
  });
  $$('[data-terminal]').forEach(button => button.addEventListener('click', () => { runCommand(button.dataset.terminal); }));

  const reveals = $$('.section-heading, .about-grid, .notes-grid article');
  if ('IntersectionObserver' in window && !motionPreference.matches) {
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('reveal','entered');
        revealObserver.unobserve(entry.target);
      });
    }, {threshold:0.08});
    reveals.forEach(item => revealObserver.observe(item));
  }
  if ('IntersectionObserver' in window) {
    const links = $$('.desktop-nav a');
    const sectionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        links.forEach(link => {
          const active = link.getAttribute('href') === `#${entry.target.id}`;
          link.classList.toggle('active', active);
          if (active) link.setAttribute('aria-current','location'); else link.removeAttribute('aria-current');
        });
      });
    }, {rootMargin:'-15% 0px -45% 0px',threshold:0});
    ['work','about','lab','contact'].forEach(id => sectionObserver.observe(document.getElementById(id)));
  }
})();
