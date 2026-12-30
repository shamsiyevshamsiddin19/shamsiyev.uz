"""Uch tildagi Word nusxalaridan sahifa va versiyalangan yuklash havolalarini yig‘ish."""
from hashlib import sha256
from html import escape
from pathlib import Path
from xml.etree import ElementTree as ET
from zipfile import ZipFile

ROOT = Path(__file__).resolve().parents[1]
LANGS = {
    'en': ('Download résumé', 'Case study', 'English'),
    'ru': ('Скачать резюме', 'Кейс', 'Русский'),
    'uz': ('Rezyumeni yuklab olish', 'Loyiha tahlili', 'O‘zbekcha'),
}
W = '{http://schemas.openxmlformats.org/wordprocessingml/2006/main}'
RID = '{http://schemas.openxmlformats.org/officeDocument/2006/relationships}id'


def file_path(lang, ext):
    return Path(f'assets/docs/resume/shamsiddin-shamsiyev-{lang}.{ext}')


def downloads(lang):
    links = []
    for ext in ('pdf', 'docx'):
        path = file_path(lang, ext)
        version = sha256((ROOT / path).read_bytes()).hexdigest()[:12]
        label = f'{LANGS[lang][0]} ({ext.upper()})'
        links.append(f'<a href="{path}?v={version}" download aria-label="{label}">'
                     f'<i class="ri-download-line" aria-hidden="true"></i>{ext.upper()}</a>')
    return ''.join(links)


def article(lang):
    with ZipFile(ROOT / file_path(lang, 'docx')) as doc:
        rels = {item.get('Id'): item.get('Target') for item in
                ET.fromstring(doc.read('word/_rels/document.xml.rels'))}
        nodes = ET.fromstring(doc.read('word/document.xml')).findall(f'{W}body/{W}p')
    # Ushbu shablonda sarlavhalar va ustunlar tartibi barcha tillarda bir xil.
    if len(nodes) != 31 or any(nodes[i].find(f'{W}pPr/{W}pStyle').get(W+'val') != 'Heading1'
                               for i in (4, 6, 17, 24)):
        raise ValueError(f'{lang}: Word shablonini tekshiring')
    lines = [escape(''.join(t.text or '' for t in p.iter(W+'t'))) for p in nodes]

    def columns(i):
        left, right = lines[i].split('\t')
        return left.rsplit(' (', 1)[0] if nodes[i].find(W+'hyperlink') is not None else left, right

    def link(node, icon='', label=None):
        href = rels[node.get(RID)]
        if not href.startswith(('https://', 'tel:', 'mailto:')):
            raise ValueError(href)
        text = label or escape(''.join(node.itertext()))
        symbol = f'<i class="ri-{icon}" aria-hidden="true"></i>' if icon else ''
        return f'<a href="{escape(href)}">{symbol}{text}</a>'

    def contacts(i, icons):
        links = nodes[i].findall(W+'hyperlink')
        if len(links) != len(icons):
            raise ValueError(f'{lang}: aloqa havolalari')
        return '<div>' + ''.join(link(n, icon) for n, icon in zip(links, icons)) + '</div>'

    def project(i, slug):
        title, date = columns(i)
        stack, _ = columns(i+1)
        site = link(nodes[i].find(W+'hyperlink'), 'external-link-line')
        repo = link(nodes[i+1].find(W+'hyperlink'), 'github-line')
        points = ''.join(f'<li>{item}</li>' for item in lines[i+2:i+5])
        return f'''<article class="doc-item">
                <div class="doc-item-header"><h3>{title}</h3><span class="date">{date}</span></div>
                <div class="project-meta"><p>{stack}</p><div class="project-links">{site}{repo}</div></div>
                <ul class="doc-list">{points}</ul>
                <a class="study" href="/projects/{slug}.html">{LANGS[lang][1]} <i class="ri-arrow-right-line" aria-hidden="true"></i></a>
            </article>'''

    def school(i):
        name, city = columns(i)
        degree, date = columns(i+1)
        site = nodes[i].find(W+'hyperlink')
        if site is not None:
            name = link(site, label=name) + ' <i class="ri-external-link-line" aria-hidden="true"></i>'
        return f'''<div class="doc-item">
                <div class="doc-item-header"><h3>{name}</h3><span class="place">{city}</span></div>
                <div class="doc-item-header"><p>{degree}</p><span class="date">{date}</span></div>
            </div>'''

    skills = []
    for row in lines[25:]:
        key, value = row.split(': ', 1)
        skills.append(f'<div><dt>{key}</dt><dd>{value}</dd></div>')
    return f'''<article class="doc-container lang-{lang}" lang="{lang}"{hidden(lang)}>
        <header class="doc-header">
            <h1>{lines[0].title()}</h1>
            <p>{lines[1]}</p>
            <address class="contact-row">
                {contacts(2, ('linkedin-box-line', 'phone-line', 'github-line'))}
                {contacts(3, ('mail-line', 'telegram-line', 'global-line'))}
            </address>
        </header>
        <section class="doc-section"><h2>{lines[4]}</h2><p>{lines[5]}</p></section>
        <section class="doc-section projects">
            <h2>{lines[6]}</h2>
            {project(7, 'profur')}
            {project(12, 'wstore')}
        </section>
        <section class="doc-section education">
            <h2>{lines[17]}</h2>
            {school(18)}
            {school(20)}
            {school(22)}
        </section>
        <section class="doc-section"><h2>{lines[24]}</h2><dl>{''.join(skills)}</dl></section>
    </article>'''


def hidden(lang):
    return '' if lang == 'en' else ' style="display:none"'


def build():
    path = ROOT / 'resume.html'
    page = path.read_text()
    blocks = {
        'downloads': [f'<div class="downloads lang-{lang}" lang="{lang}"{hidden(lang)}>{downloads(lang)}</div>'
                      for lang in LANGS],
        'fallback': [f'<div class="downloads" lang="{lang}">{labels[2]} {downloads(lang)}</div>'
                     for lang, labels in LANGS.items()],
        'resume': [article(lang) for lang in LANGS],
    }
    for key, content in blocks.items():
        start, end = f'<!-- {key} -->', f'<!-- /{key} -->'
        before, rest = page.split(start)
        _, after = rest.split(end)
        page = before + start + '\n    ' + '\n    '.join(content) + '\n    ' + end + after
    path.write_text(page)


if __name__ == '__main__':
    build()
