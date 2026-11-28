/**
 * Portfolio Interactive Controller
 * Zero-dependency vanilla ES6+ JavaScript
 */

(function () {
    'use strict';

    // Enable JS-dependent progressive enhancement styles immediately
    document.documentElement.classList.add('js-enabled');

    /**
     * 1. Theme Management
     * Reads current theme set by head script and wires up toggle button.
     */
    function initTheme() {
        const themeToggle = document.getElementById('themeToggle');
        if (!themeToggle) return;

        function updateToggleUI(theme) {
            const nextTheme = theme === 'light' ? 'dark' : 'light';
            themeToggle.setAttribute('aria-label', `Switch to ${nextTheme} theme`);
            themeToggle.setAttribute('title', `Switch to ${nextTheme} theme`);
        }

        const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
        updateToggleUI(currentTheme);

        themeToggle.addEventListener('click', function () {
            const activeTheme = document.documentElement.getAttribute('data-theme') || 'dark';
            const nextTheme = activeTheme === 'light' ? 'dark' : 'light';

            document.documentElement.setAttribute('data-theme', nextTheme);
            updateToggleUI(nextTheme);

            try {
                localStorage.setItem('theme', nextTheme);
            } catch (e) {
                // Ignore storage errors in restricted environments
            }
        });
    }

    /**
     * 2. Accessible Mobile Navigation
     * Manages drawer open/close, aria-expanded, Escape key, outside click, and link clicks.
     */
    function initMobileNav() {
        const toggleBtn = document.getElementById('mobileNavToggle');
        const nav = document.getElementById('primary-nav');
        if (!toggleBtn || !nav) return;

        function setMenuState(isOpen) {
            toggleBtn.setAttribute('aria-expanded', String(isOpen));
            nav.classList.toggle('is-open', isOpen);
        }

        function closeMenu(restoreFocus) {
            if (!nav.classList.contains('is-open')) return;
            setMenuState(false);
            if (restoreFocus) {
                toggleBtn.focus();
            }
        }

        toggleBtn.addEventListener('click', function (e) {
            e.stopPropagation();
            const isExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';
            setMenuState(!isExpanded);
        });

        // Close when clicking a navigation link
        nav.querySelectorAll('.nav-link').forEach(function (link) {
            link.addEventListener('click', function () {
                closeMenu(false);
            });
        });

        // Close when clicking outside the menu and toggle button
        document.addEventListener('click', function (e) {
            if (!nav.classList.contains('is-open')) return;
            if (!nav.contains(e.target) && !toggleBtn.contains(e.target)) {
                closeMenu(false);
            }
        });

        // Close on Escape key
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && nav.classList.contains('is-open')) {
                const focusInsideNav = nav.contains(document.activeElement);
                closeMenu(focusInsideNav || document.activeElement === toggleBtn);
            }
        });
    }

    /**
     * 3. Scroll Reveals (IntersectionObserver)
     * Respects prefers-reduced-motion and gracefully falls back if unsupported.
     */
    function initScrollReveal() {
        const revealElements = document.querySelectorAll('.reveal');
        if (!revealElements.length) return;

        const prefersReducedMotion =
            window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        if (prefersReducedMotion || !('IntersectionObserver' in window)) {
            revealElements.forEach(function (el) {
                el.classList.add('is-visible');
            });
            return;
        }

        const observer = new IntersectionObserver(
            function (entries, obs) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        obs.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.1,
                rootMargin: '0px 0px -30px 0px',
            }
        );

        revealElements.forEach(function (el) {
            observer.observe(el);
        });
    }

    /**
     * 4. Accessible Certificate Lightbox (<dialog>)
     * Progressive enhancement: intercepts certificate links to open in-page modal.
     */
    function initCertificateLightbox() {
        const dialog = document.getElementById('certLightbox');
        const certLinks = Array.from(document.querySelectorAll('.cert-item'));
        if (!dialog || !certLinks.length) return;

        const lightboxImg = document.getElementById('lightboxImg');
        const lightboxTitle = document.getElementById('lightboxTitle');
        const lightboxCaption = document.getElementById('lightboxCaption');
        const lightboxCounter = document.getElementById('lightboxCounter');
        const closeBtn = document.getElementById('lightboxClose');
        const prevBtn = document.getElementById('lightboxPrev');
        const nextBtn = document.getElementById('lightboxNext');

        let currentIndex = 0;
        let lastTrigger = null;

        function renderCertificate(index) {
            const total = certLinks.length;
            currentIndex = (index + total) % total;

            const item = certLinks[currentIndex];
            const thumbImg = item.querySelector('img');
            const title = item.dataset.title || 'Certificate';
            const src = item.getAttribute('href');
            const alt = thumbImg ? thumbImg.getAttribute('alt') : title;

            lightboxImg.src = src;
            lightboxImg.alt = alt;
            lightboxTitle.textContent = title;
            lightboxCaption.textContent = alt;
            lightboxCounter.textContent = `${currentIndex + 1} / ${total}`;
        }

        function openLightbox(index, triggerEl) {
            lastTrigger = triggerEl;
            renderCertificate(index);
            if (typeof dialog.showModal === 'function') {
                dialog.showModal();
            } else {
                // Fallback for very old browsers without <dialog>
                window.open(certLinks[index].getAttribute('href'), '_blank', 'noopener,noreferrer');
            }
        }

        certLinks.forEach(function (link, index) {
            link.addEventListener('click', function (e) {
                e.preventDefault();
                openLightbox(index, link);
            });
        });

        if (closeBtn) {
            closeBtn.addEventListener('click', function () {
                dialog.close();
            });
        }

        if (prevBtn) {
            prevBtn.addEventListener('click', function () {
                renderCertificate(currentIndex - 1);
            });
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', function () {
                renderCertificate(currentIndex + 1);
            });
        }

        // Close on backdrop click
        dialog.addEventListener('click', function (e) {
            if (e.target === dialog) {
                dialog.close();
            }
        });

        // Keyboard navigation (Left/Right arrows) inside open dialog
        dialog.addEventListener('keydown', function (e) {
            if (e.key === 'ArrowLeft') {
                e.preventDefault();
                renderCertificate(currentIndex - 1);
            } else if (e.key === 'ArrowRight') {
                e.preventDefault();
                renderCertificate(currentIndex + 1);
            }
        });

        // Return focus to trigger element when dialog closes
        dialog.addEventListener('close', function () {
            if (lastTrigger && typeof lastTrigger.focus === 'function') {
                lastTrigger.focus();
            }
            lastTrigger = null;
        });
    }

    // Initialize all modules once DOM is ready
    document.addEventListener('DOMContentLoaded', function () {
        initTheme();
        initMobileNav();
        initScrollReveal();
        initCertificateLightbox();
    });
})();
