/* ===== LOADER ===== */
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hidden');
  }, 1500);
});

/* ===== CUSTOM CURSOR ===== */
const cursor = document.getElementById('cursor');
const ring = document.getElementById('cursorRing');
let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX;
  my = e.clientY;
});

function animCursor() {
  cursor.style.left = mx + 'px';
  cursor.style.top = my + 'px';
  rx += (mx - rx) * 0.12;
  ry += (my - ry) * 0.12;
  ring.style.left = rx + 'px';
  ring.style.top = ry + 'px';
  requestAnimationFrame(animCursor);
}
animCursor();

document.querySelectorAll('a, button, .project-card, .cert-card, .skill-tag, .social-icon')
  .forEach(el => {
    el.addEventListener('mouseenter', () => ring.classList.add('hovered'));
    el.addEventListener('mouseleave', () => ring.classList.remove('hovered'));
  });

/* ===== PARTICLES ===== */
const canvas = document.getElementById('particles-canvas');
const ctx = canvas.getContext('2d');
let W, H, pts;

function initCanvas() {
  W = canvas.width = window.innerWidth;
  H = canvas.height = window.innerHeight;
  pts = Array.from({ length: 80 }, () => ({
    x: Math.random() * W,
    y: Math.random() * H,
    vx: (Math.random() - 0.5) * 0.25,
    vy: (Math.random() - 0.5) * 0.25,
    r: Math.random() * 1.5 + 0.3,
    a: Math.random()
  }));
}

function drawParticles() {
  ctx.clearRect(0, 0, W, H);
  pts.forEach(p => {
    p.x += p.vx; p.y += p.vy;
    if (p.x < 0) p.x = W; if (p.x > W) p.x = 0;
    if (p.y < 0) p.y = H; if (p.y > H) p.y = 0;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(0, 245, 255, ${p.a * 0.4})`;
    ctx.fill();
  });

  for (let i = 0; i < pts.length; i++) {
    for (let j = i + 1; j < pts.length; j++) {
      const dx = pts[i].x - pts[j].x;
      const dy = pts[i].y - pts[j].y;
      const d = Math.sqrt(dx * dx + dy * dy);
      if (d < 110) {
        ctx.beginPath();
        ctx.moveTo(pts[i].x, pts[i].y);
        ctx.lineTo(pts[j].x, pts[j].y);
        ctx.strokeStyle = `rgba(0,245,255,${(1 - d / 110) * 0.06})`;
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }
    }
  }
  requestAnimationFrame(drawParticles);
}

initCanvas();
drawParticles();
window.addEventListener('resize', initCanvas);

/* ===== TYPING EFFECT ===== */
const phrases = ['UI Architect', 'Full Stack Dev', 'MERN Developer', 'Problem Solver'];
let pi = 0, ci = 0, deleting = false;
const typed = document.getElementById('typed-text');

function typeLoop() {
  const phrase = phrases[pi];
  if (!deleting) {
    typed.textContent = phrase.slice(0, ++ci);
    if (ci === phrase.length) {
      deleting = true;
      setTimeout(typeLoop, 1800);
      return;
    }
  } else {
    typed.textContent = phrase.slice(0, --ci);
    if (ci === 0) {
      deleting = false;
      pi = (pi + 1) % phrases.length;
    }
  }
  setTimeout(typeLoop, deleting ? 50 : 80);
}
setTimeout(typeLoop, 2200);

/* ===== NAVBAR SCROLL ===== */
window.addEventListener('scroll', () => {
  document.getElementById('header').classList.toggle('scrolled', scrollY > 40);

  const sections = document.querySelectorAll('section[id]');
  sections.forEach(sec => {
    const top = sec.offsetTop - 100;
    const btm = top + sec.offsetHeight;
    if (scrollY >= top && scrollY < btm) {
      document.querySelectorAll('.nav-link').forEach(a => a.style.color = '');
      const active = document.querySelector(`.nav-link[href="#${sec.id}"]`);
      if (active) active.style.color = '#00f5ff';
    }
  });
});

/* ===== HAMBURGER MENU ===== */
const ham = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

ham.addEventListener('click', () => {
  ham.classList.toggle('open');
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    ham.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

/* ===== INTERSECTION OBSERVER (Reveal + Skill Bars) ===== */
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      e.target.querySelectorAll('.skill-fill').forEach(bar => {
        bar.style.width = bar.dataset.w + '%';
      });
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal, .project-card, .skill-cat, .cert-card, .tl-item').forEach(el => {
  observer.observe(el);
});

const skillObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('.skill-fill').forEach(bar => {
        bar.style.width = bar.dataset.w + '%';
      });
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll('.skills-section').forEach(el => skillObserver.observe(el));

/* ===== COUNTER ANIMATION ===== */
const counters = document.querySelectorAll('.stat-num[data-target]');
const counterObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const el = e.target;
      const target = +el.dataset.target;
      let current = 0;
      const inc = target / 40;
      const timer = setInterval(() => {
        current += inc;
        el.textContent = Math.floor(current) + '+';
        if (current >= target) {
          el.textContent = target + '+';
          clearInterval(timer);
        }
      }, 30);
      counterObs.unobserve(el);
    }
  });
}, { threshold: 0.5 });

counters.forEach(c => counterObs.observe(c));

/* ===== CONTACT FORM ===== */
const form = document.getElementById("contactForm");

form.addEventListener("submit", async function (e) {
  e.preventDefault();

  const btn = form.querySelector(".submit-btn");
  const success = document.getElementById("formSuccess");

  btn.innerHTML = "Sending...";
  btn.disabled = true;

  try {
    const response = await fetch(form.action, {
      method: "POST",
      body: new FormData(form),
      headers: {
        Accept: "application/json"
      }
    });

    if (response.ok) {
      success.style.display = "block";
      success.innerHTML =
        "✓ Message sent successfully! I'll get back to you soon.";
      form.reset();
    } else {
      success.style.display = "block";
      success.innerHTML =
        "❌ Failed to send message. Please try again.";
    }
  } catch (error) {
    success.style.display = "block";
    success.innerHTML =
      "❌ Network error. Please try again.";
  }

  btn.innerHTML =
    '<i class="fas fa-paper-plane"></i> Send Message';
  btn.disabled = false;
});