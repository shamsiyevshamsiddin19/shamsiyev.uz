"use strict";
// Generate the accessible, script-free lists from the same data used by the 3D decks.
const fs = require("node:fs");
const { PROJECTS, CERTIFICATES, pick, esc, certificateDate } = require("../assets/js/showcase.js");
let html = fs.readFileSync("index.html", "utf8");
for (const [key, entries] of [["projects", PROJECTS], ["certificates", CERTIFICATES]]) {
    const begin = "<!-- fallback:" + key + " -->";
    const end = "<!-- /fallback:" + key + " -->";
    const start = html.indexOf(begin), stop = html.indexOf(end);
    if (start < 0 || stop <= start) throw new Error("Missing fallback markers for " + key);
    const items = entries.map(item => {
        const label = pick(item.title, "en");
        const detail = item.date ? certificateDate(item.date, "en") + " · " + pick(item.issuer, "en") : pick(item.desc, "en");
        const url = item.link || item.image;
        return '                    <li><a href="' + esc(url) + '">' + esc(label) + '</a><p>' + esc(detail) + '</p></li>';
    });
    const list = ["", "            <noscript>", '                <ul class="static-list">', ...items,
        "                </ul>", "            </noscript>", "            "].join("\n");
    html = html.slice(0, start + begin.length) + list + html.slice(stop);
}
fs.writeFileSync("index.html", html);
