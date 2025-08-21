// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute('href')).scrollIntoView({
      behavior: 'smooth'
    });
  });
});

// Animate skills on scroll
const skillCards = document.querySelectorAll('.skill-card');

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, index) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('show');
      }, index * 100); // Staggered animation
    }
  });
}, { threshold: 0.1 });

skillCards.forEach(card => observer.observe(card));

/* === Enhanced Hover Highlight Effect === */
// Apply to all skill cards and logos
const hoverTargets = document.querySelectorAll(
  '.skill-card .p-4, .hover-lift, .btn, form, .navbar-brand, .nav-link, .fab'
);

hoverTargets.forEach(target => {
  target.addEventListener('mouseenter', () => {
    // Highlight background & shadow
    target.style.backgroundColor = '#EEF2FF';
    target.style.boxShadow = '0 12px 24px rgba(79, 70, 229, 0.35)';
    target.style.transition = 'all 0.3s ease';

    // Zoom effect for logos and icons
    if (target.classList.contains('fab') || target.classList.contains('navbar-brand')) {
      target.style.transform = 'scale(1.2)';
      target.style.margin = '0 12px'; // add spacing between logos/icons
    } else {
      target.style.transform = 'scale(1.05)';
    }
  });

  target.addEventListener('mouseleave', () => {
    target.style.backgroundColor = '';
    target.style.boxShadow = '';
    target.style.transform = 'scale(1)';
    target.style.margin = '';
  });
});
