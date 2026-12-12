(function () {
    "use strict";

    const root = document.documentElement;
    root.classList.add("js-enabled");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function initTheme() {
        const toggle = document.querySelector("[data-theme-toggle]");
        if (!toggle) return;
        const update = () => {
            const light = root.dataset.theme === "light";
            toggle.setAttribute("aria-label", `Switch to ${light ? "dark" : "light"} theme`);
            toggle.querySelector("[data-theme-icon]").textContent = light ? "◐" : "◑";
        };
        update();
        toggle.addEventListener("click", () => {
            root.dataset.theme = root.dataset.theme === "light" ? "dark" : "light";
            try { localStorage.setItem("portfolio-theme", root.dataset.theme); } catch (_) {}
            update();
        });
    }

    function initNavigation() {
        const menu = document.querySelector("[data-menu-toggle]");
        const nav = document.querySelector("[data-primary-nav]");
        if (menu && nav) {
            const close = (restoreFocus) => {
                menu.setAttribute("aria-expanded", "false");
                nav.classList.remove("is-open");
                if (restoreFocus) menu.focus();
            };
            menu.addEventListener("click", () => {
                const open = menu.getAttribute("aria-expanded") === "true";
                menu.setAttribute("aria-expanded", String(!open));
                nav.classList.toggle("is-open", !open);
            });
            nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => close(false)));
            document.addEventListener("keydown", event => {
                if (event.key === "Escape" && nav.classList.contains("is-open")) close(true);
            });
        }

        const progress = document.querySelector("[data-scroll-progress]");
        let ticking = false;
        const update = () => {
            const range = Math.max(1, root.scrollHeight - window.innerHeight);
            if (progress) progress.style.transform = `scaleX(${Math.min(1, window.scrollY / range)})`;
            ticking = false;
        };
        window.addEventListener("scroll", () => {
            if (!ticking) {
                window.requestAnimationFrame(update);
                ticking = true;
            }
        }, { passive: true });
        update();
    }

    function initReveal() {
        const items = [...document.querySelectorAll(".reveal")];
        if (!items.length) return;
        if (reducedMotion || !("IntersectionObserver" in window)) {
            items.forEach(item => item.classList.add("is-visible"));
            return;
        }
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: .1, rootMargin: "0px 0px -40px" });
        items.forEach(item => observer.observe(item));
    }

    function initPreloader() {
        const dismiss = document.querySelector("[data-loader-dismiss]");
        const finish = () => {
            document.body.classList.add("loaded");
            document.body.classList.remove("loading");
            root.classList.add("loaded");
        };
        if (dismiss) dismiss.addEventListener("click", finish);
        window.setTimeout(finish, reducedMotion ? 120 : 650);
    }

    function initFilters() {
        const buttons = [...document.querySelectorAll("[data-filter]")];
        const cards = [...document.querySelectorAll("[data-category]")];
        if (!buttons.length || !cards.length) return;
        buttons.forEach(button => {
            button.addEventListener("click", () => {
                const filter = button.dataset.filter;
                buttons.forEach(item => {
                    item.classList.toggle("active", item === button);
                    item.setAttribute("aria-pressed", String(item === button));
                });
                cards.forEach(card => {
                    const visible = filter === "all" || card.dataset.category === filter;
                    card.hidden = !visible;
                });
            });
        });
    }

    function initCopy() {
        document.querySelectorAll("[data-copy]").forEach(control => {
            control.setAttribute("aria-label", "Copy email address");
            control.addEventListener("click", async event => {
                event.preventDefault();
                const text = control.dataset.copy;
                const label = control.querySelector("[data-copy-label]");
                const status = control.querySelector("[data-copy-status]");
                try {
                    await navigator.clipboard.writeText(text);
                    if (status) {
                        status.textContent = "Copied!";
                        status.classList.add("is-visible");
                        label?.setAttribute("data-tooltip", "Copied!");
                    }
                    control.setAttribute("aria-label", "Email address copied");
                    window.setTimeout(() => {
                        if (status) {
                            status.textContent = "";
                            status.classList.remove("is-visible");
                            label?.setAttribute("data-tooltip", "Copy email");
                        }
                        control.setAttribute("aria-label", "Copy email address");
                    }, 1800);
                } catch (_) {
                    window.location.href = `mailto:${text}`;
                }
            });
        });
    }

    function initLightbox() {
        const dialog = document.querySelector("[data-lightbox]");
        if (!dialog) return;
        const image = dialog.querySelector("[data-lightbox-image]");
        const title = dialog.querySelector("[data-lightbox-title]");
        const close = dialog.querySelector("[data-lightbox-close]");
        let trigger = null;
        document.querySelectorAll("[data-certificate]").forEach(link => {
            link.addEventListener("click", event => {
                event.preventDefault();
                trigger = link;
                image.src = link.href;
                const certificateImage = link.querySelector("img");
                image.alt = certificateImage?.alt || link.dataset.title || "Certificate";
                title.textContent = link.dataset.title || "Certificate";
                if (typeof dialog.showModal === "function") dialog.showModal();
                else window.open(link.href, "_blank", "noopener,noreferrer");
            });
        });
        close?.addEventListener("click", () => dialog.close());
        dialog.addEventListener("keydown", event => {
            if (event.key === "Escape" && dialog.open) {
                event.preventDefault();
                dialog.close();
            }
        });
        dialog.addEventListener("click", event => {
            if (event.target === dialog) dialog.close();
        });
        dialog.addEventListener("close", () => trigger?.focus());
    }

    function initInteractions() {
        if (reducedMotion || !window.matchMedia("(pointer: fine)").matches) return;
        document.querySelectorAll(".button").forEach(button => {
            button.addEventListener("pointermove", event => {
                const rect = button.getBoundingClientRect();
                const x = (event.clientX - rect.left - rect.width / 2) * .09;
                const y = (event.clientY - rect.top - rect.height / 2) * .09;
                button.style.transform = `translate(${x}px, ${y}px)`;
            });
            button.addEventListener("pointerleave", () => { button.style.transform = ""; });
        });
        document.querySelectorAll(".project-card").forEach(card => {
            card.addEventListener("pointermove", event => {
                const rect = card.getBoundingClientRect();
                const x = (event.clientX - rect.left) / rect.width - .5;
                const y = (event.clientY - rect.top) / rect.height - .5;
                card.style.transform = `perspective(900px) rotateX(${y * -2}deg) rotateY(${x * 2}deg) translateY(-3px)`;
            });
            card.addEventListener("pointerleave", () => { card.style.transform = ""; });
        });
        const portrait = document.querySelector("[data-portrait]");
        if (portrait) {
            portrait.addEventListener("pointermove", event => {
                const rect = portrait.getBoundingClientRect();
                const x = (event.clientX - rect.left) / rect.width - .5;
                const y = (event.clientY - rect.top) / rect.height - .5;
                const image = portrait.querySelector("img");
                if (image) image.style.transform = `scale(1.035) translate(${x * -5}px, ${y * -5}px)`;
            });
            portrait.addEventListener("pointerleave", () => {
                const image = portrait.querySelector("img");
                if (image) image.style.transform = "";
            });
        }
    }

    function initViewTransitions() {
        if (!("startViewTransition" in document)) return;
        document.querySelectorAll('a[href$=".html"], a[href="./"], a[href="index.html"], a[href="about.html"], a[href="projects.html"], a[href="contact.html"]').forEach(link => {
            link.addEventListener("click", event => {
                if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                const href = link.getAttribute("href");
                if (!href || link.target === "_blank") return;
                const url = new URL(href, window.location.href);
                if (url.origin !== window.location.origin) return;
                event.preventDefault();
                document.startViewTransition(() => { window.location.href = url.href; });
            });
        });
    }

    document.addEventListener("DOMContentLoaded", () => {
        document.body.classList.add("loading");
        initTheme();
        initNavigation();
        initReveal();
        initPreloader();
        initFilters();
        initCopy();
        initLightbox();
        initInteractions();
        initViewTransitions();
    });
})();
