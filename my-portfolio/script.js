/* ========================================
JAVASCRIPT
========================================
*/

/* ------------------
 1. MOBILE NAV TOGGLE
------------------ */
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

// Open/Close menu
navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    // Change menu icon
    if (navMenu.classList.contains('active')) {
        navToggle.innerHTML = '<i class="bx bx-x"></i>';
    } else {
        navToggle.innerHTML = '<i class="bx bx-menu"></i>';
    }
});

// Close menu when a link is clicked
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        navToggle.innerHTML = '<i class="bx bx-menu"></i>';
    });
});

/* ------------------
 2. ABOUT TABS
------------------ */
const tabLinks = document.querySelectorAll('.tab-links');
const tabContents = document.querySelectorAll('.tab-contents');

tabLinks.forEach(tabLink => {
    tabLink.addEventListener('click', () => {
        const tabName = tabLink.dataset.tab;
        
        // Remove active class from all links and contents
        tabLinks.forEach(link => link.classList.remove('active-link'));
        tabContents.forEach(content => content.classList.remove('active-tab'));
        
        // Add active class to clicked link and corresponding content
        tabLink.classList.add('active-link');
        document.getElementById(tabName).classList.add('active-tab');
    });
});

/* ------------------
 3. TYPING ANIMATION (Typed.js)
------------------ */
// We check if Typed exists before trying to use it
if (typeof Typed === 'function') {
    const typed = new Typed('.auto-type', {
        strings: ['Computer Science Student', 'Web Developer', 'Problem Solver', 'Hackathon Enthusiast'],
        typeSpeed: 50,
        backSpeed: 50,
        loop: true,
        backDelay: 1500,
    });
} else {
    console.error('Typed.js library not loaded.');
}


/* ------------------
 4. SCROLL REVEAL ANIMATION (Intersection Observer)
------------------ */
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target); // Stop observing once animated
        }
    });
}, {
    threshold: 0.1 // Trigger when 10% of the element is visible
});

revealElements.forEach(el => {
    revealObserver.observe(el);
});

/* ------------------
 5. ACTIVE NAV LINK ON SCROLL (Intersection Observer)
------------------ */
const sections = document.querySelectorAll('section[id]');

const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const id = entry.target.id;
            // Remove active from all
            navLinks.forEach(link => {
                link.classList.remove('active');
            });
            // Add active to the matching link
            const activeLink = document.querySelector(`.nav-link[href="#${id}"]`);
            if (activeLink) {
                activeLink.classList.add('active');
            }
        }
    });
}, {
    rootMargin: '-30% 0px -70% 0px' // Triggers when section is in the middle 40% of viewport
});

sections.forEach(sec => {
    navObserver.observe(sec);
});
