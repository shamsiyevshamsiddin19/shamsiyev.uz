"use strict";
(function () {
    const ring = document.querySelector('.cursor-ring');
    if (!ring || !window.PointerEvent || !window.matchMedia) return;

    const enabled = matchMedia('(any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference) and (forced-colors: none)');
    const native = 'input, textarea, select, [contenteditable]:not([contenteditable="false"]), dialog, iframe, button:disabled';
    const interactive = 'a[href], button, summary, [role="button"], .pcard';
    const maxOffset = 4; // px
    const dampingTime = 32; // ms
    let active = false, frame = 0, lastTime = 0;
    let x = 0, y = 0, dx = 0, dy = 0;

    function stop() {
        if (!active) return;
        cancelAnimationFrame(frame);
        frame = 0;
        active = false;
        document.body.classList.remove('cursor-ready');
        ring.classList.remove('over-action', 'pressed');
    }

    // Markaz sichqoncha bilan birga yuradi. Faqat tashqi halqa sekinlashadi.
    function draw(time) {
        const decay = Math.exp(-Math.max(0, time - lastTime) / dampingTime);
        lastTime = time;
        const distance = Math.hypot(dx, dy);
        const factor = distance ? Math.min(decay, maxOffset / distance) : 0;
        if (distance * factor < 0.1) {
            dx = dy = 0;
            frame = 0;
        } else {
            dx *= factor;
            dy *= factor;
            frame = requestAnimationFrame(draw);
        }
        ring.style.setProperty('--offset', `${dx}px ${dy}px`);
    }

    function track(event) {
        // Drag yoki Tab tugagach brauzer o‘zi yuborgan pointerover kursorni yoqmasin.
        if (event.type === 'pointerover' && !active) return;
        if (event.pointerType !== 'mouse' || !enabled.matches || document.hidden ||
            event.target.closest(native)) {
            stop();
            return;
        }

        const pressed = (event.buttons & 1) !== 0;
        if (!active || pressed) {
            dx = dy = 0;
            ring.style.setProperty('--offset', '0px 0px');
        } else {
            dx += x - event.clientX;
            dy += y - event.clientY;
            if (!frame && (dx || dy)) {
                lastTime = performance.now();
                frame = requestAnimationFrame(draw);
            }
        }

        x = event.clientX;
        y = event.clientY;
        ring.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        ring.classList.toggle('over-action', !!event.target.closest(interactive));
        ring.classList.toggle('pressed', pressed);
        if (!active) {
            active = true;
            document.body.classList.add('cursor-ready');
        }
    }

    // Sahifa aylanganda ham sichqoncha ostidagi yangi elementni hisobga olamiz.
    for (const type of ['pointerover', 'pointermove', 'pointerdown', 'pointerup']) {
        document.addEventListener(type, track, { passive: true, capture: true });
    }
    document.addEventListener('pointerleave', stop);
    document.addEventListener('pointercancel', stop);
    document.addEventListener('dragstart', stop);
    document.addEventListener('visibilitychange', stop);
    document.addEventListener('keydown', event => {
        if (event.key === 'Tab') stop();
    });
    window.addEventListener('blur', stop);
    window.addEventListener('pagehide', stop);
    enabled.addEventListener('change', () => {
        if (!enabled.matches) stop();
    });
})();
