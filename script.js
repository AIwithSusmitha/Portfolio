// Navbar scroll effect
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile menu toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const navItems = document.querySelectorAll('.nav-links li a');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    // Prevent scrolling when mobile menu is open
    document.body.style.overflow = hamburger.classList.contains('active') ? 'hidden' : 'visible';
});

navItems.forEach(item => {
    item.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
        document.body.style.overflow = 'visible';
    });
});

// Advanced Intersection Observer for staggered animations
// Select elements that need to animate individually inside sections
const staggeredElements = document.querySelectorAll(
    '.project-card, .skill-list li, .timeline-item, .card, .contact-link, .social-links a'
);

// Add initial hidden class
staggeredElements.forEach(el => {
    el.classList.add('element-hidden');
});

// Configure Observer
const appearOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
};

const appearOnScroll = new IntersectionObserver(function (entries, observer) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Check if it's a section wrapper
            if (entry.target.classList.contains('fade-in')) {
                entry.target.classList.add('appear');

                // Find hidden sub-elements and animate them with a stagger
                const subElements = entry.target.querySelectorAll('.element-hidden');
                subElements.forEach((el, index) => {
                    setTimeout(() => {
                        el.classList.add('appear');
                    }, 100 * index); // 100ms stagger between items
                });

                observer.unobserve(entry.target);
            }
        }
    });
}, appearOptions);

// Observe main sections
const fadeElements = document.querySelectorAll('.fade-in');
fadeElements.forEach(element => {
    appearOnScroll.observe(element);
});

// Optional: Add a subtle parallax effect on mouse move for the hero section
const homeSection = document.querySelector('.home');
const homeContainer = document.querySelector('.home .container');

if (homeSection && window.innerWidth > 768) {
    homeSection.addEventListener('mousemove', (e) => {
        const x = (e.clientX / window.innerWidth - 0.5) * 20;
        const y = (e.clientY / window.innerHeight - 0.5) * 20;

        homeContainer.style.transform = `translate(${-x}px, ${-y}px)`;
    });

    homeSection.addEventListener('mouseleave', () => {
        homeContainer.style.transform = `translate(0px, 0px)`;
        homeContainer.style.transition = 'transform 0.5s ease-out';
    });

    homeSection.addEventListener('mouseenter', () => {
        homeContainer.style.transition = 'none';
    });
}
