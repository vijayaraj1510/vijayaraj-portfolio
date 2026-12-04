const skills = [
  ["Python", "fa-brands fa-python", 90],
  ["Artificial Intelligence", "fa-solid fa-brain", 84],
  ["Machine Learning", "fa-solid fa-chart-simple", 78],
  ["RAG", "fa-solid fa-diagram-project", 80],
  ["FAISS", "fa-solid fa-database", 74],
  ["Flask", "fa-solid fa-flask", 82],
  ["HTML", "fa-brands fa-html5", 92],
  ["CSS", "fa-brands fa-css3-alt", 88],
  ["JavaScript", "fa-brands fa-js", 84],
  ["SQL", "fa-solid fa-table", 76],
  ["Git & GitHub", "fa-brands fa-github", 80]
];

const skillsGrid = document.querySelector("#skillsGrid");
skills.forEach(([name, icon, level]) => {
  const card = document.createElement("article");
  card.className = "glass-card skill-card reveal";
  card.innerHTML = `
    <div class="skill-top">
      <span class="skill-name"><i class="${icon}"></i>${name}</span>
      <strong>${level}%</strong>
    </div>
    <div class="progress" aria-label="${name} skill level ${level}%"><span data-width="${level}%"></span></div>
  `;
  skillsGrid.appendChild(card);
});

const header = document.querySelector("#siteHeader");
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector("#navLinks");
const navAnchors = [...document.querySelectorAll(".nav-links a")];
const sections = navAnchors.map(anchor => document.querySelector(anchor.getAttribute("href"))).filter(Boolean);

function updateHeader() {
  header.classList.toggle("scrolled", window.scrollY > 24);
}

window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();

navToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

navAnchors.forEach(anchor => {
  anchor.addEventListener("click", () => {
    navLinks.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("visible");
    entry.target.querySelectorAll(".progress span").forEach(bar => {
      bar.style.width = bar.dataset.width;
    });
    revealObserver.unobserve(entry.target);
  });
}, { threshold: 0.14 });

document.querySelectorAll(".reveal").forEach(element => revealObserver.observe(element));

const statObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    animateCounter(entry.target);
    statObserver.unobserve(entry.target);
  });
}, { threshold: 0.45 });

document.querySelectorAll("[data-count]").forEach(counter => statObserver.observe(counter));

function animateCounter(counter) {
  const target = Number(counter.dataset.count);
  const duration = 1200;
  const start = performance.now();

  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    counter.textContent = `${Math.floor(eased * target)}+`;
    if (progress < 1) requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);
}

const activeObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    navAnchors.forEach(anchor => {
      anchor.classList.toggle("active", anchor.getAttribute("href") === `#${entry.target.id}`);
    });
  });
}, { rootMargin: "-45% 0px -45% 0px", threshold: 0 });

sections.forEach(section => activeObserver.observe(section));

const cursorGlow = document.querySelector(".cursor-glow");
window.addEventListener("pointermove", event => {
  cursorGlow.style.opacity = "1";
  cursorGlow.style.transform = `translate(${event.clientX - 140}px, ${event.clientY - 140}px)`;
}, { passive: true });

document.querySelectorAll(".tilt-card").forEach(card => {
  card.addEventListener("pointermove", event => {
    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const rotateY = ((x / rect.width) - 0.5) * 10;
    const rotateX = ((0.5 - y / rect.height)) * 10;
    card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
  });

  card.addEventListener("pointerleave", () => {
    card.style.transform = "";
  });
});

document.querySelector(".contact-form").addEventListener("submit", event => {
  event.preventDefault();
  const note = event.currentTarget.querySelector(".form-note");
  note.textContent = "Message ready. Connect this form to EmailJS, Formspree, or your backend to send live emails.";
  event.currentTarget.reset();
});

const canvas = document.querySelector("#particleCanvas");
const ctx = canvas.getContext("2d");
let particles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const count = Math.min(Math.floor(window.innerWidth / 18), 90);
  particles = Array.from({ length: count }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    vx: (Math.random() - 0.5) * 0.35,
    vy: (Math.random() - 0.5) * 0.35,
    r: Math.random() * 1.8 + 0.6
  }));
}

function drawParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "rgba(32, 230, 255, 0.58)";

  particles.forEach((particle, index) => {
    particle.x += particle.vx;
    particle.y += particle.vy;

    if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1;
    if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1;

    ctx.beginPath();
    ctx.arc(particle.x, particle.y, particle.r, 0, Math.PI * 2);
    ctx.fill();

    for (let i = index + 1; i < particles.length; i++) {
      const other = particles[i];
      const distance = Math.hypot(particle.x - other.x, particle.y - other.y);
      if (distance < 120) {
        ctx.strokeStyle = `rgba(67, 136, 255, ${0.18 - distance / 760})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(particle.x, particle.y);
        ctx.lineTo(other.x, other.y);
        ctx.stroke();
      }
    }
  });

  requestAnimationFrame(drawParticles);
}

resizeCanvas();
drawParticles();
window.addEventListener("resize", resizeCanvas);
