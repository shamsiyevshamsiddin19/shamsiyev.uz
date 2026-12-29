"use strict";
(function () {
    const toolbar = document.querySelector('.doc-actions, .site-lang');
    if (!toolbar || typeof HTMLDialogElement === 'undefined' || !HTMLDialogElement.prototype.showModal) return;

    const copy = {
        en: ['Quick actions', 'Search sections and actions', 'Home', 'Copy email address', 'Email copied', 'Select and copy the email address', 'No matching actions', 'Close'],
        ru: ['Быстрые действия', 'Поиск разделов и действий', 'Главная', 'Скопировать адрес почты', 'Адрес скопирован', 'Выделите и скопируйте адрес почты', 'Ничего не найдено', 'Закрыть'],
        uz: ['Tezkor amallar', 'Bo‘lim va amallarni qidirish', 'Bosh sahifa', 'E-pochta manzilini nusxalash', 'E-pochta nusxalandi', 'E-pochta manzilini belgilab nusxalang', 'Mos amal topilmadi', 'Yopish']
    };
    const sections = [
        ['about', 'nav_about'], ['skills', 'nav_skills'], ['projects', 'nav_projects'],
        ['network', 'mentors_h'], ['certificates', 'nav_certs'], ['contact', 'nav_contact']
    ];
    const platformKey = /Mac|iPhone|iPad/.test(navigator.platform) ? '⌘' : 'Ctrl+';
    const email = document.querySelector('a[href^="mailto:"]')?.getAttribute('href').slice(7) || 'shamsiyevshamsiddin19@gmail.com';
    const launcher = document.createElement('button');
    launcher.type = 'button';
    launcher.className = 'commands-trigger';
    launcher.setAttribute('aria-haspopup', 'dialog');
    launcher.setAttribute('aria-controls', 'commands');
    launcher.innerHTML = '<span class="commands-icon" aria-hidden="true"></span><kbd aria-hidden="true"></kbd>';
    launcher.querySelector('kbd').textContent = platformKey + 'K';
    if (toolbar.matches('.site-lang')) toolbar.after(launcher);
    else toolbar.prepend(launcher);

    const dialog = document.createElement('dialog');
    dialog.id = 'commands';
    dialog.setAttribute('aria-labelledby', 'commands-title');
    dialog.innerHTML = `
        <div class="commands-head">
            <h2 id="commands-title"></h2>
            <button type="button" data-close>×</button>
        </div>
        <input type="search" autocomplete="off" autofocus>
        <ul class="commands-results"></ul>
        <p class="commands-status" role="status"></p>`;
    document.body.append(dialog);
    const input = dialog.querySelector('input');
    const close = dialog.querySelector('[data-close]');
    const list = dialog.querySelector('ul');
    const status = dialog.querySelector('[role="status"]');
    let previousFocus;
    let labels;

    function language() {
        const lang = document.documentElement.lang;
        return I18N[lang] ? lang : 'en';
    }

    function normalize(value) {
        return value.toLocaleLowerCase().replace(/['‘’ʻʼ]/g, '').trim();
    }

    function render() {
        const dict = I18N[language()];
        const home = location.pathname === '/' || location.pathname === '/index.html';
        const sectionLink = id => (home ? '' : '/') + '#' + id;
        const actions = [
            { label: labels[2], href: sectionLink('home') },
            ...sections.map(([id, key]) => ({ label: dict[key], href: sectionLink(id), keywords: id })),
            { label: dict.btn_view_cv, href: '/cv.html' },
            { label: dict.btn_view_resume, href: '/resume.html', keywords: 'resume rezyume cv' },
            { label: dict.case_study + ': WStore', href: '/projects/wstore.html', keywords: 'case study architecture wstore click django tahlil кейс' },
            { label: dict.case_study + ': PROFUR', href: '/projects/profur.html', keywords: 'case study architecture profur wms ombor warehouse django drf postgresql ledger tahlil кейс' },
            { label: dict.case_study + ': RadioGlobe', href: '/projects/radioglobe.html', keywords: 'case study architecture radioglobe async python ssrf redis tahlil кейс' },
            { label: dict.case_study + ': Albomlar', href: '/projects/albomlar.html', keywords: 'case study architecture albomlar scarpion music django deezer spotify postgresql tahlil кейс' },
            { label: dict.case_study + ': Subtitr Desktop', href: '/projects/subtitr-desktop.html', keywords: 'case study subtitr desktop flutter nvenc chrome tahlil кейс' },
            { label: dict.case_study + ': Document Convertor Bot', href: '/projects/document-convertor-bot.html', keywords: 'case study document convertor hujjat ocr libreoffice pdf tahlil кейс' },
            { label: dict.case_study + ': Kino Bot', href: '/projects/kino-bot.html', keywords: 'case study kino bot movie tmdb inline tahlil кейс' },
            { label: dict.case_study + ': Zenith Study Timer', href: '/projects/study-timer.html', keywords: 'case study zenith study timer pomodoro pwa web audio offline tahlil кейс' },
            { label: dict.case_study + ': WHost', href: '/projects/whost.html', keywords: 'case study architecture whost ssh ed25519 tahlil кейс' },
            { label: dict.case_study + ': Subtitr Bot', href: '/projects/subtitr-bot.html', keywords: 'case study subtitr bot celery whisper ffmpeg tahlil кейс' },
            { label: dict.case_study + ': Student Services Bot', href: '/projects/student-services-bot.html', keywords: 'case study student services talaba mustaqil ish docx pptx tahlil кейс' },
            { label: dict.case_study + ': TATU LMS Bots', href: '/projects/tatu-lms-bots.html', keywords: 'case study tatu tuit lms fernet apscheduler tahlil кейс' },
            { label: dict.case_study + ': Quiz Bot', href: '/projects/quiz-bot.html', keywords: 'case study quiz bot tez_quizbot poll xp tahlil кейс' },
            { label: dict.case_study + ': Session Prep Bot', href: '/projects/session-prep-bot.html', keywords: 'case study session prep sessiya hwid referral tahlil кейс' },
            ...[['en', 'English'], ['ru', 'Русский'], ['uz', 'O‘zbekcha']].map(([lang, label]) => ({
                label, keywords: dict.language + ' ' + lang,
                run: () => document.querySelector('[data-lang="' + lang + '"]').click()
            })),
            { label: labels[3], keywords: 'email ' + email, run: copyEmail }
        ];
        const query = normalize(input.value);
        list.replaceChildren();
        for (const action of actions) {
            const words = normalize(action.label + ' ' + (action.keywords || ''));
            if (!query.split(/\s+/).every(word => words.includes(word))) continue;

            const item = document.createElement('li');
            const control = document.createElement(action.href ? 'a' : 'button');
            control.textContent = action.label;
            if (action.href) control.href = action.href;
            else control.type = 'button';
            control.addEventListener('click', () => {
                if (action.run === copyEmail) action.run();
                else {
                    if (action.href?.startsWith('#')) {
                        const section = document.getElementById(action.href.slice(1));
                        if (section) {
                            section.setAttribute('tabindex', '-1');
                            previousFocus = section;
                        }
                    }
                    dialog.close();
                    action.run?.();
                }
            });
            item.append(control);
            list.append(item);
        }
        status.textContent = list.children.length ? '' : labels[6];
    }

    async function copyEmail() {
        try {
            await navigator.clipboard.writeText(email);
            status.textContent = labels[4];
        } catch {
            input.value = email;
            input.focus();
            input.select();
            status.textContent = labels[5];
        }
    }

    function translate() {
        labels = copy[language()];
        launcher.setAttribute('aria-label', labels[0]);
        dialog.querySelector('h2').textContent = labels[0];
        input.placeholder = labels[1];
        input.setAttribute('aria-label', labels[1]);
        close.setAttribute('aria-label', labels[7]);
        if (dialog.open) render();
    }

    function open() {
        if (document.querySelector('dialog[open]')) return;
        const toggle = document.querySelector('.nav-toggle[aria-expanded="true"]');
        previousFocus = toggle || document.activeElement;
        toggle?.click();
        input.value = '';
        render();
        dialog.showModal();
        input.focus();
    }

    translate();
    document.addEventListener('site-language', translate);
    launcher.addEventListener('click', open);
    close.addEventListener('click', () => dialog.close());
    dialog.addEventListener('close', () => previousFocus?.focus({ preventScroll: true }));
    dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
    input.addEventListener('input', render);
    dialog.addEventListener('keydown', event => {
        if (event.key === 'Escape') {
            event.preventDefault();
            dialog.close();
            return;
        }
        const controls = [...list.querySelectorAll('a, button')];
        const current = controls.indexOf(document.activeElement);
        if (event.key === 'Enter' && event.target === input && controls.length) {
            event.preventDefault();
            controls[0].click();
        }
        if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
        if (!controls.length || (event.target !== input && current === -1)) return;
        event.preventDefault();
        const next = event.key === 'ArrowDown' ? current + 1 : current - 1;
        controls[(current === -1 && next < 0 ? controls.length - 1 : next + controls.length) % controls.length].focus();
    });
    document.addEventListener('keydown', event => {
        if (event.defaultPrevented || !(event.metaKey || event.ctrlKey) ||
            event.altKey || event.shiftKey || event.key.toLowerCase() !== 'k') return;
        if (!dialog.open && document.querySelector('dialog[open]')) return;
        event.preventDefault();
        if (event.repeat) return;
        if (dialog.open) dialog.close();
        else open();
    });
})();
