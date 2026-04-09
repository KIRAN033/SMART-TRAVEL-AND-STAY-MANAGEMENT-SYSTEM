// ─── Hamburger Menu ─────────────────────────
const hamburger = document.getElementById("hamburger");
const navLinks  = document.getElementById("navLinks");

if (hamburger && navLinks) {
  hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("open");
    hamburger.classList.toggle("active");
  });
}

// ─── Auto-dismiss flash messages ────────────
setTimeout(() => {
  document.querySelectorAll(".flash").forEach(el => {
    el.style.transition = "opacity 0.5s";
    el.style.opacity = "0";
    setTimeout(() => el.remove(), 500);
  });
}, 4000);

// ─── Smooth scroll for anchor links ─────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

// ─── Active nav link highlight ───────────────
const currentPath = window.location.pathname;
document.querySelectorAll(".nav-link").forEach(link => {
  if (link.getAttribute("href") === currentPath) {
    link.style.color = "var(--primary)";
    link.style.background = "var(--primary-light)";
  }
});

// ─── Lazy image fade-in ──────────────────────
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll(".card-img, .show-hero-img, .bcard-img").forEach(img => {
  img.style.opacity = "0";
  img.style.transition = "opacity 0.4s ease";
  img.addEventListener("load", () => img.style.opacity = "1");
  if (img.complete) img.style.opacity = "1";
  observer.observe(img);
});

// ─── Card click ripple ───────────────────────
document.querySelectorAll(".listing-card").forEach(card => {
  card.addEventListener("click", function(e) {
    const ripple = document.createElement("div");
    ripple.style.cssText = `
      position:absolute; border-radius:50%;
      background:rgba(232,71,42,0.15);
      width:100px; height:100px;
      pointer-events:none;
      transform:scale(0); opacity:1;
      transition: transform 0.5s, opacity 0.5s;
      left:${e.offsetX - 50}px; top:${e.offsetY - 50}px;
    `;
    this.style.position = "relative";
    this.style.overflow = "hidden";
    this.appendChild(ripple);
    setTimeout(() => { ripple.style.transform = "scale(4)"; ripple.style.opacity = "0"; }, 10);
    setTimeout(() => ripple.remove(), 600);
  });
});
