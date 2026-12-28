"use strict";
(function () {
    const progress = document.querySelector(".cs-progress");
    const tocLinks = [...document.querySelectorAll('.cs-toc a[href^="#"]')];
    const sections = tocLinks
        .map((link) => document.getElementById(link.getAttribute("href").slice(1)))
        .filter(Boolean);

    if (progress) {
        let ticking = false;
        const update = () => {
            const max = document.documentElement.scrollHeight - window.innerHeight;
            const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
            progress.style.transform = `scaleX(${ratio.toFixed(4)})`;
            ticking = false;
        };
        const onScroll = () => {
            if (!ticking) {
                ticking = true;
                requestAnimationFrame(update);
            }
        };
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll, { passive: true });
        update();
    }

    if (sections.length && typeof IntersectionObserver !== "undefined") {
        const setActive = (id) => {
            tocLinks.forEach((link) => {
                const active = link.getAttribute("href") === `#${id}`;
                link.classList.toggle("active", active);
                if (active) link.setAttribute("aria-current", "location");
                else link.removeAttribute("aria-current");
            });
        };
        setActive(sections[0].id);

        const visible = new Set();
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) visible.add(entry.target.id);
                    else visible.delete(entry.target.id);
                });
                const current = sections.find((sec) => visible.has(sec.id));
                if (current) setActive(current.id);
            },
            { rootMargin: "-18% 0px -65% 0px", threshold: 0 }
        );
        sections.forEach((sec) => observer.observe(sec));
    }
})();
