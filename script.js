/* ==========================================================================
   DBL Tech — script.js
   Plain JavaScript. No build step, no framework.
   Sections:
     1. Data
     2. Content rendering
     3. Intro, navigation, reveals, counters
     4. Card tilt, magnetic buttons, custom cursor
     5. Service panel, work modal, contact form
     6. Three.js service hub
     7. Main animation loop
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Data — edit service copy, case studies and icons here
     ------------------------------------------------------------------------ */
  const services = [
    {
      id: 'web',
      title: 'Web Development',
      short: 'Fast, accessible websites and web apps that look sharp and do their job.',
      description: 'We design and build websites that load fast, work on every screen and are easy to update. From a five-page site to a custom booking system, one team takes you from first sketch to launch.',
      bullets: [
        'Design, build and launch under one roof',
        'Fast, accessible, mobile-first builds',
        'Easy-to-edit content and a clear handover'
      ],
      tags: ['Websites', 'Web apps', 'E-commerce']
    },
    {
      id: 'cyber',
      title: 'Cybersecurity',
      short: 'Practical protection for your data, devices and people.',
      description: 'We review how your business handles data, close the gaps that matter and help your team spot the scams that get past antivirus. You get a clear plan, not a ninety-page report nobody reads.',
      bullets: [
        'Security reviews and penetration testing',
        'Backups, passwords and access sorted',
        'Staff training that actually sticks'
      ],
      tags: ['Audits', 'Training', 'Recovery']
    },
    {
      id: 'cloud',
      title: 'Cloud & Hosting',
      short: 'Reliable hosting and cloud setups that grow when you do.',
      description: 'We move your site, email and files to hosting that stays up and is simple to manage. Backups, monitoring and fair pricing are included from day one.',
      bullets: [
        'Managed hosting with daily backups',
        'Cloud migration with zero downtime',
        'Monitoring and alerts that never sleep'
      ],
      tags: ['Hosting', 'Migration', 'Backups']
    },
    {
      id: 'ai',
      title: 'AI & Automation',
      short: 'Small automations that give your team hours back every week.',
      description: 'We find the repetitive work — quotes, invoices, inbox triage — and set up simple tools that handle it. If AI is not the right answer, we will tell you.',
      bullets: [
        'Workflow and admin automation',
        'AI chat and document tools',
        'Plain-English training for your team'
      ],
      tags: ['Automation', 'AI tools', 'Workflows']
    },
    {
      id: 'network',
      title: 'Networking & Infrastructure',
      short: 'Networks and hardware that just work, room to room.',
      description: 'From a single office to a campus, we plan cabling, Wi-Fi and servers so people stay connected. We document everything and hand over a setup your team can actually maintain.',
      bullets: [
        'Office and campus Wi-Fi design',
        'Cabling, servers and hardware',
        'Clear diagrams and documentation'
      ],
      tags: ['Wi-Fi', 'Servers', 'Cabling']
    },
    {
      id: 'support',
      title: 'IT Support',
      short: 'Friendly help desk support, from password resets to big fixes.',
      description: 'Real people who answer quickly, fix the issue and explain what happened. Choose pay-as-you-go help or a monthly plan that covers your whole team.',
      bullets: [
        'Fast remote and on-site support',
        'Monthly plans with no lock-in',
        'Clear reports on every ticket'
      ],
      tags: ['Helpdesk', 'On-site', 'Plans']
    },
    {
      id: 'marketing',
      title: 'Digital Marketing',
      short: 'Marketing that sounds like you and brings the right people in.',
      description: 'We handle search, social and email with the same care we give your website. Every campaign is measured, so you know what is working and what to stop.',
      bullets: [
        'Search and social campaigns',
        'Email and content that converts',
        'Monthly reporting in plain English'
      ],
      tags: ['SEO', 'Social', 'Email']
    },
    {
      id: 'training',
      title: 'Training & Education',
      short: 'Hands-on training that leaves your team confident, not confused.',
      description: 'Short, practical sessions on the tools you already use, built around how your team actually works. Online or in person, with take-home notes everyone can follow.',
      bullets: [
        'Team workshops and one-to-one coaching',
        'Custom notes and recordings',
        'Follow-up support included'
      ],
      tags: ['Workshops', 'Coaching', 'Upskilling']
    }
  ];

  /* Icon markup is inline SVG so there are no image requests. */
  const icons = {
    web: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M3 9h18M6.5 6.6h.01M9.4 6.6h.01"/><path d="m10 13-2 2 2 2M14 13l2 2-2 2"/></svg>',
    cyber: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 19 6v5.2c0 4.3-3 7.3-7 8.8-4-1.5-7-4.5-7-8.8V6l7-3Z"/><path d="m9 11.8 2.1 2.1 4-4.2"/></svg>',
    cloud: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 18.5a4 4 0 0 1-.5-8 5.5 5.5 0 0 1 10.7-.7A4.1 4.1 0 0 1 17.5 18.5H7Z"/><path d="M12 16v-4m-2 2 2-2 2 2"/></svg>',
    ai: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="7" width="10" height="10" rx="2.5"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M18.7 5.3l-1.4 1.4M6.7 17.3l-1.4 1.4"/></svg>',
    network: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="5" r="2.2"/><circle cx="5" cy="17" r="2.2"/><circle cx="19" cy="17" r="2.2"/><path d="M12 7.2v3.5m0 0-5.6 4.5M12 10.7l5.6 4.5"/></svg>',
    support: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="13" width="4" height="6" rx="2"/><rect x="17" y="13" width="4" height="6" rx="2"/><path d="M20 19a3 3 0 0 1-3 3h-3"/></svg>',
    marketing: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10v4l4 1 9 4V5L8 9l-4 1Z"/><path d="M8 15v4.5M20 9.5a3 3 0 0 1 0 5"/></svg>',
    training: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m2 9 10-5 10 5-10 5L2 9Z"/><path d="M6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5"/></svg>'
  };

  const caseStudies = [
    {
      id: 'retail',
      title: 'Corner Store — retail website',
      summary: 'A small neighbourhood shop needed to sell online without losing the friendly feel of the place.',
      tags: ['Web', 'E-commerce', 'Local SEO'],
      bullets: [
        'A lightweight storefront with same-day collection',
        'Product pages a non-technical owner can update',
        'Local search setup and a simple stock feed'
      ],
      visual: `<svg viewBox="0 0 400 190" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs><linearGradient id="vRetail" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#ffb84d" stop-opacity=".75"/><stop offset="1" stop-color="#ff6b6b" stop-opacity=".65"/></linearGradient></defs>
        <rect x="58" y="32" width="284" height="140" rx="12" fill="#0f1319" stroke="#ffffff" stroke-opacity=".12"/>
        <path d="M58 58h284" stroke="#ffffff" stroke-opacity=".1"/>
        <circle cx="72" cy="45" r="2.5" fill="#ff6b6b"/><circle cx="82" cy="45" r="2.5" fill="#ffb84d"/><circle cx="92" cy="45" r="2.5" fill="#6ef3c5" fill-opacity=".6"/>
        <rect x="74" y="72" width="88" height="13" rx="4" fill="url(#vRetail)" opacity=".85"/>
        <rect x="74" y="92" width="64" height="6" rx="3" fill="#ffffff" fill-opacity=".18"/>
        <rect x="74" y="116" width="74" height="42" rx="7" fill="#ffffff" fill-opacity=".06" stroke="#ffffff" stroke-opacity=".1"/>
        <rect x="156" y="116" width="74" height="42" rx="7" fill="#ffffff" fill-opacity=".06" stroke="#ffffff" stroke-opacity=".1"/>
        <rect x="238" y="116" width="74" height="42" rx="7" fill="#ffb84d" fill-opacity=".14" stroke="#ffb84d" stroke-opacity=".3"/>
        <circle cx="91" cy="130" r="7" fill="#ffb84d" fill-opacity=".35"/><circle cx="173" cy="130" r="7" fill="#ff6b6b" fill-opacity=".3"/>
        <path d="M252 130h44M252 140h26" stroke="#ffb84d" stroke-opacity=".65" stroke-width="2" stroke-linecap="round"/>
        <circle cx="312" cy="45" r="3" fill="#6ef3c5" fill-opacity=".8"/>
        <rect x="72" y="100" width="170" height="6" rx="3" fill="#ffffff" fill-opacity=".07"/>
      </svg>`
    },
    {
      id: 'school',
      title: 'Northside Academy — network upgrade',
      summary: 'A growing school needed reliable Wi-Fi across four buildings and a safer network for staff and students.',
      tags: ['Networking', 'Wi-Fi', 'Security'],
      bullets: [
        'Site survey and Wi-Fi plan for four buildings',
        'Switches, access points and guest network',
        'Filtering, staff training and clear documentation'
      ],
      visual: `<svg viewBox="0 0 400 190" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs><radialGradient id="vGlow" cx=".5" cy=".5" r=".5"><stop stop-color="#ffb84d" stop-opacity=".4"/><stop offset="1" stop-color="#ffb84d" stop-opacity="0"/></radialGradient></defs>
        <circle cx="200" cy="96" r="72" fill="url(#vGlow)"/>
        <path d="M200 96 110 55M200 96l92-40M200 96l-76 54M200 96l82 50" stroke="#ffffff" stroke-opacity=".16" stroke-dasharray="3 5"/>
        <circle cx="200" cy="96" r="26" fill="#0f1319" stroke="#ffb84d" stroke-opacity=".55"/>
        <circle cx="200" cy="96" r="11" fill="#ffb84d" fill-opacity=".18" stroke="#ffb84d" stroke-opacity=".8"/>
        <path d="M200 96v-4M200 96h4" stroke="#ffb84d" stroke-width="2" stroke-linecap="round"/>
        <circle cx="110" cy="55" r="17" fill="#0f1319" stroke="#ff6b6b" stroke-opacity=".55"/><circle cx="110" cy="55" r="5" fill="#ff6b6b" fill-opacity=".75"/>
        <circle cx="292" cy="56" r="17" fill="#0f1319" stroke="#ffffff" stroke-opacity=".25"/><circle cx="292" cy="56" r="5" fill="#6ef3c5" fill-opacity=".75"/>
        <circle cx="124" cy="150" r="17" fill="#0f1319" stroke="#ffffff" stroke-opacity=".25"/><circle cx="124" cy="150" r="5" fill="#ffb84d" fill-opacity=".8"/>
        <circle cx="282" cy="146" r="17" fill="#0f1319" stroke="#ffb84d" stroke-opacity=".4"/><circle cx="282" cy="146" r="5" fill="#ffb84d" fill-opacity=".65"/>
        <path d="M152 55h18M260 55h14M144 143h24M250 143h14" stroke="#ffffff" stroke-opacity=".2" stroke-dasharray="2 4"/>
      </svg>`
    },
    {
      id: 'clinic',
      title: 'Cedar Clinic — data backup system',
      summary: 'A busy clinic wanted patient records backed up properly, with a restore plan they could actually test.',
      tags: ['Cloud', 'Backup', 'Training'],
      bullets: [
        'Encrypted off-site backups every four hours',
        'Quarterly restore tests with the clinic team',
        'Simple written recovery plan and staff training'
      ],
      visual: `<svg viewBox="0 0 400 190" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs><linearGradient id="vClinic" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#ffb84d" stop-opacity=".7"/><stop offset="1" stop-color="#ff6b6b" stop-opacity=".55"/></linearGradient></defs>
        <ellipse cx="200" cy="156" rx="92" ry="10" fill="#ffb84d" fill-opacity=".06"/>
        <path d="M200 30 258 53v38c0 31-23 52-58 64-35-12-58-33-58-64V53l58-23Z" fill="#0f1319" stroke="url(#vClinic)" stroke-width="1.5"/>
        <path d="m178 92 15 15 30-32" stroke="#6ef3c5" stroke-opacity=".9" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="92" y="44" width="40" height="8" rx="4" fill="#ffffff" fill-opacity=".13"/>
        <rect x="92" y="60" width="26" height="8" rx="4" fill="#ffffff" fill-opacity=".08"/>
        <rect x="268" y="44" width="40" height="8" rx="4" fill="#ffffff" fill-opacity=".13"/>
        <rect x="282" y="60" width="26" height="8" rx="4" fill="#ffffff" fill-opacity=".08"/>
        <circle cx="112" cy="95" r="3" fill="#6ef3c5" fill-opacity=".7"/>
        <circle cx="288" cy="95" r="3" fill="#6ef3c5" fill-opacity=".7"/>
        <path d="M122 84c12 8 14 18 10 30M278 84c-12 8-14 18-10 30" stroke="#ffffff" stroke-opacity=".15" stroke-dasharray="3 4"/>
        <rect x="166" y="158" width="68" height="4" rx="2" fill="#ffb84d" fill-opacity=".18"/>
      </svg>`
    }
  ];

  /* ------------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------------ */
  const $ = (selector, context = document) => context.querySelector(selector);
  const $$ = (selector, context = document) => Array.from(context.querySelectorAll(selector));
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const coarsePointer = window.matchMedia('(pointer: coarse)');
  const stackedLayout = window.matchMedia('(max-width: 1023px)');

  const serviceById = new Map(services.map((service) => [service.id, service]));

  /* ------------------------------------------------------------------------
     2. Content rendering
     ------------------------------------------------------------------------ */
  const servicesGrid = $('#servicesGrid');
  const serviceChips = $('#serviceChips');
  const workGrid = $('#workGrid');
  const chipInputs = new Map();

  services.forEach((service, index) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'service-card';
    card.dataset.service = service.id;
    card.dataset.reveal = '';
    card.style.setProperty('--d', `${(index % 4) * 55}ms`);
    card.setAttribute('aria-label', `${service.title} — open service details`);
    card.innerHTML = `
      <span class="card-top">
        <span class="service-icon">${icons[service.id] || ''}</span>
        <span class="service-index" aria-hidden="true">0${index + 1}</span>
      </span>
      <span class="service-name">${service.title}</span>
      <span class="service-short">${service.short}</span>
      <span class="service-tags" aria-hidden="true">${service.tags.map((tag) => `<span>${tag}</span>`).join('')}</span>
      <span class="service-open" aria-hidden="true">View service
        <svg viewBox="0 0 24 24"><path d="M5 12h13m-5-5 5 5-5 5"/></svg>
      </span>
    `;
    card.addEventListener('click', () => openServicePanel(service.id, card));
    if (servicesGrid) servicesGrid.appendChild(card);

    if (serviceChips) {
      const chip = document.createElement('label');
      chip.className = 'chip';
      chip.innerHTML = `<input type="checkbox" name="services" value="${service.id}"><span>${service.title}</span>`;
      serviceChips.appendChild(chip);
      chipInputs.set(service.id, chip.querySelector('input'));
    }
  });

  if (workGrid) caseStudies.forEach((study, index) => {
    const article = document.createElement('article');
    article.className = 'work-card glass';
    article.dataset.reveal = '';
    article.style.setProperty('--d', `${index * 80}ms`);
    article.innerHTML = `
      <div class="work-visual" aria-hidden="true">${study.visual}</div>
      <div class="work-body">
        <span class="work-badge"><span class="status-dot" aria-hidden="true"></span>Sample project</span>
        <h3>${study.title}</h3>
        <p>${study.summary}</p>
        <div class="work-tags" aria-hidden="true">${study.tags.map((tag) => `<span>${tag}</span>`).join('')}</div>
        <button class="work-link" type="button" data-work="${study.id}" aria-label="Learn more about ${study.title}">
          Learn more
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13m-5-5 5 5-5 5"/></svg>
        </button>
      </div>
    `;
    workGrid.appendChild(article);
  });

  $$('.work-link').forEach((button) => {
    button.addEventListener('click', () => openWorkModal(button.dataset.work, button));
  });

  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ------------------------------------------------------------------------
     3. Intro, navigation, reveals, counters
     ------------------------------------------------------------------------ */
  const intro = $('#intro');
  const body = document.body;
  let introFinished = false;

  function finishIntro() {
    if (introFinished) return;
    introFinished = true;
    body.classList.add('is-ready');
    window.setTimeout(() => intro && intro.remove(), 1000);
  }

  if (reduceMotion.matches) {
    introFinished = true;
    if (intro) intro.remove();
    body.classList.add('is-ready');
  } else if (!intro) {
    introFinished = true;
    body.classList.add('is-ready');
  } else {
    window.setTimeout(finishIntro, 900);
  }

  const header = $('#siteHeader');
  const menuToggle = $('#menuToggle');
  const navLinks = $('#navLinks');
  let menuOpen = false;

  function setMenu(open) {
    menuOpen = open;
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.querySelector('.sr-only').textContent = open ? 'Close menu' : 'Open menu';
    navLinks.classList.toggle('is-open', open);
  }

  menuToggle.addEventListener('click', () => setMenu(!menuOpen));

  navLinks.addEventListener('click', (event) => {
    if (event.target.closest('a')) setMenu(false);
  });

  document.addEventListener('click', (event) => {
    if (!menuOpen) return;
    if (!event.target.closest('.nav')) setMenu(false);
  });

  let lastScrolled = -1;
  function syncHeader() {
    const scrolled = window.scrollY > 12;
    if (scrolled !== lastScrolled) {
      header.classList.toggle('is-scrolled', scrolled);
      lastScrolled = scrolled ? 1 : 0;
    }
  }

  /* Scrollspy: highlight the nav link for the section in view. */
  const spyLinks = $$('#navLinks a[href^="#"]');
  const spySections = spyLinks
    .map((link) => document.getElementById(link.getAttribute('href').slice(1)))
    .filter(Boolean);

  if ('IntersectionObserver' in window) {
    const spyObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        spyLinks.forEach((link) => {
          if (link.getAttribute('href') === `#${entry.target.id}`) {
            link.setAttribute('aria-current', 'true');
          } else {
            link.removeAttribute('aria-current');
          }
        });
      });
    }, { rootMargin: '-42% 0px -52% 0px', threshold: 0 });

    spySections.forEach((section) => spyObserver.observe(section));
  }

  /* Reveal on scroll with stagger-friendly CSS variables. */
  const revealElements = $$('[data-reveal]');
  if (reduceMotion.matches || !('IntersectionObserver' in window)) {
    revealElements.forEach((element) => element.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    revealElements.forEach((element) => revealObserver.observe(element));
  }

  /* Count-up stats. */
  const counters = $$('[data-count]');
  if (reduceMotion.matches) {
    counters.forEach((element) => {
      element.textContent = element.dataset.count;
    });
  } else {
    const countObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const element = entry.target;
        countObserver.unobserve(element);
        const target = Number(element.dataset.count);
        const duration = 1400;
        const start = performance.now();
        const tick = (now) => {
          const progress = clamp((now - start) / duration, 0, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          element.textContent = String(Math.round(target * eased));
          if (progress < 1) requestAnimationFrame(tick);
          else element.textContent = String(target);
        };
        requestAnimationFrame(tick);
      });
    }, { threshold: 0.5 });

    counters.forEach((element) => countObserver.observe(element));
  }

  /* ------------------------------------------------------------------------
     4. Card tilt, magnetic buttons, custom cursor
     ------------------------------------------------------------------------ */
  const finePointer = !coarsePointer.matches;
  const interactiveMotion = finePointer && !reduceMotion.matches;

  if (interactiveMotion) {
    $$('.service-card').forEach((card) => {
      card.addEventListener('pointermove', (event) => {
        const rect = card.getBoundingClientRect();
        const px = clamp((event.clientX - rect.left) / rect.width, 0, 1);
        const py = clamp((event.clientY - rect.top) / rect.height, 0, 1);
        const rx = (0.5 - py) * 6;
        const ry = (px - 0.5) * 6;
        card.style.setProperty('--rx', `${rx.toFixed(2)}deg`);
        card.style.setProperty('--ry', `${ry.toFixed(2)}deg`);
        card.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
        card.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
      });

      const reset = () => {
        card.style.setProperty('--rx', '0deg');
        card.style.setProperty('--ry', '0deg');
      };
      card.addEventListener('pointerleave', reset);
      card.addEventListener('blur', reset);
    });
  }

  if (interactiveMotion) {
    $$('[data-magnetic]').forEach((button) => {
      button.addEventListener('pointermove', (event) => {
        const rect = button.getBoundingClientRect();
        const dx = clamp((event.clientX - (rect.left + rect.width / 2)) * 0.16, -8, 8);
        const dy = clamp((event.clientY - (rect.top + rect.height / 2)) * 0.16, -6, 6);
        button.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
      });
      button.addEventListener('pointerleave', () => {
        button.style.transform = '';
      });
    });
  }

  const cursorEl = $('#cursor');
  const cursorGlow = $('#cursorGlow');
  const cursorLight = $('#cursorLight');
  let cursorState = null;

  if (finePointer && !reduceMotion.matches) {
    const root = document.documentElement;
    root.classList.add('has-cursor');
    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const pos = { x: target.x, y: target.y };
    let visible = false;

    root.classList.add('is-pointer');
    window.addEventListener('pointermove', (event) => {
      target.x = event.clientX;
      target.y = event.clientY;
      if (!visible) {
        visible = true;
        pos.x = target.x;
        pos.y = target.y;
      }
    }, { passive: true });

    document.addEventListener('pointerover', (event) => {
      root.classList.toggle('is-hovering', Boolean(event.target.closest('a, button, input, textarea, label, .service-card, .page-card, .quote-card, .team-card')));
    });

    document.addEventListener('pointerleave', () => {
      visible = false;
      root.classList.remove('is-pointer');
    });

    document.addEventListener('pointerenter', () => {
      visible = true;
      root.classList.add('is-pointer');
    });

    cursorState = {
      update() {
        if (!visible) {
          root.classList.remove('is-pointer');
          return;
        }
        pos.x += (target.x - pos.x) * 0.22;
        pos.y += (target.y - pos.y) * 0.22;
        cursorEl.style.transform = `translate3d(${pos.x.toFixed(1)}px, ${pos.y.toFixed(1)}px, 0)`;
        cursorGlow.style.transform = `translate3d(${pos.x.toFixed(1)}px, ${pos.y.toFixed(1)}px, 0)`;
        if (cursorLight) cursorLight.style.transform = `translate3d(${pos.x.toFixed(1)}px, ${pos.y.toFixed(1)}px, 0)`;
      }
    };

    /* Click pulse: a ring of light that expands from the pointer. */
    window.addEventListener('pointerdown', (event) => {
      const pulse = document.createElement('span');
      pulse.className = 'click-pulse';
      pulse.style.left = `${event.clientX}px`;
      pulse.style.top = `${event.clientY}px`;
      document.body.appendChild(pulse);
      pulse.addEventListener('animationend', () => pulse.remove());
    }, { passive: true });
  }

  /* ------------------------------------------------------------------------
     5. Service panel, work modal, contact form
     ------------------------------------------------------------------------ */
  let hub = null;

  const panel = $('#servicePanel');
  const panelScrim = $('#panelScrim');
  const panelClose = $('#panelClose');
  const panelCta = $('#panelCta');
  const panelIcon = $('#panelIcon');
  const panelTitle = $('#panelTitle');
  const panelDesc = $('#panelDesc');
  const panelBullets = $('#panelBullets');
  const panelTags = $('#panelTags');
  const chipStatus = $('#chipStatus');

  let panelOpen = false;
  let panelServiceId = null;
  let panelReturnFocus = null;
  let panelHideTimer = 0;

  function fillPanel(service) {
    panelIcon.innerHTML = icons[service.id] || '';
    panelTitle.textContent = service.title;
    panelDesc.textContent = service.description;
    panelBullets.innerHTML = service.bullets.map((bullet) => `<li>${bullet}</li>`).join('');
    panelTags.innerHTML = service.tags.map((tag) => `<span>${tag}</span>`).join('');
  }

  function openServicePanel(id, trigger) {
    const service = serviceById.get(id);
    if (!service) return;

    if (panelHideTimer) window.clearTimeout(panelHideTimer);
    fillPanel(service);
    panelReturnFocus = trigger || document.activeElement;
    panelServiceId = id;
    panelOpen = true;

    panel.hidden = false;
    panelScrim.hidden = false;
    panel.setAttribute('aria-hidden', 'false');
    body.classList.add('panel-open');
    document.documentElement.classList.add('is-locked');

    window.requestAnimationFrame(() => {
      panel.classList.add('is-open');
      panelScrim.classList.add('is-open');
    });

    panelClose.focus({ preventScroll: true });
    if (hub) hub.focusService(id);
  }

  function closeServicePanel(options = {}) {
    if (!panelOpen) return;
    const restore = options.restore !== false;
    const returnFocus = panelReturnFocus;

    panelOpen = false;
    panelServiceId = null;
    panel.classList.remove('is-open');
    panelScrim.classList.remove('is-open');
    panel.setAttribute('aria-hidden', 'true');
    body.classList.remove('panel-open');
    document.documentElement.classList.remove('is-locked');
    if (hub) hub.clearFocus();

    if (panelHideTimer) window.clearTimeout(panelHideTimer);
    panelHideTimer = window.setTimeout(() => {
      if (panelOpen) return;
      panel.hidden = true;
      panelScrim.hidden = true;
      panelReturnFocus = null;
    }, 460);

    if (restore && returnFocus && document.contains(returnFocus)) {
      window.setTimeout(() => returnFocus.focus({ preventScroll: true }), 20);
    }
  }

  panelClose?.addEventListener('click', () => closeServicePanel());
  panelScrim?.addEventListener('click', () => closeServicePanel());

  function preselectService(id) {
    const input = chipInputs.get(id);
    const service = serviceById.get(id);
    if (!input || !service) return;

    input.checked = true;
    const chip = input.closest('.chip');
    chip.classList.add('is-flash');
    window.setTimeout(() => chip.classList.remove('is-flash'), 1500);
    chipStatus.textContent = `${service.title} selected. Add anything else you need.`;
  }

  function scrollToContact() {
    const contact = $('#contact');
    const name = $('#name');
    contact.scrollIntoView({ behavior: reduceMotion.matches ? 'auto' : 'smooth', block: 'start' });
    window.setTimeout(() => name.focus({ preventScroll: true }), reduceMotion.matches ? 0 : 720);
  }

  panelCta?.addEventListener('click', () => {
    const chosen = panelServiceId;
    if (chosen) preselectService(chosen);
    closeServicePanel({ restore: false });
    if (!$('#contact')) {
      window.location.href = `contact.html?service=${chosen || ''}`;
      return;
    }
    window.setTimeout(scrollToContact, 40);
  });

  /* Work modal */
  const workModal = $('#workModal');
  const workScrim = $('#workScrim');
  const workClose = $('#workClose');
  const workVisual = $('#workVisual');
  const workModalTitle = $('#workModalTitle');
  const workSummary = $('#workSummary');
  const workList = $('#workList');
  let workOpen = false;
  let workReturnFocus = null;
  let workHideTimer = 0;

  function openWorkModal(id, trigger) {
    const study = caseStudies.find((item) => item.id === id);
    if (!study) return;

    if (workHideTimer) window.clearTimeout(workHideTimer);
    workVisual.innerHTML = study.visual;
    workModalTitle.textContent = study.title;
    workSummary.textContent = study.summary;
    workList.innerHTML = study.bullets.map((bullet) => `<li>${bullet}</li>`).join('');
    workReturnFocus = trigger || document.activeElement;
    workOpen = true;

    workModal.hidden = false;
    workScrim.hidden = false;
    workModal.setAttribute('aria-hidden', 'false');
    document.documentElement.classList.add('is-locked');

    window.requestAnimationFrame(() => {
      workModal.classList.add('is-open');
      workScrim.classList.add('is-open');
    });

    workClose.focus({ preventScroll: true });
  }

  function closeWorkModal(options = {}) {
    if (!workOpen) return;
    const restore = options.restore !== false;
    const returnFocus = workReturnFocus;

    workOpen = false;
    workModal.classList.remove('is-open');
    workScrim.classList.remove('is-open');
    workModal.setAttribute('aria-hidden', 'true');
    document.documentElement.classList.remove('is-locked');

    if (workHideTimer) window.clearTimeout(workHideTimer);
    workHideTimer = window.setTimeout(() => {
      if (workOpen) return;
      workModal.hidden = true;
      workScrim.hidden = true;
      workReturnFocus = null;
    }, 420);

    if (restore && returnFocus && document.contains(returnFocus)) {
      window.setTimeout(() => returnFocus.focus({ preventScroll: true }), 20);
    }
  }

  workClose?.addEventListener('click', () => closeWorkModal());
  workScrim?.addEventListener('click', () => closeWorkModal());
  $$('[data-close-modal]').forEach((button) => {
    button.addEventListener('click', () => closeWorkModal());
  });

  /* Focus trap for either dialog */
  function getFocusable(container) {
    return $$('a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])', container)
      .filter((element) => element.offsetParent !== null && element.getAttribute('aria-hidden') !== 'true');
  }

  function trapFocus(event, container) {
    if (event.key !== 'Tab') return;
    const focusable = getFocusable(container);
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    const active = document.activeElement;

    if (event.shiftKey) {
      if (active === first || !container.contains(active)) {
        event.preventDefault();
        last.focus();
      }
    } else if (active === last || !container.contains(active)) {
      event.preventDefault();
      first.focus();
    }
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      if (workOpen) {
        event.preventDefault();
        closeWorkModal();
        return;
      }
      if (panelOpen) {
        event.preventDefault();
        closeServicePanel();
        return;
      }
      if (menuOpen) {
        event.preventDefault();
        setMenu(false);
        menuToggle.focus();
        return;
      }
    }

    if (workOpen) trapFocus(event, workModal);
    else if (panelOpen) trapFocus(event, panel);
  });

  /* Contact form — demo only, no network request */
  const quoteForm = $('#quoteForm');
  const formSuccess = $('#formSuccess');
  const successTitle = $('#successTitle');
  const successText = $('#successText');
  const sendAnother = $('#sendAnother');
  const nameInput = $('#name');

  quoteForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!quoteForm.reportValidity()) return;

    const fullName = nameInput.value.trim();
    const firstName = fullName ? fullName.split(/\s+/)[0] : '';

    successTitle.textContent = firstName ? `Message ready, ${firstName}.` : 'Message ready.';
    successText.textContent = firstName
      ? `Thanks, ${firstName}! This is a demo, so nothing was sent or stored. In the real world, we would reply within one working day.`
      : 'Thanks! This is a demo, so nothing was sent or stored. In the real world, we would reply within one working day.';

    quoteForm.hidden = true;
    formSuccess.hidden = false;
    formSuccess.focus({ preventScroll: true });
  });

  sendAnother?.addEventListener('click', () => {
    quoteForm.reset();
    chipStatus.textContent = '';
    formSuccess.hidden = true;
    quoteForm.hidden = false;
    nameInput.focus({ preventScroll: true });
  });

  /* Placeholder social links should not jump to the top of the page. */
  $$('a[data-placeholder]').forEach((link) => {
    link.addEventListener('click', (event) => event.preventDefault());
  });

  /* ------------------------------------------------------------------------
     6. Three.js service hub
     ------------------------------------------------------------------------ */
  const hero = $('.hero');
  const nodeLabels = $('#nodeLabels');
  const heroCopyEl = $('#heroCopy');
  const pointer = { x: 0, y: 0, px: 0, py: 0 };
  let scrollP = 0;

  window.addEventListener('pointermove', (event) => {
    pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
    pointer.y = (event.clientY / window.innerHeight) * 2 - 1;
    pointer.px = event.clientX;
    pointer.py = event.clientY;
  }, { passive: true });

  window.addEventListener('pointerleave', () => {
    pointer.x = 0;
    pointer.y = 0;
  }, { passive: true });

  function createGlowTexture() {
    const size = 128;
    const textureCanvas = document.createElement('canvas');
    textureCanvas.width = size;
    textureCanvas.height = size;
    const context = textureCanvas.getContext('2d');
    const gradient = context.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    gradient.addColorStop(0, 'rgba(255,255,255,1)');
    gradient.addColorStop(0.2, 'rgba(255,255,255,0.82)');
    gradient.addColorStop(0.48, 'rgba(255,255,255,0.24)');
    gradient.addColorStop(1, 'rgba(255,255,255,0)');
    context.fillStyle = gradient;
    context.fillRect(0, 0, size, size);
    const texture = new THREE.CanvasTexture(textureCanvas);
    texture.encoding = THREE.sRGBEncoding;
    return texture;
  }

  function setupHub() {
    const canvas = $('#hub-canvas');
    if (!canvas || !window.THREE) return null;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance'
      });
    } catch (error) {
      return null;
    }
    if (!renderer || !renderer.getContext()) return null;

    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    if ('outputEncoding' in renderer) renderer.outputEncoding = THREE.sRGBEncoding;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 140);
    const root = new THREE.Group();
    const rig = new THREE.Group();
    root.add(rig);
    scene.add(root);
    rig.rotation.set(0.12, 0.35, 0);

    const glowTexture = createGlowTexture();

    /* ---- Core ---- */
    const core = new THREE.Group();
    rig.add(core);

    const coreWireMaterial = new THREE.MeshBasicMaterial({
      color: 0xffb84d,
      wireframe: true,
      transparent: true,
      opacity: 0.52,
      depthWrite: false
    });
    const coreWire = new THREE.Mesh(new THREE.IcosahedronGeometry(1.06, 1), coreWireMaterial);

    const coreInnerMaterial = new THREE.MeshBasicMaterial({
      color: 0xff6b6b,
      transparent: true,
      opacity: 0.18,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const coreInner = new THREE.Mesh(new THREE.IcosahedronGeometry(0.8, 1), coreInnerMaterial);

    const coreGlowMaterial = new THREE.SpriteMaterial({
      map: glowTexture,
      color: 0xff9d55,
      transparent: true,
      opacity: 0.5,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const coreGlow = new THREE.Sprite(coreGlowMaterial);
    coreGlow.scale.set(5.6, 5.6, 1);

    const sparkMaterial = new THREE.SpriteMaterial({
      map: glowTexture,
      color: 0xffe6c2,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const spark = new THREE.Sprite(sparkMaterial);
    spark.scale.set(1.5, 1.5, 1);

    core.add(coreGlow, coreInner, coreWire, spark);

    /* ---- Orbits and nodes ---- */
    const orbitDefs = [
      { radius: 2.02, tiltX: 1.16, tiltZ: 0.3, speed: 0.09, offset: 0.35, nodes: ['web', 'cloud', 'support'], glow: 0xffb84d },
      { radius: 2.54, tiltX: -0.6, tiltZ: 0.94, speed: -0.072, offset: 1.9, nodes: ['cyber', 'ai', 'network'], glow: 0xff6b6b },
      { radius: 3.06, tiltX: 0.96, tiltZ: -0.68, speed: 0.06, offset: 2.75, nodes: ['marketing', 'training'], glow: 0xffb84d }
    ];

    const nodes = [];
    const pickMeshes = [];
    const ringMaterials = [];
    const labelByService = new Map();

    orbitDefs.forEach((orbit, orbitIndex) => {
      const orbitGroup = new THREE.Group();
      orbitGroup.rotation.set(orbit.tiltX, 0, orbit.tiltZ);
      rig.add(orbitGroup);

      const ringMaterial = new THREE.MeshBasicMaterial({
        color: orbit.glow,
        transparent: true,
        opacity: 0.16,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      });
      const ring = new THREE.Mesh(new THREE.TorusGeometry(orbit.radius, 0.006, 3, 160), ringMaterial);
      ring.rotation.x = -Math.PI / 2;
      orbitGroup.add(ring);
      ringMaterials.push(ringMaterial);

      const count = orbit.nodes.length;
      orbit.nodes.forEach((id, nodeIndex) => {
        const service = serviceById.get(id);
        const color = nodeIndex % 2 === 0 ? 0xffb84d : 0xff6b6b;
        const pivot = new THREE.Group();
        const dot = new THREE.Mesh(
          new THREE.SphereGeometry(0.085, 18, 18),
          new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 1 })
        );
        const halo = new THREE.Sprite(new THREE.SpriteMaterial({
          map: glowTexture,
          color,
          transparent: true,
          opacity: 0.62,
          blending: THREE.AdditiveBlending,
          depthWrite: false
        }));
        halo.scale.set(0.82, 0.82, 1);

        pivot.add(halo, dot);
        dot.userData.serviceId = id;
        pickMeshes.push(dot);
        orbitGroup.add(pivot);

        const angle = orbit.offset + (nodeIndex / count) * Math.PI * 2;
        pivot.position.set(Math.cos(angle) * orbit.radius, 0, Math.sin(angle) * orbit.radius);

        const label = document.createElement('button');
        label.type = 'button';
        label.className = 'node-label';
        label.dataset.service = id;
        label.setAttribute('aria-label', `${service.title} — view service details`);
        label.innerHTML = `<span class="node-dot" style="background:#${color.toString(16).padStart(6, '0')};color:#${color.toString(16).padStart(6, '0')}"></span><span class="node-label-text">${service.title}</span>`;
        label.addEventListener('click', () => openServicePanel(id, label));
        label.addEventListener('mouseenter', () => setLabelHover(id));
        label.addEventListener('mouseleave', () => setLabelHover(null));
        label.addEventListener('focus', () => setLabelHover(id));
        label.addEventListener('blur', () => setLabelHover(null));
        nodeLabels.appendChild(label);

        const node = {
          id,
          service,
          pivot,
          dot,
          halo,
          label,
          angle,
          radius: orbit.radius,
          speed: orbit.speed * (1 + nodeIndex * 0.12),
          scale: 1,
          scaleTarget: 1,
          world: new THREE.Vector3(),
          labelHalf: 60,
          labelHalfH: 16,
          labelX: 0,
          labelY: 0,
          labelInit: false
        };
        nodes.push(node);
        labelByService.set(id, node);
      });
    });

    /* Shorter labels keep the hub readable on narrow screens. */
    const shortNames = {
      web: 'Web',
      cyber: 'Security',
      cloud: 'Cloud',
      ai: 'AI',
      network: 'Networks',
      support: 'IT Support',
      marketing: 'Marketing',
      training: 'Training'
    };

    function syncLabelText() {
      nodes.forEach((node) => {
        const text = node.label.querySelector('.node-label-text');
        if (text) text.textContent = stackedLayout.matches ? shortNames[node.id] : node.service.title;
      });
      measureLabels();
    }

    if (stackedLayout.addEventListener) {
      stackedLayout.addEventListener('change', syncLabelText);
    }

    function measureLabels() {
      nodes.forEach((node) => {
        node.labelHalf = node.label.offsetWidth / 2 + 6;
        node.labelHalfH = node.label.offsetHeight / 2 + 4;
      });
    }

    syncLabelText();

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(measureLabels).catch(() => {});
    }

    /* ---- Dust ---- */
    const dustCount = coarsePointer.matches ? 160 : 400;
    const dustPositions = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i += 1) {
      const radius = 15 + Math.random() * 18;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      dustPositions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      dustPositions[i * 3 + 1] = radius * Math.cos(phi) * 0.65;
      dustPositions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta) - 4;
    }
    const dustGeometry = new THREE.BufferGeometry();
    dustGeometry.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3));
    const dustMaterial = new THREE.PointsMaterial({
      color: 0xffdcae,
      size: 0.07,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });
    const dust = new THREE.Points(dustGeometry, dustMaterial);
    scene.add(dust);

    /* ---- Layout / camera state ---- */
    let layout = { x: 2.4, y: 0.1, scale: 1, stacked: false, distance: 10.4 };
    let baseDistance = layout.distance;
    const parallax = { x: 0, y: 0 };
    const lookTarget = new THREE.Vector3(0, 0, 0);
    const defaultLook = new THREE.Vector3(0, 0, 0);
    const tmpFocus = new THREE.Vector3();
    const tmpProjection = new THREE.Vector3();
    const flightFrom = new THREE.Vector3();
    let flightT = 1;
    let activeId = null;
    let activeNode = null;
    let hoveredId = null;
    let labelHoverId = null;
    let rayHoverId = null;
    let labelsVisible = false;
    let spin = 0;
    let dragState = null;

    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();

    function computeLayout(width) {
      if (width < 900) {
        const narrow = width < 640;
        layout = {
          x: 0,
          y: narrow ? 2.92 : 2.62,
          scale: narrow ? 0.57 : 0.62,
          stacked: true,
          distance: 12
        };
      } else {
        layout = {
          x: 2.45,
          y: 0.1,
          scale: width < 1024 ? 0.8 : (width < 1280 ? 0.9 : 1),
          stacked: false,
          distance: 10.4
        };
      }
      baseDistance = layout.distance;
    }

    function resize() {
      const width = window.innerWidth;
      const height = window.innerHeight;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      computeLayout(width);
      measureLabels();
    }

    /* ---- Hover ---- */
    function applyHover() {
      const next = labelHoverId || rayHoverId;
      if (next === hoveredId) return;
      hoveredId = next;
      nodes.forEach((node) => {
        node.label.classList.toggle('is-hover', node.id === hoveredId);
      });
    }

    function setLabelHover(id) {
      labelHoverId = id;
      applyHover();
    }

    window.addEventListener('pointermove', (event) => {
      if (coarsePointer.matches || !labelsVisible || panelOpen || workOpen) {
        if (rayHoverId) {
          rayHoverId = null;
          applyHover();
        }
        return;
      }
      pointerNdc.set(
        (event.clientX / window.innerWidth) * 2 - 1,
        -((event.clientY / window.innerHeight) * 2 - 1)
      );
      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObjects(pickMeshes, false);
      const next = hits.length ? hits[0].object.userData.serviceId : null;
      if (next !== rayHoverId) {
        rayHoverId = next;
        applyHover();
      }
    }, { passive: true });

    /* ---- Focus API ---- */
    function focusService(id) {
      const node = labelByService.get(id);
      if (!node) return;
      activeId = id;
      activeNode = node;
      flightFrom.copy(camera.position);
      flightT = reduceMotion.matches ? 1 : 0;
      body.classList.add('hub-focus');
      nodes.forEach((item) => {
        item.label.classList.toggle('is-active', item.id === id);
        item.label.classList.toggle('is-dim', item.id !== id);
      });
    }

    function clearFocus() {
      if (!activeId) return;
      activeId = null;
      activeNode = null;
      flightFrom.copy(camera.position);
      flightT = reduceMotion.matches ? 1 : 0;
      body.classList.remove('hub-focus');
      nodes.forEach((item) => {
        item.label.classList.remove('is-active', 'is-dim');
      });
    }

    /* ---- Drag to rotate (pointer events) ---- */
    hero.addEventListener('pointerdown', (event) => {
      if (event.pointerType === 'mouse' && event.button !== 0) return;
      if (event.target.closest('a, button, input, textarea, label, select')) return;
      if (panelOpen || workOpen || scrollP > 0.7) return;

      dragState = {
        id: event.pointerId,
        startX: event.clientX,
        startY: event.clientY,
        lastX: event.clientX,
        lastY: event.clientY,
        moved: false
      };
      spin = 0;

      if (!coarsePointer.matches) {
        try {
          hero.setPointerCapture(event.pointerId);
        } catch (error) {
          /* pointer capture is a nice-to-have */
        }
      }
    });

    hero.addEventListener('pointermove', (event) => {
      if (!dragState || event.pointerId !== dragState.id) return;

      const totalX = event.clientX - dragState.startX;
      const totalY = event.clientY - dragState.startY;

      if (!dragState.moved) {
        if (Math.abs(totalX) < 6 && Math.abs(totalY) < 6) return;
        if (coarsePointer.matches && Math.abs(totalY) > Math.abs(totalX)) {
          dragState = null;
          return;
        }
        dragState.moved = true;
        if (coarsePointer.matches) {
          try {
            hero.setPointerCapture(event.pointerId);
          } catch (error) {
            /* ignore */
          }
        }
      }

      const dx = event.clientX - dragState.lastX;
      const dy = event.clientY - dragState.lastY;

      rig.rotation.y += dx * 0.006;
      rig.rotation.x = clamp(rig.rotation.x + dy * 0.0035, -0.62, 0.62);
      dragState.lastX = event.clientX;
      dragState.lastY = event.clientY;
      spin = clamp(dx * 0.006, -0.08, 0.08);

      if (!coarsePointer.matches) event.preventDefault();
    });

    function endDrag(event) {
      if (!dragState || event.pointerId !== dragState.id) return;
      if (!dragState.moved || coarsePointer.matches) spin = 0;
      dragState = null;
    }

    hero.addEventListener('pointerup', endDrag);
    hero.addEventListener('pointercancel', endDrag);

    /* ---- Labels ---- */
    function updateLabels(fade, dt) {
      const width = window.innerWidth;
      const height = window.innerHeight;
      const show = fade > 0.04;
      const step = dt ? 1 - Math.exp(-dt * 18) : 0.2;

      nodeLabels.style.opacity = fade.toFixed(2);
      nodeLabels.style.visibility = show ? 'visible' : 'hidden';

      if (show !== labelsVisible) {
        labelsVisible = show;
        nodes.forEach((node) => {
          node.label.tabIndex = show ? 0 : -1;
        });
        if (!show) {
          labelHoverId = null;
          rayHoverId = null;
          applyHover();
        }
      }
      if (!show) return;

      camera.updateMatrixWorld();

      const stacked = width < 1024;
      const topPad = stacked ? 86 : 88;
      let bottomPad = height - 34;
      if (stacked && heroCopyEl) {
        const copyTop = heroCopyEl.getBoundingClientRect().top;
        bottomPad = Math.min(bottomPad, copyTop - 20);
      }

      const placements = [];
      nodes.forEach((node) => {
        tmpProjection.copy(node.world).project(camera);
        if (tmpProjection.z > 1) {
          node.label.style.visibility = 'hidden';
          return;
        }
        node.label.style.visibility = '';

        let x = (tmpProjection.x * 0.5 + 0.5) * width;
        let y = (-tmpProjection.y * 0.5 + 0.5) * height;

        const dx = x - width / 2;
        const dy = y - height / 2;
        const length = Math.hypot(dx, dy) || 1;
        x += (dx / length) * 18;
        y += (dy / length) * 18;

        x = clamp(x, node.labelHalf, width - node.labelHalf);
        const minY = topPad + node.labelHalfH;
        const maxY = Math.max(minY, bottomPad - node.labelHalfH);
        y = clamp(y, minY, maxY);
        placements.push({ node, x, y });
      });

      /* Nudge overlapping labels apart so every service stays readable. */
      const gapX = 12;
      const gapY = 8;
      for (let pass = 0; pass < 4; pass += 1) {
        let moved = false;

        for (let i = 0; i < placements.length; i += 1) {
          for (let j = i + 1; j < placements.length; j += 1) {
            const a = placements[i];
            const b = placements[j];
            const overlapX = (a.node.labelHalf + b.node.labelHalf + gapX) - Math.abs(a.x - b.x);
            const overlapY = (a.node.labelHalfH + b.node.labelHalfH + gapY) - Math.abs(a.y - b.y);
            if (overlapX <= 0 || overlapY <= 0) continue;

            moved = true;
            const aMin = topPad + a.node.labelHalfH;
            const aMax = Math.max(aMin, bottomPad - a.node.labelHalfH);
            const bMin = topPad + b.node.labelHalfH;
            const bMax = Math.max(bMin, bottomPad - b.node.labelHalfH);
            const direction = a.y === b.y ? (i < j ? -1 : 1) : (a.y < b.y ? -1 : 1);

            const aCanMove = direction < 0 ? a.y > aMin : a.y < aMax;
            const bCanMove = direction < 0 ? b.y < bMax : b.y > bMin;

            if (aCanMove && bCanMove) {
              const half = (overlapY / 2 + 0.5) * 0.35;
              a.y += direction * half;
              b.y -= direction * half;
            } else if (aCanMove) {
              a.y += direction * (overlapY + 1) * 0.35;
            } else if (bCanMove) {
              b.y -= direction * (overlapY + 1) * 0.35;
            }
          }
        }

        placements.forEach((item) => {
          const minY = topPad + item.node.labelHalfH;
          const maxY = Math.max(minY, bottomPad - item.node.labelHalfH);
          item.y = clamp(item.y, minY, maxY);
        });

        if (!moved) break;
      }

      placements.forEach(({ node, x, y }) => {
        if (!node.labelInit) {
          node.labelX = x;
          node.labelY = y;
          node.labelInit = true;
        } else {
          node.labelX += (x - node.labelX) * step;
          node.labelY += (y - node.labelY) * step;
        }
        node.label.style.transform = `translate3d(${node.labelX.toFixed(1)}px, ${node.labelY.toFixed(1)}px, 0) translate(-50%, -50%)`;
      });
    }

    /* ---- Per-frame update ---- */
    function update(dt, now, scrollAmount) {
      const p = scrollAmount;
      const motion = reduceMotion.matches ? 0 : 1;
      const smooth = reduceMotion.matches ? 1 : 1 - Math.exp(-dt * 9);

      root.position.x = layout.x + p * (layout.stacked ? 1.0 : 2.7);
      root.position.y = layout.y + p * 0.35;
      root.scale.setScalar(layout.scale * (1 - 0.42 * p));
      canvas.style.opacity = String(clamp(1 - 0.72 * p, 0, 1));

      if (motion) {
        rig.rotation.y += 0.045 * dt * (activeId ? 0.3 : 1);
        coreWire.rotation.y += 0.18 * dt;
        coreWire.rotation.x += 0.06 * dt;
        coreInner.rotation.y -= 0.14 * dt;
        const pulse = 1 + Math.sin(now * 0.0012) * 0.035;
        core.scale.setScalar(pulse);
        coreGlow.scale.set(5.6 + Math.sin(now * 0.0012) * 0.14, 5.6 + Math.sin(now * 0.0012) * 0.14, 1);
      }

      if (!dragState && spin && motion) {
        rig.rotation.y += spin * dt * 60;
        spin *= Math.pow(0.93, dt * 60);
        if (Math.abs(spin) < 0.0002) spin = 0;
      }

      nodes.forEach((node) => {
        const slow = (hoveredId === node.id ? 0.2 : 1) * (activeId ? 0.35 : 1);
        node.angle += node.speed * dt * slow * motion;
        node.pivot.position.set(
          Math.cos(node.angle) * node.radius,
          0,
          Math.sin(node.angle) * node.radius
        );
        node.pivot.getWorldPosition(node.world);

        node.scaleTarget = activeId === node.id ? 1.45 : (hoveredId === node.id ? 1.9 : 1);
        node.scale += (node.scaleTarget - node.scale) * smooth;
        node.pivot.scale.setScalar(node.scale);

        const dimmed = Boolean(activeId && activeId !== node.id);
        const dotTarget = dimmed ? 0.16 : 1;
        const haloTarget = dimmed ? 0.035 : (hoveredId === node.id || activeId === node.id ? 1 : 0.55);
        node.dot.material.opacity += (dotTarget - node.dot.material.opacity) * smooth;
        node.halo.material.opacity += (haloTarget - node.halo.material.opacity) * smooth;
      });

      ringMaterials.forEach((material) => {
        material.opacity += ((activeId ? 0.05 : 0.16) - material.opacity) * smooth;
      });

      coreWireMaterial.opacity += ((activeId ? 0.16 : 0.52) - coreWireMaterial.opacity) * smooth;
      coreInnerMaterial.opacity += ((activeId ? 0.08 : 0.18) - coreInnerMaterial.opacity) * smooth;
      coreGlowMaterial.opacity += ((activeId ? 0.2 : 0.5) - coreGlowMaterial.opacity) * smooth;
      sparkMaterial.opacity += ((activeId ? 0.4 : 0.9) - sparkMaterial.opacity) * smooth;
      dustMaterial.opacity += ((activeId ? 0.2 : 0.42) - dustMaterial.opacity) * smooth;

      dust.rotation.y += motion * dt * 0.008;

      /* Camera: parallax by default, smooth flight to the focused node */
      const px = (reduceMotion.matches || coarsePointer.matches) ? 0 : pointer.x * 0.7;
      const py = (reduceMotion.matches || coarsePointer.matches) ? 0 : -pointer.y * 0.45;
      parallax.x += (px - parallax.x) * (reduceMotion.matches ? 1 : 1 - Math.exp(-dt * 3));
      parallax.y += (py - parallax.y) * (reduceMotion.matches ? 1 : 1 - Math.exp(-dt * 3));

      if (activeNode) {
        activeNode.pivot.getWorldPosition(tmpFocus);
        const dx = tmpFocus.x - root.position.x;
        const dz = tmpFocus.z;
        const length = Math.hypot(dx, dz) || 1;
        const desired = new THREE.Vector3(
          tmpFocus.x + (dx / length) * 2.35,
          tmpFocus.y + 0.78,
          tmpFocus.z + (dz / length) * 2.35
        );

        if (reduceMotion.matches) {
          camera.position.copy(desired);
          lookTarget.copy(tmpFocus);
        } else if (flightT < 1) {
          flightT = Math.min(1, flightT + dt / 0.9);
          const k = flightT < 0.5 ? 4 * flightT * flightT * flightT : 1 - Math.pow(-2 * flightT + 2, 3) / 2;
          camera.position.lerpVectors(flightFrom, desired, k);
          camera.position.y += Math.sin(Math.PI * k) * 1.6;
          lookTarget.lerp(tmpFocus, 1 - Math.exp(-dt * 7));
        } else {
          camera.position.lerp(desired, 1 - Math.exp(-dt * 4));
          lookTarget.lerp(tmpFocus, 1 - Math.exp(-dt * 7));
        }
      } else if (reduceMotion.matches) {
        camera.position.set(0, 0, baseDistance);
        lookTarget.copy(defaultLook);
      } else if (flightT < 1) {
        flightT = Math.min(1, flightT + dt / 0.8);
        const k = flightT < 0.5 ? 4 * flightT * flightT * flightT : 1 - Math.pow(-2 * flightT + 2, 3) / 2;
        const desired = new THREE.Vector3(parallax.x, parallax.y, baseDistance);
        camera.position.lerpVectors(flightFrom, desired, k);
        lookTarget.lerp(defaultLook, 1 - Math.exp(-dt * 5));
      } else {
        camera.position.set(parallax.x, parallax.y, baseDistance);
        lookTarget.lerp(defaultLook, 1 - Math.exp(-dt * 5));
      }

      camera.lookAt(lookTarget);

      updateLabels(clamp(1 - p * 2.8, 0, 1), dt);

      renderer.render(scene, camera);
    }

    resize();
    window.addEventListener('resize', resize, { passive: true });
    window.requestAnimationFrame(measureLabels);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(measureLabels);

    return { update, focusService, clearFocus };
  }

  /* ------------------------------------------------------------------------
     7. Main animation loop
     ------------------------------------------------------------------------ */
  try {
    hub = setupHub();
  } catch (error) {
    hub = null;
  }
  if (!hub && $('#hub-canvas')) body.classList.add('no-webgl');

  const blobLayer = $('#blobLayer');
  const heroCopy = $('#heroCopy');
  let heroHeight = window.innerHeight;
  const smoothedPointer = { x: 0, y: 0 };

  function measureHero() {
    if (!hero) return;
    heroHeight = hero.offsetHeight || window.innerHeight;
  }

  measureHero();
  window.addEventListener('resize', measureHero, { passive: true });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(measureHero);

  function updateAmbient(dt) {
    const scrollY = window.scrollY;
    scrollP = clamp(scrollY / (heroHeight * 0.8), 0, 1);

    if (reduceMotion.matches || coarsePointer.matches) {
      smoothedPointer.x = 0;
      smoothedPointer.y = 0;
    } else {
      const factor = 1 - Math.exp(-dt * 3);
      smoothedPointer.x += (pointer.x - smoothedPointer.x) * factor;
      smoothedPointer.y += (pointer.y - smoothedPointer.y) * factor;
    }

    if (!reduceMotion.matches) {
      if (blobLayer) {
        blobLayer.style.transform = `translate3d(${(smoothedPointer.x * 16).toFixed(1)}px, ${(smoothedPointer.y * 12 + scrollY * 0.04).toFixed(1)}px, 0)`;
      }
      if (heroCopy && scrollY < heroHeight * 1.2) {
        const offset = Math.min(scrollY, heroHeight) * 0.12;
        heroCopy.style.transform = `translate3d(${(smoothedPointer.x * 6).toFixed(1)}px, ${(offset + smoothedPointer.y * 8).toFixed(1)}px, 0)`;
      }
    }

    syncHeader();
  }

  let rafId = 0;
  let lastTime = performance.now();

  function frame(now) {
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;

    if (cursorState) cursorState.update();
    updateAmbient(dt);
    if (hub) hub.update(dt, now, scrollP);

    rafId = window.requestAnimationFrame(frame);
  }

  function start() {
    if (rafId) return;
    lastTime = performance.now();
    rafId = window.requestAnimationFrame(frame);
  }

  function stop() {
    if (!rafId) return;
    window.cancelAnimationFrame(rafId);
    rafId = 0;
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop();
    else start();
  });


  /* ------------------------------------------------------------------------
     8. Multi-page extras: scroll progress, page transitions, tilt, preselect
     ------------------------------------------------------------------------ */
  const progressBar = $('#scrollProgress');
  if (progressBar) {
    const syncProgress = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const value = max > 0 ? clamp(window.scrollY / max, 0, 1) : 0;
      progressBar.style.transform = `scaleX(${value.toFixed(4)})`;
    };
    window.addEventListener('scroll', syncProgress, { passive: true });
    window.addEventListener('resize', syncProgress, { passive: true });
    syncProgress();
  }

  /* Smooth fade between pages for same-site links. */
  if (!reduceMotion.matches) {
    document.addEventListener('click', (event) => {
      const link = event.target.closest('a[href]');
      if (!link || event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
      if (link.target && link.target !== '_self') return;
      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin && url.protocol !== 'file:') return;
      if (url.pathname === window.location.pathname || link.hasAttribute('data-placeholder')) return;
      if (!/\.html?$/.test(url.pathname)) return;
      event.preventDefault();
      body.classList.add('page-leave');
      window.setTimeout(() => { window.location.href = link.href; }, 320);
    });
    window.addEventListener('pageshow', (event) => {
      if (event.persisted) body.classList.remove('page-leave');
    });
  }

  /* Tilt + light-follow on the new page cards. */
  if (interactiveMotion) {
    $$('.page-card, .quote-card, .team-card').forEach((card) => {
      card.addEventListener('pointermove', (event) => {
        const rect = card.getBoundingClientRect();
        const px = clamp((event.clientX - rect.left) / rect.width, 0, 1);
        const py = clamp((event.clientY - rect.top) / rect.height, 0, 1);
        card.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
        card.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
        card.style.setProperty('--rx', `${((0.5 - py) * 5).toFixed(2)}deg`);
        card.style.setProperty('--ry', `${((px - 0.5) * 5).toFixed(2)}deg`);
      });
      card.addEventListener('pointerleave', () => {
        card.style.setProperty('--rx', '0deg');
        card.style.setProperty('--ry', '0deg');
      });
    });
  }

  /* contact.html?service=web preselects that service chip. */
  const wanted = new URLSearchParams(window.location.search).get('service');
  if (wanted && chipInputs.has(wanted)) {
    window.setTimeout(() => preselectService(wanted), 500);
  }

  start();

})();


