/* animações da pagina estatica*/

// ---- Mouse Glow ----
const cursorGlow = document.querySelector('.cursor-glow');
if (cursorGlow) {
  document.addEventListener('mousemove', (e) => {
    cursorGlow.style.left = e.clientX + 'px';
    cursorGlow.style.top = e.clientY + 'px';
  });
}

//  Navbar scroll
const navbar = document.querySelector('.navbar');
if (navbar) {
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  });
}

//  Scroll Reveal 
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      // Delay based on data-delay or transition-delay set in CSS
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12,
  rootMargin: '0px 0px -60px 0px'
});

revealElements.forEach((el) => revealObserver.observe(el));

// Parallax & orbs
const orbs = document.querySelectorAll('.orb');
const heroContent = document.querySelector('.hero__content');
const gridOverlay = document.querySelector('.grid-overlay');

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;

  orbs.forEach((orb, i) => {
    const speed = 0.15 + i * 0.08;
    orb.style.transform = `translateY(${scrollY * speed}px)`;
  });

  if (gridOverlay) {
    gridOverlay.style.transform = `translateY(${scrollY * 0.05}px)`;
  }

  if (heroContent) {
    heroContent.style.transform = `translateY(${scrollY * 0.12}px)`;
    heroContent.style.opacity = 1 - scrollY / 600;
  }
}, { passive: true });

// Terminal Typewriter
function typeWriter(element, text, speed = 40, callback) {
  let i = 0;
  element.textContent = '';
  const timer = setInterval(() => {
    if (i < text.length) {
      element.textContent += text.charAt(i);
      i++;
    } else {
      clearInterval(timer);
      if (callback) setTimeout(callback, 300);
    }
  }, speed);
}

// Terminal 
const terminalLines = [
  { selector: '#t-cmd-1',   text: 'yokai search naruto',  delay: 400  },
  { selector: '#t-out-1a',  text: '→ 3 pacotes encontrados',  delay: 900  },
  { selector: '#t-out-1b',  text: 'naruto-nvim    v2.1.4',    delay: 1100 },
  { selector: '#t-out-1c',  text: 'naruto-zsh     v1.0.8',    delay: 1300 },
  { selector: '#t-out-1d',  text: 'naruto-discord v3.5.0',    delay: 1500 },
  { selector: '#t-cmd-2',   text: 'yokai install naruto-nvim', delay: 2000 },
  { selector: '#t-out-2a',  text: '↓ clonando fork...',        delay: 2400 },
  { selector: '#t-out-2b',  text: '⚙ compilando...',           delay: 2700 },
  { selector: '#t-out-2c',  text: '✓ instalado com sucesso!',  delay: 3100 },
];

function runTerminalSequence() {
  terminalLines.forEach(({ selector, text, delay }) => {
    setTimeout(() => {
      const el = document.querySelector(selector);
      if (el) {
        el.style.opacity = '1';
        typeWriter(el, text, 28);
      }
    }, delay);
  });
}

const terminalEl = document.querySelector('.terminal');
if (terminalEl) {
  let ran = false;
  const termObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !ran) {
        ran = true;
        runTerminalSequence();
      }
    });
  }, { threshold: 0.3 });
  termObs.observe(terminalEl);
}

function animateCounter(el, target, duration = 1500) {
  const start = performance.now();
  const suffix = el.dataset.suffix || '';

  const update = (time) => {
    const elapsed = time - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3); // ease out cubic
    const value = Math.floor(eased * target);
    el.textContent = value.toLocaleString('pt-BR') + suffix;
    if (progress < 1) requestAnimationFrame(update);
  };
  requestAnimationFrame(update);
}

const statEls = document.querySelectorAll('.stat__value[data-count]');
if (statEls.length) {
  const statsObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.count);
        animateCounter(el, target);
        statsObs.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  statEls.forEach(el => statsObs.observe(el));
}

//  Smooth link scroll 
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 120) {
      current = section.id;
    }
  });
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + current) {
      link.classList.add('active');
    }
  });
}, { passive: true });

document.querySelectorAll('.package-card').forEach(card => {
  card.addEventListener('click', () => {
    const installEl = card.querySelector('.package-card__install span');
    if (installEl) {
      const cmd = 'yokai install ' + installEl.textContent;
      navigator.clipboard?.writeText(cmd).catch(() => {});
      // Visual feedback
      const original = card.style.borderColor;
      card.style.borderColor = 'rgba(74, 222, 128, 0.6)';
      card.style.boxShadow = '0 0 20px rgba(74, 222, 128, 0.2)';
      setTimeout(() => {
        card.style.borderColor = '';
        card.style.boxShadow = '';
      }, 800);
    }
  });
});

document.addEventListener('DOMContentLoaded', () => {
  const toReveal = [
    '.section__header',
    '.feature-card',
    '.advantage-card',
    '.package-card',
    '.stat',
    '.example-info',
    '.example-terminal'
  ];
  toReveal.forEach(sel => {
    document.querySelectorAll(sel).forEach(el => {
      el.classList.add('reveal');
    });
  });

  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
});
