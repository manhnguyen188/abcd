// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navbar scroll effect
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Fade in animations on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
        }
    });
}, observerOptions);

// Observe feature cards
document.querySelectorAll('.feature-card').forEach(card => {
    observer.observe(card);
});

// Counter animation for stats
const counters = document.querySelectorAll('.stat-number');
const speed = 200;

const runCounter = (counter) => {
    const target = +counter.innerText.replace(/\D/g, '');
    const suffix = counter.innerText.replace(/[0-9]/g, '');
    const increment = target / speed;

    const updateCount = () => {
        const count = +counter.innerText.replace(/\D/g, '');
        
        if (count < target) {
            counter.innerText = Math.ceil(count + increment) + suffix;
            setTimeout(updateCount, 10);
        } else {
            counter.innerText = target + suffix;
        }
    };
    
    updateCount();
};

// Trigger counters when stats section comes into view
const statsObserver = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
            entry.target.classList.add('counted');
            entry.target.querySelectorAll('.stat-number').forEach(counter => {
                runCounter(counter);
            });
        }
    });
}, { threshold: 0.5 });

const statsSection = document.querySelector('.stats');
if (statsSection) {
    statsObserver.observe(statsSection);
}

// Button click effects
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function() {
        console.log('Button clicked:', this.innerText);
    });
});

// Add smooth scroll behavior to all scrollable elements
document.addEventListener('DOMContentLoaded', () => {
    const allSections = document.querySelectorAll('section');
    
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
            }
        });
    }, { threshold: 0.1 });

    allSections.forEach(section => {
        section.style.opacity = '0.8';
        sectionObserver.observe(section);
    });
});

// Mobile menu toggle (if you add a hamburger menu later)
const toggleMobileMenu = () => {
    const navLinks = document.querySelector('.nav-links');
    navLinks.classList.toggle('active');
};

// Prevent body scroll when mobile menu is open
const navLinks = document.querySelector('.nav-links');
if (navLinks) {
    navLinks.addEventListener('click', (e) => {
        if (e.target.tagName === 'A') {
            document.body.style.overflow = 'auto';
        }
    });
}

// Initialize
console.log('Landing page loaded successfully!');
