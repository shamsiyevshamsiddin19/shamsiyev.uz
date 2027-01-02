"use strict";
// Generate all 11 detailed trilingual architecture case study pages in projects/*.html
const fs = require("node:fs");
const path = require("node:path");
const { CASE_STUDIES } = require("./case-studies-data.js");
const { EXTRAS } = require("./case-studies-extras.js");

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

// Upgrade flat diagram background with a subtle technical dot grid pattern.
function enhanceDiagram(svg, id) {
    const pattern = `<pattern id="${id}-dot" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1" fill="#1f1f1f"/></pattern>`;
    return svg
        .replace(/<defs>/, `<defs>${pattern}`)
        .replace(/<rect width="860" height="(\d+)" fill="#000"\/>/, `<rect width="860" height="$1" fill="#080808"/><rect width="860" height="$1" fill="url(#${id}-dot)"/>`);
}

const total = String(CASE_STUDIES.length).padStart(2, "0");

const TOC_ITEMS = [
    ["problem", { en: "Problem", ru: "Проблема", uz: "Muammo" }],
    ["architecture", { en: "Architecture", ru: "Архитектура", uz: "Arxitektura" }],
    ["decisions", { en: "Decisions", ru: "Решения", uz: "Qarorlar" }],
    ["modules", { en: "Modules", ru: "Модули", uz: "Modullar" }],
    ["edge-cases", { en: "Edge Cases", ru: "Граничные", uz: "Chekka holat" }],
    ["outcome", { en: "Outcome", ru: "Результат", uz: "Natija" }],
];

CASE_STUDIES.forEach((cs, idx) => {
    const ex = EXTRAS[cs.slug];
    if (!ex) throw new Error(`Missing EXTRAS for ${cs.slug}`);

    const num = String(idx + 1).padStart(2, "0");
    const prev = CASE_STUDIES[(idx - 1 + CASE_STUDIES.length) % CASE_STUDIES.length];
    const next = CASE_STUDIES[(idx + 1) % CASE_STUDIES.length];
    const url = `https://shamsiyev.uz/projects/${cs.slug}.html`;

    const actions = cs.links
        .map((l) => `<a href="${escAttr(l.url)}" target="_blank" rel="noopener" class="${l.primary ? "btn" : "btn btn-ghost"}"><i class="${escAttr(l.icon)}" aria-hidden="true"></i> ${langSpans(l.label, false)}</a>`)
        .join("\n                    ");

    const mediaInner = ex.coverSvg
        ? ex.coverSvg
        : `<img src="${escAttr(ex.coverImage)}" alt="${escAttr(cs.title.en)}" width="640" height="400" loading="eager" decoding="async">`;

    const metricsHtml = ex.metrics
        .map(
            (m) => `            <div class="cs-metric">
                <dt>${langSpans(m.label, false)}</dt>
                <dd>${m.value}</dd>
            </div>`
        )
        .join("\n");

    const tocHtml = TOC_ITEMS.map(
        ([id, label], i) => `                    <a href="#${id}"><span>0${i + 1}</span><span>${langSpans(label, false)}</span></a>`
    ).join("\n");

    const asideListHtml = CASE_STUDIES.map((item, i) => {
        const n = String(i + 1).padStart(2, "0");
        const cls = item.slug === cs.slug ? ' class="current" aria-current="page"' : "";
        return `                    <li><a href="/projects/${item.slug}.html"${cls}><span>${n}</span>${item.shortName}</a></li>`;
    }).join("\n");

    const problemsHtml = cs.problems
        .map(
            (p, i) => `                        <div class="cs-problem-row">
                            <div class="cs-problem-title">
                                <span class="cs-problem-idx">0${i + 1}</span>
                                <h3>${langSpans(ex.problemTitles[i], false)}</h3>
                            </div>
                            <p>${langSpans(p, true)}</p>
                        </div>`
        )
        .join("\n");

    const flowHtml = ex.flow
        .map(
            (st, i) => `                        <div class="cs-flow-step">
                            <div class="cs-flow-num">STEP 0${i + 1}</div>
                            <h3>${langSpans(st.title, false)}</h3>
                            <span class="cs-flow-mod">${st.mod}</span>
                            <p>${langSpans(st.detail, true)}</p>
                        </div>`
        )
        .join("\n");

    const decisionsHtml = cs.decisions
        .map(
            (d, i) => `                        <div class="cs-decision">
                            <div class="cs-decision-head">
                                <h3>${langSpans(d.title, false)}</h3>
                                <span class="cs-code">${d.code}</span>
                            </div>
                            <div class="cs-decision-body">
                                <p>${langSpans(d.body, true)}</p>
                                <div class="cs-tradeoff">
                                    <span class="cs-tradeoff-lbl"><span class="lang-en">Trade-off &amp; Rationale</span><span class="lang-ru" style="display:none">Компромисс и причина</span><span class="lang-uz" style="display:none">Trade-off va sabab</span></span>
                                    ${langSpans(ex.tradeoffs[i], true)}
                                </div>
                            </div>
                        </div>`
        )
        .join("\n");

    const modulesHtml = ex.modules
        .map(
            (m) => `                                <tr>
                                    <td>${m.path}</td>
                                    <td>${langSpans(m.role, true)}</td>
                                    <td>${m.tech}</td>
                                </tr>`
        )
        .join("\n");

    const edgesHtml = ex.edgeCases
        .map(
            (ec) => `                        <div class="cs-edge">
                            <h3>${langSpans(ec.scenario, false)}</h3>
                            <p>${langSpans(ec.handling, true)}</p>
                        </div>`
        )
        .join("\n");

    const outcomeList = cs.outcomeItems.length
        ? `\n                    <ul class="cs-list">\n${cs.outcomeItems.map((it) => `                        <li>${langSpans(it, false)}</li>`).join("\n")}\n                    </ul>`
        : "";

    const jsonLd = JSON.stringify(
        {
            "@context": "https://schema.org",
            "@graph": [
                {
                    "@type": "TechArticle",
                    "@id": `${url}#article`,
                    headline: `${cs.title.en} — Backend Case Study`,
                    description: cs.seoDesc,
                    url,
                    mainEntityOfPage: {
                        "@type": "WebPage",
                        "@id": url,
                    },
                    image: "https://shamsiyev.uz/assets/images/social-preview-v1.png",
                    datePublished: "2026-12-28",
                    dateModified: "2027-01-02",
                    author: {
                        "@type": "Person",
                        "@id": "https://shamsiyev.uz/#person",
                        name: "Shamsiddin Shamsiyev",
                        url: "https://shamsiyev.uz/",
                    },
                    publisher: {
                        "@type": "Person",
                        "@id": "https://shamsiyev.uz/#person",
                        name: "Shamsiddin Shamsiyev",
                        url: "https://shamsiyev.uz/",
                    },
                },
                {
                    "@type": "BreadcrumbList",
                    "@id": `${url}#breadcrumb`,
                    itemListElement: [
                        {
                            "@type": "ListItem",
                            position: 1,
                            name: "Home",
                            item: "https://shamsiyev.uz/",
                        },
                        {
                            "@type": "ListItem",
                            position: 2,
                            name: "Projects",
                            item: "https://shamsiyev.uz/#projects",
                        },
                        {
                            "@type": "ListItem",
                            position: 3,
                            name: cs.shortName,
                            item: url,
                        },
                    ],
                },
            ],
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
    <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">
    <meta property="og:site_name" content="Shamsiddin Shamsiyev">
    <meta property="og:locale" content="en_US">
    <meta property="og:locale:alternate" content="uz_UZ">
    <meta property="og:locale:alternate" content="ru_RU">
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
    <link rel="icon" href="/favicon.svg?v=3" type="image/svg+xml">
    <link rel="icon" href="/favicon-96x96.png" type="image/png" sizes="96x96">
    <link rel="icon" href="/favicon-48x48.png" type="image/png" sizes="48x48">
    <link rel="icon" href="/favicon.ico?v=3" sizes="48x48">
    <link rel="apple-touch-icon" href="/apple-touch-icon.png?v=3" sizes="180x180">
    <link rel="manifest" href="/site.webmanifest">
    <link rel="stylesheet" href="/assets/css/main.min.css?v=41">
    <link rel="stylesheet" href="/assets/css/case-study.css?v=2">
    <link rel="stylesheet" href="/assets/css/colors.css?v=2">
    <style>@media (prefers-reduced-motion: no-preference){@view-transition{navigation:auto}::view-transition-old(root),::view-transition-new(root){animation-duration:180ms}}</style>
</head>
<body>
    <div class="cs-progress" aria-hidden="true"></div>
    <div class="cursor-ring" aria-hidden="true"></div>
    <header class="header doc-toolbar" data-nosnippet>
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

    <main class="cs-shell" id="main">
        <header class="cs-hero">
            <div class="cs-hero-copy">
                <span class="cs-eyebrow"><span class="lang-en">CASE STUDY ${num} / ${total}</span><span class="lang-ru" style="display:none">КЕЙС ${num} / ${total}</span><span class="lang-uz" style="display:none">TAHLIL ${num} / ${total}</span></span>
                <h1>${langSpans(cs.title, true)}</h1>
                <p class="cs-lead">
                    ${langSpans(cs.lead, true)}
                </p>
                <div class="cs-actions">
                    ${actions}
                </div>
            </div>
            <figure class="cs-media">
                <div class="cs-media-frame">
                    ${mediaInner}
                </div>
                <figcaption class="cs-media-cap">${langSpans(ex.coverCaption, false)}</figcaption>
            </figure>
        </header>

        <dl class="cs-metrics">
${metricsHtml}
        </dl>

        <div class="cs-body">
            <aside class="cs-aside" aria-label="Case study navigation" data-nosnippet>
                <div>
                    <div class="cs-aside-label"><span class="lang-en">ON THIS PAGE</span><span class="lang-ru" style="display:none">СОДЕРЖАНИЕ</span><span class="lang-uz" style="display:none">MUNDARIJA</span></div>
                    <nav class="cs-toc">
${tocHtml}
                    </nav>
                </div>
                <dl class="cs-aside-meta">
                    <div>
                        <dt><span class="lang-en">Stack</span><span class="lang-ru" style="display:none">Стек</span><span class="lang-uz" style="display:none">Stek</span></dt>
                        <dd>${cs.stack}</dd>
                    </div>
                    <div>
                        <dt><span class="lang-en">Year</span><span class="lang-ru" style="display:none">Год</span><span class="lang-uz" style="display:none">Yil</span></dt>
                        <dd>${cs.year}</dd>
                    </div>
                    <div>
                        <dt><span class="lang-en">Role</span><span class="lang-ru" style="display:none">Роль</span><span class="lang-uz" style="display:none">Rol</span></dt>
                        <dd>Backend Developer</dd>
                    </div>
                </dl>
                <div class="cs-aside-nav">
                    <div class="cs-aside-label"><span class="lang-en">ALL CASE STUDIES</span><span class="lang-ru" style="display:none">ВСЕ КЕЙСЫ</span><span class="lang-uz" style="display:none">BARCHA TAHLILLAR</span></div>
                    <ul class="cs-aside-list">
${asideListHtml}
                    </ul>
                </div>
            </aside>

            <article class="cs-content">
                <section class="cs-section" id="problem">
                    <div class="cs-sec-head">
                        <span class="cs-sec-num">01</span>
                        <h2><span class="lang-en">Problem &amp; Constraints</span><span class="lang-ru" style="display:none">Проблема и ограничения</span><span class="lang-uz" style="display:none">Muammo va cheklovlar</span></h2>
                    </div>
                    <p>${langSpans(cs.problemIntro, true)}</p>
                    <div class="cs-problem-grid">
${problemsHtml}
                    </div>
                </section>

                <section class="cs-section" id="architecture">
                    <div class="cs-sec-head">
                        <span class="cs-sec-num">02</span>
                        <h2><span class="lang-en">Architecture &amp; Request Flow</span><span class="lang-ru" style="display:none">Архитектура и поток запросов</span><span class="lang-uz" style="display:none">Arxitektura va so‘rov oqimi</span></h2>
                    </div>
                    <div class="cs-diagram">
                        ${enhanceDiagram(cs.diagram, cs.slug)}
                    </div>
                    <p class="cs-diagram-caption">${langSpans(cs.diagramCaption, false)}</p>
                    <div class="cs-flow-heading"><span class="lang-en">EXECUTION FLOW</span><span class="lang-ru" style="display:none">ПОШАГОВЫЙ ПОТОК</span><span class="lang-uz" style="display:none">BOSQICHMA-BOSQICH OQIM</span></div>
                    <div class="cs-flow">
${flowHtml}
                    </div>
                </section>

                <section class="cs-section" id="decisions">
                    <div class="cs-sec-head">
                        <span class="cs-sec-num">03</span>
                        <h2><span class="lang-en">Engineering Decisions &amp; Trade-offs</span><span class="lang-ru" style="display:none">Решения и компромиссы</span><span class="lang-uz" style="display:none">Texnik qarorlar va trade-off’lar</span></h2>
                    </div>
                    <div class="cs-decisions">
${decisionsHtml}
                    </div>
                </section>

                <section class="cs-section" id="modules">
                    <div class="cs-sec-head">
                        <span class="cs-sec-num">04</span>
                        <h2><span class="lang-en">Module Breakdown</span><span class="lang-ru" style="display:none">Структура модулей</span><span class="lang-uz" style="display:none">Modullar tuzilmasi</span></h2>
                    </div>
                    <div class="cs-table-wrap">
                        <table class="cs-table">
                            <thead>
                                <tr>
                                    <th><span class="lang-en">Module / Path</span><span class="lang-ru" style="display:none">Модуль / Путь</span><span class="lang-uz" style="display:none">Modul / Yo‘l</span></th>
                                    <th><span class="lang-en">Responsibility</span><span class="lang-ru" style="display:none">Назначение</span><span class="lang-uz" style="display:none">Vazifasi</span></th>
                                    <th><span class="lang-en">Tech</span><span class="lang-ru" style="display:none">Технология</span><span class="lang-uz" style="display:none">Texnologiya</span></th>
                                </tr>
                            </thead>
                            <tbody>
${modulesHtml}
                            </tbody>
                        </table>
                    </div>
                </section>

                <section class="cs-section" id="edge-cases">
                    <div class="cs-sec-head">
                        <span class="cs-sec-num">05</span>
                        <h2><span class="lang-en">Security &amp; Edge Cases</span><span class="lang-ru" style="display:none">Безопасность и граничные случаи</span><span class="lang-uz" style="display:none">Xavfsizlik va chekka holatlar</span></h2>
                    </div>
                    <div class="cs-edges">
${edgesHtml}
                    </div>
                </section>

                <section class="cs-section" id="outcome">
                    <div class="cs-sec-head">
                        <span class="cs-sec-num">06</span>
                        <h2><span class="lang-en">${cs.outcomeTitle.en.replace(/^04 · /, "")}</span><span class="lang-ru" style="display:none">${cs.outcomeTitle.ru.replace(/^04 · /, "")}</span><span class="lang-uz" style="display:none">${cs.outcomeTitle.uz.replace(/^04 · /, "")}</span></h2>
                    </div>
                    <p>${langSpans(cs.outcomeIntro, true)}</p>${outcomeList}
                    <div class="cs-deploy">
                        <span class="cs-deploy-lbl"><span class="lang-en">Deployment</span><span class="lang-ru" style="display:none">Развёртывание</span><span class="lang-uz" style="display:none">Ishga tushirish</span></span>
                        <span class="cs-deploy-val">${langSpans(ex.deployment, false)}</span>
                    </div>
                </section>
            </article>
        </div>

        <nav class="cs-pager" aria-label="Previous and next case studies" data-nosnippet>
            <a href="/projects/${prev.slug}.html">
                <span class="cs-pager-dir"><i class="ri-arrow-left-line" aria-hidden="true"></i> <span class="lang-en">Previous</span><span class="lang-ru" style="display:none">Предыдущий</span><span class="lang-uz" style="display:none">Oldingi</span></span>
                <span class="cs-pager-title">${prev.shortName}</span>
                <span class="cs-pager-stack">${prev.stack}</span>
            </a>
            <a href="/projects/${next.slug}.html">
                <span class="cs-pager-dir"><span class="lang-en">Next</span><span class="lang-ru" style="display:none">Следующий</span><span class="lang-uz" style="display:none">Keyingi</span> <i class="ri-arrow-right-line" aria-hidden="true"></i></span>
                <span class="cs-pager-title">${next.shortName}</span>
                <span class="cs-pager-stack">${next.stack}</span>
            </a>
        </nav>

        <footer class="cs-footer">
            <span>Shamsiddin Shamsiyev · Backend Developer</span>
            <div class="cs-footer-links">
                <a href="/#projects"><span class="lang-en">All projects</span><span class="lang-ru" style="display:none">Все проекты</span><span class="lang-uz" style="display:none">Barcha loyihalar</span></a>
                <a href="/resume.html"><span class="lang-en">Resume</span><span class="lang-ru" style="display:none">Резюме</span><span class="lang-uz" style="display:none">Rezyume</span></a>
                <a href="mailto:shamsiyevshamsiddin19@gmail.com"><i class="ri-mail-line" aria-hidden="true"></i> shamsiyevshamsiddin19@gmail.com</a>
            </div>
        </footer>
    </main>

    <script src="/assets/js/i18n.min.js?v=18" defer></script>
    <script src="/assets/js/cursor.min.js?v=3" defer></script>
    <script src="/assets/js/commands.min.js?v=5" defer></script>
    <script src="/assets/js/case-study.min.js?v=1" defer></script>
</body>
</html>
`;

    fs.writeFileSync(path.join(outDir, `${cs.slug}.html`), html, "utf8");
});

console.log(`Generated ${CASE_STUDIES.length} detailed case study pages in projects/`);
