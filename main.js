/* ==========================================================================
   PERFORMANCE: ASYNC FONT LOADING (CSP Safe)
   ========================================================================== */
// Switches the Google Fonts link from 'print' (background) to 'all' (active)
// allowing the page to render text immediately without waiting for fonts.
const fontLink = document.getElementById('google-fonts');
if (fontLink) {
    fontLink.media = 'all';
}

/* ==========================================================================
   MOBILE MENU TOGGLE & ANIMATION
   ========================================================================== */
const toggleButton = document.getElementById('mobile-menu');
const navMenu = document.getElementById('nav-menu');

if (toggleButton && navMenu) {
    toggleButton.addEventListener('click', () => {
        // Toggle the menu visibility
        navMenu.classList.toggle('show-menu');
        // Toggle the 'X' animation on the button
        toggleButton.classList.toggle('active');
    });

    // Select ALL anchor tags inside the nav list (includes the button)
    const navLinks = document.querySelectorAll('.nav__list a');

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('show-menu');
            // Reset hamburger animation
            toggleButton.classList.remove('active');
        });
    });
}

/* ==========================================================================
   HEADER SCROLL EFFECT (OPTIMIZED - Fixes Forced Reflow)
   ========================================================================== */
const header = document.getElementById('header');
let ticking = false;

window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(() => {
            if (window.scrollY >= 50) {
                header.style.boxShadow = "0 4px 10px rgba(0, 0, 0, 0.1)";
            } else {
                header.style.boxShadow = "none";
            }
            ticking = false;
        });
        ticking = true;
    }
});

/* ==========================================================================
   SCROLL ANIMATIONS (INTERSECTION OBSERVER)
   ========================================================================== */
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15 
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show-el');
            observer.unobserve(entry.target); 
        }
    });
}, observerOptions);

const hiddenElements = document.querySelectorAll('.hidden-el');
hiddenElements.forEach((el) => observer.observe(el));


/* ==========================================================================
   FAQ ACCORDION FUNCTIONALITY
   ========================================================================== */
const faqItems = document.querySelectorAll('.faq__item');

faqItems.forEach(item => {
    item.addEventListener('click', () => {
        faqItems.forEach(otherItem => {
            if (otherItem !== item) {
                otherItem.classList.remove('active');
            }
        });
        item.classList.toggle('active');
    });
});
