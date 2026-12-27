// A twisted ribbon in 3D, projected onto a transparent canvas behind the heading.
(() => {
    const canvas = document.querySelector('.hero-orbit');
    const hero = canvas?.closest('.hero');
    const ctx = canvas?.getContext('2d');
    if (!hero || !ctx) return;

    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const tau = 2 * Math.PI;
    const { sin, cos } = Math;
    let width, height, rx, ry, ink, samples, strands;
    let x = 0, y = 0, aimX = 0, aimY = 0, scroll = 0;
    let light = false, slowFrames = 0;
    let visible = false, frame = 0, last = 0, time = 0;

    function resize() {
        width = canvas.clientWidth;
        height = canvas.clientHeight;
        if (!width || !height) return;
        const small = width < 700;
        const scale = Math.min(devicePixelRatio || 1, light ? 1 : small ? 2 : 1.5,
            Math.sqrt((light ? 920000 : 2500000) / (width * height)));
        canvas.width = Math.round(width * scale);
        canvas.height = Math.round(height * scale);
        ctx.setTransform(canvas.width / width, 0, 0, canvas.height / height,
            canvas.width / 2, canvas.height * 0.51);
        rx = width * (small ? 0.49 : 0.412);
        ry = height * (small ? 0.296 : 0.314);
        strands = light ? 15 : small ? 19 : 29;
        samples = light ? 104 : small ? 120 : 180;
        ink = ctx.createLinearGradient(-rx, 0, rx, 0);
        ink.addColorStop(0, '#51caff');
        ink.addColorStop(0.36, '#768fff');
        ink.addColorStop(0.62, '#b792ff');
        ink.addColorStop(1, '#fa75bb');
    }

    // Each cross-section has a radial axis and a depth axis. Twisting them
    // makes the strands converge at a fold and fan out on the opposite side.
    function crossSection(section, a, phase) {
        const twist = 2 * a + phase + 0.55 * sin(3 * a - phase);
        const radius = 1 + 0.07 * sin(3 * a - phase) + 0.04 * cos(2 * a + phase);
        const radial = 0.145 * cos(twist);
        const depth = 0.21 * sin(twist);
        const c = cos(a), s = sin(a);
        section[0] = radius * c;
        section[1] = radius * s - 0.32 * c + 0.09 * cos(3 * a + phase);
        section[2] = 0.66 * s + 0.18 * sin(2 * a - phase);
        section[3] = radial * c;
        section[4] = radial * s + 0.18 * sin(twist);
        section[5] = depth;
    }

    // Pitch, yaw, then perspective divide. Reuse the projection for every
    // filament and for the small points of light travelling along the surface.
    let cp, sp, cy, sy, px, py, zoom;
    function project(ring, u) {
        const a = ring[0] + u * ring[3];
        const b = ring[1] + u * ring[4];
        const c = ring[2] + u * ring[5];
        const z = c * cy - a * sy;
        zoom = 4.8 / (4.8 - (b * sp + z * cp));
        px = (a * cy + c * sy) * rx * zoom;
        py = (b * cp - z * sp) * ry * zoom;
    }

    const point = new Float32Array(6);
    const rings = Array.from({ length: 180 }, () => new Float32Array(6));
    function draw() {
        ctx.clearRect(-width / 2 - 1, -height * 0.51 - 1, width + 2, height + 2);
        const phase = time * 0.36;
        const pitch = 0.08 * sin(time * 0.28) + y * 0.17 + scroll * 0.48;
        const yaw = 0.12 * cos(time * 0.24) + x * 0.21;
        cp = cos(pitch); sp = sin(pitch); cy = cos(yaw); sy = sin(yaw);
        for (let i = 0; i < samples; ++i) {
            crossSection(rings[i], i * tau / samples, phase);
        }
        ctx.strokeStyle = ink;
        ctx.globalCompositeOperation = 'lighter';
        for (let j = 0; j < strands; ++j) {
            const u = 2 * j / (strands - 1) - 1;
            ctx.beginPath();
            for (let i = 0; i < samples; ++i) {
                project(rings[i], u);
                ctx.lineTo(px, py);
            }
            ctx.closePath();
            ctx.globalAlpha = j % 7 === 0 ? 0.36 : 0.195 + 0.055 * cos(j + phase);
            ctx.lineWidth = j % 7 === 0 ? 1 : 0.7;
            ctx.stroke();
        }

        for (let i = 0; i < strands * 2; ++i) {
            const angle = i * 2.4 + time * (0.09 + (i % 5) * 0.022);
            crossSection(point, angle, phase);
            project(point, sin(i * 12.7) * (i % 3 ? 1 : 1.6));
            const r = (i % 9 === 0 ? 2.3 : 0.65 + 0.45 * cos(i)) * zoom;
            ctx.globalAlpha = 0.55 + 0.28 * sin(time * 1.4 + i);
            if (i % 9 === 0) {
                const halo = ctx.createRadialGradient(px, py, 0, px, py, r * 8);
                halo.addColorStop(0, px < 0 ? '#63cfff' : '#f091ff');
                halo.addColorStop(0.3, px < 0 ? '#429aff56' : '#cd63fe56');
                halo.addColorStop(1, '#804cfc00');
                ctx.fillStyle = halo;
                ctx.fillRect(px - r * 8, py - r * 8, r * 16, r * 16);
            }
            ctx.beginPath();
            ctx.arc(px, py, r, 0, tau);
            ctx.fillStyle = '#ebf5ff';
            ctx.fill();
        }
    }

    function tick(now) {
        frame = requestAnimationFrame(tick);
        if (last && now - last < 1000 / 30 - 1) return;
        // Adapt once on sustained frame drops, ignoring startup and idle gaps.
        if (!light && time > 1 && last) {
            slowFrames = now - last > 56 ? slowFrames + 1 : Math.max(0, slowFrames - 1);
            if (slowFrames >= 10) {
                light = true;
                resize();
            }
        }
        const dt = last ? Math.min((now - last) / 1000, 0.08) : 0;
        last = now;
        time += dt;
        const easing = 1 - Math.exp(-6 * dt);
        x += (aimX - x) * easing;
        y += (aimY - y) * easing;
        scroll += (Math.min(1, Math.max(0, window.scrollY / height)) - scroll) * easing;
        draw();
    }
    function sync() {
        const play = visible && !document.hidden && !motion.matches &&
            !document.body.classList.contains('drawer-open') && width && height;
        if (play && !frame) frame = requestAnimationFrame(tick);
        if (!play && frame) {
            cancelAnimationFrame(frame);
            frame = last = 0;
        }
    }
    hero.addEventListener('pointermove', e => {
        if (e.pointerType === 'touch' || !frame) return;
        aimX = 2 * e.clientX / width - 1;
        aimY = 2 * (e.clientY + window.scrollY) / height - 1;
    }, { passive: true });
    hero.addEventListener('pointerleave', () => { aimX = aimY = 0; });
    new ResizeObserver(() => { resize(); sync(); }).observe(hero);
    new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        sync();
    }).observe(hero);
    new MutationObserver(sync).observe(document.body, { attributes: true, attributeFilter: ['class'] });
    document.addEventListener('visibilitychange', sync);
    motion.addEventListener('change', sync);
})();
