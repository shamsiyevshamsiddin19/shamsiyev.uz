"use strict";
/*
 * i18n.js — homepage language switcher (EN / RU / UZ).
 * Elements with data-i18n="key" get their text swapped; data-i18n-ph="key"
 * swaps an input/textarea placeholder. Person names are transliterated to
 * Cyrillic for RU (that's the only sane way to "translate" a name); brand
 * and technology names (Python, GitHub, Vue.js...) stay in Latin in every
 * language, matching normal convention. Choice is remembered in localStorage.
 */
const I18N = {
    en: {
        error_title: "404 — Page not found | Shamsiddin Shamsiyev",
        error_heading: "PAGE NOT FOUND",
        error_message: "The page you're looking for doesn't exist or has moved. Let's get you back on track.",
        error_back: "BACK TO HOME",
        invalid_name: "Enter your name including at least one letter.",
        invalid_phone: "Enter a valid phone number with 7 to 15 digits.",
        invalid_email: "Enter a valid email address.",
        invalid_message: "Enter a message.",
        zoom: "Zoom",
        close: "Close",
        enlarge_certificate: "Enlarge certificate",
        skip: "Skip to content",
        menu: "Menu",
        language: "Language",
        print: "Print or save as PDF",
        previous_project: "Previous project",
        next_project: "Next project",
        previous_certificate: "Previous certificate",
        next_certificate: "Next certificate",
        sending: "SENDING…",
        sent: "MESSAGE SENT!",
        failed: "ERROR — TRY AGAIN",
        roles: ["BACKEND DEVELOPER", "PYTHON ENGINEER", "API BUILDER", "DJANGO / DRF"],
        nav_about: "ABOUT", nav_skills: "SKILLS", nav_projects: "PROJECTS",
        nav_certs: "CERTIFICATES", nav_contact: "CONTACT",
        hero_iam: "I AM",
        hero_name: "SHAMSIDDIN",
        hero_cases: "Explore 8 projects & 14 case studies",
        view_deck: "Deck", view_grid: "Grid",
        btn_view_cv: "VIEW CV", btn_view_resume: "VIEW RESUME",
        scroll_hint: "SCROLL",
        about_h: "ABOUT ME",
        about_role: "Python Backend Developer", about_city: "Tashkent", about_work: "Explore my projects",
        about_status: "Open to Backend roles · UTC+5",
        about_p1: "I started coding in August 2024. My backend mentor is Ne’matulloh Uktamov. I build APIs in Python and run them on Linux servers.",
        about_p2: "One of my projects, Subtitr Bot, puts subtitles in two languages on a video so you can compare them as you watch.",
        stat_years: "Years coding", stat_projects: "Projects", stat_langs: "Languages",
        skills_h: "MY SKILLS",
        skill_database: "Database", skill_webdev: "Web Dev", skill_tools: "Tools & Services", skill_git: "Git & GitHub",
        projects_h: "FEATURED PROJECTS", projects_sub: "SOME OF MY RECENT BACKEND WORK",
        case_studies_label: "CASE STUDIES", case_study: "Case Study",
        mentors_h: "MENTORS & FRIENDS", mentors_sub: "PEOPLE WHO INSPIRE ME",
        role_backend_mentor: "Backend Mentor", role_frontend_mentor: "Frontend Mentor",
        friends_h: "DEVELOPERS", friends_sub: "OPEN SOURCE CONTRIBUTORS",
        name_shamsiddin: "Shamsiddin Shamsiyev", name_nematulloh: "Ne’matulloh Uktamov", name_daler: "Daler Badiyev",
        name_torvalds: "Linus Torvalds", name_vanrossum: "Guido van Rossum", name_abramov: "Dan Abramov",
        name_you: "Evan You", name_dahl: "Ryan Dahl", name_sorhus: "Sindre Sorhus", name_tj: "TJ Holowaychuk",
        name_osmani: "Addy Osmani", name_dodds: "Kent C. Dodds", name_prestonwerner: "Tom Preston-Werner",
        role_linux_git: "Linux & Git", role_nodejs_deno: "Node.js & Deno", role_opensource: "Open Source",
        role_react_testing: "React / Testing", role_github_founder: "GitHub founder",
        certs_h: "CERTIFICATES", certs_sub: "LICENSES & ACHIEVEMENTS",
        contact_h: "CONTACT",
        contact_p: "If you're looking for a dedicated Backend Developer to build scalable systems, or you just have a question, feel free to drop a message. Let's build something great together.",
        cform_h: "CONTACT FORM",
        ph_name: "Name Surname", ph_phone: "Your phone", ph_email: "Your e-mail", ph_msg: "Message",
        btn_send: "SEND MESSAGE",
        lbl_addr: "Address", val_addr: "Tashkent, Uzbekistan", lbl_email: "E-mail",
        lbl_api: "Profile API", copy_api: "Copy curl command", copied_api: "Copied",
        f_role: "Backend Developer — Python · Django · PostgreSQL",
        f_explore: "Explore", f_connect: "Connect", f_backtop: "Back to top",
        f_rights: "All rights reserved.",
    },
    ru: {
        error_title: "404 — Страница не найдена | Shamsiddin Shamsiyev",
        error_heading: "СТРАНИЦА НЕ НАЙДЕНА",
        error_message: "Страница не существует или была перемещена.",
        error_back: "НА ГЛАВНУЮ",
        invalid_name: "Укажите имя, содержащее хотя бы одну букву.",
        invalid_phone: "Введите действительный номер телефона из 7–15 цифр.",
        invalid_email: "Введите действительный адрес электронной почты.",
        invalid_message: "Введите сообщение.",
        zoom: "Увеличить",
        close: "Закрыть",
        enlarge_certificate: "Увеличить сертификат",
        skip: "К содержанию",
        menu: "Меню",
        language: "Язык",
        print: "Печать или сохранение в PDF",
        previous_project: "Предыдущий проект",
        next_project: "Следующий проект",
        previous_certificate: "Предыдущий сертификат",
        next_certificate: "Следующий сертификат",
        sending: "ОТПРАВКА…",
        sent: "ОТПРАВЛЕНО!",
        failed: "ОШИБКА — ПОВТОРИТЕ",
        roles: ["БЭКЕНД-РАЗРАБОТЧИК", "PYTHON-РАЗРАБОТЧИК", "РАЗРАБОТЧИК API", "DJANGO / DRF"],
        nav_about: "ОБО МНЕ", nav_skills: "НАВЫКИ", nav_projects: "ПРОЕКТЫ",
        nav_certs: "СЕРТИФИКАТЫ", nav_contact: "КОНТАКТ",
        hero_iam: "Я",
        hero_name: "ШАМСИДДИН",
        hero_cases: "8 проектов и 14 кейсов",
        view_deck: "Колода", view_grid: "Сетка",
        btn_view_cv: "СМОТРЕТЬ CV", btn_view_resume: "СМОТРЕТЬ РЕЗЮМЕ",
        scroll_hint: "СКРОЛЛ",
        about_h: "ОБО МНЕ",
        about_role: "Python-разработчик", about_city: "Ташкент", about_work: "Мои проекты",
        about_status: "Открыт к Backend-ролям · UTC+5",
        about_p1: "Я начал программировать в августе 2024 года. Мой наставник по серверной разработке — Неъматуллох Уктамов. Разрабатываю API на Python и запускаю их на Linux-серверах.",
        about_p2: "Один из моих проектов — Subtitr Bot. Он добавляет к видео субтитры на двух языках, чтобы можно было сравнивать оригинал и перевод.",
        stat_years: "Года опыта", stat_projects: "Проектов", stat_langs: "Языка",
        skills_h: "МОИ НАВЫКИ",
        skill_database: "База данных", skill_webdev: "Веб-разработка", skill_tools: "Инструменты и сервисы", skill_git: "Git и GitHub",
        projects_h: "ИЗБРАННЫЕ ПРОЕКТЫ", projects_sub: "НЕКОТОРЫЕ ИЗ МОИХ BACKEND-РАБОТ",
        case_studies_label: "КЕЙСЫ", case_study: "Кейс",
        mentors_h: "НАСТАВНИКИ И ДРУЗЬЯ", mentors_sub: "ЛЮДИ, КОТОРЫЕ МЕНЯ ВДОХНОВЛЯЮТ",
        role_backend_mentor: "Backend-наставник", role_frontend_mentor: "Frontend-наставник",
        friends_h: "РАЗРАБОТЧИКИ", friends_sub: "УЧАСТНИКИ OPEN SOURCE",
        name_shamsiddin: "Шамсиддин Шамсиев", name_nematulloh: "Неъматуллох Уктамов", name_daler: "Далер Бадиев",
        name_torvalds: "Линус Торвальдс", name_vanrossum: "Гвидо ван Россум", name_abramov: "Дэн Абрамов",
        name_you: "Эван Ю", name_dahl: "Райан Даль", name_sorhus: "Синдре Сорхус", name_tj: "Ти Джей Холовайчук",
        name_osmani: "Адди Османи", name_dodds: "Кент Си Доддс", name_prestonwerner: "Том Престон-Вернер",
        role_linux_git: "Linux и Git", role_nodejs_deno: "Node.js и Deno", role_opensource: "Открытый код",
        role_react_testing: "React / Тестирование", role_github_founder: "Основатель GitHub",
        certs_h: "СЕРТИФИКАТЫ", certs_sub: "ЛИЦЕНЗИИ И ДОСТИЖЕНИЯ",
        contact_h: "КОНТАКТ",
        contact_p: "Если вам нужен увлечённый Backend-разработчик для масштабируемых систем или просто есть вопрос — пишите. Давайте создадим что-то классное вместе.",
        cform_h: "ФОРМА СВЯЗИ",
        ph_name: "Имя Фамилия", ph_phone: "Ваш телефон", ph_email: "Ваш e-mail", ph_msg: "Сообщение",
        btn_send: "ОТПРАВИТЬ",
        lbl_addr: "Адрес", val_addr: "Ташкент, Узбекистан", lbl_email: "E-mail",
        lbl_api: "API профиля", copy_api: "Скопировать команду curl", copied_api: "Скопировано",
        f_role: "Backend-разработчик — Python · Django · PostgreSQL",
        f_explore: "Разделы", f_connect: "Связаться", f_backtop: "Наверх",
        f_rights: "Все права защищены.",
    },
    uz: {
        error_title: "404 — Sahifa topilmadi | Shamsiddin Shamsiyev",
        error_heading: "SAHIFA TOPILMADI",
        error_message: "Siz izlayotgan sahifa mavjud emas yoki boshqa manzilga ko‘chirilgan.",
        error_back: "BOSH SAHIFAGA QAYTISH",
        invalid_name: "Ismingizda kamida bitta harf bo‘lsin.",
        invalid_phone: "7 dan 15 tagacha raqamdan iborat haqiqiy telefon raqamini kiriting.",
        invalid_email: "To‘g‘ri elektron pochta manzilini kiriting.",
        invalid_message: "Xabar matnini kiriting.",
        zoom: "Kattalashtirish",
        close: "Yopish",
        enlarge_certificate: "Sertifikatni kattalashtirish",
        skip: "Asosiy qismga o‘tish",
        menu: "Menyu",
        language: "Til",
        print: "Chop etish yoki PDF sifatida saqlash",
        previous_project: "Oldingi loyiha",
        next_project: "Keyingi loyiha",
        previous_certificate: "Oldingi sertifikat",
        next_certificate: "Keyingi sertifikat",
        sending: "YUBORILMOQDA…",
        sent: "XABAR YUBORILDI!",
        failed: "XATO — QAYTA URINING",
        roles: ["BACKEND DASTURCHI", "PYTHON DASTURCHI", "API DASTURCHI", "DJANGO / DRF"],
        nav_about: "MEN HAQIMDA", nav_skills: "KO‘NIKMALAR", nav_projects: "LOYIHALAR",
        nav_certs: "SERTIFIKATLAR", nav_contact: "ALOQA",
        hero_iam: "MEN",
        hero_name: "SHAMSIDDIN",
        hero_cases: "8 ta loyiha va 14 ta tahlil",
        view_deck: "Slayd", view_grid: "Ro‘yxat",
        btn_view_cv: "CV KO‘RISH", btn_view_resume: "REZYUME KO‘RISH",
        scroll_hint: "SKROLL",
        about_h: "MEN HAQIMDA",
        about_role: "Python backend dasturchi", about_city: "Toshkent", about_work: "Loyihalarimni ko‘rish",
        about_status: "Backend ishlarga ochiq · UTC+5",
        about_p1: "Dasturlashni 2024-yil avgustida boshladim. Backend bo‘yicha ustozim — Ne’matulloh Uktamov. Python’da API’lar yarataman.",
        about_p2: "Subtitr Bot loyiham videoga ikki tilda subtitr qo‘shadi. Shu tariqa asl matn va tarjimani birga o‘qish mumkin.",
        stat_years: "Yil tajriba", stat_projects: "Loyiha", stat_langs: "Til",
        skills_h: "KO‘NIKMALARIM",
        skill_database: "Ma'lumotlar bazasi", skill_webdev: "Veb dasturlash", skill_tools: "Vositalar va xizmatlar", skill_git: "Git va GitHub",
        projects_h: "TANLANGAN LOYIHALAR", projects_sub: "SO‘NGGI BACKEND ISHLARIMDAN",
        case_studies_label: "TAHLILLAR", case_study: "Tahlil",
        mentors_h: "MENTORLAR VA DO‘STLAR", mentors_sub: "MENGA ILHOM BERUVCHI ODAMLAR",
        role_backend_mentor: "Backend mentor", role_frontend_mentor: "Frontend mentor",
        friends_h: "DASTURCHILAR", friends_sub: "OCHIQ KODLI LOYIHALAR MUALLIFLARI",
        name_shamsiddin: "Shamsiddin Shamsiyev", name_nematulloh: "Ne’matulloh Uktamov", name_daler: "Daler Badiyev",
        name_torvalds: "Linus Torvalds", name_vanrossum: "Guido van Rossum", name_abramov: "Dan Abramov",
        name_you: "Evan You", name_dahl: "Ryan Dahl", name_sorhus: "Sindre Sorhus", name_tj: "TJ Holowaychuk",
        name_osmani: "Addy Osmani", name_dodds: "Kent C. Dodds", name_prestonwerner: "Tom Preston-Werner",
        role_linux_git: "Linux va Git", role_nodejs_deno: "Node.js va Deno", role_opensource: "Ochiq manba",
        role_react_testing: "React / Testlash", role_github_founder: "GitHub asoschisi",
        certs_h: "SERTIFIKATLAR", certs_sub: "LITSENZIYA VA YUTUQLAR",
        contact_h: "ALOQA",
        contact_p: "Agar sizga kengaytiriladigan tizimlar quradigan backend dasturchi kerak bo‘lsa yoki shunchaki savolingiz bo‘lsa — yozing. Keling, birga zo‘r narsa yarataylik.",
        cform_h: "ALOQA FORMASI",
        ph_name: "Ism Familiya", ph_phone: "Telefoningiz", ph_email: "E-pochtangiz", ph_msg: "Xabar",
        btn_send: "YUBORISH",
        lbl_addr: "Manzil", val_addr: "Toshkent, O‘zbekiston", lbl_email: "E-pochta",
        lbl_api: "Profil API", copy_api: "curl buyrug‘ini nusxalash", copied_api: "Nusxalandi",
        f_role: "Backend Dasturchi — Python · Django · PostgreSQL",
        f_explore: "Bo‘limlar", f_connect: "Bog‘lanish", f_backtop: "Yuqoriga",
        f_rights: "Barcha huquqlar himoyalangan.",
    },
};

// One preference for the portfolio, CV and resume, including older visitors.
(function () {
    const supported = Object.keys(I18N);
    function linkedLanguage() {
        if (!document.querySelector('[data-language-url]')) return null;
        const lang = new URLSearchParams(location.search).get("lang");
        return supported.includes(lang) ? lang : null;
    }
    function preference() {
        try {
            return [localStorage.getItem("siteLang"), localStorage.getItem("preferredLang")]
                .find(lang => supported.includes(lang));
        } catch { return null; }
    }

    function apply(lang) {
        const dict = I18N[lang];
        document.documentElement.lang = lang;
        document.querySelectorAll("[data-i18n]").forEach(el => {
            const value = dict[el.dataset.i18n];
            if (value != null) el.textContent = value;
        });
        document.querySelectorAll("[data-i18n-ph], [data-i18n-label]").forEach(el => {
            const value = dict[el.dataset.i18nPh || el.dataset.i18nLabel];
            if (el.dataset.i18nPh) el.placeholder = value;
            el.setAttribute("aria-label", value);
        });
        document.querySelectorAll("[data-lang]").forEach(btn => {
            const active = btn.dataset.lang === lang;
            btn.classList.toggle("active", active);
            btn.setAttribute("aria-pressed", String(active));
        });
        const switcher = document.getElementById("langSwitcher");
        if (switcher) {
            switcher.dataset.active = lang;
            document.querySelectorAll(".lang-en, .lang-ru, .lang-uz").forEach(el => {
                el.style.display = el.classList.contains("lang-" + lang) ? "" : "none";
            });
        }
        window.renderShowcase?.(lang);
        window.fitHeroTitle?.();
        document.dispatchEvent(new Event("site-language"));
    }

    document.addEventListener("DOMContentLoaded", () => {
        document.querySelectorAll("[data-lang]").forEach(btn => {
            btn.addEventListener("click", () => {
                try { localStorage.setItem("siteLang", btn.dataset.lang); } catch { /* private browsing */ }
                if (btn.closest("[data-language-url]")) {
                    const url = new URL(location.href);
                    url.searchParams.set("lang", btn.dataset.lang);
                    history.replaceState(history.state, "", url);
                }
                apply(btn.dataset.lang);
            });
        });
        document.querySelector(".print-btn")?.addEventListener("click", () => window.print());
        apply(linkedLanguage() || preference() || "en");
    });
    window.addEventListener("pageshow", e => {
        const lang = linkedLanguage() || preference();
        if (e.persisted && lang && lang !== document.documentElement.lang) apply(lang);
    });
})();
