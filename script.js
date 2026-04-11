// AOS Initialization
AOS.init({
    duration: 800,
    once: true,
    offset: 100
});

// Custom Cursor Logic
const cursorDot = document.querySelector("[data-cursor-dot]");
const cursorOutline = document.querySelector("[data-cursor-outline]");

if (cursorDot && cursorOutline) {
    window.addEventListener("mousemove", (e) => {
        const posX = e.clientX;
        const posY = e.clientY;
        cursorDot.style.transform = `translate(${posX - 4}px, ${posY - 4}px)`;
        cursorOutline.style.transform = `translate(${posX - 20}px, ${posY - 20}px)`;
    });

    // Hover effect on interactive elements
    const interactiveElements = document.querySelectorAll('a, button, .btn-primary, .btn-outline, .skill-category');
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursorOutline.style.transform = `scale(1.5)`;
            cursorOutline.style.borderColor = '#00d9ff';
        });
        el.addEventListener('mouseleave', () => {
            cursorOutline.style.transform = `scale(1)`;
            cursorOutline.style.borderColor = 'rgba(0, 217, 255, 0.5)';
        });
    });
}

// Typing Animation (Dynamic Roles)
const typedTextElement = document.querySelector('.typed-text');
const roles = ["Solutions", "AI Models", "Data Pipelines", "Dashboards", "Leadership"];
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
    const currentRole = roles[roleIndex];
    if (isDeleting) {
        typedTextElement.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typedTextElement.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
    }

    if (!isDeleting && charIndex === currentRole.length) {
        isDeleting = true;
        setTimeout(typeEffect, 1800);
        return;
    }
    if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        setTimeout(typeEffect, 300);
        return;
    }
    const speed = isDeleting ? 60 : 120;
    setTimeout(typeEffect, speed);
}

if (typedTextElement) {
    setTimeout(typeEffect, 500);
}

// Mobile Navigation Hamburger Menu
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const navLinksItems = document.querySelectorAll('.nav-link');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        hamburger.classList.toggle('active');
        // Animate hamburger bars
        const bars = document.querySelectorAll('.bar');
        if (navLinks.classList.contains('active')) {
            bars[0].style.transform = 'rotate(45deg) translate(5px, 6px)';
            bars[1].style.opacity = '0';
            bars[2].style.transform = 'rotate(-45deg) translate(5px, -6px)';
        } else {
            bars[0].style.transform = 'rotate(0)';
            bars[1].style.opacity = '1';
            bars[2].style.transform = 'rotate(0)';
        }
    });
}

// Close mobile menu on link click
navLinksItems.forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        const bars = document.querySelectorAll('.bar');
        bars[0].style.transform = 'rotate(0)';
        bars[1].style.opacity = '1';
        bars[2].style.transform = 'rotate(0)';
        hamburger.classList.remove('active');
    });
});

// Active link highlighting on scroll
const sections = document.querySelectorAll('section');
const navLi = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 200;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop && pageYOffset < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });
    navLi.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Smooth Scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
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

// Contact Form Handling (Simulated)
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;

        if (name && email && message) {
            formStatus.textContent = 'Sending message...';
            formStatus.style.color = '#00d9ff';
            // Simulate API call
            setTimeout(() => {
                formStatus.innerHTML = `Thank you ${name}! Your message has been received. I'll reach out soon.`;
                formStatus.style.color = '#4ade80';
                contactForm.reset();
                setTimeout(() => {
                    formStatus.textContent = '';
                }, 4000);
            }, 1200);
        } else {
            formStatus.textContent = 'Please fill in all fields.';
            formStatus.style.color = '#ff6b6b';
            setTimeout(() => {
                formStatus.textContent = '';
            }, 3000);
        }
    });
}

// Navbar background change on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(10, 10, 10, 0.98)';
        navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.3)';
    } else {
        navbar.style.background = 'rgba(10, 10, 10, 0.95)';
        navbar.style.boxShadow = 'none';
    }
});