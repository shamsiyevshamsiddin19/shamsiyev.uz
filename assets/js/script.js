"use strict";

// Timers and frame loops run only when their section is actually on screen.
function watchMotion(element, change) {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let visible = !window.IntersectionObserver;
    const update = () => change(visible && !document.hidden && !reduced.matches, reduced.matches);
    if (window.IntersectionObserver) {
        new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
            update();
        }).observe(element);
    }
    document.addEventListener('visibilitychange', update);
    reduced.addEventListener('change', update);
    update();
}

// Wheel notches can be too short for native snapping. Group the momentum
// events from a trackpad swipe so they cannot advance multiple sections.
function enableSectionWheel() {
    const panels = [...document.querySelectorAll('#main > :is(.section, .footer)')];
    if (!panels.length) return;

    let lastTime = -Infinity;
    let direction = 0;
    let distance = 0;
    let moved = false;
    window.addEventListener('wheel', event => {
        if (!event.cancelable || event.defaultPrevented || event.ctrlKey || event.metaKey ||
            event.shiftKey || Math.abs(event.deltaY) <= Math.abs(event.deltaX) ||
            document.body.classList.contains('drawer-open') || document.querySelector('dialog[open]') ||
            !(event.target instanceof Element) || event.target.closest('select, [contenteditable="true"]')) return;
        const field = event.target.closest('textarea');
        if (field && field.scrollHeight > field.clientHeight) return;

        event.preventDefault();
        const sign = Math.sign(event.deltaY);
        if (event.timeStamp - lastTime > 180 || direction !== sign) {
            moved = false;
            distance = 0;
        }
        lastTime = event.timeStamp;
        direction = sign;
        if (moved) return;
        distance += Math.abs(event.deltaY) * (event.deltaMode === 0 ? 1 : 16);
        if (distance < 6) return;
        moved = true;

        // Show the remainder of a tall panel before moving past it. Overlap
        // successive pages so the fixed header never hides unread content.
        const height = document.documentElement.clientHeight;
        const step = Math.max(1, height / 2, height - document.querySelector('.header').offsetHeight - 32);
        const y = window.scrollY;
        const limit = document.documentElement.scrollHeight - height;
        const stops = [];
        for (const panel of panels) {
            const rect = panel.getBoundingClientRect();
            const top = Math.min(limit, y + rect.top);
            const end = y + rect.bottom - height;
            stops.push(top);
            if (end - top > parseFloat(getComputedStyle(panel).paddingBottom)) {
                for (let pos = top + step; pos < end - 1; pos += step) stops.push(pos);
                stops.push(end);
            }
        }
        const next = sign > 0 ? stops.find(pos => pos > y + 1) : stops.reverse().find(pos => pos < y - 1);
        // The root CSS handles smooth scrolling and prefers-reduced-motion.
        if (next !== undefined) window.scrollTo({ top: next, behavior: 'auto' });
    }, { passive: false });
}

// Keep one accessible set of links between two visual copies. Native
// horizontal scrolling remains available while automatic motion is paused.
function setupDevelopers() {
    const row = document.getElementById('developers');
    if (!row || !row.children.length) return;
    const cards = [...row.children];
    function copies() {
        return cards.map(card => {
            const copy = card.cloneNode(true);
            copy.setAttribute('aria-hidden', 'true');
            copy.tabIndex = -1;
            return copy;
        });
    }
    row.prepend(...copies());
    row.append(...copies());
    row.classList.add('is-looping');

    let span = 0, position = 0, frame = 0, last = 0;
    let running = false, hovering = false, touching = false;
    function resize() {
        const progress = span ? row.scrollLeft / span : 1;
        span = cards[0].offsetLeft - row.firstElementChild.offsetLeft;
        position = progress * span;
        row.scrollLeft = position;
    }
    resize();
    new ResizeObserver(resize).observe(row);

    // Only move between identical copies, never back to the start of a page.
    function wrap() {
        const x = row.scrollLeft;
        if (!span || row.contains(document.activeElement)) return;
        if (x < span || x >= 2 * span) {
            const shift = x < span ? span : -span;
            position += shift;
            row.scrollLeft = x + shift;
        }
    }
    function tick(now) {
        // Keep subpixel progress for high refresh rates and slow frames.
        if (last) position += Math.min(now - last, 50) * 0.06;
        last = now;
        row.scrollLeft = position;
        frame = requestAnimationFrame(tick);
    }
    function sync() {
        cancelAnimationFrame(frame);
        if (!running || hovering || touching || row.contains(document.activeElement)) return;
        last = 0;
        position = row.scrollLeft;
        frame = requestAnimationFrame(tick);
    }
    row.addEventListener('scroll', wrap, { passive: true });
    row.addEventListener('pointerenter', e => {
        hovering = e.pointerType === 'mouse';
        sync();
    });
    row.addEventListener('pointerleave', () => { hovering = false; sync(); });
    row.addEventListener('touchstart', () => { touching = true; sync(); }, { passive: true });
    for (const event of ['touchend', 'touchcancel']) {
        row.addEventListener(event, () => { touching = false; sync(); }, { passive: true });
    }
    row.addEventListener('focusin', sync);
    row.addEventListener('focusout', () => queueMicrotask(sync));

    function loadPortraits() {
        row.querySelectorAll('img[data-avatar]').forEach(img => {
            img.addEventListener('error', () => {
                const initials = img.alt.split(' ').map(word => word[0]).join('');
                img.parentElement.textContent = initials;
            }, { once: true });
            img.src = img.dataset.avatar;
            img.removeAttribute('data-avatar');
        });
    }
    if (window.IntersectionObserver) {
        const portraits = new IntersectionObserver(([entry]) => {
            if (!entry.isIntersecting) return;
            portraits.disconnect();
            loadPortraits();
        }, { rootMargin: '500px' });
        portraits.observe(row);
    } else loadPortraits();
    watchMotion(row, active => { running = active; sync(); });
}

document.addEventListener('DOMContentLoaded', () => {
    enableSectionWheel();
    const sections = document.querySelectorAll('main > section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    const indicator = document.querySelector('.scroll-indicator');
    let navTicking = false;
    function updateActiveNav() {
        navTicking = false;
        const atBottom = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 12;
        indicator?.classList.toggle('at-end', atBottom);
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
            for (const key of ['name', 'phone', 'email', 'message']) {
                const input = fields.namedItem(key);
                const digits = input.value.replace(/\D/g, '');
                const repeated = key === 'phone' && /^(\d)\1+$/.test(digits);
                const invalid = !input.value.trim() || input.validity.patternMismatch ||
                    input.validity.typeMismatch || repeated;
                input.setCustomValidity(invalid ? messages['invalid_' + key] : '');
            }
        }
        form.addEventListener('input', validate);
        form.addEventListener('change', validate);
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
    setupDevelopers();
    const skills = document.querySelector('.skills-grid');
    if (skills) {
        const rotators = [
            { id: 'sql-skill', items: ['PostgreSQL', 'SQLite', 'MySQL'] },
            { id: 'py-skill', items: ['Django', 'FastAPI'] },
            { id: 'web-skill', items: ['HTML', 'CSS', 'TypeScript'] },
            { id: 'tools-skill', items: ['Docker', 'Redis', 'Celery'] },
            { id: 'git-skill', items: ['Version Control', 'CI/CD', 'GitHub Actions'] },
        ];
        let interval, fade, index = 0;
        const entries = rotators.map(({id, items}) => ({ el: document.getElementById(id), items }));
        watchMotion(skills, (active, reduced) => {
            clearInterval(interval);
            clearTimeout(fade);
            for (const {el, items} of entries) {
                el.style.opacity = '1';
                el.textContent = reduced ? items.join(' · ') : items[index % items.length];
            }
            if (!active) return;
            interval = setInterval(() => {
                for (const {el} of entries) el.style.opacity = '0';
                fade = setTimeout(() => {
                    index++;
                    for (const {el, items} of entries) {
                        el.textContent = items[index % items.length];
                        el.style.opacity = '1';
                    }
                }, 500);
            }, 4000);
        });
    }
});

// === Typewriter effect ===
(function () {
    const el = document.getElementById('typewriter');
    if (!el) return;
    let words, timer, active = false;
    function start() {
        clearTimeout(timer);
        words = I18N[document.documentElement.lang].roles;
        wi = ci = 0;
        deleting = false;
        if (!active) {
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
    watchMotion(el.closest('.hero'), running => {
        active = running;
        start();
    });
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
        '.portrait', '.about-text',
        '.skills-container > h2', '.skill-card',
        '.portfolio-info', '.project-card',
        '.network-grid > .network-card', '.carousel-wrapper',
        '.blog-card',
        '.contact-info', '.contact-form'
    ];

    const els = [];
    selectors.forEach(sel => document.querySelectorAll(sel).forEach(el => {
        if (el.getBoundingClientRect().top < innerHeight) return;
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

    // Copy curl /api/profile snippet
    document.querySelectorAll('.api-copy-btn').forEach((btn) => {
        const icon = btn.querySelector('i');
        const status = btn.closest('.api-snippet')?.querySelector('.api-copy-status');
        let timer;
        btn.addEventListener('click', async () => {
            const cmd = btn.dataset.copy || '';
            const lang = document.documentElement.lang;
            const copiedText = (typeof I18N !== 'undefined' && I18N[lang]?.copied_api) || 'Copied';
            try {
                await navigator.clipboard.writeText(cmd);
            } catch {
                const ta = document.createElement('textarea');
                ta.value = cmd;
                ta.style.position = 'fixed';
                ta.style.opacity = '0';
                document.body.append(ta);
                ta.select();
                document.execCommand('copy');
                ta.remove();
            }
            if (icon) icon.className = 'ri-check-line';
            if (status) status.textContent = copiedText;
            clearTimeout(timer);
            timer = setTimeout(() => {
                if (icon) icon.className = 'ri-file-copy-line';
                if (status) status.textContent = '';
            }, 2000);
        });
    });
})();
