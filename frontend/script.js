const skills = [
  ['🎨', 'Frontend', 'Building responsive and interactive user interfaces.', ['HTML', 'CSS', 'JavaScript', 'React', 'Tailwind CSS', 'Bootstrap', 'Vite']],
  ['⚙️', 'Backend', 'Developing APIs and server-side applications.', ['Python', 'Flask', 'FastAPI', 'Java', 'Spring Boot', 'Node.js', 'Express']],
  ['🗄️', 'Database', 'Managing structured and NoSQL application data.', ['MySQL', 'MongoDB']],
  ['🤖', 'AI / ML', 'Exploring intelligent systems and machine learning.', ['Python', 'Scikit-learn', 'Pandas', 'NumPy', 'Hugging Face', 'Generative AI']],
  ['🚀', 'APIs & Deployment', 'Connecting services and shipping apps to the web.', ['REST API', 'Vercel', 'Render']],
  ['🛠️', 'Tools', 'Tools used for development and version control.', ['Git', 'GitHub', 'VS Code']],
  ['💡', 'Soft Skills', 'The qualities I bring to every project.', ['Problem Solving', 'Creativity', 'Adaptability']]
];

// [tag, title, description, tech, image, link, link label]
const projects = [
  ['Full Stack • Fintech', 'WalletWave', 'A modern personal finance application designed to help users track income and expenses through an interactive dashboard, transaction management, and visual spending insights.', ['React', 'Vite', 'JavaScript', 'Recharts'], 'walletwave.png', 'https://walletwave-frontend-drab.vercel.app/', 'View Live Project', true],
  ['AI • Full Stack', 'AI Complaint System', 'An AI-powered pharmaceutical complaint management platform that analyzes complaints, identifies missing information, performs risk assessment, generates summaries, and produces corrected reports using Generative AI.', ['React', 'FastAPI', 'Python', 'Vercel', 'Render'], 'ai-complaint.png', 'https://ai-complaint-system-nine.vercel.app/', 'View Live Project'],
  ['Frontend • UI/UX', 'TechNova', 'A responsive technology website developed with a component-based frontend architecture, modern layouts, interactive sections, responsive navigation, and polished visual interactions.', ['React', 'Vite', 'Tailwind CSS', 'JavaScript'], 'technova.png', 'https://technova-three-tau.vercel.app/', 'View Live Project'],
  ['AI • Python', 'AI Text Analyzer', 'An AI-powered text analysis application built to process and analyze user-provided text using a Python backend, Flask APIs, and Hugging Face technologies.', ['React', 'Python', 'Flask', 'Hugging Face'], 'ai-text-analyzer.png', 'https://github.com/DeepikaChinnadurai392/project11', 'View Source Code'],
  ['Full Stack • Booking', 'Service Booking App', 'A full-stack service booking application that allows users to explore available services, manage bookings, and interact with a database-backed application workflow.', ['React', 'Node.js', 'Express', 'MySQL'], 'service-booking.png', 'https://videotourl.com/videos/1784036336413-ec80efdf-c519-4df0-80c8-04ea606c866c.mp4', 'Watch Demo'],
  ['AI • Portfolio', 'AI Portfolio', 'An interactive developer portfolio created to present technical skills, projects, experience, and AI-focused capabilities through a modern web interface.', ['React', 'Python', 'Flask', 'MySQL'], 'ai-portfolio.png', 'https://deepika-ai-portfolio-eight-delta.vercel.app/', 'View Live Project'],
  ['Machine Learning', 'Loan Prediction System', 'A machine learning application that analyzes applicant information and predicts loan approval using supervised learning techniques and Python-based data processing.', ['Python', 'Pandas', 'Scikit-learn', 'Machine Learning'], 'loan-prediction.png', 'https://github.com/DeepikaChinnadurai392/Loan-file', 'View Source Code'],
  ['Full Stack • Web App', 'Virtual Internship Clone', 'A full-stack internship platform designed to provide a structured interface for browsing opportunities, managing internship information, and handling application workflows.', ['React', 'Spring Boot', 'MySQL', 'REST API'], 'vi-clone.png', 'https://vi-clone-frontend-96u5.vercel.app/', 'View Live Project']
];

const chips = t => `<div class="chips">${t.map(x => `<span>${x}</span>`).join('')}</div>`;

const tiles = t => `<ul class="tiles">${t.map(x => `<li>${x}</li>`).join('')}</ul>`;
document.getElementById('skillGrid').innerHTML = skills.map(([i, h, d, t]) =>
  `<div class="skill-card reveal"><div class="ico">${i}</div><h3>${h}</h3><p>${d}</p>${tiles(t)}</div>`).join('');

// Add your GitHub repo link for each project here (leave '' to hide the button)
const codeLinks = {
  'WalletWave': '',
  'AI Complaint System': '',
  'TechNova': '',
  'Virtual Internship Clone': '',
  'Service Booking App': '',
  'AI Portfolio': ''
};

// What I did + concepts for each project (edit freely)
const details = {
  'WalletWave': { did: ['Built the dashboard UI with reusable React components', 'Implemented add, edit and delete for income and expense transactions', 'Visualised spending with Recharts charts and summary cards'], theory: ['Component-based architecture', 'State management with hooks', 'Data visualisation', 'Responsive design'] },
  'AI Complaint System': { did: ['Built the React interface for submitting and reviewing complaints', 'Developed FastAPI endpoints that send complaints to a Generative AI model', 'Generated risk assessments, summaries and corrected reports; deployed on Vercel and Render'], theory: ['Generative AI and prompt design', 'REST API design', 'Risk assessment logic', 'Frontend-backend integration'] },
  'TechNova': { did: ['Designed the layout with Tailwind CSS utility classes', 'Built reusable React components and responsive navigation', 'Added interactive sections and polished hover and scroll effects'], theory: ['Component-based UI', 'Responsive design', 'Utility-first CSS', 'UX principles'] },
  'Virtual Internship Clone': { did: ['Built the React frontend for browsing internships and applying', 'Created Spring Boot REST APIs for internship and application data', 'Designed the MySQL schema and connected it to the backend'], theory: ['REST architecture', 'Layered (MVC) design', 'Relational database design', 'CRUD operations'] },
  'AI Text Analyzer': { did: ['Built a React interface to submit text for analysis', 'Created Flask APIs that run Hugging Face models on the text', 'Returned the analysis results to the interface'], theory: ['Natural Language Processing', 'Transformer models', 'REST APIs', 'Client-server communication'] },
  'Service Booking App': { did: ['Built React pages to explore services and make bookings', 'Developed Node.js and Express APIs for managing bookings', 'Stored services and bookings in MySQL'], theory: ['REST APIs', 'Relational database design', 'CRUD operations', 'Client-server architecture'] },
  'AI Portfolio': { did: ['Built the portfolio interface with React', 'Created a Flask backend with a chatbot API that answers recruiter questions', 'Connected the frontend and backend through REST calls'], theory: ['Client-server architecture', 'REST APIs', 'Keyword and intent matching', 'Deployment'] },
  'Loan Prediction System': { did: ['Cleaned and prepared applicant data with Pandas', 'Trained a supervised model with Scikit-learn to predict loan approval', 'Evaluated the model and tested predictions on new applicant data'], theory: ['Supervised learning', 'Classification', 'Data preprocessing', 'Model evaluation'] }
};

document.getElementById('projectGrid').innerHTML = projects.map((p, i) => {
  const isCode = /source/i.test(p[6]);
  const live = isCode ? '' : `<a class="link" href="${p[5]}" target="_blank" rel="noopener">${p[6]} ↗</a>`;
  const code = isCode ? p[5] : codeLinks[p[1]];
  const codeBtn = code ? `<a class="link alt" href="${code}" target="_blank" rel="noopener">View Code ↗</a>` : '';
  const d = details[p[1]] || { did: [], theory: [] };
  return `<article class="project reveal">
    ${p[7] ? '<span class="feat">Featured</span>' : ''}
    <div class="thumb"><span class="ph">${p[1]}</span><img src="images/${p[4]}" alt="${p[1]} screenshot" loading="lazy" onerror="this.remove()"></div>
    <div class="body"><small>${String(i + 1).padStart(2, '0')} · ${p[0]}</small><h3>${p[1]}</h3><p>${p[2]}</p>
      <div class="blk"><h4>What I did</h4><ul class="did">${d.did.map(x => `<li>${x}</li>`).join('')}</ul></div>
      <div class="blk"><h4>Tools &amp; Technologies</h4>${tiles(p[3])}</div>
      <div class="blk"><h4>Concepts &amp; Theory</h4><div class="theory">${d.theory.map(x => `<span>${x}</span>`).join('')}</div></div>
      <div class="links">${live}${codeBtn}</div></div>
  </article>`;
}).join('');

// Experience and education: edit the text here
const experience = [
  { time: '2026', role: 'AI / ML Intern', org: 'Vcodez', text: 'Worked on practical AI/ML projects, applying Python-based technologies to real-world problems.',
    points: ['Worked on Machine Learning projects', 'Performed data preprocessing', 'Built AI models using Python', 'Worked on real-time project development'],
    tags: ['Python', 'Machine Learning', 'AI'], cert: 'internship.jpg', certTitle: 'Internship Certificate · Vcodez' },
  { time: 'Freelance', role: 'Full Stack Freelancer', org: 'Independent', text: 'Built responsive full stack web applications, from React interfaces to backend APIs and databases.',
    points: ['Built responsive interfaces with React', 'Developed backend APIs and connected databases', 'Deployed applications online'],
    tags: ['React', 'Spring Boot', 'MySQL', 'REST API'] }
];

const certificates = [
  // Existing certificates
  { title: 'Python Web Development', org: '', img: 'python-web-development.jpg' },
  { title: 'Artificial Intelligence & Machine Learning', org: '', img: 'ai-ml.jpg' },
  { title: 'MongoDB', org: '', img: '1mongodb.jpg' },
  { title: 'MongoDB', org: '', img: '2mongodb.jpg' },
  { title: 'MongoDB', org: '', img: '3mongodb.jpg' },
  { title: 'MongoDB', org: '', img: '4mongodb.jpg' },
  { title: 'MongoDB', org: '', img: '5mongodb.jpg' },
  { title: 'AI / ML Internship', org: 'Vcodez', img: 'internship.jpg' },

  // Add your remaining 17 certificates
  { title: 'Certificate 09', org: 'Organization', img: 'certificate-09.jpg' },
  { title: 'Certificate 10', org: 'Organization', img: 'certificate-10.jpg' },
  { title: 'Certificate 11', org: 'Organization', img: 'certificate-11.jpg' },
  { title: 'Certificate 12', org: 'Organization', img: 'certificate-12.jpg' },
  { title: 'Certificate 13', org: 'Organization', img: 'certificate-13.jpg' },
  { title: 'Certificate 14', org: 'Organization', img: 'certificate-14.jpg' },
  { title: 'Certificate 15', org: 'Organization', img: 'certificate-15.jpg' },
  { title: 'Certificate 16', org: 'Organization', img: 'certificate-16.jpg' },
  { title: 'Certificate 17', org: 'Organization', img: 'certificate-17.jpg' },
  { title: 'Certificate 18', org: 'Organization', img: 'certificate-18.jpg' },
  { title: 'Certificate 19', org: 'Organization', img: 'certificate-19.jpg' },
  { title: 'Certificate 20', org: 'Organization', img: 'certificate-20.jpg' },
  { title: 'Certificate 21', org: 'Organization', img: 'certificate-21.jpg' },
  { title: 'Certificate 22', org: 'Organization', img: 'certificate-22.jpg' },
  { title: 'Certificate 23', org: 'Organization', img: 'certificate-23.jpg' },
  { title: 'Certificate 24', org: 'Organization', img: 'certificate-24.jpg' },
  
];

const certBox = (img, title) => `<figure class="cert-img"><span class="ph">🎓<br>${title}<br><small>Add certificates/${img}</small></span><img src="certificates/${img}" alt="${title}" loading="lazy" onerror="this.remove()"></figure>`;
document.getElementById('expList').innerHTML = experience.map(x => `
  <article class="exp reveal ${x.cert ? '' : 'solo'}">
    <div><time>${x.time}</time><h3>${x.role}</h3><h4>${x.org}</h4><p>${x.text}</p>
      <ul class="did">${x.points.map(p => `<li>${p}</li>`).join('')}</ul>${chips(x.tags)}</div>
    ${x.cert ? `<div class="certside"><p class="cap">${x.certTitle}</p>${certBox(x.cert, x.certTitle)}</div>` : ''}
  </article>`).join('');
document.getElementById('certGrid').innerHTML = certificates.map(c =>
  `<div class="card cert">${certBox(c.img, c.title)}<h3>${c.title}</h3>${c.org ? `<p>${c.org}</p>` : ''}</div>`).join('');

// Click a certificate to view it full size
const lb = document.createElement('div');
lb.id = 'lightbox'; lb.innerHTML = '<img alt="Certificate">'; document.body.appendChild(lb);
document.addEventListener('click', e => {
  const im = e.target.closest('.cert-img img');
  if (im) { lb.querySelector('img').src = im.src; lb.classList.add('show'); }
  else lb.classList.remove('show');
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') lb.classList.remove('show'); });
const education = [
  { time: '2023 — 2025', role: 'Master of Computer Applications (MCA)', org: 'Vivekanandha Institute of Information and Management Studies · Anna University', text: 'Developed strong foundations in programming, databases, software development and emerging technologies.', score: '87%', year: '2025' },
  { time: '2020 — 2023', role: 'Undergraduate Degree · Computer Science', org: 'Periyar University', text: 'Built my foundation in computer science and programming.', score: '85%', year: '2023' }
];
const timeline = (id, a) => document.getElementById(id).innerHTML = a.map(x =>
  `<article><time>${x.time}</time><h3>${x.role}</h3><h4>${x.org}</h4><p>${x.text}</p>${x.tags ? chips(x.tags) : ''}${x.score ? `<div class="chips"><span class="score">Score: ${x.score}</span><span>Passed out: ${x.year}</span></div>` : ''}</article>`).join('');
timeline('eduList', education);

// Loader
window.addEventListener('load', () => setTimeout(() => document.getElementById('loader').classList.add('hide'), 600));

// Typing effect
const words = ['Full Stack Developer', 'AI / ML Enthusiast', 'Problem Solver'];
let w = 0, c = 0, del = false;
const typed = document.getElementById('typed');
(function type() {
  const word = words[w];
  typed.textContent = word.slice(0, c);
  if (!del && c === word.length) { del = true; return setTimeout(type, 1600); }
  if (del && c === 0) { del = false; w = (w + 1) % words.length; }
  c += del ? -1 : 1;
  setTimeout(type, del ? 40 : 80);
})();

// Nav: solid on scroll, active link, mobile menu, back-to-top
const nav = document.getElementById('nav'), toTop = document.getElementById('top');
const links = document.getElementById('links');
addEventListener('scroll', () => {
  nav.classList.toggle('solid', scrollY > 40);
  toTop.classList.toggle('show', scrollY > 500);
  document.getElementById('progress').style.width = (scrollY / (document.documentElement.scrollHeight - innerHeight) * 100) + '%';
});

// Try a palette: open the site with ?theme=teal or ?theme=rose (remembered until you use ?theme=aurora)
const themeParam = new URLSearchParams(location.search).get('theme');
if (themeParam) localStorage.setItem('theme', themeParam);
const savedTheme = localStorage.getItem('theme');
if (savedTheme && savedTheme !== 'aurora') document.documentElement.dataset.theme = savedTheme;
toTop.onclick = () => scrollTo({ top: 0 });
document.getElementById('menu').onclick = () => links.classList.toggle('open');
links.addEventListener('click', () => links.classList.remove('open'));

const spy = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) links.querySelectorAll('a').forEach(a => a.classList.toggle('on', a.hash === '#' + e.target.id));
}), { rootMargin: '-45% 0px -50% 0px' });
document.querySelectorAll('main section').forEach(s => spy.observe(s));

// Reveal on scroll + stat counters
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add('in'); io.unobserve(e.target);
}), { threshold: .12 });
document.querySelectorAll('.reveal, .sec .title, .timeline article').forEach(el => { el.classList.add('reveal'); io.observe(el); });

const counters = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  const el = e.target, n = +el.dataset.n; let v = 0;
  const t = setInterval(() => { el.textContent = ++v; if (v >= n) clearInterval(t); }, 90);
  counters.unobserve(el);
}), { threshold: .6 });
document.querySelectorAll('[data-n]').forEach(el => counters.observe(el));

// Contact form: sends the message straight to your inbox using Web3Forms (free)
// 1) Go to https://web3forms.com  2) enter cdeepikad08@gmail.com  3) paste the access key they email you here
const WEB3FORMS_KEY = '3c49ce7b-24b8-4442-90c0-336d2d72e4db';
document.getElementById('form').addEventListener('submit', async e => {
  e.preventDefault();
  const form = e.target, btn = form.querySelector('button'), status = document.getElementById('status');
  const data = Object.fromEntries(new FormData(form));
  if (data.botcheck) return; // spam trap
  if (WEB3FORMS_KEY.startsWith('PASTE')) { // key not added yet
    console.warn('Contact form is not connected: paste your Web3Forms access key into WEB3FORMS_KEY in script.js');
    status.className = 'err';
    status.textContent = 'The contact form is not connected yet. Please email me directly at cdeepikad08@gmail.com.';
    return;
  }
  btn.disabled = true; btn.textContent = 'Sending...'; status.className = ''; status.textContent = '';
  try {
    const r = await fetch('https://api.web3forms.com/submit', {
      method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ access_key: WEB3FORMS_KEY, from_name: 'Portfolio Contact', name: data.name, email: data.email, subject: 'Portfolio message: ' + data.subject, message: data.message })
    });
    const res = await r.json();
    if (!res.success) throw new Error(res.message);
    status.className = 'ok'; status.textContent = "Thank you! Your message was sent. I'll get back to you soon.";
    form.reset();
  } catch (err) {
    console.error('Web3Forms error:', err.message);
    status.className = 'err'; status.textContent = 'Sorry, something went wrong. Please email me directly at cdeepikad08@gmail.com.';
  }
  btn.disabled = false; btn.textContent = 'Send Message';
});

// ===== AI chatbot =====
// Local backend for testing. Use your Render URL when you deploy
const CHAT_API = 'https://deepika-portfolio-api.onrender.com/chat'; // change to your deployed backend URL (ending in /chat) before publishing online

const chatLog = document.getElementById('chatLog');
const chatInput = document.getElementById('chatInput');
const addMsg = (text, cls) => {
  const d = document.createElement('div');
  d.className = 'msg ' + cls; d.textContent = text;
  chatLog.appendChild(d); chatLog.scrollTop = chatLog.scrollHeight;
  return d;
};
async function ask(q) {
  addMsg(q, 'user');
  const t = addMsg('', 'ai typing'); t.innerHTML = '<i></i><i></i><i></i>';
  try {
    const r = await fetch(CHAT_API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ message: q }) });
    if (!r.ok) throw new Error('bad response');
    const data = await r.json();
    t.className = 'msg ai'; t.textContent = data.reply;
  } catch {
    t.className = 'msg ai';
    t.textContent = "Sorry, I can't reach my server right now. Please try again in a minute, or email me at cdeepikad08@gmail.com.";
  }
  // show the start of the reply, not the end
  chatLog.scrollTop += t.getBoundingClientRect().top - chatLog.getBoundingClientRect().top - 8;
}
document.getElementById('chatForm').addEventListener('submit', e => {
  e.preventDefault();
  const q = chatInput.value.trim();
  if (!q) return;
  chatInput.value = ''; ask(q);
});
document.querySelectorAll('.sug button').forEach(b => b.addEventListener('click', () => ask(b.dataset.q)));
addMsg("Hi! 👋 I'm Deepika's AI assistant. Ask me about my skills, projects, experience, education or how to contact me.", 'ai');


// Expand the card when someone clicks or types; collapse (show photo again) when they leave
const bot = document.getElementById('chatbot-slot');
const openBot = () => {
  const wasOpen = bot.classList.contains('open');
  bot.classList.add('open');
  if (!wasOpen && innerWidth <= 860) setTimeout(() => bot.scrollIntoView({ behavior: 'smooth', block: 'center' }), 250);
};
const closeBot = () => { bot.classList.remove('open'); if (bot.contains(document.activeElement)) document.activeElement.blur(); };
bot.addEventListener('focusin', openBot);
bot.addEventListener('click', openBot);
document.addEventListener('click', e => { if (!bot.contains(e.target)) closeBot(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeBot(); });
document.getElementById('botClose').addEventListener('click', e => { e.stopPropagation(); closeBot(); });


// Certificates carousel: slides one card every 2 seconds and loops forever
(() => {
  const box = document.getElementById('certCarousel'), track = document.getElementById('certGrid'), dotsEl = document.getElementById('certDots');
  const originals = [...track.children], n = originals.length;
  if (!n) return;
  let i = 0, timer, pv = 3;
  const perView = () => innerWidth <= 700 ? 1 : innerWidth <= 1000 ? 2 : 3;
  const step = () => originals[0].getBoundingClientRect().width + (parseFloat(getComputedStyle(track).columnGap) || 0);
  const place = animate => {
    track.style.transition = animate ? 'transform .6s ease' : 'none';
    track.style.transform = `translateX(${-i * step()}px)`;
    dotsEl.querySelectorAll('button').forEach((d, x) => d.classList.toggle('on', x === i % n));
  };
  const next = () => { if (i >= n) return; i++; place(true); if (i >= n) setTimeout(() => { i = 0; place(false); }, 650); };
  const prev = () => { if (i >= n) return; if (i === 0) { i = n; place(false); track.getBoundingClientRect(); } i--; place(true); };
  const start = () => { clearInterval(timer); if (matchMedia('(prefers-reduced-motion: reduce)').matches || n <= pv) return; timer = setInterval(next, 2000); };
  const stop = () => clearInterval(timer);
  const build = () => {
    track.querySelectorAll('.clone').forEach(c => c.remove());
    pv = Math.min(perView(), n); track.style.setProperty('--pv', pv);
    if (n > pv) originals.slice(0, pv).forEach(c => { const k = c.cloneNode(true); k.classList.add('clone'); k.setAttribute('aria-hidden', 'true'); track.appendChild(k); });
    dotsEl.innerHTML = originals.map((_, x) => `<button type="button" aria-label="Certificate ${x + 1}"></button>`).join('');
    dotsEl.querySelectorAll('button').forEach((b, x) => b.onclick = () => { i = x; place(true); start(); });
    i = i % n; place(false); start();
  };
  document.getElementById('certNext').onclick = () => { next(); start(); };
  document.getElementById('certPrev').onclick = () => { prev(); start(); };
  box.addEventListener('mouseenter', stop); box.addEventListener('mouseleave', start);
  box.addEventListener('touchstart', stop, { passive: true }); box.addEventListener('touchend', start);
  new IntersectionObserver(es => es[0].isIntersecting ? start() : stop()).observe(box);
  let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(build, 200); });
  build();
})();
