"use strict";
// Ease to the last pointer position, then stop scheduling frames.
(function () {
    const ring = document.querySelector('.cursor-ring');
    const enabled = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
    if (!ring) return;
    const classes = document.body.classList;
    let x = 0, y = 0, targetX = 0, targetY = 0, frame = 0;
    function stop() {
        cancelAnimationFrame(frame);
        frame = 0;
        classes.remove('cursor-active', 'cursor-down', 'cursor-ready');
    }
    function draw() {
        const settled = Math.hypot(targetX - x, targetY - y) < 0.25;
        x = settled ? targetX : x + (targetX - x) * 0.18;
        y = settled ? targetY : y + (targetY - y) * 0.18;
        ring.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        frame = settled ? 0 : requestAnimationFrame(draw);
    }
    window.addEventListener('mousemove', e => {
        if (!enabled.matches || document.hidden) return;
        targetX = e.clientX;
        targetY = e.clientY;
        if (!classes.contains('cursor-active')) {
            x = targetX;
            y = targetY;
            classes.add('cursor-ready', 'cursor-active');
        }
        if (!frame) frame = requestAnimationFrame(draw);
    }, { passive: true });
    enabled.addEventListener('change', stop);
    document.addEventListener('visibilitychange', stop);
    document.addEventListener('mouseleave', stop);
    window.addEventListener('blur', stop);
    document.addEventListener('mousedown', () => {
        if (enabled.matches) classes.add('cursor-down');
    });
    document.addEventListener('mouseup', () => classes.remove('cursor-down'));
})();
