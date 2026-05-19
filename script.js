// ── Navbar shadow on scroll ──
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
}, { passive: true });

// ── Hamburger menu ──
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    hamburger.innerHTML = open
        ? '<i class="fas fa-times"></i>'
        : '<i class="fas fa-bars"></i>';
});

navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        hamburger.innerHTML = '<i class="fas fa-bars"></i>';
    });
});

// ── Scroll animations (Intersection Observer) ──
const animatedEls = document.querySelectorAll('[data-animate]');

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;

        const el    = entry.target;
        const delay = parseInt(el.dataset.delay || 0, 10);

        setTimeout(() => el.classList.add('is-visible'), delay);
        observer.unobserve(el);
    });
}, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
});

animatedEls.forEach(el => observer.observe(el));

// ── Stagger siblings inside grids ──
// If a parent grid contains multiple [data-animate] children without explicit delays,
// auto-assign a stagger based on DOM index.
document.querySelectorAll('.services-grid, .portfolio-grid, .projects-live-grid').forEach(grid => {
    grid.querySelectorAll('[data-animate]').forEach((card, i) => {
        if (!card.dataset.delay) card.dataset.delay = i * 100;
    });
});

// ── Smooth scroll ──
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// ── Bubble tooltip on hover ──
document.querySelectorAll('.bubble').forEach(b => {
    b.addEventListener('mouseenter', () => {
        b.style.animationPlayState = 'paused';
        b.parentElement.style.animationPlayState = 'paused';
    });
    b.addEventListener('mouseleave', () => {
        b.style.animationPlayState = 'running';
        b.parentElement.style.animationPlayState = 'running';
    });
});
