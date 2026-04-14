// ===================== NAVBAR SCROLL EFFECT =====================
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});


// ===================== HAMBURGER MENU TOGGLE =====================
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navLinks.classList.toggle('open');
  // Prevent background scroll when menu is open
  document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
});

// Close menu when a link is clicked
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navLinks.classList.remove('open');
    document.body.style.overflow = '';
  });
});


// ===================== SMOOTH SCROLLING =====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const navHeight = navbar.offsetHeight;
      const targetTop = target.getBoundingClientRect().top + window.scrollY - navHeight;
      window.scrollTo({ top: targetTop, behavior: 'smooth' });
    }
  });
});


// ===================== ACTIVE NAV LINK ON SCROLL =====================
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');

function setActiveLink() {
  const scrollPos = window.scrollY + navbar.offsetHeight + 60;

  sections.forEach(section => {
    const top = section.offsetTop;
    const bottom = top + section.offsetHeight;
    const id = section.getAttribute('id');

    if (scrollPos >= top && scrollPos < bottom) {
      navAnchors.forEach(a => a.style.color = '');
      const activeLink = document.querySelector(`.nav-links a[href="#${id}"]`);
      if (activeLink) activeLink.style.color = '#e63535';
    }
  });
}

window.addEventListener('scroll', setActiveLink);


// ===================== SCROLL REVEAL ANIMATION =====================
function revealOnScroll() {
  const cards = document.querySelectorAll(
    '.feature-card, .plan-card, .workout-card, .info-item'
  );

  cards.forEach(card => {
    const cardTop = card.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;

    if (cardTop < windowHeight - 80) {
      card.style.opacity = '1';
      card.style.transform = card.classList.contains('plan-popular')
        ? 'scale(1.04) translateY(0)'
        : 'translateY(0)';
    }
  });
}

// Set initial hidden state for animated cards
function initCards() {
  const cards = document.querySelectorAll(
    '.feature-card, .plan-card, .workout-card, .info-item'
  );
  cards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease, border-color 0.3s ease, box-shadow 0.3s ease';
  });

  // Fix popular card initial transform
  const popularCard = document.querySelector('.plan-popular');
  if (popularCard) {
    popularCard.style.transform = 'scale(1.04) translateY(30px)';
  }
}

initCards();
window.addEventListener('scroll', revealOnScroll);
revealOnScroll(); // run once on page load


// ===================== HERO STATS COUNTER ANIMATION =====================
const statNums = document.querySelectorAll('.stat-num');
let statsAnimated = false;

function animateStats() {
  if (statsAnimated) return;

  const heroStats = document.querySelector('.hero-stats');
  if (!heroStats) return;

  const rect = heroStats.getBoundingClientRect();
  if (rect.top < window.innerHeight) {
    statsAnimated = true;

    statNums.forEach(el => {
      const rawText = el.textContent.trim();
      const numMatch = rawText.match(/[\d,]+/);
      if (!numMatch) return;

      const target = parseInt(numMatch[0].replace(',', ''));
      const suffix = rawText.replace(numMatch[0], '');
      let current = 0;
      const duration = 1600;
      const stepTime = 20;
      const steps = duration / stepTime;
      const increment = target / steps;

      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          current = target;
          clearInterval(timer);
        }
        el.textContent = Math.floor(current).toLocaleString() + suffix;
      }, stepTime);
    });
  }
}

window.addEventListener('scroll', animateStats);
animateStats(); // run once on load


// ===================== CONTACT FORM SUBMISSION =====================
const contactForm = document.getElementById('contact-form');
const formSuccess = document.getElementById('form-success');

contactForm.addEventListener('submit', function (e) {
  e.preventDefault();

  const btn = this.querySelector('button[type="submit"]');
  btn.textContent = 'Sending...';
  btn.disabled = true;

  // Simulate form submission delay
  setTimeout(() => {
    formSuccess.classList.add('show');
    contactForm.reset();
    btn.textContent = 'Send Message ❯';
    btn.disabled = false;

    // Hide success message after 5 seconds
    setTimeout(() => formSuccess.classList.remove('show'), 5000);
  }, 1200);
});
