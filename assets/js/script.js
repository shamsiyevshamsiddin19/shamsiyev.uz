"use strict";
document.addEventListener('DOMContentLoaded', () => {
    const sections = document.querySelectorAll('main > section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    let navTicking = false;
    function updateActiveNav() {
        navTicking = false;
        const marker = Math.min(window.innerHeight * 0.4, 300);
        let current = '';
        for (const section of sections) {
            if (section.getBoundingClientRect().top <= marker) current = '#' + section.id;
        }
        navLinks.forEach(link => {
            const active = link.hash === current;
            link.classList.toggle('active', active);
            if (active) link.setAttribute('aria-current', 'location');
            else link.removeAttribute('aria-current');
        });
    }
    function scheduleNav() {
        if (navTicking) return;
        navTicking = true;
        requestAnimationFrame(updateActiveNav);
    }
    window.addEventListener('scroll', scheduleNav, { passive: true });
    window.addEventListener('resize', scheduleNav);
    document.addEventListener('site-language', scheduleNav);
    updateActiveNav();

    const form = document.getElementById('contactForm');
    if (form) {
        const btn = form.querySelector('[type=submit]');
        const fields = form.elements;
        function validate() {
            const messages = I18N[document.documentElement.lang];
            for (const key of ['name', 'phone', 'message']) {
                const input = fields.namedItem(key);
                const invalid = !input.value.trim() || input.validity.patternMismatch;
                input.setCustomValidity(invalid ? messages['invalid_' + key] : '');
            }
        }
        form.addEventListener('input', validate);
        document.addEventListener('site-language', validate);
        let restore;
        function status(key) {
            btn.dataset.i18n = key;
            btn.textContent = I18N[document.documentElement.lang][key];
        }
        form.addEventListener('submit', async e => {
            e.preventDefault();
            if (btn.disabled) return;
            validate();
            if (!form.reportValidity()) return;
            clearTimeout(restore);
            btn.disabled = true;
            status('sending');
            const data = new FormData(form);
            const payload = new FormData();
            for (const [key, value] of data) payload.append(key, value.trim());
            const controller = new AbortController();
            const timeout = setTimeout(() => controller.abort(), 15000);
            try {
                const response = await fetch("https://formsubmit.co/ajax/ad5c1a6b8cec65f29d902ec3c0012c9d", {
                    method: "POST", headers: { Accept: "application/json" },
                    body: payload, signal: controller.signal
                });
                if (!response.ok || String((await response.json()).success) !== 'true') {
                    throw new Error('Submission failed');
                }
                // Keep any edits made while the request was in flight.
                for (const [key, value] of data) {
                    const input = form.elements.namedItem(key);
                    if (input && input.value === value) input.value = '';
                }
                status('sent');
            } catch {
                status('failed');
            } finally {
                clearTimeout(timeout);
                btn.disabled = false;
                restore = setTimeout(() => status('btn_send'), 3500);
            }
        });
        // Keep the form inert if its submit handler or translations fail to load.
        if (typeof I18N !== 'undefined') form.querySelector('fieldset').disabled = false;
    }
    // Infinite Native Momentum Marquee Setup
    const friendsCarousel = document.querySelector('.friends-carousel');
    if (friendsCarousel) {
        const cards = Array.from(friendsCarousel.children);
        if (cards.length > 0) {
            const group = document.createElement('div');
            group.className = 'marquee-group';
            cards.forEach(card => group.appendChild(card));
            const content = document.createElement('div');
            content.className = 'marquee-content';
            // We use 3 groups to allow endless scrolling in both directions safely
            content.appendChild(group.cloneNode(true));
            content.appendChild(group);
            content.appendChild(group.cloneNode(true));
            [content.firstElementChild, content.lastElementChild].forEach(copy => {
                copy.setAttribute('aria-hidden', 'true');
                copy.querySelectorAll('a').forEach(link => { link.tabIndex = -1; });
            });
            friendsCarousel.appendChild(content);
            setTimeout(() => {
                const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
                let groupWidth = group.offsetWidth;
                new ResizeObserver(() => { groupWidth = group.offsetWidth; }).observe(group);
                friendsCarousel.scrollLeft = groupWidth;
                let isHovered = false;
                let isTouching = false;
                let autoScrollSpeed = 1;
                let scrollAccumulator = friendsCarousel.scrollLeft;
                friendsCarousel.addEventListener('mouseenter', () => isHovered = true);
                friendsCarousel.addEventListener('mouseleave', () => isHovered = false);
                friendsCarousel.addEventListener('touchstart', () => isTouching = true, { passive: true });
                friendsCarousel.addEventListener('touchend', () => isTouching = false);
                function animate() {
                    if (!isHovered && !isTouching && !document.hidden && !friendsCarousel.contains(document.activeElement)) {
                        scrollAccumulator += autoScrollSpeed;
                        friendsCarousel.scrollLeft = scrollAccumulator;
                    }
                    else {
                        scrollAccumulator = friendsCarousel.scrollLeft;
                    }
                    if (friendsCarousel.scrollLeft >= groupWidth * 2) {
                        friendsCarousel.scrollLeft -= groupWidth;
                        scrollAccumulator -= groupWidth;
                    }
                    else if (friendsCarousel.scrollLeft <= 0) {
                        friendsCarousel.scrollLeft += groupWidth;
                        scrollAccumulator += groupWidth;
                    }
                    if (!prefersReduced) requestAnimationFrame(animate);
                }
                if (!prefersReduced) requestAnimationFrame(animate);
                friendsCarousel.addEventListener('scroll', () => {
                    if (friendsCarousel.scrollLeft >= groupWidth * 2) {
                        friendsCarousel.scrollLeft -= groupWidth;
                        scrollAccumulator = friendsCarousel.scrollLeft;
                    }
                    else if (friendsCarousel.scrollLeft <= 0) {
                        friendsCarousel.scrollLeft += groupWidth;
                        scrollAccumulator = friendsCarousel.scrollLeft;
                    }
                });
            }, 200);
        }
    }
    // Skill Rotators — single config-driven loop instead of 6 duplicated blocks.
    // Respects prefers-reduced-motion and pauses while the tab is hidden.
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduceMotion) {
        const rotators = [
            { id: 'sql-skill', items: ['PostgreSQL', 'SQLite', 'MySQL'] },
            { id: 'py-skill', items: ['Django', 'FastAPI', 'Flask'] },
            { id: 'web-skill', items: ['Node.js', 'HTML', 'CSS', 'TypeScript'] },
            { id: 'tools-skill', items: ['Docker', 'Redis', 'Celery'] },
            { id: 'cpp-skill', items: ['OOP', 'Data Structures', 'Algorithms'] },
            { id: 'git-skill', items: ['Version Control', 'CI/CD', 'GitHub Actions'] },
        ];
        rotators.forEach(({ id, items }) => {
            const el = document.getElementById(id);
            if (!el) return;
            let index = 0;
            el.style.transition = 'opacity 0.5s ease-in-out';
            setInterval(() => {
                if (document.hidden) return; // don't animate in a background tab
                el.style.opacity = '0';
                setTimeout(() => {
                    index = (index + 1) % items.length;
                    el.textContent = items[index];
                    el.style.opacity = '1';
                }, 500);
            }, 4000);
        });
    }

    // Side drawers (nav overlay + interests panel) are handled by the
    // consolidated controller further down.
});

// === Typewriter effect ===
(function () {
    const el = document.getElementById('typewriter');
    if (!el) return;
    let words, timer;
    function start() {
        clearTimeout(timer);
        words = I18N[document.documentElement.lang].roles;
        wi = ci = 0;
        deleting = false;
        if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
            el.textContent = words[0];
            return;
        }
        tick();
    }
    let wi = 0, ci = 0, deleting = false;
    function tick() {
        const word = words[wi];
        if (!deleting) {
            el.textContent = word.slice(0, ci + 1);
            ci++;
            if (ci === word.length) { deleting = true; timer = setTimeout(tick, 1800); return; }
        } else {
            el.textContent = word.slice(0, ci - 1);
            ci--;
            if (ci === 0) { deleting = false; wi = (wi + 1) % words.length; }
        }
        timer = setTimeout(tick, deleting ? 50 : 95);
    }
    document.addEventListener('site-language', start);
})();

// === Stat counter animation ===
(function () {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const statEls = document.querySelectorAll('.stat h3');
    if (!statEls.length) return;
    const parsed = Array.from(statEls).map(el => {
        const raw = el.textContent.trim();
        const num = parseFloat(raw);
        const suffix = raw.replace(/[\d.]/g, '');
        return { el, num, suffix };
    });
    let done = false;
    const obs = new IntersectionObserver(entries => {
        if (done || !entries.some(e => e.isIntersecting)) return;
        done = true;
        parsed.forEach(({ el, num, suffix }) => {
            const start = performance.now();
            const dur = 1400;
            (function tick(now) {
                const t = Math.min((now - start) / dur, 1);
                const ease = 1 - Math.pow(1 - t, 3);
                el.textContent = Math.floor(ease * num) + suffix;
                if (t < 1) requestAnimationFrame(tick);
            })(start);
        });
        obs.disconnect();
    }, { threshold: 0.6 });
    statEls.forEach(el => obs.observe(el));
})();

// === Scroll-reveal animations (added) ===
document.addEventListener('DOMContentLoaded', () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!('IntersectionObserver' in window)) return;

    const selectors = [
        '.about-image', '.about-text',
        '.skills-container > h2', '.skill-card',
        '.portfolio-info', '.project-card',
        '.network-grid > .network-card', '.carousel-wrapper',
        '.blog-card',
        '.contact-info', '.contact-form'
    ];

    const els = [];
    selectors.forEach(sel => document.querySelectorAll(sel).forEach(el => {
        if (!el.classList.contains('reveal')) { el.classList.add('reveal'); els.push(el); }
    }));

    // Stagger cards within their grids
    document.querySelectorAll('.skills-grid, .project-grid, .blog-grid, .network-grid').forEach(grid => {
        Array.from(grid.children).forEach((child, idx) => {
            if (child.classList.contains('reveal')) child.style.transitionDelay = (idx * 0.09).toFixed(2) + 's';
        });
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            const el = entry.target;
            el.classList.add('visible');
            observer.unobserve(el);
            // After the reveal finishes, strip the helper classes so each
            // element returns to its natural CSS (hover transitions intact).
            setTimeout(() => {
                el.classList.remove('reveal', 'visible');
                el.style.transitionDelay = '';
                el.style.willChange = '';
            }, 1500);
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

    els.forEach(el => observer.observe(el));
});

// === Mobile nav drawer (hamburger) ===
document.addEventListener('DOMContentLoaded', () => {
    const nav = document.querySelector('.nav');
    const toggle = document.querySelector('.nav-toggle');
    if (!nav || !toggle) return;

    const compact = matchMedia('(max-width: 960px)');
    const content = document.querySelectorAll('main, footer, .social-links, .logo, .skip-link');
    function setOpen(open) {
        nav.classList.toggle('open', open);
        toggle.classList.toggle('open', open);
        toggle.setAttribute('aria-expanded', String(open));
        document.body.classList.toggle('drawer-open', open);
        content.forEach(el => { el.inert = open; });
        if (!open && nav.contains(document.activeElement)) toggle.focus({ preventScroll: true });
        nav.inert = compact.matches && !open;
    }
    toggle.addEventListener('click', () => setOpen(!nav.classList.contains('open')));
    nav.addEventListener('click', e => {
        if (compact.matches && e.target.closest('a, button')) setOpen(false);
    });
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && nav.classList.contains('open')) setOpen(false);
    });
    let start;
    nav.addEventListener('touchstart', e => { start = e.touches[0]; }, { passive: true });
    nav.addEventListener('touchend', e => {
        if (!start || !compact.matches) return;
        const dx = e.changedTouches[0].clientX - start.clientX;
        const dy = e.changedTouches[0].clientY - start.clientY;
        if (dx > 60 && dx > Math.abs(dy)) setOpen(false);
        start = null;
    }, { passive: true });
    compact.addEventListener('change', () => setOpen(false));
    setOpen(false);
});

// === Footer: keep the copyright year current ===
(function () {
    var y = document.getElementById('footerYear');
    if (y) y.textContent = new Date().getFullYear();
})();

// === Hero title: shrink to fit so any language/script never overflows ===
// The name is shown at a huge viewport-relative size; different scripts
// (e.g. Cyrillic capitals) can render wider than Latin at the same
// font-size, so measure the actual rendered width and scale down if needed.
(function () {
    const el = document.querySelector('.main-title');
    if (!el) return;

    function fit() {
        el.style.fontSize = ''; // reset to the CSS-defined (vw-based) size first
        const container = el.closest('.hero-content') || el.parentElement;
        if (!container) return;
        const maxWidth = container.clientWidth;
        const natural = parseFloat(getComputedStyle(el).fontSize);
        const width = el.offsetWidth;
        if (width > maxWidth && width > 0 && natural > 0) {
            el.style.fontSize = (natural * (maxWidth / width)) + 'px';
        }
    }

    window.fitHeroTitle = fit;
    document.addEventListener('DOMContentLoaded', fit);
    window.addEventListener('load', fit);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(fit, 120);
    });
})();

// === Cursor spotlight glow (desktop, motion-safe) ===
(function () {
    if (!window.matchMedia) return;
    if (matchMedia('(hover: none), (pointer: coarse)').matches) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const glow = document.querySelector('.cursor-glow');
    if (!glow) return;
    let x = 0, y = 0, queued = false;
    const apply = () => {
        glow.style.setProperty('--cx', x + 'px');
        glow.style.setProperty('--cy', y + 'px');
        queued = false;
    };
    window.addEventListener('mousemove', (e) => {
        x = e.clientX; y = e.clientY;
        document.body.classList.add('cursor-active');
        if (!queued) { queued = true; requestAnimationFrame(apply); }
    }, { passive: true });
    document.addEventListener('mouseleave', () => document.body.classList.remove('cursor-active'));
})();

// The trailing ring cursor now lives in assets/js/cursor.js so every page
// (home, CV, resume) can share it. It is loaded separately on each page.

// === Premium pointer interactions: scroll progress, 3D tilt + spotlight, magnetic ===
(function () {
    // Scroll progress bar (always on, cheap)
    const bar = document.querySelector('.scroll-progress');
    if (bar) {
        let queued = false;
        const upd = () => {
            queued = false;
            const h = document.documentElement.scrollHeight - window.innerHeight;
            bar.style.setProperty('--sp', h > 0 ? (window.scrollY / h).toFixed(4) : '0');
        };
        window.addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(upd); } }, { passive: true });
        window.addEventListener('resize', upd, { passive: true });
        upd();
    }

    // Pointer-driven effects only on precise pointers, and never with reduced motion
    if (!window.matchMedia) return;
    if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // 3D tilt + cursor spotlight on grid cards (not the transformed deck cards)
    document.querySelectorAll('.about-image, .skill-card, .network-grid .network-card').forEach((el) => {
        el.classList.add('tilt', 'spot');
        let raf = false, ev = null;
        el.addEventListener('mousemove', (e) => {
            ev = e; if (raf) return; raf = true;
            requestAnimationFrame(() => {
                raf = false;
                if (!el.matches(':hover') || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
                const r = el.getBoundingClientRect();
                const px = (ev.clientX - r.left) / r.width;
                const py = (ev.clientY - r.top) / r.height;
                const rx = (0.5 - py) * 9;
                const ry = (px - 0.5) * 11;
                el.style.transform = `perspective(720px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-6px)`;
                el.style.setProperty('--mx', (px * 100).toFixed(1) + '%');
                el.style.setProperty('--my', (py * 100).toFixed(1) + '%');
            });
        });
        el.addEventListener('mouseleave', () => { el.style.transform = ''; });
    });

    // Magnetic hero buttons
    document.querySelectorAll('.hero .btn').forEach((btn) => {
        btn.style.transition = 'transform 0.2s cubic-bezier(0.22, 0.61, 0.36, 1)';
        btn.addEventListener('mousemove', (e) => {
            const r = btn.getBoundingClientRect();
            const mx = e.clientX - r.left - r.width / 2;
            const my = e.clientY - r.top - r.height / 2;
            btn.style.transform = `translate(${(mx * 0.25).toFixed(1)}px, ${(my * 0.4).toFixed(1)}px)`;
        });
        btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
    });
})();

// === Preloader: hide as soon as the page is ready (JS removes it entirely) ===
(function () {
    const p = document.querySelector('.preloader');
    if (!p) return;
    let gone = false;
    const hide = () => {
        if (gone) return; gone = true;
        p.classList.add('done');
        setTimeout(() => { if (p.parentNode) p.parentNode.removeChild(p); }, 650);
    };
    if (document.readyState === 'complete') { setTimeout(hide, 300); }
    else { window.addEventListener('load', () => setTimeout(hide, 300)); }
    setTimeout(hide, 3500); // absolute safety — never let it linger
})();
