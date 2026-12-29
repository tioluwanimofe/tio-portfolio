/* The words on the portfolio. Edit the text below; the six designs stay as they are.
   (The designs live in assets/, which is a finished build and can't be edited by hand.) */
(() => {
  const GH = 'https://github.com/tioluwanimofe/';

  // Short texts: [what the design says now, what it should say]
  const TEXT = [
    ['Electrical & Embedded Systems Engineer', 'Electrical & Computer Engineer · Applied AI'],
    ['I design hardware and the firmware that brings it to life — from PCBs and data-acquisition systems to microcontrollers and real-time signal processing.',
     'Before I build anything, I ask two questions: what should we build, and who will it help?'],
    ["I'm an ECE graduate (May 2026) with a dual B.S. in Electrical and Computer Engineering from Trevecca Nazarene University in Nashville (GPA 3.61). I split my time between designing electrical systems and writing embedded firmware, and I love the moment a board powers on and does exactly what the code told it to.",
     "I'm an electrical and computer engineer studying applied AI at Lipscomb University in Nashville. I want to use what I've been given to serve what matters. For me, that means people."],
    ['Based in Nashville, TN. Trevecca Nazarene University — GPA 3.61, graduating May 2026.',
     'Lipscomb University: M.S. in Applied AI, GPA 4.0, expected May 2028. Trevecca Nazarene University: B.S. in Electrical Engineering and B.S. in Computer Engineering, Cum Laude, GPA 3.63, May 2026.'],
    ['3.61', '3.63'],
    ['8+', '12'],
    ['Projects shipped', 'Projects built'],
  ];

  // Jobs, newest first
  const JOBS = [
    { date: 'Aug 2026 — Present', title: 'Student Programmer & Outreach Assistant (Part-Time)', place: 'Lipscomb University, Cybersecurity Department',
      text: 'I write software for the department and help run its social media and tech conferences.' },
    { date: 'Aug 2025 — May 2026', title: 'Engineering Intern (Part-Time)', place: 'Hayward Pool Products',
      text: 'I wrote Python scripts to collect sensor data and work out power use for pool heater testing, and checked the user manual against a test heater.' },
    { date: 'May — Aug 2025', title: 'Electrical Engineering Intern', place: 'Climb Works Design',
      text: 'I programmed motor control, distance sensing and wireless communication for a zipline trolley that returns by itself, and routed my first circuit board.' },
    { date: 'Summer 2024', title: 'Electrical Engineering Intern', place: 'Pro Charging Systems',
      text: 'I built 10 battery-charger test systems from schematics for the production line.' },
  ];

  // Projects, in the order they appear
  const PROJECTS = [
    { type: 'Live app', title: 'Nashville Campus Radar', link: 'https://nashville-campus-radar.netlify.app', tags: ['React', 'TypeScript', 'Netlify'],
      text: "After I graduated and moved out, I had a hard time finding free or affordable food. Campus Radar checks campus calendars and shows students where there's food." },
    { type: 'Live app', title: 'Food for Budget', link: 'https://food-for-budget.vercel.app/', tags: ['React', 'Optimization'],
      text: 'When I came to America from Nigeria, I was always doing the math on what I could afford. Type in your budget and it finds the best fast-food meal for your goal.' },
    { type: 'Live app', title: 'Brightest Planner', link: 'https://brightestplanner.netlify.app', tags: ['JavaScript', 'Supabase'],
      text: 'A friend asked me for one place to keep her classes and her plans. It grew to hold notes, a schedule and a diary, and she and other friends have accounts on it today.' },
    { type: 'App', title: 'Still Waters', link: GH + 'still-waters', tags: ['JavaScript', 'Works offline'],
      text: 'A quiet, glowing diary for the heart. Write, breathe, or spin a wheel of good emotions. What you write stays on your own device.' },
    { type: 'Prototype', title: 'Event Companion', link: 'https://tioluwanimofe.github.io/event-companion/', tags: ['React', 'FastAPI'],
      text: 'For people at a conference: check in, find booths and keep your notes, even if your phone dies halfway through the day.' },
    { type: 'Embedded', title: 'Four-Instrument Sound Machine', link: GH + 'micro-controllers_finalproject', tags: ['PIC18F', 'C'],
      text: 'April 2025, with a classmate. Bassoon, flute, guitar and trumpet from one small chip.' },
    { type: 'Hardware', title: 'Set-Gi-Box', link: GH + 'neocera-test-junior-project-2024_2025', tags: ['KiCAD', 'RS232', 'LabVIEW'],
      text: 'January 2025, a team project. A test box with two matching circuit boards, for checking the parts of a very sensitive magnetic microscope.' },
    { type: 'Embedded', title: 'Digital Voice Recorder', link: '', tags: ['C++', 'Audio'],
      text: 'A standalone voice recorder on a microcontroller that captures, stores and plays back sound.' },
    { type: 'Systems', title: 'Shaker Table', link: GH + 'shaker_table', tags: ['Python', 'Sensors'],
      text: 'July 2024. A vibration test rig, with Python reading and analyzing the sensor data.' },
    { type: 'Hardware', title: '32-bit CPU', link: GH + 'cpu_verilog', tags: ['Verilog', 'Digital Design'],
      text: 'April 2024. The working parts of a 32-bit processor, described in Verilog.' },
    { type: 'Robotics', title: 'Pick-and-Place Robot', link: GH + 'Robot', tags: ['C++', 'Arduino'],
      text: 'January 2023, with a classmate. A remote-controlled robot that picks up and stacks blocks, made for a Trevecca design competition.' },
    { type: 'Software', title: 'Voice Assistant', link: GH + 'Virtual-Assistant-Bot', tags: ['Python'],
      text: 'January 2022, one of the first things I built. It told the time, looked people up on Wikipedia, and woke up when you said "Mofe" or "muffin".' },
  ];

  // Extra cards at the front of the Showcase design
  const SITES = [
    { ...PROJECTS[0], address: 'nashville-campus-radar.netlify.app', image: '/images/site-radar.webp' },
    { ...PROJECTS[1], address: 'food-for-budget.vercel.app', image: '/images/site-food.webp' },
    { ...PROJECTS[2], address: 'brightestplanner.netlify.app', image: '/images/site-planner.webp' },
  ];

  /* ---------- Nothing below here needs editing ---------- */
  const OLD_PROJECTS = ['32-bit CPU', 'Set-Gi-Box', 'Shaker Table', 'Embedded Voice Recorder', 'Arduino Robot', 'Virtual Assistant Bot', 'NeoceRA — Junior Design', 'Microcontrollers Final'];
  const OLD_JOBS = ['Junior Electrical Engineer', 'Embedded Systems Engineer (Part-Time)'];
  const OLD_PLACES = ['Climb Works Design', 'Hayward Pool Products'];
  const DONE = 'data-words';
  const lower = (s) => s.trim().toLowerCase();

  // The cards of one design: the pieces that sit side by side and each hold one of these headings
  function cards(names, exact) {
    const heads = names.map((n) => [...document.querySelectorAll('h3')].find((h) =>
      !h.closest(`[${DONE}]`) && (exact ? h.textContent.trim() === n : h.textContent.trim().startsWith(n))));
    if (heads.some((h) => !h)) return null;
    let grid = heads[0].parentElement;
    while (grid && !heads.every((h) => grid.contains(h))) grid = grid.parentElement;
    return heads.map((h) => { let e = h; while (e.parentElement !== grid) e = e.parentElement; return e; });
  }
  // Make the list as long as we need by copying cards, so new ones match the design
  function stretch(list, count, order) {
    const all = [...list];
    for (let i = list.length; i < count; i++) {
      const copy = list[order ? order[i - list.length] : i % list.length].cloneNode(true);
      copy.style.opacity = 1; copy.style.transform = 'none';
      all[all.length - 1].after(copy);
      all.push(copy);
    }
    return all;
  }
  function setTitle(h, text, link) {
    if (!link || h.closest('a')) { h.textContent = text; return; }
    const a = document.createElement('a');
    a.href = link; a.target = '_blank'; a.rel = 'noreferrer'; a.textContent = text;
    a.style.color = 'inherit'; a.className = 'hover:underline';
    h.replaceChildren(a);
  }
  function setTags(row, tags) {
    if (!row || !row.children.length) return;
    const first = row.children[0];
    row.replaceChildren(...tags.map((t) => { const s = first.cloneNode(true); s.textContent = t; return s; }));
  }
  function projects() {
    const found = cards(OLD_PROJECTS, true);
    if (!found) return;
    stretch(found, PROJECTS.length, PROJECTS.length === 12 ? [2, 0, 1, 2] : null).forEach((card, i) => {
      const p = PROJECTS[i], h = card.querySelector('h3'), words = card.querySelector('p');
      const type = [...card.querySelectorAll('span,div')].find((e) => !e.children.length && /^\[?(hardware|systems|embedded|software)\]?$/i.test(e.textContent.trim()) && !words.nextElementSibling?.contains(e));
      if (type) type.textContent = type.textContent.trim().startsWith('[') ? `[${p.type}]` : p.type;
      setTags(words.nextElementSibling, p.tags);
      words.textContent = p.text;
      setTitle(h, p.title, p.link);
      const a = card.matches('a') ? card : null;
      if (a) { if (p.link) a.href = p.link; else a.removeAttribute('href'); }
      card.setAttribute(DONE, '');
    });
  }
  function jobs() {
    const found = cards(OLD_JOBS, false);
    if (!found) return;
    const olds = found.map((c) => [...c.querySelectorAll('p')].pop());
    stretch(found, JOBS.length).forEach((card, i) => {
      const j = JOBS[i], k = i % olds.length;
      const paras = [...card.querySelectorAll('p')];
      paras[paras.length - 1].textContent = j.text;
      card.querySelectorAll('h3,p,span').forEach((e) => {
        if (e === paras[paras.length - 1] || e.children.length) return;
        const t = e.textContent;
        if (/^\s*20\d\d\s*—/.test(t)) e.textContent = j.date;
        else if (t.includes(OLD_JOBS[k]) || t.includes(OLD_PLACES[k])) e.textContent = t.replace(OLD_JOBS[k], j.title).replace(OLD_PLACES[k], j.place);
      });
      card.setAttribute(DONE, '');
    });
  }
  function showcase() {
    const first = [...document.querySelectorAll('article')].find((a) => a.querySelector('img[src*="site-tiosanya"]'));
    if (!first || first.parentElement.hasAttribute(DONE)) return;
    first.parentElement.setAttribute(DONE, '');
    SITES.forEach((s) => {
      const card = first.cloneNode(true);
      card.style.opacity = 1; card.style.transform = 'none';
      const address = [...card.querySelectorAll('div')].find((d) => !d.children.length && d.textContent.includes('tiosanya.netlify.app'));
      if (address) address.textContent = s.address;
      const img = card.querySelector('img'); img.src = s.image; img.alt = `${s.title} screenshot`;
      card.querySelectorAll('a').forEach((a) => { a.href = s.link; });
      const button = card.querySelector('button');
      if (button) {
        const a = document.createElement('a');
        a.className = button.className; a.href = s.link; a.target = '_blank'; a.rel = 'noreferrer'; a.innerHTML = button.innerHTML;
        const w = document.createTreeWalker(a, NodeFilter.SHOW_TEXT);
        while (w.nextNode()) if (w.currentNode.nodeValue.trim()) w.currentNode.nodeValue = 'Open the live site';
        button.replaceWith(a);
      }
      const h = card.querySelector('h2,h3'), words = card.querySelector('p');
      h.textContent = s.title; words.textContent = s.text;
      setTags(words.nextElementSibling, s.tags);
      first.before(card);
    });
  }
  function shortTexts() {
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (w.nextNode()) {
      const n = w.currentNode;
      if (/^(SCRIPT|STYLE)$/.test(n.parentElement.tagName)) continue;
      for (const [from, to] of TEXT) {
        if (from.length < 20 ? lower(n.nodeValue) === lower(from) : n.nodeValue.includes(from)) n.nodeValue = from.length < 20 ? to : n.nodeValue.replace(from, to);
      }
    }
  }
  // Some texts are stored in several pieces, so these are matched as a whole
  function wholeTexts() {
    document.querySelectorAll('p,div,span,h2,h3').forEach((e) => {
      if (e.children.length || e.childNodes.length < 2) return;
      const hit = TEXT.find(([from]) => e.textContent.trim() === from);
      if (hit) [...e.childNodes].forEach((n, i) => { n.nodeValue = i ? '' : hit[1]; });
    });
  }
  const run = () => { projects(); jobs(); showcase(); wholeTexts(); shortTexts(); };
  new MutationObserver(run).observe(document.body, { childList: true, subtree: true });
  run();
})();
