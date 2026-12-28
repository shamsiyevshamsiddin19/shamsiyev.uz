"use strict";
// Generate all trilingual architecture case study pages in projects/*.html
const fs = require("node:fs");
const path = require("node:path");
const { CASE_STUDIES } = require("./case-studies-data.js");

const outDir = path.join(process.cwd(), "projects");
fs.mkdirSync(outDir, { recursive: true });

function escAttr(str) {
    return String(str)
        .replace(/&/g, "&amp;")
        .replace(/"/g, "&quot;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
}

function langSpans(obj, withLangAttr) {
    const la = (l) => (withLangAttr ? ` lang="${l}"` : "");
    return `<span class="lang-en"${la("en")}>${obj.en}</span><span class="lang-ru"${la("ru")} style="display:none">${obj.ru}</span><span class="lang-uz"${la("uz")} style="display:none">${obj.uz}</span>`;
}

const total = String(CASE_STUDIES.length).padStart(2, "0");

CASE_STUDIES.forEach((cs, idx) => {
    const num = String(idx + 1).padStart(2, "0");
    const prev = CASE_STUDIES[(idx - 1 + CASE_STUDIES.length) % CASE_STUDIES.length];
    const next = CASE_STUDIES[(idx + 1) % CASE_STUDIES.length];
    const url = `https://shamsiyev.uz/projects/${cs.slug}.html`;

    const actions = cs.links
        .map((l) => `<a href="${escAttr(l.url)}" target="_blank" rel="noopener" class="${l.primary ? "btn" : "btn btn-ghost"}"><i class="${escAttr(l.icon)}" aria-hidden="true"></i> ${langSpans(l.label, false)}</a>`)
        .join("\n                    ");

    const problems = cs.problems
        .map((p) => `                    <li>${langSpans(p, true)}</li>`)
        .join("\n");

    const decisions = cs.decisions
        .map(
            (d) => `                    <div class="cs-decision">
                        <div class="cs-decision-head">
                            <h3>${langSpans(d.title, false)}</h3>
                            <span class="cs-code">${d.code}</span>
                        </div>
                        <p>
                            ${langSpans(d.body, true)}
                        </p>
                    </div>`
        )
        .join("\n");

    const outcomeList = cs.outcomeItems.length
        ? `\n                <ul class="cs-list">\n${cs.outcomeItems.map((it) => `                    <li>${langSpans(it, false)}</li>`).join("\n")}\n                </ul>`
        : "";

    const jsonLd = JSON.stringify(
        {
            "@context": "https://schema.org",
            "@type": "TechArticle",
            headline: `${cs.title.en} — Backend Case Study`,
            description: cs.seoDesc,
            url,
            datePublished: "2026-12-28",
            dateModified: "2026-12-28",
            author: {
                "@type": "Person",
                name: "Shamsiddin Shamsiyev",
                url: "https://shamsiyev.uz/",
            },
        },
        null,
        2
    );

    const html = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${escAttr(cs.seoTitle)}</title>
    <meta name="description" content="${escAttr(cs.seoDesc)}">
    <meta property="og:title" content="${escAttr(cs.seoTitle)}">
    <meta property="og:description" content="${escAttr(cs.seoDesc)}">
    <meta property="og:url" content="${escAttr(url)}">
    <meta property="og:type" content="article">
    <meta property="og:image" content="https://shamsiyev.uz/assets/images/social-preview-v1.png">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${escAttr(cs.seoTitle)}">
    <meta name="twitter:description" content="${escAttr(cs.seoDesc)}">
    <meta name="twitter:image" content="https://shamsiyev.uz/assets/images/social-preview-v1.png">
    <meta name="theme-color" content="#000000">
    <link rel="canonical" href="${escAttr(url)}">
    <script type="application/ld+json">
${jsonLd}
    </script>
    <link rel="preload" as="font" href="/assets/fonts/QGYvz_MVcBeNP4NJtEtq.woff2" type="font/woff2" crossorigin>
    <link rel="stylesheet" href="/assets/fonts/fonts.css">
    <link rel="stylesheet" href="/assets/css/icons.css">
    <link rel="icon" href="/favicon.ico" sizes="any">
    <link rel="icon" href="/favicon.svg" type="image/svg+xml">
    <link rel="apple-touch-icon" href="/apple-touch-icon.png">
    <link rel="stylesheet" href="/assets/css/main.min.css?v=37">
    <link rel="stylesheet" href="/assets/css/case-study.css?v=1">
    <link rel="stylesheet" href="/assets/css/colors.css?v=2">
    <style>@media (prefers-reduced-motion: no-preference){@view-transition{navigation:auto}::view-transition-old(root),::view-transition-new(root){animation-duration:180ms}}</style>
</head>
<body>
    <div class="cursor-ring" aria-hidden="true"></div>
    <header class="header doc-toolbar">
        <a href="/#projects" class="back-btn"><i class="ri-arrow-left-line" aria-hidden="true"></i> <span class="lang-en">PROJECTS</span><span class="lang-ru" style="display:none">ПРОЕКТЫ</span><span class="lang-uz" style="display:none">LOYIHALAR</span></a>
        <div class="doc-actions">
            <div class="lang-switcher" id="langSwitcher" role="group" data-i18n-label="language" data-active="en">
                <button class="lang-btn active" data-lang="en" type="button">EN</button>
                <span style="color:#444">/</span>
                <button class="lang-btn" data-lang="ru" type="button">RU</button>
                <span style="color:#444">/</span>
                <button class="lang-btn" data-lang="uz" type="button">UZ</button>
            </div>
        </div>
    </header>

    <main class="cs-main" id="main">
        <article>
            <header class="cs-hero">
                <span class="cs-eyebrow"><span class="lang-en">CASE STUDY ${num} / ${total}</span><span class="lang-ru" style="display:none">КЕЙС ${num} / ${total}</span><span class="lang-uz" style="display:none">TAHLIL ${num} / ${total}</span></span>
                <h1>${langSpans(cs.title, true)}</h1>
                <p class="cs-lead">
                    ${langSpans(cs.lead, true)}
                </p>

                <dl class="cs-meta">
                    <div>
                        <dt><span class="lang-en">Stack</span><span class="lang-ru" style="display:none">Стек</span><span class="lang-uz" style="display:none">Stek</span></dt>
                        <dd>${cs.stack}</dd>
                    </div>
                    <div>
                        <dt><span class="lang-en">Year</span><span class="lang-ru" style="display:none">Год</span><span class="lang-uz" style="display:none">Yil</span></dt>
                        <dd>${cs.year}</dd>
                    </div>
                    <div>
                        <dt>${langSpans(cs.metricLabel, false)}</dt>
                        <dd>${langSpans(cs.metricValue, false)}</dd>
                    </div>
                </dl>

                <div class="cs-actions">
                    ${actions}
                </div>
            </header>

            <section class="cs-section">
                <h2><span class="lang-en">01 · Problem &amp; Constraints</span><span class="lang-ru" style="display:none">01 · Проблема и ограничения</span><span class="lang-uz" style="display:none">01 · Muammo va cheklovlar</span></h2>
                <p>
                    ${langSpans(cs.problemIntro, true)}
                </p>
                <ul class="cs-list">
${problems}
                </ul>
            </section>

            <section class="cs-section">
                <h2><span class="lang-en">02 · Architecture</span><span class="lang-ru" style="display:none">02 · Архитектура</span><span class="lang-uz" style="display:none">02 · Arxitektura</span></h2>
                <div class="cs-diagram">
                    ${cs.diagram}
                </div>
                <p class="cs-diagram-caption">
                    ${langSpans(cs.diagramCaption, false)}
                </p>
            </section>

            <section class="cs-section">
                <h2><span class="lang-en">03 · Key Engineering Decisions</span><span class="lang-ru" style="display:none">03 · Ключевые решения</span><span class="lang-uz" style="display:none">03 · Asosiy texnik qarorlar</span></h2>
                <div class="cs-decisions">
${decisions}
                </div>
            </section>

            <section class="cs-section">
                <h2>${langSpans(cs.outcomeTitle, false)}</h2>
                <p>
                    ${langSpans(cs.outcomeIntro, true)}
                </p>${outcomeList}
            </section>
        </article>

        <nav class="cs-pager" aria-label="Case study navigation">
            <a href="/projects/${prev.slug}.html"><i class="ri-arrow-left-line" aria-hidden="true"></i> ${prev.shortName}</a>
            <a href="/#projects" class="cs-pager-all"><span class="lang-en">All projects</span><span class="lang-ru" style="display:none">Все проекты</span><span class="lang-uz" style="display:none">Barcha loyihalar</span></a>
            <a href="/projects/${next.slug}.html">${next.shortName} <i class="ri-arrow-right-line" aria-hidden="true"></i></a>
        </nav>

        <footer class="cs-footer">
            <span>Shamsiddin Shamsiyev · Backend Developer</span>
            <a href="mailto:shamsiyevshamsiddin19@gmail.com"><i class="ri-mail-line" aria-hidden="true"></i> shamsiyevshamsiddin19@gmail.com</a>
        </footer>
    </main>

    <script src="/assets/js/i18n.min.js?v=13" defer></script>
    <script src="/assets/js/cursor.min.js?v=3" defer></script>
    <script src="/assets/js/commands.min.js?v=3" defer></script>
</body>
</html>
`;

    fs.writeFileSync(path.join(outDir, `${cs.slug}.html`), html, "utf8");
});

console.log(`Generated ${CASE_STUDIES.length} case study pages in projects/`);
