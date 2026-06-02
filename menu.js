/* ============================================================
   MENU.JS — Filter & Interactions for Menu Page
   Kopiway
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {

    // =========================================================
    // Shared: Navbar hamburger
    // =========================================================
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
            document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
        });
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }

    // =========================================================
    // Back to top
    // =========================================================
    const backToTop = document.getElementById('back-to-top');
    if (backToTop) {
        window.addEventListener('scroll', () => {
            backToTop.classList.toggle('visible', window.scrollY > 400);
        });
        backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    }

    // =========================================================
    // Scroll animations
    // =========================================================
    const animatables = document.querySelectorAll('.animate-on-scroll');
    const obs = new IntersectionObserver((entries) => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                e.target.classList.add('animated');
                obs.unobserve(e.target);
            }
        });
    }, { threshold: 0.1 });
    animatables.forEach(el => obs.observe(el));

    // =========================================================
    // Marquee duplication
    // =========================================================
    const marqueeContent = document.querySelector('.marquee-content');
    if (marqueeContent) {
        marqueeContent.parentNode.appendChild(marqueeContent.cloneNode(true));
    }

    // =========================================================
    // FILTER SYSTEM
    // =========================================================
    const filterBtns = document.querySelectorAll('.filter-btn');
    const menuCards = document.querySelectorAll('.mcard');
    const noResults = document.getElementById('no-results');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', function () {
            // Update active button
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');

            const filter = this.dataset.filter;
            let visibleCount = 0;

            menuCards.forEach(card => {
                const cats = card.dataset.cat || '';

                if (filter === 'all' || cats.includes(filter)) {
                    card.classList.remove('hidden');
                    card.style.animation = 'none';
                    // Trigger reflow
                    card.offsetHeight;
                    card.style.animation = 'cardReveal 0.4s ease forwards';
                    visibleCount++;
                } else {
                    card.classList.add('hidden');
                }
            });

            // Handle featured card grid span when hidden
            const featCard = document.querySelector('.mcard-featured');
            if (featCard && !featCard.classList.contains('hidden')) {
                // Only span 2 cols on wider screens
                if (window.innerWidth > 768) {
                    const grid = document.querySelector('.menu-full-grid');
                    const cols = window.innerWidth > 1024 ? 3 : 2;
                    featCard.style.gridColumn = cols >= 2 ? 'span 2' : 'span 1';
                }
            }

            // Show/hide no results
            if (noResults) {
                noResults.style.display = visibleCount === 0 ? 'block' : 'none';
            }
        });
    });

    // =========================================================
    // Card hover: image zoom reset on leave
    // =========================================================
    menuCards.forEach(card => {
        card.addEventListener('mouseleave', () => {
            const img = card.querySelector('.mcard-img');
            if (img) img.style.transform = '';
        });
    });

    // =========================================================
    // Inject card reveal animation
    // =========================================================
    const style = document.createElement('style');
    style.textContent = `
        @keyframes cardReveal {
            from { opacity: 0; transform: translateY(16px); }
            to   { opacity: 1; transform: translateY(0); }
        }
        .mcard:not(.hidden) {
            animation: cardReveal 0.5s ease forwards;
        }
        /* Stagger delays for initial load */
        .mcard:nth-child(1) { animation-delay: 0.05s; }
        .mcard:nth-child(2) { animation-delay: 0.10s; }
        .mcard:nth-child(3) { animation-delay: 0.15s; }
        .mcard:nth-child(4) { animation-delay: 0.20s; }
        .mcard:nth-child(5) { animation-delay: 0.25s; }
        .mcard:nth-child(6) { animation-delay: 0.30s; }
        .mcard:nth-child(7) { animation-delay: 0.35s; }
    `;
    document.head.appendChild(style);

    // =========================================================
    // Scroll indicator — hide on scroll
    // =========================================================
    const heroScroll = document.querySelector('.menu-hero-scroll');
    if (heroScroll) {
        window.addEventListener('scroll', () => {
            heroScroll.style.opacity = window.scrollY > 80 ? '0' : '1';
        }, { passive: true });
    }

    console.log('☕ Kopiway Menu Page — Go the way, make your day.');
});
