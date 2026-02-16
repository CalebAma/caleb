document.addEventListener('DOMContentLoaded', () => {
    /* Mobile Menu Logic */
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const closeMenuBtn = document.getElementById('close-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = mobileMenu.querySelectorAll('a');

    function toggleMenu() {
        mobileMenu.classList.toggle('translate-x-full');
        mobileMenu.classList.toggle('translate-x-0');
        document.body.classList.toggle('overflow-hidden'); // Prevent scrolling when menu is open
    }

    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', toggleMenu);
    }

    if (closeMenuBtn) {
        closeMenuBtn.addEventListener('click', toggleMenu);
    }

    // Close menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (mobileMenu.classList.contains('translate-x-0')) {
                toggleMenu();
            }
        });
    });

    /* Active Link Highlighting */
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    const desktopLinks = document.querySelectorAll('nav a');

    desktopLinks.forEach(link => {
        // Simple check if href matches current filename
        if (link.getAttribute('href') === currentPath) {
            link.classList.remove('text-slate-400');
            link.classList.add('text-primary');
        }
    });

    /* Scroll Animations (Optional enhancement using Intersection Observer) */
    // Tailwind's 'animate-fade-in-up' class handles initial load animations.
    // For scroll-triggered animations, we can add classes when elements come into view.

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fade-in-up');
                entry.target.classList.remove('opacity-0'); // Ensure element becomes visible
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Select elements to animate on scroll (add 'opacity-0' to them in HTML to start hidden)
    // Example usage: <div class="opacity-0 scroll-animate">...</div>
    document.querySelectorAll('.scroll-animate').forEach(el => {
        observer.observe(el);
    });
});
