/* ===========================
   PWN-AI — main.js
   =========================== */

/* ---- Navbar scroll effect ---- */
const navbar = document.querySelector('.navbar');
if (navbar) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      navbar.style.background = 'rgba(10, 10, 15, 0.95)';
      navbar.style.boxShadow = '0 4px 32px rgba(0,0,0,0.4)';
    } else {
      navbar.style.background = 'rgba(10, 10, 15, 0.8)';
      navbar.style.boxShadow = 'none';
    }
  });
}

/* ---- Mobile hamburger menu ---- */
const hamburger = document.getElementById('hamburger');
const navLinks  = document.querySelector('.nav-links');
const navCta    = document.querySelector('.nav-cta');

if (hamburger) {
  hamburger.addEventListener('click', () => {
    const open = hamburger.classList.toggle('open');

    // Animate spans into X
    const spans = hamburger.querySelectorAll('span');
    if (open) {
      spans[0].style.transform = 'translateY(7px) rotate(45deg)';
      spans[1].style.opacity   = '0';
      spans[2].style.transform = 'translateY(-7px) rotate(-45deg)';
    } else {
      spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    }

    // Toggle mobile nav
    if (navLinks) {
      if (open) {
        navLinks.style.display     = 'flex';
        navLinks.style.flexDirection = 'column';
        navLinks.style.position    = 'fixed';
        navLinks.style.top         = '70px';
        navLinks.style.left        = '0';
        navLinks.style.right       = '0';
        navLinks.style.background  = 'rgba(10,10,15,0.98)';
        navLinks.style.padding     = '24px 32px';
        navLinks.style.gap         = '20px';
        navLinks.style.borderBottom = '1px solid rgba(124,58,237,0.2)';
        navLinks.style.backdropFilter = 'blur(16px)';
        navLinks.style.zIndex      = '999';
        if (navCta) { navCta.style.display = 'inline-flex'; navCta.style.marginTop = '8px'; }
      } else {
        navLinks.removeAttribute('style');
        if (navCta) navCta.removeAttribute('style');
      }
    }
  });
}

/* ---- Scroll-reveal animation ---- */
const revealEls = document.querySelectorAll(
  '.feature-card, .pricing-card, .team-card, .value-card, .timeline-item'
);

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity   = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

revealEls.forEach((el, i) => {
  el.style.opacity   = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = `opacity 0.5s ease ${i * 0.06}s, transform 0.5s ease ${i * 0.06}s`;
  observer.observe(el);
});

/* ---- Contact form mock submit ---- */
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Basic validation
    const required = contactForm.querySelectorAll('[required]');
    let valid = true;
    required.forEach(field => {
      field.style.borderColor = '';
      if (!field.value.trim()) {
        field.style.borderColor = '#f87171';
        valid = false;
      }
    });

    if (!valid) return;

    // Simulate async submit
    const submitBtn = contactForm.querySelector('[type="submit"]');
    submitBtn.textContent = 'Sending…';
    submitBtn.disabled = true;

    setTimeout(() => {
      contactForm.style.display = 'none';
      const success = document.getElementById('formSuccess');
      if (success) success.style.display = 'block';
    }, 1200);
  });
}

/* ---- Pricing billing toggle ---- */
const billingToggle = document.getElementById('billingToggle');
const toggleKnob    = document.getElementById('toggleKnob');
const pricingPrices = document.querySelectorAll('.pricing-price');

const monthlyPrices = [null, '$49', null];   // Starter=free, Pro=$49, Enterprise=custom
const annualPrices  = [null, '$39', null];

let isAnnual = false;

if (billingToggle) {
  billingToggle.addEventListener('click', () => {
    isAnnual = !isAnnual;
    toggleKnob.style.left = isAnnual ? '25px' : '3px';

    pricingPrices.forEach((el, i) => {
      if (i === 1) { // Pro only
        const price = isAnnual ? '39' : '49';
        el.innerHTML = `<sup>$</sup>${price}<span class="period">/mo</span>`;
      }
    });
  });
}

/* ---- Smooth active link highlight ---- */
const currentPath = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a').forEach(link => {
  const href = link.getAttribute('href');
  if (href === currentPath) link.classList.add('active');
  else link.classList.remove('active');
});
