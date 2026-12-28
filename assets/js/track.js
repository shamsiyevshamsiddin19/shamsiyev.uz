"use strict";
// A random daily browser key counts repeat views without retaining a permanent ID.
(function () {
    const pages = { "/": "home", "/index.html": "home", "/cv": "cv", "/cv.html": "cv",
        "/resume": "resume", "/resume.html": "resume" };
    const page = pages[location.pathname];
    if (location.hostname !== "shamsiyev.uz" || !page) return;
    let id = "anonymous";
    try {
        localStorage.removeItem("sh_vid");
        const day = new Date().toISOString().slice(0, 10);
        const saved = localStorage.getItem("sh_daily") || "";
        if (saved.startsWith(day + ".") && /^[0-9a-f]{24}$/.test(saved.slice(11))) {
            id = saved.slice(11);
        } else {
            const bytes = crypto.getRandomValues(new Uint8Array(12));
            const key = Array.from(bytes, n => n.toString(16).padStart(2, "0")).join("");
            localStorage.setItem("sh_daily", day + "." + key);
            id = key;
        }
    } catch { /* Storage disabled: count only the page view. */ }
    function visit() {
        fetch("/api/track", {
            method: "POST", keepalive: true, credentials: "omit", referrerPolicy: "no-referrer",
            headers: { "X-Portfolio-Page": page, "X-Portfolio-Visitor": id }
        }).catch(() => {});
    }
    if (document.prerendering) document.addEventListener("prerenderingchange", visit, { once: true });
    else visit();
})();
