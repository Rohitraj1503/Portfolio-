// Portfolio progressive enhancements: resume center, coding activity and internship availability.
const waitForPortfolio = () => {
  const root = document.querySelector('main');
  const contact = document.querySelector('#contact');
  if (!root || !contact) return requestAnimationFrame(waitForPortfolio);
  if (document.querySelector('#career-center')) return;

  const career = document.createElement('section');
  career.className = 'section career-center reveal';
  career.id = 'career-center';
  career.innerHTML = `
    <label>09 / PROFESSIONAL RESUME CENTER — EDUCATION · SKILLS · HIGHLIGHTS</label>
    <div class="career-heading"><h2>THE PROFILE<br><em>AT A GLANCE.</em></h2><p>A quick view of my education, technical focus and selected achievements.</p></div>
    <div class="career-cards">
      <article><small>EDUCATION</small><h3>B.Tech · Computer Science & Engineering</h3><p>SRM Institute of Science and Technology · 2024–2028</p><strong>CGPA 8.79</strong></article>
      <article><small>TECHNICAL SKILLS</small><h3>Software & AI Engineering</h3><p>C++ · Java · Python · JavaScript · React · Spring Boot · FastAPI · SQL · PostgreSQL · Ollama</p></article>
      <article><small>ACHIEVEMENTS</small><h3>Hackathons & Problem Solving</h3><p>Top 10 — AMJ NEXATHON<br>Top 5 — Impact-AI-Thon<br>HackerRank — 3-star DSA</p></article>
    </div>
    <div class="career-actions"><a href="/resume.html" target="_blank" rel="noreferrer">VIEW RESUME ONLINE ↗</a><a href="/resume.html#print" target="_blank" rel="noreferrer">PRINT / SAVE AS PDF ↓</a></div>
  `;
  root.insertBefore(career, contact);

  const coding = document.createElement('section');
  coding.className = 'section coding-panel reveal';
  coding.id = 'coding-activity';
  coding.innerHTML = `
    <label>10 / CODING ACTIVITY — PUBLIC GITHUB EVENTS</label>
    <div class="career-heading"><h2>SHOW UP.<br><em>SHIP CODE.</em></h2><p>Recent public activity from GitHub. Private contributions are not visible through this public endpoint.</p></div>
    <div class="coding-metrics"><article><strong id="event-commits">—</strong><small>RECENT PUSH COMMITS</small></article><article><strong id="event-days">—</strong><small>ACTIVE DAYS IN EVENT WINDOW</small></article><article><strong id="event-streak">—</strong><small>PUBLIC ACTIVITY STREAK</small></article></div>
    <p class="activity-note" id="activity-note">Loading public activity…</p>
    <a class="under" href="https://github.com/Rohitraj1503" target="_blank" rel="noreferrer">OPEN GITHUB PROFILE ↗</a>
    <a class="under" href="https://leetcode.com/u/rohitraj1503/" target="_blank" rel="noreferrer">OPEN LEETCODE PROFILE ↗</a>
  `;
  root.insertBefore(coding, contact);

  const internship = document.createElement('section');
  internship.className = 'section internship-panel reveal';
  internship.id = 'internships';
  internship.innerHTML = `
    <label>11 / INTERNSHIP AVAILABILITY — OPEN TO OPPORTUNITIES</label>
    <div class="internship-layout"><div><p class="open-status"><i></i> OPEN TO INTERNSHIPS</p><h2>READY TO<br><em>CONTRIBUTE.</em></h2><p>Interested in practical software engineering and AI opportunities where I can contribute, learn from experienced teams and build useful products.</p></div>
    <div class="internship-facts"><article><small>PREFERRED ROLES</small><strong>Software Development · Full-stack · AI / ML Engineering</strong></article><article><small>SKILLS & INTERESTS</small><strong>React · Java · Python · Spring Boot · FastAPI · SQL · LLM applications</strong></article><article><small>LOCATION PREFERENCE</small><strong>Bangalore · Chennai · Remote / Hybrid (India)</strong></article><article><small>CONTACT</small><strong><a href="mailto:rohitraj.codes@gmail.com">rohitraj.codes@gmail.com</a> · <a href="https://www.linkedin.com/in/rohitraj15" target="_blank" rel="noreferrer">LinkedIn</a></strong></article></div></div>
  `;
  root.insertBefore(internship, contact);

  // Lightweight 3D technology orbit, with no WebGL dependency.
  const orbit = document.createElement('section');
  orbit.className = 'section tech-orbit reveal';
  orbit.innerHTML = `
    <label>08 / INTERACTIVE TOOLKIT — ROTATING TECHNOLOGY OBJECTS</label>
    <div class="career-heading"><h2>TOOLS IN<br><em>MOTION.</em></h2><p>A lightweight CSS 3D scene. Hover or tap the technology objects to pause their orbit.</p></div>
    <div class="orbit-stage" aria-label="Animated technology orbit"><div class="orbit-ring ring-one"></div><div class="orbit-ring ring-two"></div><div class="orbit-core">RR<span>.</span></div><button class="orbit-chip chip-a">REACT</button><button class="orbit-chip chip-b">JAVA</button><button class="orbit-chip chip-c">PYTHON</button><button class="orbit-chip chip-d">SQL</button><button class="orbit-chip chip-e">AI / LLM</button><button class="orbit-chip chip-f">FASTAPI</button></div>
  `;
  root.insertBefore(orbit, career);

  fetch('https://api.github.com/users/Rohitraj1503/events/public?per_page=100')
    .then(r => { if (!r.ok) throw new Error('GitHub API unavailable'); return r.json(); })
    .then(events => {
      const days = new Set();
      let commits = 0;
      events.forEach(event => {
        if (event.created_at) days.add(event.created_at.slice(0,10));
        if (event.type === 'PushEvent') commits += (event.payload?.commits || []).length;
      });
      let streak = 0;
      const today = new Date(); today.setHours(0,0,0,0);
      let cursor = new Date(today);
      const day = d => d.toISOString().slice(0,10);
      if (!days.has(day(cursor))) cursor.setDate(cursor.getDate()-1);
      while (days.has(day(cursor))) { streak++; cursor.setDate(cursor.getDate()-1); }
      document.querySelector('#event-commits').textContent = commits;
      document.querySelector('#event-days').textContent = days.size;
      document.querySelector('#event-streak').textContent = streak + ' days';
      document.querySelector('#activity-note').textContent = 'Calculated from the latest public GitHub events. This is not a complete contribution calendar; private activity is excluded.';
    })
    .catch(() => { document.querySelector('#activity-note').textContent = 'Live activity is temporarily unavailable. Please check the GitHub profile directly.'; });

  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
  }), { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  const nav = document.querySelector('.nav nav');
  if (nav && !nav.querySelector('[href="#internships"]')) {
    const link = document.createElement('a'); link.href = '#internships'; link.textContent = 'Internships'; nav.insertBefore(link, nav.querySelector('.talk'));
  }
  document.querySelectorAll('.projectlist article').forEach(card => {
    card.addEventListener('pointermove', e => {
      if (matchMedia('(pointer: coarse)').matches) return;
      const r = card.getBoundingClientRect(), x=(e.clientX-r.left)/r.width-.5, y=(e.clientY-r.top)/r.height-.5;
      card.style.transform = `perspective(900px) rotateY(${x*2.5}deg) rotateX(${-y*2.5}deg) translateY(-2px)`;
    });
    card.addEventListener('pointerleave', () => card.style.transform = '');
  });
};
waitForPortfolio();
