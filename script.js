window.addEventListener('load', () => {
  const loader   = document.getElementById('loader');
  const fill     = loader.querySelector('.loader-fill');

  requestAnimationFrame(() => { fill.style.width = '100%'; });

  setTimeout(() => {
    loader.classList.add('hidden');
    document.body.style.overflow = 'auto';

    document.querySelectorAll('#hero [data-reveal]').forEach((el, i) => {
      setTimeout(() => el.classList.add('revealed'), 200 + i * 120);
    });
  }, 1600);
});
document.body.style.overflow = 'hidden'; // Lock during load
const dot  = document.getElementById('cursor-dot');
const ring = document.getElementById('cursor-ring');

let mouseX = 0, mouseY = 0;
let ringX  = 0, ringY  = 0;

if (window.matchMedia('(pointer: fine)').matches) {
  document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.left  = mouseX + 'px';
    dot.style.top   = mouseY + 'px';
  });
  (function animateRing() {
    ringX += (mouseX - ringX) * 0.12;
    ringY += (mouseY - ringY) * 0.12;
    ring.style.left = ringX + 'px';
    ring.style.top  = ringY + 'px';
    requestAnimationFrame(animateRing);
  })();
  const hoverTargets = 'a, button, .proj-card, .writing-card, .skill-tag, .tl-card-inner, .social-item';
  document.addEventListener('mouseover', e => {
    if (e.target.closest(hoverTargets)) {
      dot.classList.add('hover');
      ring.classList.add('hover');
    }
  });
  document.addEventListener('mouseout', e => {
    if (e.target.closest(hoverTargets)) {
      dot.classList.remove('hover');
      ring.classList.remove('hover');
    }
  });
}
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});
const hamburger  = document.getElementById('hamburger');
const mobileNav  = document.getElementById('mobile-nav');
const mobileClose = document.getElementById('mobile-close');

hamburger.addEventListener('click', () => mobileNav.classList.add('open'));
mobileClose.addEventListener('click', () => mobileNav.classList.remove('open'));

document.querySelectorAll('.mobile-link').forEach(link => {
  link.addEventListener('click', () => mobileNav.classList.remove('open'));
});
const html      = document.documentElement;
const themeBtn  = document.getElementById('theme-toggle');
const themeIcon = document.getElementById('theme-icon');
const savedTheme = localStorage.getItem('theme') || 'dark';
html.setAttribute('data-theme', savedTheme);
updateThemeIcon(savedTheme);

themeBtn.addEventListener('click', () => {
  const current = html.getAttribute('data-theme');
  const next    = current === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
  updateThemeIcon(next);
});
function updateThemeIcon(theme) {
  themeIcon.className = theme === 'dark' ? 'ri-sun-line' : 'ri-moon-line';
}
const roles = [
  'Web Developer',
  'CSE Student',
  'Full Stack Enthusiast',
  'Problem Solver',
  'Android Developer',
];
let roleIndex = 0, charIndex = 0, deleting = false;
const typedEl = document.getElementById('typed-text');

function typeLoop() {
  const current = roles[roleIndex];
  if (!deleting) {
    typedEl.textContent = current.slice(0, ++charIndex);
    if (charIndex === current.length) {
      deleting = true;
      setTimeout(typeLoop, 1800);
      return;
    }
  } else {
    typedEl.textContent = current.slice(0, --charIndex);
    if (charIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
  }
  setTimeout(typeLoop, deleting ? 60 : 90);
}
setTimeout(typeLoop, 1800);
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      const siblings = Array.from(entry.target.parentElement.querySelectorAll('[data-reveal]:not(.revealed)'));
      const idx = siblings.indexOf(entry.target);
      setTimeout(() => {
        entry.target.classList.add('revealed');
      }, idx * 80);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
document.querySelectorAll('[data-reveal]').forEach(el => revealObserver.observe(el));
const heroSection = document.getElementById('hero');
document.addEventListener('mousemove', e => {
  const { clientX, clientY } = e;
  const { innerWidth: W, innerHeight: H } = window;
  const dx = (clientX / W - 0.5) * 20;
  const dy = (clientY / H - 0.5) * 20;

  document.querySelectorAll('.hero-deco').forEach((el, i) => {
    const factor = (i % 3 + 1) * 0.6;
    el.style.transform = `translate(${dx * factor}px, ${dy * factor}px)`;
  });
});

const projectData = [
  {
    title: 'AgroBD',
    type: 'Mobile Application',
    desc: 'AgroBD is an Android application designed to bring essential agricultural information to farmers in Bangladesh. It bridges the digital divide by providing easy-to-access farming data, weather insights, and crop management tips through a user-friendly mobile interface.',
    features: [
      'Real-time agricultural data integration',
      'Firebase backend for live data syncing',
      'User-friendly UI with intuitive navigation',
      'Crop-specific guidance and tips',
      'Offline mode for rural connectivity',
    ],
    tech: ['Java', 'Android Studio', 'Firebase', 'XML Layouts'],
    github: 'https://github.com/rohitghosh',
    live: null,
  },
  {
    title: 'Library Management System',
    type: 'Database Project',
    desc: 'A comprehensive relational database-driven Library Management System. It handles book inventory, member registration, issue/return workflows, and overdue tracking — built with a normalized schema and secure data management practices.',
    features: [
      'CRUD operations for books, members, and transactions',
      'Normalized relational schema (3NF)',
      'Search and filter for inventory',
      'Transaction history with overdue alerts',
      'Secure login and role-based access',
    ],
    tech: ['MySQL', 'PHP', 'DBMS', 'XAMPP'],
    github: 'https://github.com/rohitghosh',
    live: null,
  },
  {
    title: 'COVID Vaccination Symptom Dataset',
    type: 'Research / Data Project',
    desc: 'A structured research project focused on collecting, cleaning, and analyzing post-COVID-19 vaccination symptom data. The project contributes a preprocessed dataset suitable for health analytics and machine learning research.',
    features: [
      'Real post-COVID vaccination data collection',
      'Data cleaning and handling missing values',
      'Normalization and preprocessing pipeline',
      'Exploratory Data Analysis (EDA) with visualizations',
      'Prepared for ML-based health analytics',
    ],
    tech: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn'],
    github: 'https://github.com/rohitghosh',
    live: null,
  },
  {
    title: 'Personal Portfolio Website',
    type: 'Web Development',
    desc: 'A responsive personal portfolio website built to showcase academic projects, skills, and contact information. Features a modern editorial UI with dark/light mode, smooth animations, and mobile-first responsiveness.',
    features: [
      'Responsive design across all devices',
      'Dark/Light theme toggle',
      'Smooth CSS & JS animations',
      'Interactive project modals',
      'Floating label contact form',
    ],
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Google Fonts', 'Remix Icons'],
    github: 'https://github.com/rohitghosh',
    live: '#',
  },
  {
    title: 'Ping Pong Game',
    type: 'Python Project',
    desc: 'A classic two-player ping pong game built entirely in Python. Uses the turtle graphics library for rendering and handles real-time keyboard input for player control.',
    features: [
      'Two-player local multiplayer',
      'Real-time collision detection',
      'Score tracking and display',
      'Clean rendering with turtle graphics',
      'Keyboard input for player controls',
    ],
    tech: ['Python', 'Turtle Graphics'],
    github: 'https://github.com/rohitghosh',
    live: null,
  },
];
const projModal  = document.getElementById('proj-modal');
const modalClose = document.getElementById('modal-close');
const modalBody  = document.getElementById('modal-body');
function openProjectModal(index) {
  const p = projectData[index];
  modalBody.innerHTML = `
    <span style="font-size:11px;letter-spacing:2px;text-transform:uppercase;color:var(--accent);font-family:var(--font-mono)">${p.type}</span>
    <h2 style="margin-top:10px;">${p.title}</h2>
    <p>${p.desc}</p>
    <h4>Features</h4>
    <ul>${p.features.map(f => `<li>${f}</li>`).join('')}</ul>
    <h4>Technologies</h4>
    <div class="modal-tags">${p.tech.map(t => `<span>${t}</span>`).join('')}</div>
    <div class="modal-actions">
      <a href="${p.github}" target="_blank" rel="noopener" class="btn btn-ghost" style="font-size:12px;padding:10px 20px;">
        <i class="ri-github-fill"></i> GitHub
      </a>
      ${p.live ? `<a href="${p.live}" target="_blank" rel="noopener" class="btn btn-primary" style="font-size:12px;padding:10px 20px;">
        <i class="ri-eye-line"></i> Live Preview
      </a>` : ''}
    </div>
  `;
  projModal.classList.add('open');
  document.body.style.overflow = 'hidden';
}
document.querySelectorAll('.proj-btn-open, .proj-card').forEach(el => {
  el.addEventListener('click', (e) => {
    if (e.target.closest('.proj-link')) return;
    const card = e.target.closest('.proj-card');
    if (card) openProjectModal(Number(card.dataset.project));
  });
});
modalClose.addEventListener('click', closeProjectModal);
projModal.addEventListener('click', e => { if (e.target === projModal) closeProjectModal(); });

function closeProjectModal() {
  projModal.classList.remove('open');
  document.body.style.overflow = 'auto';
}
const articleData = [
  {
    title: 'Getting Started with Responsive Web Design',
    date: 'May 2025', cat: 'Web Dev',
    body: `Responsive web design is no longer optional — it's the baseline expectation for any modern site. When I first started learning front-end development, CSS felt overwhelming. But once I understood a few core concepts, everything clicked.
    
The two most powerful layout tools in CSS are Flexbox and Grid. Flexbox is ideal for one-dimensional layouts (a row or column of items), while Grid shines for two-dimensional layouts. Knowing when to use each one is a skill in itself.

Media queries let you change styles based on screen size. A good rule of thumb: start with mobile styles and add breakpoints upward (mobile-first approach). This tends to produce cleaner, more performant code.

My biggest takeaway: don't try to memorize everything. Build real projects. Break things. Use browser DevTools constantly. The best way to learn responsive design is to resize your browser window and see what breaks.`
  },
  {
    title: 'Building AgroBD: Lessons from My First Android App',
    date: 'Mar 2025', cat: 'Android',
    body: `AgroBD was my first real Android app, and building it taught me more than any tutorial ever could.

The idea was simple: help farmers in Bangladesh access agricultural information on their phones. But execution is where reality sets in.

The first challenge was database design. I chose Firebase for real-time data syncing, which was great for dynamic content but required rethinking how I structured queries. Nested data in Firebase can get messy fast.

UI design for a farming audience means simplicity is non-negotiable. Large buttons, high contrast, minimal text, and clear iconography. I ran informal usability tests with family members unfamiliar with smartphones and iterated accordingly.

The biggest lesson? Ship early, iterate often. My first version was rough, but having something functional to test against was invaluable. Perfection is the enemy of done.`
  },
  {
    title: 'EDA on Post-COVID Vaccination Data',
    date: 'Jan 2025', cat: 'Data Science',
    body: `Exploratory Data Analysis (EDA) is often underestimated. When I started working on our post-COVID vaccination symptom dataset, I thought the hard part would be machine learning. I was wrong — EDA was where most of the insight lived.

The dataset had missing values, inconsistent entries, and outliers that needed careful handling. Pandas made the cleaning process manageable, but the decisions behind each cleaning step required domain knowledge and judgment, not just code.

Visualization was the most rewarding part. Using Matplotlib and Seaborn, I built histograms, correlation heatmaps, and symptom frequency charts. Patterns that were invisible in raw data became immediately obvious in a well-designed chart.

Key takeaways: always check your data distributions before modeling, document your preprocessing choices, and never underestimate the power of a simple bar chart.`
  },
  {
    title: 'How I Kept a 3.67 CGPA While Building Projects',
    date: 'Nov 2024', cat: 'Career',
    body: `Balancing academics and side projects is a skill I've had to deliberately develop. Here's what works for me.

Time-boxing is everything. I dedicate focused blocks to coursework and separate blocks to projects — never mixing the two mindlessly. The Pomodoro technique (25 min work, 5 min break) helps maintain quality attention over long sessions.

I treat projects as learning accelerators, not distractions. When I was studying database normalization in class, I simultaneously built the Library Management System. The project made the theory concrete and the theory made the project better.

The hardest part is saying no. Not every hackathon, club event, or side idea deserves your time. Protecting your schedule is an active skill, not a passive one.

Finally: sleep. Seriously. Consistent sleep improved my code quality, retention, and problem-solving speed more than any productivity hack.`
  },
];

const articleModal = document.getElementById('article-modal');
const articleModalClose = document.getElementById('article-modal-close');
const articleModalBody = document.getElementById('article-modal-body');

document.querySelectorAll('.btn-read').forEach(btn => {
  btn.addEventListener('click', () => {
    const idx = Number(btn.dataset.article);
    const a = articleData[idx];
    articleModalBody.innerHTML = `
      <div style="display:flex;align-items:center;gap:12px;margin-bottom:20px;">
        <span style="font-size:11px;letter-spacing:2px;text-transform:uppercase;color:var(--accent);background:var(--accent-dim);padding:3px 12px;border-radius:40px;">${a.cat}</span>
        <span style="font-family:var(--font-mono);font-size:11px;color:var(--text2);">${a.date}</span>
      </div>
      <h2>${a.title}</h2>
      ${a.body.split('\n\n').map(para => `<p>${para.trim()}</p>`).join('')}
    `;
    articleModal.classList.add('open');
    document.body.style.overflow = 'hidden';
  });
});

articleModalClose.addEventListener('click', closeArticleModal);
articleModal.addEventListener('click', e => { if (e.target === articleModal) closeArticleModal(); });
function closeArticleModal() {
  articleModal.classList.remove('open');
  document.body.style.overflow = 'auto';
}
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { closeProjectModal(); closeArticleModal(); }
});
const form     = document.getElementById('contact-form');
const feedback = document.getElementById('form-feedback');

form.addEventListener('submit', e => {
  e.preventDefault();
  const name    = form.name.value.trim();
  const email   = form.email.value.trim();
  const message = form.message.value.trim();

  if (!name || !email || !message) {
    feedback.textContent = 'Please fill in all fields.';
    feedback.className = 'form-feedback error';
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    feedback.textContent = 'Please enter a valid email address.';
    feedback.className = 'form-feedback error';
    return;
  }
  const btn = form.querySelector('.btn-submit');
  btn.disabled = true;
  btn.querySelector('span').textContent = 'Sending…';
  setTimeout(() => {
    feedback.textContent = `Thanks ${name}! Message sent. I'll get back to you soon.`;
    feedback.className = 'form-feedback success';
    form.reset();
    btn.disabled = false;
    btn.querySelector('span').textContent = 'Send Message';
  }, 1200);
});
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
const scrollInd = document.querySelector('.scroll-indicator');
if (scrollInd) {
  window.addEventListener('scroll', () => {
    scrollInd.style.opacity = window.scrollY > 80 ? '0' : '1';
  }, { passive: true });
}
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
    link.classList.add('active');
  });
});
const navSections = ['about', 'experience', 'projects', 'writing', 'contact'];
const spyObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.id;
      document.querySelectorAll('.nav-link').forEach(link => {
        const href = link.getAttribute('href');
        if (href === `#${id}`) {
          link.classList.add('active');
        } else {
          link.classList.remove('active');
        }
      });
    }
  });
}, {
  threshold: 0.4,        
  rootMargin: '-60px 0px -40% 0px'
});
navSections.forEach(id => {
  const el = document.getElementById(id);
  if (el) spyObserver.observe(el);
});