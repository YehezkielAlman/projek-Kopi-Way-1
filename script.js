/* ============================================================
   KOPI WAY — JavaScript Interactions & Animations
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {

    // =========================================================
    // 1. NAVBAR — Scroll effect & hamburger
    // =========================================================
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 60) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!navMenu.contains(e.target) && !hamburger.contains(e.target)) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        }
    });

    // =========================================================
    // 2. SMOOTH SCROLL for anchor links
    // =========================================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offset = 80; // navbar height
                const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
                window.scrollTo({ top, behavior: 'smooth' });
            }
        });
    });

    // =========================================================
    // 3. SCROLL ANIMATIONS (Intersection Observer)
    // =========================================================
    const animatables = document.querySelectorAll([
        '.menu-card',
        '.location-card',
        '.testimonial-card',
        '.feature-card',
        '.value-item',
        '.section-header',
        '.about-image-col',
        '.about-content-col',
        '.instagram-content',
        '.price-badge-container',
        '.menu-cta',
    ].join(', '));

    animatables.forEach((el, i) => {
        el.classList.add('animate-on-scroll');
        // Stagger delay for grid items
        const parentGrid = el.closest('.menu-grid, .locations-grid, .testimonials-grid, .features-grid, .about-values');
        if (parentGrid) {
            const siblings = [...parentGrid.children];
            const idx = siblings.indexOf(el);
            el.style.transitionDelay = `${idx * 80}ms`;
        }
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px',
    });

    animatables.forEach(el => observer.observe(el));

    // =========================================================
    // 4. BACK TO TOP
    // =========================================================
    const backToTop = document.getElementById('back-to-top');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 400) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // =========================================================
    // 5. ACTIVE NAV LINK based on scroll position
    // =========================================================
    const sections = document.querySelectorAll('section[id]');

    const updateActiveNav = () => {
        const scrollY = window.scrollY + 120;
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
            if (navLink) {
                if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                    navLinks.forEach(l => l.classList.remove('active-nav'));
                    navLink.classList.add('active-nav');
                }
            }
        });
    };

    window.addEventListener('scroll', updateActiveNav, { passive: true });

    // =========================================================
    // 6. MENU CARD — Hover ripple effect
    // =========================================================
    document.querySelectorAll('.menu-card').forEach(card => {
        card.addEventListener('mouseenter', function (e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const ripple = document.createElement('div');
            ripple.style.cssText = `
                position: absolute;
                left: ${x}px;
                top: ${y}px;
                width: 0;
                height: 0;
                background: radial-gradient(circle, rgba(200, 129, 58, 0.08) 0%, transparent 70%);
                border-radius: 50%;
                transform: translate(-50%, -50%);
                transition: width 0.5s ease, height 0.5s ease;
                pointer-events: none;
                z-index: 0;
            `;
            this.appendChild(ripple);
            setTimeout(() => {
                ripple.style.width = '300px';
                ripple.style.height = '300px';
            }, 10);
            setTimeout(() => ripple.remove(), 600);
        });
    });

    // =========================================================
    // 7. PARALLAX — Hero scroll effect
    // =========================================================
    const heroImg = document.getElementById('hero-bg-img');
    if (heroImg) {
        window.addEventListener('scroll', () => {
            const scrolled = window.scrollY;
            if (scrolled < window.innerHeight) {
                heroImg.style.transform = `scale(1.05) translateY(${scrolled * 0.3}px)`;
            }
        }, { passive: true });
    }

    // =========================================================
    // 8. COUNTER ANIMATION for hero stats
    // =========================================================
    const heroStats = document.getElementById('hero-stats');
    const counters = [
        { element: heroStats?.querySelector('.stat-item:nth-child(1) .stat-number'), target: 5000, suffix: 'K+', divider: 1000 },
        { element: heroStats?.querySelector('.stat-item:nth-child(3) .stat-number'), target: 3, suffix: '', divider: 1 },
        { element: heroStats?.querySelector('.stat-item:nth-child(5) .stat-number'), target: 6, suffix: '', divider: 1 },
    ];

    const animateCounter = (el, target, suffix, divider) => {
        if (!el) return;
        let current = 0;
        const duration = 1500;
        const step = target / (duration / 16);
        const interval = setInterval(() => {
            current += step;
            if (current >= target) {
                current = target;
                clearInterval(interval);
            }
            const displayVal = divider > 1 ? Math.floor(current / divider) + suffix : Math.floor(current) + suffix;
            el.textContent = displayVal;
        }, 16);
    };

    // Trigger counters when hero is visible (it's already on page load)
    setTimeout(() => {
        counters.forEach(c => animateCounter(c.element, c.target, c.suffix, c.divider));
    }, 1200);

    // =========================================================
    // 9. MARQUEE — Duplicate content for seamless loop
    // =========================================================
    const marqueeContent = document.querySelector('.marquee-content');
    if (marqueeContent) {
        const clone = marqueeContent.cloneNode(true);
        marqueeContent.parentNode.appendChild(clone);
    }

    // =========================================================
    // 10. LOCATION CARDS — Open Google Maps
    // =========================================================
    document.querySelectorAll('.location-btn').forEach(btn => {
        btn.addEventListener('mouseenter', function () {
            this.textContent = this.textContent.includes('→') ? this.textContent : this.textContent + ' →';
        });
    });

    // =========================================================
    // 11. SCROLL INDICATOR — hide on scroll
    // =========================================================
    const scrollIndicator = document.getElementById('scroll-indicator');
    if (scrollIndicator) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 100) {
                scrollIndicator.style.opacity = '0';
            } else {
                scrollIndicator.style.opacity = '1';
            }
        }, { passive: true });
    }

    // =========================================================
    // 12. LAZY LOADING for images
    // =========================================================
    const images = document.querySelectorAll('img[src]');
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.style.opacity = '0';
                img.style.transition = 'opacity 0.5s ease';
                img.onload = () => { img.style.opacity = '1'; };
                if (img.complete) img.style.opacity = '1';
                imageObserver.unobserve(img);
            }
        });
    });
    images.forEach(img => imageObserver.observe(img));

    // =========================================================
    // 13. CURSOR — Custom cursor dot for desktop
    // =========================================================
    if (window.matchMedia('(pointer: fine)').matches) {
        const cursor = document.createElement('div');
        cursor.style.cssText = `
            position: fixed;
            width: 10px;
            height: 10px;
            background: rgba(139, 69, 19, 0.6);
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            transform: translate(-50%, -50%);
            transition: transform 0.1s ease, width 0.2s ease, height 0.2s ease, background 0.2s ease;
            mix-blend-mode: multiply;
        `;
        document.body.appendChild(cursor);

        document.addEventListener('mousemove', (e) => {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
        });

        // Expand on hoverable elements
        const hoverables = document.querySelectorAll('a, button, .menu-card, .location-card, .testimonial-card');
        hoverables.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursor.style.width = '24px';
                cursor.style.height = '24px';
                cursor.style.background = 'rgba(139, 69, 19, 0.2)';
            });
            el.addEventListener('mouseleave', () => {
                cursor.style.width = '10px';
                cursor.style.height = '10px';
                cursor.style.background = 'rgba(139, 69, 19, 0.6)';
            });
        });
    }

    // =========================================================
    // 14. Add active nav CSS
    // =========================================================
    const style = document.createElement('style');
    style.textContent = `
        .nav-link.active-nav {
            color: var(--brown-warm) !important;
            background: rgba(139, 69, 19, 0.1) !important;
        }
        .navbar:not(.scrolled) .nav-link.active-nav {
            color: white !important;
            background: rgba(255,255,255,0.15) !important;
        }
    `;
    document.head.appendChild(style);

    console.log('☕ Kopi Way — Selamat Datang! Go the way, make your day.');
});
