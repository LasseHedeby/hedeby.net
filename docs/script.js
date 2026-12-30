// ==========================================================================
// Lasse Hamer Hedeby - Portfolio Interactive Script
// Handles Theme Selector, Navigation, Filtering, Scroll Effects & Print CV
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
    const THEME_STORAGE_KEY = 'hedeby-theme';
    const root = document.documentElement;

    // 1. Light / Dark Mode Selector
    const themeToggle = document.getElementById('theme-toggle');
    const themeToggleLabel = document.getElementById('theme-toggle-label');
    const themeColorMeta = document.getElementById('theme-color-meta');

    const applyTheme = (theme, persist = false) => {
        const normalized = theme === 'light' ? 'light' : 'dark';
        root.setAttribute('data-theme', normalized);

        if (themeColorMeta) {
            themeColorMeta.setAttribute('content', normalized === 'light' ? '#f8fafc' : '#0b1320');
        }

        if (themeToggle) {
            const isLight = normalized === 'light';
            themeToggle.setAttribute('aria-pressed', String(isLight));
            themeToggle.setAttribute(
                'aria-label',
                isLight ? 'Switch to dark mode' : 'Switch to light mode'
            );
            themeToggle.setAttribute(
                'title',
                isLight ? 'Switch to dark mode' : 'Switch to light mode'
            );
        }

        if (themeToggleLabel) {
            themeToggleLabel.textContent = normalized === 'light' ? 'Light' : 'Dark';
        }

        if (persist) {
            try {
                localStorage.setItem(THEME_STORAGE_KEY, normalized);
            } catch (e) {
                // Ignore storage restrictions (e.g. private browsing)
            }
        }
    };

    // Sync button state with initial theme set in <head>
    applyTheme(root.getAttribute('data-theme') || 'dark', false);

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const current = root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
            applyTheme(current === 'light' ? 'dark' : 'light', true);
        });
    }

    // Respond to OS theme changes only if user hasn't explicitly chosen a theme
    if (window.matchMedia) {
        const colorSchemeQuery = window.matchMedia('(prefers-color-scheme: light)');
        colorSchemeQuery.addEventListener('change', (event) => {
            try {
                if (!localStorage.getItem(THEME_STORAGE_KEY)) {
                    applyTheme(event.matches ? 'light' : 'dark', false);
                }
            } catch (e) {
                applyTheme(event.matches ? 'light' : 'dark', false);
            }
        });
    }

    // 2. Mobile Navigation Menu Toggle
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');

    const closeMobileMenu = () => {
        if (!navMenu || !mobileToggle) return;
        navMenu.classList.remove('open');
        mobileToggle.setAttribute('aria-expanded', 'false');
        const icon = mobileToggle.querySelector('i');
        if (icon) icon.className = 'fa-solid fa-bars';
    };

    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            const isOpen = navMenu.classList.toggle('open');
            mobileToggle.setAttribute('aria-expanded', String(isOpen));
            const icon = mobileToggle.querySelector('i');
            if (icon) {
                icon.className = isOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
            }
        });

        // Close mobile menu on link click
        navMenu.querySelectorAll('.nav-link, .nav-btn').forEach(link => {
            link.addEventListener('click', closeMobileMenu);
        });

        // Close mobile menu on Escape key
        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape' && navMenu.classList.contains('open')) {
                closeMobileMenu();
            }
        });
    }

    // 3. Navbar Background Scroll Effect, Active Section Indicator & Back-to-Top
    const navbar = document.getElementById('navbar');
    const backToTop = document.getElementById('back-to-top');
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link[href^="#"]');

    const handleScroll = () => {
        const scrollY = window.scrollY;

        if (navbar) {
            navbar.classList.toggle('scrolled', scrollY > 50);
        }

        if (backToTop) {
            backToTop.classList.toggle('visible', scrollY > 500);
        }

        const currentScroll = scrollY + 200;
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (currentScroll >= sectionTop && currentScroll < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.toggle('active', link.getAttribute('href') === `#${sectionId}`);
                });
            }
        });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    if (backToTop) {
        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // 4. Deliverables Category Filter
    const filterBtns = document.querySelectorAll('.filter-btn');
    const deliverableCards = document.querySelectorAll('.deliverable-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => {
                b.classList.remove('active');
                b.setAttribute('aria-pressed', 'false');
            });
            btn.classList.add('active');
            btn.setAttribute('aria-pressed', 'true');

            const filterValue = btn.getAttribute('data-filter');

            deliverableCards.forEach(card => {
                const categories = card.getAttribute('data-category') || '';
                const matches = filterValue === 'all' || categories.split(' ').includes(filterValue);
                card.style.display = matches ? 'flex' : 'none';
                card.style.opacity = matches ? '1' : '0';
            });
        });
    });

    // 5. Subtle Scroll Reveal (respects prefers-reduced-motion)
    const prefersReducedMotion =
        window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!prefersReducedMotion && 'IntersectionObserver' in window) {
        const revealTargets = document.querySelectorAll(
            '.status-card, .workflow-step, .competency-card, .deliverable-card, .oss-featured-card, .oss-card, .library-card, .library-upcoming-card, .cv-callout-card, .timeline-item, .cert-card'
        );

        const revealVisible = () => {
            const viewportBottom = window.innerHeight + 120;
            revealTargets.forEach(el => {
                if (el.getBoundingClientRect().top <= viewportBottom) {
                    el.classList.add('is-visible');
                }
            });
        };

        const observer = new IntersectionObserver(
            (entries, obs) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        obs.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.01, rootMargin: '80px 0px 120px 0px' }
        );

        revealTargets.forEach(el => {
            el.classList.add('reveal');
            observer.observe(el);
        });

        revealVisible();
        window.addEventListener('hashchange', () => setTimeout(revealVisible, 50));
    }

    // 6. Print / Save CV as PDF
    const printCvBtn = document.getElementById('print-cv-btn');
    if (printCvBtn) {
        printCvBtn.addEventListener('click', () => {
            window.print();
        });
    }
});
