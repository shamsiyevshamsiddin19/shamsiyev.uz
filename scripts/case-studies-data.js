"use strict";
/*
 * Source of truth for all 11 backend architecture case study pages.
 * Used by scripts/build-case-studies.js to generate projects/<slug>.html.
 */

function arrowDefs(id) {
    return `<defs>
        <marker id="${id}-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#ff7733"/>
        </marker>
        <marker id="${id}-d" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#6d6d6d"/>
        </marker>
    </defs>`;
}

function box(x, y, w, h, title, line1, line2, accent) {
    const stroke = accent ? "#ff7733" : "#3a3a3a";
    const tColor = accent ? "#ff7733" : "#fff";
    const tY = line2 ? y + 30 : (line1 ? y + h / 2 - 4 : y + h / 2 + 5);
    const l1 = line1 ? `<text x="${x + w / 2}" y="${line2 ? y + 52 : y + h / 2 + 16}" text-anchor="middle" fill="#c4c4c4" font-family="Outfit, sans-serif" font-size="11">${line1}</text>` : "";
    const l2 = line2 ? `<text x="${x + w / 2}" y="${y + 70}" text-anchor="middle" fill="#a6a6a6" font-family="Outfit, sans-serif" font-size="11">${line2}</text>` : "";
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="#0c0c0c" stroke="${stroke}"/>
    <text x="${x + w / 2}" y="${tY}" text-anchor="middle" fill="${tColor}" font-family="Outfit, sans-serif" font-size="12.5" font-weight="600">${title}</text>${l1}${l2}`;
}

function line(id, x1, y1, x2, y2, dim) {
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${dim ? "#6d6d6d" : "#ff7733"}" stroke-width="1.5" marker-end="url(#${id}-${dim ? "d" : "a"})"/>`;
}

const CASE_STUDIES = [
    {
        slug: "subtitr-bot",
        shortName: "Subtitr Bot",
        title: {
            en: "Subtitr Bot",
            ru: "Subtitr Bot",
            uz: "Subtitr Bot",
        },
        seoTitle: "Subtitr Bot Case Study — Shamsiddin Shamsiyev",
        seoDesc: "Backend architecture case study for Subtitr Bot: aiogram bot, Celery worker queue, Groq Whisper transcription, dual-layer FFmpeg subtitles and Mini App.",
        lead: {
            en: "Telegram bot and background video-processing pipeline that transcribes speech, translates lines, extracts vocabulary and burns dual-layer subtitles without blocking bot updates.",
            ru: "Telegram-бот и фоновый конвейер обработки видео: распознаёт речь, переводит реплики, собирает словарь и накладывает двухслойные субтитры без блокировки бота.",
            uz: "Nutqni matnga o‘giruvchi, tarjima qiluvchi, lug‘at ajratuvchi va bot ishini bloklamasdan ikki qatlamli subtitr chiqaruvchi Telegram bot va fon worker quvuri.",
        },
        stack: "Python · aiogram · Celery · PostgreSQL · FFmpeg · Groq Whisper",
        year: "2026",
        metricLabel: { en: "Architecture", ru: "Архитектура", uz: "Arxitektura" },
        metricValue: { en: "Bot · Worker · Mini App", ru: "Бот · Worker · Mini App", uz: "Bot · Worker · Mini App" },
        links: [
            { label: { en: "Source Code", ru: "Исходный код", uz: "Manba kodi" }, url: "https://github.com/shamsiyevshamsiddin19/all-projects/tree/main/08-captionflow-video-bot", icon: "ri-github-line", primary: true },
        ],
        problemIntro: {
            en: "Video transcription, translation and FFmpeg rendering take seconds to minutes per job. Handling them inside a Telegram bot required solving three bottlenecks:",
            ru: "Распознавание речи, перевод и рендеринг через FFmpeg занимают от секунд до минут. Внутри Telegram-бота нужно было решить три узких места:",
            uz: "Videoni transkripsiya, tarjima va FFmpeg orqali render qilish soniyalardan daqiqalargacha vaqt oladi. Bot ichida uchta asosiy muammoni hal qilish kerak edi:",
        },
        problems: [
            {
                en: "Long-running FFmpeg and Whisper calls would freeze polling updates for every other user if executed on the bot event loop.",
                ru: "Долгие вызовы FFmpeg и Whisper заморозили бы обработку сообщений остальных пользователей в одном event-loop.",
                uz: "Uzoq davom etadigan FFmpeg va Whisper chaqiruvlari bitta event-loop’da qolsa, boshqa foydalanuvchilar javobsiz qoladi.",
            },
            {
                en: "Each job creates large temporary video, audio and subtitle artifacts that quickly fill VPS disk space without deterministic cleanup.",
                ru: "Каждая задача создаёт крупные временные видео-, аудио- и субтитр-файлы, которые быстро заполняют диск без надёжной очистки.",
                uz: "Har bir vazifa katta vaqtinchalik video, audio va subtitr fayllarini yaratadi; tozalash bo‘lmasa server diski tez to‘ladi.",
            },
            {
                en: "Tariffs, Click payments, Mini App access and repeated video URLs need consistent PostgreSQL state and result caching.",
                ru: "Тарифы, оплаты Click, доступ к Mini App и повторные ссылки на видео требуют согласованного состояния в PostgreSQL и кеша результатов.",
                uz: "Tariflar, Click to‘lovlari, Mini App ruxsati va takroriy video havolalari PostgreSQL holati hamda keshni talab qiladi.",
            },
        ],
        diagramLabel: "Subtitr Bot architecture: Telegram bot and Mini App enqueue jobs to Celery workers using Whisper, translation, vocab and FFmpeg with PostgreSQL and cache.",
        diagram: `<svg viewBox="0 0 860 265" role="img" aria-label="Subtitr Bot architecture: Telegram bot and Mini App enqueue jobs to Celery workers using Whisper, translation, vocab and FFmpeg with PostgreSQL and cache">
            ${arrowDefs("sb")}
            <rect width="860" height="265" fill="#000"/>
            ${box(16, 26, 152, 82, "Telegram Bot", "bot/main.py", "handlers &amp; access.py")}
            ${box(16, 154, 152, 82, "Web &amp; Mini App", "web/miniapp.py", "web/click.py")}
            ${box(212, 86, 168, 92, "Celery Queue", "worker/celery_app.py", "async task dispatch", true)}
            ${box(424, 24, 206, 102, "Media Pipeline", "worker/pipeline.py", "transcribe · translate · vocab", true)}
            ${box(424, 148, 206, 92, "FFmpeg Renderer", "worker/substyle.py", "ffmpeg_utils · cleanup_all()")}
            ${box(674, 24, 170, 92, "Cache &amp; Storage", "worker/cache.py", "job_paths(job_id)")}
            ${box(674, 148, 170, 92, "PostgreSQL", "db/models.py · crud.py", "users · tariffs · jobs")}
            ${line("sb", 168, 67, 209, 118)}
            ${line("sb", 168, 195, 209, 146, true)}
            ${line("sb", 380, 118, 421, 75)}
            ${line("sb", 527, 126, 527, 145)}
            ${line("sb", 630, 70, 671, 70, true)}
            ${line("sb", 630, 194, 671, 194, true)}
        </svg>`,
        diagramCaption: {
            en: "Heavy media stages run inside Celery workers isolated by per-job directories, leaving the bot and Mini App responsive.",
            ru: "Тяжёлая обработка видео вынесена в Celery worker с отдельными папками на задачу, чтобы бот и Mini App не тормозили.",
            uz: "Og‘ir media bosqichlari alohida vazifa papkalariga ega Celery worker’da bajariladi; bot va Mini App tezkor qoladi.",
        },
        decisions: [
            {
                title: { en: "Staged async media pipeline", ru: "Поэтапный конвейер обработки", uz: "Bosqichli async media quvuri" },
                code: "worker/pipeline.py · celery_app.py",
                body: {
                    en: "<code>process_video()</code> and <code>process_video_modes()</code> split download, Groq Whisper transcription, translation, vocabulary extraction and subtitle rendering into discrete stages dispatched off the bot process.",
                    ru: "<code>process_video()</code> и <code>process_video_modes()</code> делят загрузку, транскрипцию Groq Whisper, перевод, извлечение словаря и рендер на отдельные этапы вне процесса бота.",
                    uz: "<code>process_video()</code> va <code>process_video_modes()</code> yuklash, Groq Whisper transkripsiya, tarjima, lug‘at ajratish va renderlashni bot jarayonidan tashqaridagi bosqichlarga ajratadi.",
                },
            },
            {
                title: { en: "Isolated job workspaces & cleanup", ru: "Изоляция задач и очистка диска", uz: "Alohida ish papkasi va tozalash" },
                code: "job_paths() · cleanup_all()",
                body: {
                    en: "Every processing run gets its own directory layout via <code>job_paths(job_id)</code>. After delivery or failure, <code>cleanup_all(job_id)</code> removes temporary audio, video and ASS artifacts so disk usage stays bounded.",
                    ru: "Каждая задача получает отдельную рабочую папку через <code>job_paths(job_id)</code>. После завершения или ошибки <code>cleanup_all(job_id)</code> удаляет временные файлы.",
                    uz: "Har bir vazifa <code>job_paths(job_id)</code> orqali o‘z papkasini oladi. Yuborilgandan yoki xatodan keyin <code>cleanup_all(job_id)</code> vaqtinchalik fayllarni tozalaydi.",
                },
            },
            {
                title: { en: "Tariffs, Click & Mini App backend", ru: "Тарифы, Click и Mini App", uz: "Tariflar, Click va Mini App" },
                code: "web/click.py · miniapp.py · access.py",
                body: {
                    en: "Usage limits, tariffs and Click payment callbacks share the same PostgreSQL CRUD layer as the Mini App and floating vocabulary viewer, with cached intermediate outputs in <code>worker/cache.py</code>.",
                    ru: "Лимиты, тарифы и коллбэки Click используют общий слой PostgreSQL вместе с Mini App и плавающим словарём, а промежуточные результаты кешируются в <code>worker/cache.py</code>.",
                    uz: "Limitlar, tariflar va Click to‘lovlari Mini App hamda suzuvchi lug‘at bilan bitta PostgreSQL qatlamidan foydalanadi; oraliq natijalar <code>worker/cache.py</code> da saqlanadi.",
                },
            },
        ],
        outcomeTitle: { en: "04 · Outcome", ru: "04 · Результат", uz: "04 · Natija" },
        outcomeIntro: {
            en: "Separating Telegram handling from media workers keeps chat commands instant while supporting YouTube links, dual-layer subtitles, vocabulary export and paid tiers on one VPS.",
            ru: "Разделение обработчиков Telegram и медиа-воркеров сохраняет мгновенный отклик бота при работе с YouTube, двойными субтитрами, словарём и тарифами на одном VPS.",
            uz: "Telegram boshqaruvi va media worker’larni ajratish bitta VPS’da YouTube havolalari, ikki qatlamli subtitr, lug‘at va tariflar bilan ham tezkor javobni ta’minlaydi.",
        },
        outcomeItems: [],
    },
    {
        slug: "student-services-bot",
        shortName: "Student Services Bot",
        title: {
            en: "Student Services Bot",
            ru: "Бот студенческих услуг",
            uz: "Talaba Xizmatlari Bot",
        },
        seoTitle: "Student Services Bot Case Study — Shamsiddin Shamsiyev",
        seoDesc: "Backend architecture case study for Student Services Bot: Claude/OpenAI fallback, page-calibrated DOCX/PPTX/PDF builders, LaTeX OMML formulas and Click payments.",
        lead: {
            en: "AI backend and Telegram bot that generates 8 formatted academic document types with real Word tables, OMML formulas, charts, Click billing and a web bridge.",
            ru: "AI-backend и Telegram-бот, создающий 8 типов академических документов с таблицами Word, формулами OMML, графиками, оплатой Click и веб-мостом.",
            uz: "8 xil akademik hujjatni haqiqiy Word jadvallari, OMML formulalar, grafiklar, Click to‘lovi va veb-ko‘prik bilan yaratadigan Telegram bot va backend.",
        },
        stack: "Python · aiogram 3 · PostgreSQL · Claude / OpenAI · python-docx",
        year: "2026",
        metricLabel: { en: "Output Formats", ru: "Типы документов", uz: "Hujjat turlari" },
        metricValue: { en: "8 document builders", ru: "8 типов документов", uz: "8 xil hujjat" },
        links: [
            { label: { en: "Source Code", ru: "Исходный код", uz: "Manba kodi" }, url: "https://github.com/shamsiyevshamsiddin19/all-projects/tree/main/05-scholar-ai-assistant", icon: "ri-github-line", primary: true },
        ],
        problemIntro: {
            en: "Raw LLM text is unusable as a university document. Turning prompts into properly formatted academic files required solving three engineering problems:",
            ru: "Обычный текст от LLM не подходит для сдачи в вуз. Чтобы превращать запросы в оформленные работы, пришлось решить три задачи:",
            uz: "LLM bergan oddiy matnni universitet hujjati sifatida topshirib bo‘lmaydi. Uni tayyor faylga aylantirishda uchta masala yechildi:",
        },
        problems: [
            {
                en: "Single-provider AI outages stall paid orders mid-generation, and single-shot prompts miss requested page counts.",
                ru: "Сбой одного AI-провайдера останавливает оплаченный заказ, а один длинный запрос не попадает в нужный объём страниц.",
                uz: "Bitta AI provayder uzilsa to‘langan buyurtma to‘xtab qoladi; bitta so‘rov esa kerakli bet soniga aniq tushmaydi.",
            },
            {
                en: "Math equations, structured tables, charts and slide layouts break when pasted as plain Markdown instead of native OOXML objects.",
                ru: "Формулы, таблицы, графики и слайды ломаются, если вставлять обычный Markdown вместо нативных объектов OOXML.",
                uz: "Formulalar, jadvallar, grafiklar va slayd maketlari oddiy Markdown bilan emas, haqiqiy OOXML obyektlari bilan qurilishi kerak.",
            },
            {
                en: "Balance charges, Click webhooks, referral bonuses and web-bridge requests must persist safely in PostgreSQL.",
                ru: "Списание баланса, вебхуки Click, реферальные бонусы и запросы веб-моста должны надёжно сохраняться в PostgreSQL.",
                uz: "Balans, Click webhooklari, referal bonuslar va veb-ko‘prik so‘rovlari PostgreSQL da ishonchli saqlanishi shart.",
            },
        ],
        diagramLabel: "Student Services Bot architecture: aiogram bot and web bridge call generator service with Claude/OpenAI fallback, DOCX/PPTX/PDF builders, PostgreSQL and Click webhook.",
        diagram: `<svg viewBox="0 0 860 250" role="img" aria-label="Student Services Bot architecture: aiogram bot and web bridge call generator service with Claude/OpenAI fallback, DOCX/PPTX/PDF builders, PostgreSQL and Click webhook">
            ${arrowDefs("ss")}
            <rect width="860" height="250" fill="#000"/>
            ${box(16, 26, 152, 80, "Telegram Bot", "bot/router.py", "FSM &amp; inline keyboards")}
            ${box(16, 142, 152, 80, "Click &amp; Bridge", "web/click_webhook.py", "mustaqil_bridge.php")}
            ${box(214, 82, 178, 86, "Generator Service", "services/generator.py", "queue &amp; chunked pages", true)}
            ${box(438, 22, 186, 86, "AI Provider Layer", "ai/provider.py", "Claude + OpenAI fallback", true)}
            ${box(438, 140, 186, 86, "Document Builders", "docs/docx · pptx · pdf", "OMML · charts · crossword")}
            ${box(670, 82, 174, 86, "PostgreSQL", "db/models.py · crud.py", "orders · balance · referral")}
            ${line("ss", 168, 66, 211, 112)}
            ${line("ss", 168, 182, 211, 138, true)}
            ${line("ss", 392, 108, 435, 68)}
            ${line("ss", 392, 142, 435, 180)}
            ${line("ss", 624, 68, 667, 112, true)}
            ${line("ss", 624, 180, 667, 138, true)}
        </svg>`,
        diagramCaption: {
            en: "Content generation is decoupled from rendering so structured JSON feeds native DOCX, PPTX and PDF builders reliably.",
            ru: "Генерация текста отделена от рендеринга: структурированный JSON передаётся в нативные сборщики DOCX, PPTX и PDF.",
            uz: "Matn yaratish renderlashdan ajratilgan: strukturali JSON haqiqiy DOCX, PPTX va PDF quruvchilarga uzatiladi.",
        },
        decisions: [
            {
                title: { en: "Dual-provider AI fallback", ru: "Резервный AI-провайдер", uz: "Ikki provayderli AI zaxirasi" },
                code: "ai/provider.py · services/generator.py",
                body: {
                    en: "Claude serves as the primary model with automatic fallback to OpenAI. Documents are generated in calibrated chunks so total length matches the ordered page count instead of truncating.",
                    ru: "Claude работает как основная модель с автоматическим переключением на OpenAI. Документы собираются по частям, чтобы объём совпадал с заказанным количеством страниц.",
                    uz: "Claude asosiy model sifatida ishlaydi, xatoda avtomatik OpenAI ga o‘tadi. Hujjat bo‘laklab yaratiladi va buyurtma qilingan bet soniga mos tushadi.",
                },
            },
            {
                title: { en: "Native DOCX, PPTX & PDF builders", ru: "Нативные сборщики DOCX/PPTX/PDF", uz: "Haqiqiy DOCX, PPTX va PDF quruvchilar" },
                code: "docs/docx_builder.py · pptx_builder.py",
                body: {
                    en: "Separate builders handle 8 document types: LaTeX equations convert via <code>latex2mathml</code> and <code>mathml2omml</code> to native Word math, charts render with <code>docs/charts.py</code>, and slides use 12 distinct layouts.",
                    ru: "Отдельные модули собирают 8 типов работ: формулы LaTeX переводятся в Word OMML через <code>latex2mathml</code> и <code>mathml2omml</code>, графики строит <code>docs/charts.py</code>, презентации имеют 12 макетов.",
                    uz: "Alohida modullar 8 turdagi hujjatni yig‘adi: LaTeX formulalar <code>latex2mathml</code> va <code>mathml2omml</code> orqali Word OMML ga o‘tadi, grafiklar <code>docs/charts.py</code> da, slaydlar 12 xil maketda tuziladi.",
                },
            },
            {
                title: { en: "Billing, referrals & web bridge", ru: "Биллинг, рефералы и веб-мост", uz: "To‘lov, referal va veb-ko‘prik" },
                code: "payment/click.py · web/click_webhook.py",
                body: {
                    en: "Click webhooks update PostgreSQL user balances, <code>services/referral.py</code> handles referral and cashback credit, and <code>mustaqil_bridge.php</code> bridges external web requests cleanly.",
                    ru: "Вебхуки Click обновляют баланс в PostgreSQL, <code>services/referral.py</code> начисляет реферальные бонусы и кешбэк, а <code>mustaqil_bridge.php</code> связывает веб-запросы.",
                    uz: "Click webhooklari PostgreSQL balansini yangilaydi, <code>services/referral.py</code> referal va cashbackni hisoblaydi, <code>mustaqil_bridge.php</code> esa tashqi veb so‘rovlarni bog‘laydi.",
                },
            },
        ],
        outcomeTitle: { en: "04 · Outcome", ru: "04 · Результат", uz: "04 · Natija" },
        outcomeIntro: {
            en: "Separating AI prompting, document assembly and billing turned a fragile bot script into a maintainable backend producing ready-to-submit academic files.",
            ru: "Разделение AI-запросов, сборки документов и биллинга превратило скрипт бота в поддерживаемый backend с готовыми к сдаче файлами.",
            uz: "AI so‘rovlari, hujjat yig‘ish va to‘lovni ajratish natijasida tayyor akademik fayllar chiqaradigan barqaror backend tizim qurildi.",
        },
        outcomeItems: [],
    },
    {
        slug: "tatu-lms-bots",
        shortName: "TATU LMS Bots",
        title: {
            en: "TATU LMS Bots",
            ru: "Боты TATU LMS",
            uz: "TATU LMS Botlari",
        },
        seoTitle: "TATU LMS Bots Case Study — Shamsiddin Shamsiyev",
        seoDesc: "Backend architecture case study for TATU LMS Bots: Fernet-encrypted LMS credentials, httpx cookie sessions, lxml HTML parsing and APScheduler deadline alerts.",
        lead: {
            en: "Telegram bot suite built around a shared core that integrates with lms.tuit.uz to deliver schedules, grades, course data and deadline reminders.",
            ru: "Набор Telegram-ботов на общем ядре, интегрированный с lms.tuit.uz для доставки расписания, оценок, курсов и напоминаний о дедлайнах.",
            uz: "Umumiy yadro asosidagi Telegram botlar to‘plami: lms.tuit.uz bilan ulanib jadval, baholar, fan ma’lumotlari va deadline eslatmalarini yetkazadi.",
        },
        stack: "Python · aiogram · httpx · lxml · Fernet · APScheduler · aiosqlite",
        year: "2026",
        metricLabel: { en: "Credential Storage", ru: "Хранение доступов", uz: "Kalit xavfsizligi" },
        metricValue: { en: "Fernet encrypted", ru: "Шифрование Fernet", uz: "Fernet shifrlangan" },
        links: [
            { label: { en: "Source Code", ru: "Исходный код", uz: "Manba kodi" }, url: "https://github.com/shamsiyevshamsiddin19/all-projects/tree/main/09-campusmate-lms-bot", icon: "ri-github-line", primary: true },
        ],
        problemIntro: {
            en: "University portals do not expose a public REST API for students. Delivering reliable notifications in Telegram required solving three practical constraints:",
            ru: "Университетский портал не предоставляет открытого REST API для студентов. Чтобы стабильно присылать данные в Telegram, нужно было решить три задачи:",
            uz: "Universitet LMS portalida talabalar uchun ochiq REST API yo‘q. Telegram’da ishonchli ma’lumot va eslatma berish uchun uchta masala yechildi:",
        },
        problems: [
            {
                en: "Students' LMS logins and passwords must never sit in plaintext inside the bot database.",
                ru: "Логины и пароли студентов от LMS нельзя хранить в базе данных бота в открытом виде.",
                uz: "Talabalarning LMS login va parollari bot bazasida ochiq matn ko‘rinishida saqlanmasligi shart.",
            },
            {
                en: "Cookie-based HTML sessions expire, so fetching schedules and grades requires clean session renewal and typed parsing.",
                ru: "Сессии на cookie истекают, поэтому для расписания и оценок нужны обновление сессии и типизированный парсинг.",
                uz: "Cookie asosidagi sessiyalar eskiradi, shuning uchun jadval va baholarni olishda sessiyani yangilash va aniq modelga ajratish kerak.",
            },
            {
                en: "Morning schedules and upcoming deadline alerts must fire reliably alongside an admin web dashboard and watchdog.",
                ru: "Утреннее расписание и напоминания о дедлайнах должны работать стабильно вместе с веб-админкой и watchdog.",
                uz: "Ertalabki dars jadvali va deadline eslatmalari web admin panel hamda watchdog bilan birga uzluksiz ishlashi kerak.",
            },
        ],
        diagramLabel: "TATU LMS Bots architecture: Telegram bot and APScheduler use Fernet-encrypted credentials in SQLite and httpx session client plus lxml parser to sync with lms.tuit.uz.",
        diagram: `<svg viewBox="0 0 860 245" role="img" aria-label="TATU LMS Bots architecture: Telegram bot and APScheduler use Fernet-encrypted credentials in SQLite and httpx session client plus lxml parser to sync with lms.tuit.uz">
            ${arrowDefs("tl")}
            <rect width="860" height="245" fill="#000"/>
            ${box(16, 26, 160, 80, "Telegram Bot", "bots/lms_bot.py", "inline.py · menus")}
            ${box(16, 140, 160, 80, "Scheduler &amp; Admin", "bots/scheduler.py", "APScheduler · admin_web")}
            ${box(222, 82, 178, 84, "Core &amp; Crypto", "core/crypto.py", "Fernet · aiosqlite", true)}
            ${box(446, 82, 194, 84, "LMS Client &amp; Parser", "lms/client.py · parse.py", "httpx cookies · lxml", true)}
            ${box(686, 26, 158, 80, "lms.tuit.uz", "Session-cookie HTML", "courses &amp; finals")}
            ${box(686, 140, 158, 80, "Typed Models", "lms/models.py", "Profile · Course · Stats")}
            ${line("tl", 176, 66, 219, 112)}
            ${line("tl", 176, 180, 219, 136, true)}
            ${line("tl", 400, 124, 443, 124)}
            ${line("tl", 640, 108, 683, 72)}
            ${line("tl", 640, 140, 683, 174, true)}
        </svg>`,
        diagramCaption: {
            en: "The shared core keeps credential encryption, cookie-session management and HTML parsing isolated from bot handlers.",
            ru: "Общее ядро изолирует шифрование доступов, управление cookie-сессиями и HTML-парсинг от обработчиков бота.",
            uz: "Umumiy yadro parol shifrlash, cookie-sessiya boshqaruvi va HTML tahlilini bot handlerlaridan ajratib turadi.",
        },
        decisions: [
            {
                title: { en: "Fernet-encrypted credentials", ru: "Шифрование доступов через Fernet", uz: "Fernet bilan shifrlangan kirish" },
                code: "core/crypto.py · core/db.py",
                body: {
                    en: "LMS passwords are encrypted symmetrically with <code>FERNET_KEY</code> before being stored in SQLite (<code>aiosqlite</code>), and decrypted only in memory when establishing a session.",
                    ru: "Пароли LMS шифруются ключом <code>FERNET_KEY</code> перед записью в SQLite (<code>aiosqlite</code>) и расшифровываются только в памяти при создании сессии.",
                    uz: "LMS parollari SQLite (<code>aiosqlite</code>) ga yozishdan oldin <code>FERNET_KEY</code> bilan shifrlanadi va faqat sessiya ochish paytida xotirada ochiladi.",
                },
            },
            {
                title: { en: "Session client & typed HTML parser", ru: "HTTP-клиент и типизированный парсер", uz: "Sessiya klienti va HTML parser" },
                code: "lms/client.py · parse.py · models.py",
                body: {
                    en: "<code>httpx</code> manages cookie-authenticated requests while <code>lxml</code> parses pages into explicit dataclasses (<code>Profile</code>, <code>Course</code>, <code>ScheduleItem</code>, <code>Final</code>) and grade summaries in <code>lms/stats.py</code>.",
                    ru: "<code>httpx</code> поддерживает cookie-сессии, а <code>lxml</code> преобразует HTML в модели <code>Profile</code>, <code>Course</code>, <code>ScheduleItem</code>, <code>Final</code> и расчёт статистики в <code>lms/stats.py</code>.",
                    uz: "<code>httpx</code> cookie-sessiyani boshqaradi, <code>lxml</code> esa sahifani <code>Profile</code>, <code>Course</code>, <code>ScheduleItem</code>, <code>Final</code> modellariga va <code>lms/stats.py</code> statistikasiga o‘giradi.",
                },
            },
            {
                title: { en: "Scheduled alerts & smoke checks", ru: "Планировщик и проверка работы", uz: "Rejali eslatmalar va watchdog" },
                code: "bots/scheduler.py · scripts/smoke_lms.py",
                body: {
                    en: "<code>APScheduler</code> delivers morning schedule pushes and deadline warnings, paired with an <code>aiohttp</code> admin panel, systemd watchdog config and <code>smoke_lms.py</code> for manual portal verification.",
                    ru: "<code>APScheduler</code> отправляет утреннее расписание и уведомления о дедлайнах вместе с админ-панелью на <code>aiohttp</code>, watchdog и скриптом <code>smoke_lms.py</code>.",
                    uz: "<code>APScheduler</code> ertalabki jadval va deadline ogohlantirishlarini yuboradi; yonida <code>aiohttp</code> admin panel, systemd watchdog va <code>smoke_lms.py</code> tekshiruv skripti bor.",
                },
            },
        ],
        outcomeTitle: { en: "04 · Outcome", ru: "04 · Результат", uz: "04 · Natija" },
        outcomeIntro: {
            en: "Students check schedules, scores and upcoming deadlines directly inside Telegram without re-logging into the web portal, while keeping parsing changes contained in lms/parse.py.",
            ru: "Студенты получают расписание, баллы и дедлайны прямо в Telegram без повторного входа на сайт, а любые изменения вёрстки локализованы в lms/parse.py.",
            uz: "Talabalar saytga qayta-qayta kirmasdan jadval, ball va deadlinelarni Telegram’da ko‘radi; portal o‘zgarsa faqat lms/parse.py yangilanadi.",
        },
        outcomeItems: [],
    },
    {
        slug: "subtitr-desktop",
        shortName: "Subtitr Desktop",
        title: {
            en: "Subtitr Desktop",
            ru: "Subtitr Desktop",
            uz: "Subtitr Desktop",
        },
        seoTitle: "Subtitr Desktop Case Study — Shamsiddin Shamsiyev",
        seoDesc: "Architecture case study for Subtitr Desktop: Flutter GUI, Python backend, offline faster-whisper, hardware FFmpeg encoding (NVENC/QSV/AMF) and Chrome extension.",
        lead: {
            en: "Cross-platform desktop studio (Flutter GUI + Python backend) for generating, editing and burning dual-language subtitles offline with hardware acceleration and a Chrome extension.",
            ru: "Кроссплатформенное настольное приложение (Flutter GUI + Python backend) для создания, редактирования и встраивания двойных субтитров офлайн с аппаратным ускорением и расширением Chrome.",
            uz: "Oflayn rejimda ikki qatlamli subtitr yaratish, tahrirlash va video kadriga qo‘shish uchun Flutter GUI + Python backend desktop ilova va Chrome kengaytmasi.",
        },
        stack: "Python · Flutter GUI · FFmpeg (NVENC/QSV/AMF) · faster-whisper · Chrome Ext",
        year: "2026",
        metricLabel: { en: "Platforms", ru: "Платформы", uz: "Platformalar" },
        metricValue: { en: "Linux · Windows · macOS", ru: "Linux · Windows · macOS", uz: "Linux · Windows · macOS" },
        links: [
            { label: { en: "Source Code", ru: "Исходный код", uz: "Manba kodi" }, url: "https://github.com/shamsiyevshamsiddin19/all-projects/tree/main/19-captionflow-desktop-studio", icon: "ri-github-line", primary: true },
        ],
        problemIntro: {
            en: "Processing full-length movies and episodes on a user's machine shifts compute, GPU compatibility and caching concerns onto the local backend:",
            ru: "Обработка полных фильмов и серий на компьютере пользователя требует решать вопросы производительности, GPU-кодирования и локального кеша:",
            uz: "To‘liq film va seriallarni foydalanuvchi kompyuterida qayta ishlash lokal backendga tezlik, GPU mosligi va keshlash talablarini qo‘yadi:",
        },
        problems: [
            {
                en: "CPU-only subtitle burn-in is painfully slow on HD/4K videos; the app must detect and use NVENC, QSV or AMF when available.",
                ru: "Кодирование на одном CPU слишком медленное для HD/4K видео; приложение должно использовать NVENC, QSV или AMF.",
                uz: "HD/4K videoda faqat CPU bilan subtitr kuydirish sekin; ilova NVENC, QSV yoki AMF apparat tezlatishini ishlata olishi kerak.",
            },
            {
                en: "Re-running transcription or translation after tweaking subtitle styles wastes time and API tokens without local caching.",
                ru: "Повторная транскрипция или перевод при смене стиля субтитров тратят время и токены без локального кеша.",
                uz: "Subtitr uslubini o‘zgartirganda transkripsiya va tarjimani qaytadan bajarish kesh bo‘lmasa vaqt va token sarflaydi.",
            },
            {
                en: "Packaging a Python + FFmpeg + Flutter stack cleanly across Linux, Windows and macOS requires reproducible build scripts.",
                ru: "Сборка стека Python + FFmpeg + Flutter для Linux, Windows и macOS требует воспроизводимых скриптов упаковки.",
                uz: "Python + FFmpeg + Flutter stekini Linux, Windows va macOS uchun yig‘ish takrorlanadigan build skriptlarini talab qiladi.",
            },
        ],
        diagramLabel: "Subtitr Desktop architecture: Flutter GUI and Chrome extension drive desktop_processor.py with Whisper/LLM providers, local JSON cache, FFmpeg hardware encoders and PDF/MD/MKV export.",
        diagram: `<svg viewBox="0 0 860 250" role="img" aria-label="Subtitr Desktop architecture: Flutter GUI and Chrome extension drive desktop_processor.py with Whisper/LLM providers, local JSON cache, FFmpeg hardware encoders and PDF/MD/MKV export">
            ${arrowDefs("sd")}
            <rect width="860" height="250" fill="#000"/>
            ${box(16, 26, 152, 80, "Flutter GUI", "subtitr_app/", "live preview &amp; editor")}
            ${box(16, 142, 152, 80, "Chrome Ext", "chrome-extension/", "yt-dlp · browser sync")}
            ${box(212, 82, 190, 86, "Python Core", "desktop_processor.py", "subtitr/ pipeline", true)}
            ${box(446, 22, 190, 86, "STT &amp; Translation", "faster-whisper / Groq", "OpenAI · Claude · Gemini")}
            ${box(446, 140, 190, 86, "FFmpeg Engine", "NVENC · QSV · AMF", "soft .mkv/.ass &amp; hard sub", true)}
            ${box(680, 22, 164, 86, "Local Cache", "cache/", "transcription &amp; translation")}
            ${box(680, 140, 164, 86, "Study Exports", "A4 PDF · TXT · .md", "lemma + vocab cards")}
            ${line("sd", 168, 66, 209, 112)}
            ${line("sd", 168, 182, 209, 138, true)}
            ${line("sd", 402, 108, 443, 68)}
            ${line("sd", 402, 142, 443, 180)}
            ${line("sd", 636, 65, 677, 65, true)}
            ${line("sd", 636, 183, 677, 183)}
        </svg>`,
        diagramCaption: {
            en: "Cached transcription and translation JSON files allow instant style tweaks, soft-sub muxing and study export generation.",
            ru: "Локальный кеш транскрипции и перевода позволяет мгновенно менять стиль, собирать softsub и экспортировать учебные материалы.",
            uz: "Saqlangan transkripsiya va tarjima JSON keshlari uslubni tez o‘zgartirish, softsub yig‘ish va o‘quv materiallarini eksport qilish imkonini beradi.",
        },
        decisions: [
            {
                title: { en: "Offline STT & multi-LLM layer", ru: "Офлайн-STT и несколько LLM", uz: "Oflayn STT va bir nechta LLM" },
                code: "desktop_processor.py · subtitr/",
                body: {
                    en: "Supports local <code>faster-whisper</code> or Groq Whisper for transcription, and OpenAI, Claude, Gemini or Groq for translation, with results cached per video in <code>cache/</code>.",
                    ru: "Поддерживает локальный <code>faster-whisper</code> или Groq Whisper для транскрипции и OpenAI, Claude, Gemini или Groq для перевода с кешированием в <code>cache/</code>.",
                    uz: "Transkripsiya uchun lokal <code>faster-whisper</code> yoki Groq Whisper, tarjima uchun OpenAI, Claude, Gemini yoki Groq ni qo‘llaydi; natijalar <code>cache/</code> da saqlanadi.",
                },
            },
            {
                title: { en: "Hardware FFmpeg & soft/hard subs", ru: "Аппаратный FFmpeg и soft/hard sub", uz: "Apparat FFmpeg va soft/hard subtitr" },
                code: "NVENC · QSV · AMF · .ass/.mkv",
                body: {
                    en: "Outputs both burned-in dual subtitles using hardware encoders (NVENC/QSV/AMF) and soft-muxed <code>.mkv</code>/<code>.ass</code> tracks so players can toggle languages without re-encoding.",
                    ru: "Создаёт как вшитые двойные субтитры с аппаратным кодированием (NVENC/QSV/AMF), так и мягкие дорожки <code>.mkv</code>/<code>.ass</code> без повторного кодирования.",
                    uz: "Apparat kodlash (NVENC/QSV/AMF) bilan kuydirilgan ikki qatorli subtitr ham, qayta kodlamasdan o‘chiriladigan <code>.mkv</code>/<code>.ass</code> softsub ham yaratadi.",
                },
            },
            {
                title: { en: "Desktop packaging & Chrome ext", ru: "Сборка и расширение Chrome", uz: "O‘rnatuvchilar va Chrome kengaytmasi" },
                code: "linux/ · windows/ · macos/ · chrome-extension/",
                body: {
                    en: "Platform scripts package Linux archives, Windows one-click installers and macOS <code>.dmg</code> builds, paired with a Chrome extension and A4 PDF / <code>.md</code> vocabulary export.",
                    ru: "Скрипты собирают пакеты для Linux, установщик Windows и образ macOS <code>.dmg</code>, дополненные расширением Chrome и экспортом A4 PDF / <code>.md</code>.",
                    uz: "Alohida skriptlar Linux arxivi, Windows o‘rnatuvchisi va macOS <code>.dmg</code> paketini yig‘adi; yonida Chrome kengaytmasi va A4 PDF / <code>.md</code> eksporti bor.",
                },
            },
        ],
        outcomeTitle: { en: "04 · Outcome", ru: "04 · Результат", uz: "04 · Natija" },
        outcomeIntro: {
            en: "Tested on Ubuntu 24.04 and Windows 10/11 with automated native builds for Linux and macOS, plus full subtitle, softsub and study-material outputs.",
            ru: "Проверено на Ubuntu 24.04 и Windows 10/11, с нативной автоматической сборкой для Linux и macOS и экспортом субтитров и учебных материалов.",
            uz: "Ubuntu 24.04 va Windows 10/11 da sinovdan o‘tgan; Linux va macOS uchun native build, softsub va o‘quv materiallari eksporti tayyor.",
        },
        outcomeItems: [],
    },
    {
        slug: "quiz-bot",
        shortName: "Quiz Bot",
        title: {
            en: "Quiz Bot",
            ru: "Quiz Bot",
            uz: "Quiz Bot",
        },
        seoTitle: "Quiz Bot Case Study — Shamsiddin Shamsiyev",
        seoDesc: "Backend architecture case study for Quiz Bot: tolerant TXT quiz parser, Telegram Poll runner, XP/difficulty engine, PostgreSQL bank and aiohttp web admin.",
        lead: {
            en: "Telegram quiz bot that parses mixed-format .txt question banks into native Telegram quiz polls with XP progression, PostgreSQL storage and a web admin panel.",
            ru: "Telegram-бот для викторин: разбирает .txt базы вопросов смешанного формата в нативные quiz-опросы с XP, PostgreSQL и веб-админкой.",
            uz: "Aralash formatdagi .txt savollar faylini Telegram quiz poll’lariga aylantiruvchi bot: XP tizimi, PostgreSQL baza va web admin panel bilan.",
        },
        stack: "Python · aiogram · PostgreSQL · aiohttp Web Admin",
        year: "2026",
        metricLabel: { en: "Input Formats", ru: "Форматы файлов", uz: "Fayl formatlari" },
        metricValue: { en: "Mixed A–D &amp; +/- TXT", ru: "Смешанный A–D и +/-", uz: "A–D va +/- aralash" },
        links: [
            { label: { en: "Open Bot", ru: "Открыть бота", uz: "Botni ochish" }, url: "https://t.me/tez_quizbot", icon: "ri-telegram-line", primary: true },
        ],
        problemIntro: {
            en: "Teachers and students upload plain-text question files formatted inconsistently. Running reliable quizzes in Telegram needed three focused modules:",
            ru: "Преподаватели и студенты загружают текстовые файлы с вопросами в разных форматах. Для надёжной работы понадобились три модуля:",
            uz: "Foydalanuvchilar savollar faylini turlicha formatda yuboradi. Bot barqaror ishlashi uchun uchta aniq modul qurildi:",
        },
        problems: [
            {
                en: "One file can mix lettered questions (A/B/C/D + Javob:) with +/- bulleted questions, which naive regex splitting breaks.",
                ru: "Один файл может смешивать буквенный формат (A/B/C/D + Javob:) и формат +/-, что ломает простой regex.",
                uz: "Bitta faylda ham harfli (A/B/C/D + Javob:), ham +/- format aralash kelishi mumkin — oddiy regex bunda sinadi.",
            },
            {
                en: "Native Telegram poll sequences need persistent state, score tracking, XP levels and adaptive difficulty without slowing chat updates.",
                ru: "Последовательность quiz-опросов требует сохранения состояния, подсчёта баллов, уровней XP и оценки сложности.",
                uz: "Ketma-ket Telegram quiz poll’larida holat, ball, XP daraja va murakkablik tahlili barqaror saqlanishi kerak.",
            },
            {
                en: "Managing quizzes, questions and users in chat commands alone gets cluttered once the bank grows.",
                ru: "Управлять викторинами, вопросами и пользователями только через команды бота неудобно при росте базы.",
                uz: "Savollar bazasi kattalashganda barcha boshqaruvni faqat bot buyruqlari bilan yuritish noqulay bo‘ladi.",
            },
        ],
        diagramLabel: "Quiz Bot architecture: TXT uploads flow through parser.py into PostgreSQL and JSON storage, served via aiogram quiz polls, game.py XP engine and aiohttp web admin.",
        diagram: `<svg viewBox="0 0 860 220" role="img" aria-label="Quiz Bot architecture: TXT uploads flow through parser.py into PostgreSQL and JSON storage, served via aiogram quiz polls, game.py XP engine and aiohttp web admin">
            ${arrowDefs("qb")}
            <rect width="860" height="220" fill="#000"/>
            ${box(16, 68, 152, 84, ".txt Upload", "A/B/C/D or +/-", "mixed formats")}
            ${box(212, 64, 174, 92, "Quiz Parser", "parser.py", "parse_quiz()", true)}
            ${box(430, 64, 174, 92, "Storage &amp; DB", "db.py · storage.py", "PostgreSQL + JSON")}
            ${box(648, 22, 196, 78, "Poll Runner &amp; XP", "bot.py · game.py", "levels · achievements", true)}
            ${box(648, 120, 196, 78, "Web Admin Panel", "web/admin_web.py", "aiohttp · systemd/nginx")}
            ${line("qb", 168, 110, 209, 110)}
            ${line("qb", 386, 110, 427, 110)}
            ${line("qb", 604, 94, 645, 62)}
            ${line("qb", 604, 126, 645, 158, true)}
        </svg>`,
        diagramCaption: {
            en: "The parser normalizes both text formats once at import time so poll delivery and web management share one clean schema.",
            ru: "Парсер один раз нормализует оба формата при импорте, а бот и веб-админка работают с единой структурой.",
            uz: "Parser ikkala matn formatini import paytida bir xillashtiradi; bot va web admin panel bitta sxemada ishlaydi.",
        },
        decisions: [
            {
                title: { en: "Dual-format TXT parser", ru: "Парсер двух форматов TXT", uz: "Ikki formatli TXT parser" },
                code: "parser.py",
                body: {
                    en: "<code>parse_quiz()</code> and <code>_letter_to_index()</code> accept both lettered (<code>A/B/C/D</code> + <code>Javob:</code>) and <code>+/-</code> blocks inside the same uploaded file and normalize answer indices.",
                    ru: "<code>parse_quiz()</code> и <code>_letter_to_index()</code> понимают оба формата (<code>A/B/C/D</code> + <code>Javob:</code> и <code>+/-</code>) в одном файле и нормализуют индексы ответов.",
                    uz: "<code>parse_quiz()</code> va <code>_letter_to_index()</code> bitta fayl ichidagi harfli (<code>A/B/C/D</code> + <code>Javob:</code>) va <code>+/-</code> savollarni birdek o‘qib, javob indeksini normallashtiradi.",
                },
            },
            {
                title: { en: "XP, levels & difficulty logic", ru: "XP, уровни и сложность", uz: "XP, daraja va murakkablik" },
                code: "game.py · cards.py",
                body: {
                    en: "<code>xp_for_attempt()</code>, <code>level_for_xp()</code>, <code>achievement_line()</code> and <code>difficulty_from_accuracy()</code> keep scoring rules pure and separate from Telegram handlers, paired with card rendering in <code>cards.py</code>.",
                    ru: "<code>xp_for_attempt()</code>, <code>level_for_xp()</code>, <code>achievement_line()</code> и <code>difficulty_from_accuracy()</code> отделяют игровую логику от обработчиков Telegram, а <code>cards.py</code> формирует карточки результатов.",
                    uz: "<code>xp_for_attempt()</code>, <code>level_for_xp()</code>, <code>achievement_line()</code> va <code>difficulty_from_accuracy()</code> ball qoidalarini Telegram handlerlardan ajratadi; <code>cards.py</code> esa natija kartalarini tayyorlaydi.",
                },
            },
            {
                title: { en: "PostgreSQL bank & web admin", ru: "База PostgreSQL и веб-админка", uz: "PostgreSQL baza va web admin" },
                code: "db.py · web/admin_web.py · deploy/",
                body: {
                    en: "Questions, quizzes and user progress persist in PostgreSQL alongside <code>aiohttp</code> web administration and ready <code>quizbot.service</code> / <code>quizbot.nginx.conf</code> deployment units.",
                    ru: "Вопросы, тесты и прогресс хранятся в PostgreSQL; управление вынесено в <code>aiohttp</code> веб-админку с готовыми <code>quizbot.service</code> и <code>quizbot.nginx.conf</code>.",
                    uz: "Savollar, testlar va natijalar PostgreSQL da saqlanadi; boshqaruv <code>aiohttp</code> web panelda va tayyor <code>quizbot.service</code> / <code>quizbot.nginx.conf</code> fayllari bilan ishlaydi.",
                },
            },
        ],
        outcomeTitle: { en: "04 · Outcome", ru: "04 · Результат", uz: "04 · Natija" },
        outcomeIntro: {
            en: "Live on Telegram as @tez_quizbot, turning messy text banks into structured interactive quizzes with web-based management.",
            ru: "Работает в Telegram как @tez_quizbot, превращая текстовые базы в структурированные опросы с веб-управлением.",
            uz: "Telegram’da @tez_quizbot sifatida ishlaydi: oddiy matnli fayllarni tuzilgan testlarga va web-boshqariladigan bazaga aylantiradi.",
        },
        outcomeItems: [],
    },
    {
        slug: "wstore",
        shortName: "WStore",
        title: {
            en: "WStore — Digital Marketplace",
            ru: "WStore — Маркетплейс цифровых товаров",
            uz: "WStore — Raqamli marketpleys",
        },
        seoTitle: "WStore Case Study — Shamsiddin Shamsiyev",
        seoDesc: "Backend architecture case study for WStore: idempotent Click payment webhooks, protected digital downloads, SHA-256 API tokens and 40 automated tests.",
        lead: {
            en: "A marketplace for ready code, bots and websites where every payment webhook, seller balance update and digital file download has to stay safe under duplicate requests.",
            ru: "Маркетплейс готового кода, ботов и сайтов, где каждый платёжный вебхук, обновление баланса продавца и загрузка файла должны оставаться корректными при повторных запросах.",
            uz: "Tayyor kod, bot va saytlar marketpleysi. Har bir to‘lov webhooki, sotuvchi balansi va fayl yuklab olish takroriy so‘rovlarda ham xavfsiz qolishi kerak.",
        },
        stack: "Python · Django · PostgreSQL · Click · Oracle Cloud VPS",
        year: "2026",
        metricLabel: { en: "Verification", ru: "Проверка", uz: "Tekshiruv" },
        metricValue: { en: "40 automated tests", ru: "40 автотестов", uz: "40 ta avtomatik test" },
        links: [
            { label: { en: "wstore.uz", ru: "wstore.uz", uz: "wstore.uz" }, url: "https://wstore.uz/", icon: "ri-global-line", primary: true },
            { label: { en: "Source Code", ru: "Исходный код", uz: "Manba kodi" }, url: "https://github.com/shamsiyevshamsiddin19/wstore.uz", icon: "ri-github-line" },
        ],
        problemIntro: {
            en: "A digital marketplace handles real money and paid files without human review on every transaction. Three failure modes could break integrity directly:",
            ru: "Цифровой маркетплейс работает с реальными платежами и платными файлами без ручной проверки каждой сделки. Целостность системы могли нарушить три проблемы:",
            uz: "Raqamli marketpleysda to‘lov va pullik fayl berish har safar qo‘lda tekshirilmaydi. Tizim yaxlitligini uchta xavf buzishi mumkin edi:",
        },
        problems: [
            {
                en: "Duplicate Click webhook callbacks or a second transaction crediting the same seller balance twice.",
                ru: "Повторные вебхуки Click или дополнительная транзакция могли дважды начислить сумму продавцу.",
                uz: "Takroriy Click webhooklari yoki ikkinchi tranzaksiya sotuvchi balansini ikki marta oshirishi.",
            },
            {
                en: "Direct static URLs exposing paid product archives to unpaid orders or other users.",
                ru: "Прямые статические ссылки открывали платные архивы для неоплаченных заказов или чужих пользователей.",
                uz: "Statik havolalar orqali to‘lanmagan buyurtma yoki begona foydalanuvchiga pullik fayl ochilib qolishi.",
            },
            {
                en: "Plaintext API tokens and seller payout card numbers leaking if the database were exposed.",
                ru: "Хранение API-токенов и карт продавцов в открытом виде создавало риск утечки при компрометации базы.",
                uz: "API tokenlari va sotuvchi karta raqamlari bazada ochiq saqlansa, sizib chiqish xavfi.",
            },
        ],
        diagramLabel: "WStore payment webhook, PostgreSQL atomic update, protected download gate and seller API flow",
        diagram: `<svg viewBox="0 0 860 220" role="img" aria-label="WStore payment webhook, PostgreSQL atomic update, protected download gate and seller API flow">
            ${arrowDefs("ws")}
            <rect width="860" height="220" fill="#000"/>
            ${box(16, 72, 144, 76, "Buyer / Click API", "prepare / complete")}
            ${box(208, 64, 182, 92, "Django Webhook", "signature validation", "exact amount check", true)}
            ${box(438, 64, 176, 92, "PostgreSQL", "atomic transaction", "Order · Balance")}
            ${box(662, 20, 182, 78, "Download Gate", "paid order + token", "buyer ownership check")}
            ${box(662, 122, 182, 78, "Seller API", "SHA-256 token hash", "encrypted card + last4")}
            ${line("ws", 160, 110, 205, 110)}
            ${line("ws", 390, 110, 435, 110)}
            <path d="M 614 96 L 638 96 L 638 59 L 659 59" fill="none" stroke="#ff7733" stroke-width="1.5" marker-end="url(#ws-a)"/>
            <path d="M 614 126 L 638 126 L 638 161 L 659 161" fill="none" stroke="#6d6d6d" stroke-width="1.5" marker-end="url(#ws-d)"/>
        </svg>`,
        diagramCaption: {
            en: "Payment verification, balance updates and file access run through explicit Django gates backed by atomic database updates.",
            ru: "Проверка платежа, обновление баланса и выдача файла проходят через отдельные обработчики Django и атомарные транзакции БД.",
            uz: "To‘lov tekshiruvi, balans yangilanishi va fayl berish Django darvozalaridan hamda atomik baza tranzaksiyalaridan o‘tadi.",
        },
        decisions: [
            {
                title: { en: "Idempotent Click webhooks", ru: "Идемпотентные вебхуки Click", uz: "Takrorlanmaydigan Click webhooklari" },
                code: "apps/orders/views.py",
                body: {
                    en: "Every Click callback validates the request signature and exact order amount before updating state. Atomic database updates prevent duplicate callbacks or extra transactions from crediting the seller balance twice.",
                    ru: "Каждый запрос Click проходит проверку подписи и точной суммы заказа до смены статуса. Атомарное обновление в БД исключает повторное начисление при дубле уведомления или второй транзакции.",
                    uz: "Har bir Click so‘rovi holatni o‘zgartirishdan oldin imzo va buyurtmaning aniq summasini tekshiradi. Atomik baza yangilanishi takroriy xabar yoki ikkinchi tranzaksiyada balans qayta oshishini bloklaydi.",
                },
            },
            {
                title: { en: "Protected digital downloads", ru: "Защищённая выдача файлов", uz: "Himoyalangan fayl yuklab olish" },
                code: "apps/orders/models.py · views.py",
                body: {
                    en: "Paid archives are never served through predictable public media paths. Download requests pass through a view that verifies a paid order, a valid access token and buyer ownership before returning the file.",
                    ru: "Платные архивы не отдаются по предсказуемым публичным путям. Перед выдачей файла обработчик проверяет оплаченный заказ, токен доступа и принадлежность покупки пользователю.",
                    uz: "Pullik arxivlar ochiq media manzildan berilmaydi. Yuklab olish so‘rovi faylni qaytarishdan oldin to‘langan buyurtma, xavfsiz token va xaridor egaligini tekshiradi.",
                },
            },
            {
                title: { en: "Hashed tokens & card encryption", ru: "Хеши токенов и шифрование карт", uz: "Xeshlangan tokenlar va karta shifrlash" },
                code: "apps/core/api.py · crypto.py",
                body: {
                    en: "Seller API tokens are stored as SHA-256 hashes rather than plaintext, and queries stay scoped to the owning seller. Payout card numbers are encrypted in storage while the UI only exposes <code>card_last4</code>.",
                    ru: "API-токены продавцов хранятся в виде хешей SHA-256, а выборки ограничены текущим продавцом. Номера карт для выплат шифруются в хранилище, в интерфейсе показывается только <code>card_last4</code>.",
                    uz: "Sotuvchi API tokenlari ochiq matn emas, SHA-256 xeshi ko‘rinishida saqlanadi, so‘rovlar esa faqat egasiga ajratiladi. Karta raqamlari shifrlangan holda saqlanib, interfeysda faqat <code>card_last4</code> chiqadi.",
                },
            },
        ],
        outcomeTitle: { en: "04 · Verification & Outcome", ru: "04 · Проверка и результат", uz: "04 · Tekshiruv va natija" },
        outcomeIntro: {
            en: "Critical money, authorization and crypto paths are covered by 40 automated tests running in GitHub Actions (<code>.github/workflows/tests.yml</code>):",
            ru: "Ключевые сценарии платежей, доступа и шифрования покрыты 40 автоматическими тестами в GitHub Actions (<code>.github/workflows/tests.yml</code>):",
            uz: "To‘lov, ruxsat va shifrlash oqimlari GitHub Actions (<code>.github/workflows/tests.yml</code>) da ishlaydigan 40 ta avtomatik test bilan tekshirilgan:",
        },
        outcomeItems: [
            {
                en: "<code>apps/orders/test_regressions.py</code> — payment webhook signature, exact amount, idempotent balance updates and file-access rules.",
                ru: "<code>apps/orders/test_regressions.py</code> — подпись вебхука, точная сумма, отсутствие двойного начисления и доступ к файлам.",
                uz: "<code>apps/orders/test_regressions.py</code> — webhook imzosi, aniq summa, takroriy balans yangilanishini bloklash va fayl ruxsati.",
            },
            {
                en: "<code>apps/core/test_api.py</code> &amp; <code>test_auth.py</code> — SHA-256 token verification, authentication flows and seller data isolation.",
                ru: "<code>apps/core/test_api.py</code> и <code>test_auth.py</code> — проверка хешей SHA-256, аутентификация и изоляция данных продавцов.",
                uz: "<code>apps/core/test_api.py</code> va <code>test_auth.py</code> — SHA-256 token tekshiruvi, kirish oqimlari va sotuvchi ma’lumotlari ajratilishi.",
            },
            {
                en: "<code>apps/core/test_crypto.py</code> — encrypted payout card storage and <code>card_last4</code> handling.",
                ru: "<code>apps/core/test_crypto.py</code> — шифрование карт выплат и работа с <code>card_last4</code>.",
                uz: "<code>apps/core/test_crypto.py</code> — to‘lov kartalarini shifrlab saqlash va <code>card_last4</code> bilan ishlash.",
            },
        ],
    },
    {
        slug: "document-convertor-bot",
        shortName: "Document Convertor Bot",
        title: {
            en: "Document Convertor Bot",
            ru: "Бот конвертации документов",
            uz: "Hujjat Konvertor Bot",
        },
        seoTitle: "Document Convertor Bot Case Study — Shamsiddin Shamsiyev",
        seoDesc: "Backend architecture case study for Document Convertor Bot: aiogram 3, asyncpg PostgreSQL, PyMuPDF, LibreOffice, Tesseract OCR and off-event-loop conversions.",
        lead: {
            en: "Python (aiogram 3) document conversion backend migrated from PHP: handles image/file to PDF/ZIP, Office to PDF, PDF/DOCX conversion, OCR, merge, split and watermarking.",
            ru: "Backend конвертации документов на Python (aiogram 3), перенесённый с PHP: PDF/ZIP, Office → PDF, PDF ↔ DOCX, OCR, объединение, разделение и водяные знаки.",
            uz: "PHP dan Python (aiogram 3) ga ko‘chirilgan hujjat konvertatsiya backendi: PDF/ZIP, Office → PDF, PDF ↔ DOCX, OCR, birlashtirish, qirqish va watermark.",
        },
        stack: "Python · aiogram 3 · PostgreSQL (asyncpg) · PyMuPDF · LibreOffice · Tesseract OCR",
        year: "2026",
        metricLabel: { en: "Migration", ru: "Миграция", uz: "Migratsiya" },
        metricValue: { en: "PHP/MySQL → Python/PG", ru: "PHP/MySQL → Python/PG", uz: "PHP/MySQL → Python/PG" },
        links: [
            { label: { en: "Source Code", ru: "Исходный код", uz: "Manba kodi" }, url: "https://github.com/shamsiyevshamsiddin19/all-projects/tree/main/02-docforge-converter", icon: "ri-github-line", primary: true },
        ],
        problemIntro: {
            en: "Running LibreOffice, Tesseract OCR and PDF transformations inside an async Telegram bot creates CPU blocking, timeout and migration challenges:",
            ru: "Запуск LibreOffice, Tesseract OCR и преобразований PDF внутри асинхронного бота создаёт блокировки CPU, таймауты и задачи миграции данных:",
            uz: "Asinxron Telegram bot ichida LibreOffice, Tesseract OCR va PDF amallarini bajarish CPU bloklanishi, timeout va migratsiya muammolarini keltiradi:",
        },
        problems: [
            {
                en: "Synchronous subprocess conversions (LibreOffice/OCR) block the aiogram event loop unless explicitly pushed off-loop with strict timeouts.",
                ru: "Синхронные запуски LibreOffice и OCR блокируют event-loop aiogram, если не выносить их в отдельный поток с таймаутами.",
                uz: "LibreOffice va OCR kabi og‘ir jarayonlar timeout bilan event-loop’dan tashqariga chiqarilmasa bot qotib qoladi.",
            },
            {
                en: "Historical users and records lived in a legacy PHP/MySQL bot and needed a one-time transfer to PostgreSQL.",
                ru: "Существующие пользователи и данные находились в старом PHP/MySQL-боте и требовали переноса в PostgreSQL.",
                uz: "Oldingi PHP/MySQL botdagi foydalanuvchilar va yozuvlarni PostgreSQL ga bir martalik ko‘chirish kerak edi.",
            },
            {
                en: "Administrative statistics, broadcasts and settings had to live in a clean web panel rather than cluttering the bot menu.",
                ru: "Статистика, рассылки и настройки должны быть вынесены в отдельную веб-админку, а не перегружать меню бота.",
                uz: "Statistika, xabar yuborish va sozlamalar bot menyusini og‘irlashtirmasdan saytdagi admin panelda (/docs/admin) turishi kerak edi.",
            },
        ],
        diagramLabel: "Document Convertor Bot architecture: aiogram handlers offload conversions to services/converter.py using PyMuPDF, LibreOffice and Tesseract, backed by PostgreSQL and web admin.",
        diagram: `<svg viewBox="0 0 860 225" role="img" aria-label="Document Convertor Bot architecture: aiogram handlers offload conversions to services/converter.py using PyMuPDF, LibreOffice and Tesseract, backed by PostgreSQL and web admin">
            ${arrowDefs("dc")}
            <rect width="860" height="225" fill="#000"/>
            ${box(16, 68, 158, 86, "File Handlers", "handlers/file_handlers.py", "uz / ru / en · utils.py")}
            ${box(218, 60, 210, 102, "Off-Loop Converter", "services/converter.py", "timeout=120 · thread pool", true)}
            ${box(472, 20, 178, 84, "PDF &amp; Office", "PyMuPDF · pdf2docx", "LibreOffice headless")}
            ${box(472, 122, 178, 84, "OCR &amp; Archive", "Tesseract OCR", "uzb + rus + eng · ZIP")}
            ${box(694, 20, 150, 84, "PostgreSQL", "core/database.py", "asyncpg · MySQL dump")}
            ${box(694, 122, 150, 84, "Web Admin", "web/admin.py", "/docs/admin")}
            ${line("dc", 174, 111, 215, 111)}
            ${line("dc", 428, 92, 469, 64)}
            ${line("dc", 428, 130, 469, 162)}
            ${line("dc", 650, 62, 691, 62, true)}
            ${line("dc", 650, 164, 691, 164, true)}
        </svg>`,
        diagramCaption: {
            en: "Heavy conversion calls stay isolated behind services/converter.py with explicit timeouts while admin controls run at /docs/admin.",
            ru: "Тяжёлые конвертации изолированы в services/converter.py с явным таймаутом, а админка работает отдельно на /docs/admin.",
            uz: "Og‘ir konvertatsiyalar services/converter.py ichida timeout bilan ajratilgan; admin panel alohida /docs/admin da ishlaydi.",
        },
        decisions: [
            {
                title: { en: "Dedicated conversion service", ru: "Изолированный сервис конвертации", uz: "Alohida konvertatsiya servisi" },
                code: "services/converter.py",
                body: {
                    en: "Dedicated functions (<code>create_pdf_from_images</code>, <code>pdf_to_docx</code>, <code>office_to_pdf(timeout=120)</code>, <code>merge_pdfs</code>, <code>split_pdf</code>, <code>add_watermark</code>, <code>image_to_text_docx</code>) run heavy work off the event loop.",
                    ru: "Отдельные функции (<code>create_pdf_from_images</code>, <code>pdf_to_docx</code>, <code>office_to_pdf(timeout=120)</code>, <code>merge_pdfs</code>, <code>split_pdf</code>, <code>add_watermark</code>, <code>image_to_text_docx</code>) выполняют работу вне event-loop.",
                    uz: "Alohida funksiyalar (<code>create_pdf_from_images</code>, <code>pdf_to_docx</code>, <code>office_to_pdf(timeout=120)</code>, <code>merge_pdfs</code>, <code>split_pdf</code>, <code>add_watermark</code>, <code>image_to_text_docx</code>) og‘ir ishlarni event-loop’dan tashqarida bajaradi.",
                },
            },
            {
                title: { en: "Trilingual OCR & templates", ru: "Трёхъязычный OCR и шаблоны", uz: "Uch tilli OCR va shablon" },
                code: "Tesseract · services/lang.py",
                body: {
                    en: "OCR extracts text in Uzbek, Russian and English (<code>uzb+rus+eng</code>) straight into editable DOCX files, paired with trilingual bot menus and a built-in university title-page template (<code>assets/tuit_titul.docx</code>).",
                    ru: "OCR распознаёт узбекский, русский и английский (<code>uzb+rus+eng</code>) прямо в DOCX; интерфейс локализован на три языка и включает шаблон титульного листа (<code>assets/tuit_titul.docx</code>).",
                    uz: "OCR o‘zbek, rus va ingliz tillarini (<code>uzb+rus+eng</code>) to‘g‘ridan-to‘g‘ri DOCX ga o‘giradi; bot uch tilni va <code>assets/tuit_titul.docx</code> shablonini qo‘llaydi.",
                },
            },
            {
                title: { en: "MySQL → PostgreSQL & web admin", ru: "Миграция в PostgreSQL и веб-админка", uz: "PostgreSQL migratsiya va web admin" },
                code: "import_mysql_dump.py · web/admin.py",
                body: {
                    en: "<code>import_mysql_dump.py</code> performs a one-time transfer into <code>asyncpg</code> PostgreSQL, while <code>web/admin.py</code> serves statistics, user management and broadcasts at <code>/docs/admin</code>.",
                    ru: "<code>import_mysql_dump.py</code> разово переносит данные в PostgreSQL (<code>asyncpg</code>), а <code>web/admin.py</code> обслуживает статистику, пользователей и рассылки на <code>/docs/admin</code>.",
                    uz: "<code>import_mysql_dump.py</code> eski bazani <code>asyncpg</code> PostgreSQL ga ko‘chiradi; <code>web/admin.py</code> esa statistika va xabarlarni <code>/docs/admin</code> da boshqaradi.",
                },
            },
        ],
        outcomeTitle: { en: "04 · Outcome", ru: "04 · Результат", uz: "04 · Natija" },
        outcomeIntro: {
            en: "Replaced the legacy PHP bot with a single async Python deployment bundling polling, web admin, PostgreSQL and reproducible VPS setup via deploy.sh.",
            ru: "Старый PHP-бот заменён единым асинхронным Python-сервисом с polling, веб-админкой, PostgreSQL и автоматической установкой через deploy.sh.",
            uz: "Eski PHP bot polling, web admin, PostgreSQL va tayyor deploy.sh bilan ishlaydigan zamonaviy Python tizimga ko‘chirildi.",
        },
        outcomeItems: [],
    },
    {
        slug: "kino-bot",
        shortName: "Kino Bot",
        title: {
            en: "Kino Bot",
            ru: "Kino Bot",
            uz: "Kino Bot",
        },
        seoTitle: "Kino Bot Case Study — Shamsiddin Shamsiyev",
        seoDesc: "Backend architecture case study for Kino Bot: migrated from PHP/MySQL to Python aiogram 3, asyncpg PostgreSQL, TMDB inline search and aiohttp web admin.",
        lead: {
            en: "Movie and series search bot migrated from PHP/MySQL to Python (aiogram 3) + PostgreSQL, adding inline search, TMDB lookup and a web admin panel.",
            ru: "Бот для поиска фильмов и сериалов, перенесённый с PHP/MySQL на Python (aiogram 3) и PostgreSQL с inline-поиском, TMDB и веб-админкой.",
            uz: "PHP/MySQL dan Python (aiogram 3) va PostgreSQL ga ko‘chirilgan kino bot: inline qidiruv, TMDB integratsiyasi va web admin panel bilan.",
        },
        stack: "Python · aiogram 3 · PostgreSQL (asyncpg) · TMDB API · aiohttp",
        year: "2026",
        metricLabel: { en: "Migration", ru: "Миграция", uz: "Migratsiya" },
        metricValue: { en: "PHP/MySQL → aiogram 3", ru: "PHP/MySQL → aiogram 3", uz: "PHP/MySQL → aiogram 3" },
        links: [
            { label: { en: "Source Code", ru: "Исходный код", uz: "Manba kodi" }, url: "https://github.com/shamsiyevshamsiddin19/all-projects/tree/main/04-cinehub-movie-bot", icon: "ri-github-line", primary: true },
        ],
        problemIntro: {
            en: "Maintaining a legacy PHP movie bot made inline search, async PostgreSQL queries and multi-bot web administration brittle. The rewrite focused on three goals:",
            ru: "Поддержка старого PHP-бота усложняла inline-поиск, работу с PostgreSQL и веб-админку. Переписывание решило три задачи:",
            uz: "Eski PHP kino botida inline qidiruv, asinxron baza va web adminni kengaytirish qiyin edi. Qayta yozishda uchta maqsad qo‘yildi:",
        },
        problems: [
            {
                en: "Fast movie lookups by code or inline query without blocking concurrent users or mandatory-subscription checks.",
                ru: "Быстрый поиск по коду и inline-запросам без блокировки параллельных пользователей и проверки подписки.",
                uz: "Kod yoki inline qidiruv orqali kino topish parallel foydalanuvchilar va obuna tekshiruvini sekinlashtirmasligi kerak.",
            },
            {
                en: "Migrating existing movie records and users from MySQL/JSON without losing catalog codes.",
                ru: "Перенос существующих фильмов и пользователей из MySQL/JSON без потери кодов каталога.",
                uz: "Mavjud kino va foydalanuvchilarni MySQL/JSON dan kodlarini yo‘qotmasdan ko‘chirish.",
            },
            {
                en: "Sharing a unified web-admin visual theme and bot selector alongside the Telegram admin workflow.",
                ru: "Единая веб-админка с переключением ботов дополняет добавление контента через Telegram.",
                uz: "Telegram admin bilan bir qatorda umumiy dizayn va bot tanlashga ega web admin panel kerak edi.",
            },
        ],
        diagramLabel: "Kino Bot architecture: aiogram bot handlers (user, inline, callbacks, admin) connect to asyncpg PostgreSQL, TMDB API and aiohttp web admin.",
        diagram: `<svg viewBox="0 0 860 220" role="img" aria-label="Kino Bot architecture: aiogram bot handlers (user, inline, callbacks, admin) connect to asyncpg PostgreSQL, TMDB API and aiohttp web admin">
            ${arrowDefs("kb")}
            <rect width="860" height="220" fill="#000"/>
            ${box(16, 66, 154, 88, "Telegram Users", "code · inline query", "subscription check")}
            ${box(216, 60, 198, 100, "aiogram 3 Handlers", "user · inline · callbacks", "admin · FSM states", true)}
            ${box(460, 20, 178, 82, "PostgreSQL", "db.py (asyncpg)", "MySQL/JSON migration")}
            ${box(460, 120, 178, 82, "TMDB Client", "tmdb.py", "movie metadata lookup")}
            ${box(684, 66, 160, 88, "Web Admin", "web/server.py", "admin.py · theme.py", true)}
            ${line("kb", 170, 110, 213, 110)}
            ${line("kb", 414, 92, 457, 62)}
            ${line("kb", 414, 128, 457, 160, true)}
            ${line("kb", 638, 62, 681, 96, true)}
        </svg>`,
        diagramCaption: {
            en: "Modular handlers keep inline search, subscription checks and web administration cleanly separated over one asyncpg pool.",
            ru: "Модульные обработчики разделяют inline-поиск, проверку подписки и веб-админку поверх общего пула asyncpg.",
            uz: "Modulli handlerlar inline qidiruv, obuna tekshiruvi va web adminni bitta asyncpg pool ustida ajratib turadi.",
        },
        decisions: [
            {
                title: { en: "Modular aiogram 3 + inline mode", ru: "Модульный aiogram 3 и inline", uz: "Modulli aiogram 3 va inline" },
                code: "handlers/inline.py · user.py · callbacks.py",
                body: {
                    en: "Separates code lookup, ratings, random pick, inline search and join-request/subscription callbacks with explicit FSM states in <code>states.py</code> and keyboards in <code>keyboards.py</code>.",
                    ru: "Разделяет поиск по коду, рейтинг, случайный фильм, inline-режим и проверку подписки с явными состояниями FSM в <code>states.py</code>.",
                    uz: "Kod bo‘yicha qidiruv, reyting, tasodifiy kino, inline rejim va obuna callbacklarini <code>states.py</code> FSM bilan alohida modullarga ajratadi.",
                },
            },
            {
                title: { en: "TMDB lookup & asyncpg migration", ru: "TMDB и миграция в PostgreSQL", uz: "TMDB va PostgreSQL migratsiya" },
                code: "tmdb.py · migrate_mysql_to_pg.py",
                body: {
                    en: "<code>tmdb.py</code> enriches movie metadata on demand. <code>migrate_mysql_to_pg.py</code> and <code>migrate_from_json.py</code> migrate legacy PHP catalogs into <code>asyncpg</code> PostgreSQL.",
                    ru: "<code>tmdb.py</code> подгружает данные о фильмах. Скрипты <code>migrate_mysql_to_pg.py</code> и <code>migrate_from_json.py</code> переносят старую базу в <code>asyncpg</code> PostgreSQL.",
                    uz: "<code>tmdb.py</code> kino ma’lumotlarini qidiradi; <code>migrate_mysql_to_pg.py</code> va <code>migrate_from_json.py</code> eski bazani <code>asyncpg</code> PostgreSQL ga ko‘chiradi.",
                },
            },
            {
                title: { en: "Unified aiohttp web admin", ru: "Веб-админка на aiohttp", uz: "Yagona aiohttp web admin" },
                code: "web/server.py · admin.py · theme.py",
                body: {
                    en: "Runs alongside bot polling inside <code>bot.py</code>, exposing extended statistics and a bot-switcher theme matching the rest of the bot fleet.",
                    ru: "Запускается вместе с polling внутри <code>bot.py</code>, предоставляя расширенную статистику и общую тему с переключением ботов.",
                    uz: "<code>bot.py</code> ichida polling bilan birga ishlaydi va kengaytirilgan statistika hamda boshqa botlar bilan mos dizaynni beradi.",
                },
            },
        ],
        outcomeTitle: { en: "04 · Outcome", ru: "04 · Результат", uz: "04 · Natija" },
        outcomeIntro: {
            en: "Moved the catalog cleanly from PHP/MySQL to async Python with inline search, TMDB integration and web-based management.",
            ru: "Каталог переведён с PHP/MySQL на асинхронный Python с inline-поиском, TMDB и веб-управлением.",
            uz: "Katalog PHP/MySQL dan inline qidiruv, TMDB va web admin panelga ega asinxron Python tizimga ko‘chirildi.",
        },
        outcomeItems: [],
    },
    {
        slug: "session-prep-bot",
        shortName: "Session Prep Bot",
        title: {
            en: "Session Prep Bot",
            ru: "Бот подготовки к сессии",
            uz: "Sessiya Tayyorgarlik Bot",
        },
        seoTitle: "Session Prep Bot Case Study — Shamsiddin Shamsiyev",
        seoDesc: "Backend architecture case study for Session Prep Bot: DB-backed FSM, Click webhook bridge, HWID single-device activation keys, 5-referral unlock and PostgreSQL.",
        lead: {
            en: "Exam-session study-material store migrated from PHP to Python (aiogram 3 + PostgreSQL) with DB-backed FSM, Click payments, a referral unlock system and HWID-bound activation keys.",
            ru: "Бот продажи материалов к сессии, перенесённый с PHP на Python (aiogram 3 + PostgreSQL): FSM в БД, оплата Click, рефералы и HWID-ключи активации.",
            uz: "PHP dan Python (aiogram 3 + PostgreSQL) ga ko‘chirilgan sessiya materiallari do‘koni: bazadagi FSM, Click to‘lovi, referal va HWID kalitlar bilan.",
        },
        stack: "Python · aiogram 3 · PostgreSQL (asyncpg) · Click API · HWID",
        year: "2026",
        metricLabel: { en: "Access Control", ru: "Контроль доступа", uz: "Ruxsat nazorati" },
        metricValue: { en: "HWID + DB-backed FSM", ru: "HWID + FSM в БД", uz: "HWID + bazadagi FSM" },
        links: [
            { label: { en: "Source Code", ru: "Исходный код", uz: "Manba kodi" }, url: "https://github.com/shamsiyevshamsiddin19/all-projects/tree/main/07-studyvault-exam-store", icon: "ri-github-line", primary: true },
        ],
        problemIntro: {
            en: "Selling digital exam packages to students requires protecting paid keys from casual sharing and keeping checkout flows intact across restarts:",
            ru: "Продажа учебных материалов требует защищать ключи от передачи другим людям и не терять шаг покупки при перезапуске бота:",
            uz: "Pullik sessiya materiallarini sotishda kalitni boshqalarga tarqatishni cheklash va bot qayta ishga tushganda jarayonni yo‘qotmaslik kerak:",
        },
        problems: [
            {
                en: "In-memory FSM loses every user's active step and temporary order data whenever the bot restarts during deployment.",
                ru: "FSM в оперативной памяти теряет шаг пользователя и временные данные заказа при любом перезапуске бота.",
                uz: "Xotiradagi FSM deploy yoki qayta ishga tushishda foydalanuvchining joriy qadami va buyurtma ma’lumotini yo‘qotadi.",
            },
            {
                en: "Plain download links get forwarded across group chats; access must bind to a single normalized device HWID.",
                ru: "Обычные ссылки легко пересылаются в чатах; доступ нужно привязывать к нормализованному HWID одного устройства.",
                uz: "Oddiy havola guruhlarda tarqalib ketadi; faollashtirish bitta normallashtirilgan qurilma HWID siga bog‘lanishi kerak.",
            },
            {
                en: "Payment callbacks from the legacy Click bridge must be authenticated with a shared secret before activating access.",
                ru: "Коллбэки оплаты от моста Click должны проверяться общим секретом перед выдачей доступа.",
                uz: "Eski Click ko‘prikdan keladigan to‘lov xabarlari ruxsat ochishdan oldin INTERNAL_SECRET bilan tekshirilishi shart.",
            },
        ],
        diagramLabel: "Session Prep Bot architecture: bot.py uses DB-backed FSM in PostgreSQL, services.py handles HWID activation and 5-referral unlock, click_api.py authenticates the Click bridge, and admin_web.py serves Basic Auth admin.",
        diagram: `<svg viewBox="0 0 860 225" role="img" aria-label="Session Prep Bot architecture: bot.py uses DB-backed FSM in PostgreSQL, services.py handles HWID activation and 5-referral unlock, click_api.py authenticates the Click bridge, and admin_web.py serves Basic Auth admin">
            ${arrowDefs("sp")}
            <rect width="860" height="225" fill="#000"/>
            ${box(16, 24, 160, 80, "Telegram Bot", "bot.py", "DB-backed step FSM")}
            ${box(16, 124, 160, 80, "Click Bridge", "baza_bridge.php", "click_api.py · secret")}
            ${box(224, 66, 200, 92, "Domain Services", "services.py", "HWID key · 5-ref unlock", true)}
            ${box(470, 66, 178, 92, "PostgreSQL", "db.py · schema.sql", "users · orders · FSM")}
            ${box(694, 66, 150, 92, "Web Admin", "admin_web.py", "aiohttp · Basic Auth", true)}
            ${line("sp", 176, 64, 221, 98)}
            ${line("sp", 176, 164, 221, 128)}
            ${line("sp", 424, 112, 467, 112)}
            ${line("sp", 648, 112, 691, 112, true)}
        </svg>`,
        diagramCaption: {
            en: "FSM state, payments, referrals and HWID activation keys all live in PostgreSQL inside one self-contained runtime.",
            ru: "Состояния FSM, платежи, рефералы и HWID-ключи хранятся в PostgreSQL внутри единого процесса.",
            uz: "FSM holati, to‘lovlar, referallar va HWID kalitlar bitta tizimdagi PostgreSQL bazasida saqlanadi.",
        },
        decisions: [
            {
                title: { en: "DB-backed step/temp FSM", ru: "FSM в базе данных", uz: "PostgreSQL ga bog‘langan FSM" },
                code: "bot.py · schema.sql · db.py",
                body: {
                    en: "Stores every user's active step and temporary checkout payload in PostgreSQL instead of RAM, keeping flows consistent across process restarts and deployments.",
                    ru: "Хранит текущий шаг и временные данные пользователя в PostgreSQL вместо RAM, сохраняя сценарий после перезапусков.",
                    uz: "Foydalanuvchining joriy qadami va vaqtinchalik ma’lumoti RAM o‘rniga PostgreSQL da saqlanadi; restartda jarayon yo‘qolmaydi.",
                },
            },
            {
                title: { en: "HWID keys & 5-referral unlock", ru: "HWID-ключи и 5 рефералов", uz: "HWID kalit va 5 referal" },
                code: "services.py",
                body: {
                    en: "Normalizes incoming hardware IDs before issuing device-bound activation keys, and tracks referral progress so five invited users automatically unlock free access.",
                    ru: "Нормализует HWID перед выдачей ключа, привязанного к устройству, и автоматически открывает бесплатный доступ после 5 приглашённых пользователей.",
                    uz: "HWID ni normallashtirib bitta qurilmaga bog‘langan kalit chiqaradi; 5 ta taklif qilingan foydalanuvchidan keyin bepul ruxsat beradi.",
                },
            },
            {
                title: { en: "Click bridge & Basic Auth admin", ru: "Мост Click и веб-админка", uz: "Click ko‘prik va Basic Auth admin" },
                code: "click_api.py · admin_web.py",
                body: {
                    en: "<code>click_api.py</code> validates bridge requests from <code>baza_bridge.php</code> using <code>INTERNAL_SECRET</code>. <code>admin_web.py</code> exposes stats, users and payments behind aiohttp Basic Auth.",
                    ru: "<code>click_api.py</code> проверяет запросы от <code>baza_bridge.php</code> с помощью <code>INTERNAL_SECRET</code>. <code>admin_web.py</code> показывает статистику, пользователей и оплаты под Basic Auth.",
                    uz: "<code>click_api.py</code> <code>baza_bridge.php</code> dan keladigan so‘rovlarni <code>INTERNAL_SECRET</code> bilan tekshiradi. <code>admin_web.py</code> Basic Auth ostida statistika va to‘lovlarni ko‘rsatadi.",
                },
            },
        ],
        outcomeTitle: { en: "04 · Outcome", ru: "04 · Результат", uz: "04 · Natija" },
        outcomeIntro: {
            en: "Legacy data migrated via import_data.py into a restart-safe Python + PostgreSQL store with automated Click bridge handling and device-bound keys.",
            ru: "Старые данные перенесены через import_data.py в устойчивый к перезапускам Python + PostgreSQL бот с мостом Click и привязкой по HWID.",
            uz: "Eski baza import_data.py orqali restartga chidamli Python + PostgreSQL tizimga ko‘chirildi: Click ko‘prik va HWID himoyasi bilan.",
        },
        outcomeItems: [],
    },
    {
        slug: "whost",
        shortName: "WHost",
        title: {
            en: "WHost — Hosting Platform",
            ru: "WHost — Хостинг-платформа",
            uz: "WHost — Hosting platformasi",
        },
        seoTitle: "WHost Case Study — Shamsiddin Shamsiyev",
        seoDesc: "Backend architecture case study for WHost: one-time Ed25519 SSH key provisioning, owner-scoped DRF access, key revocation and 27 automated tests.",
        lead: {
            en: "Control-plane backend for managing user servers with Ed25519 SSH key provisioning, strict owner isolation across web and API views, and automatic key revocation.",
            ru: "Backend панели управления серверами с выпуском SSH-ключей Ed25519, строгой изоляцией владельцев в вебе и API, а также автоматическим отзывом ключей.",
            uz: "Foydalanuvchi serverlarini boshqarish backendi: Ed25519 SSH kalitlarini yaratish, web va API’da qat’iy egalik cheklovi hamda kalitlarni avtomatik bekor qilish.",
        },
        stack: "Python · Django · DRF · django-allauth",
        year: "2026",
        metricLabel: { en: "Verification", ru: "Проверка", uz: "Tekshiruv" },
        metricValue: { en: "27 automated tests", ru: "27 автотестов", uz: "27 ta avtomatik test" },
        links: [
            { label: { en: "whost.uz", ru: "whost.uz", uz: "whost.uz" }, url: "https://whost.uz/", icon: "ri-global-line", primary: true },
            { label: { en: "Source Code", ru: "Исходный код", uz: "Manba kodi" }, url: "https://github.com/shamsiyevshamsiddin19/whost.uz", icon: "ri-github-line" },
        ],
        problemIntro: {
            en: "A multi-user hosting control plane manages credentials and domain routing directly. Three security constraints shaped the backend:",
            ru: "Многопользовательская панель хостинга напрямую управляет ключами доступа и поддоменами. Архитектуру определили три требования безопасности:",
            uz: "Ko‘p foydalanuvchili hosting paneli kalitlar va subdomenlarni bevosita boshqaradi. Backend uchta xavfsizlik talabiga tayanadi:",
        },
        problems: [
            {
                en: "Private SSH keys must never be persisted in the database — the user receives the private key once and only the public key and fingerprint stay stored.",
                ru: "Закрытые ключи SSH нельзя сохранять в базе — пользователь получает ключ один раз, в БД остаются только открытый ключ и fingerprint.",
                uz: "SSH yopiq kaliti bazada saqlanmasligi kerak — u faqat bir marta beriladi, bazada esa ochiq kalit va fingerprint qoladi.",
            },
            {
                en: "No user may read, rotate or delete another user's server through either HTML views or DRF API endpoints.",
                ru: "Ни один пользователь не должен видеть, обновлять или удалять чужие серверы через веб-интерфейс или DRF API.",
                uz: "Hech bir foydalanuvchi web panel yoki DRF API orqali boshqa odamning serverini ko‘rmasligi va boshqarmasligi kerak.",
            },
            {
                en: "Key rotation and soft deletion must revoke stale keys immediately, while reserved subdomains and per-user server quotas prevent abuse.",
                ru: "Смена ключа и удаление сервера должны сразу отзывать старые ключи, а защита поддоменов и квоты ограничивать злоупотребления.",
                uz: "Kalit almashganda va server o‘chirilganda eski kalitlar darhol bekor qilinishi, zahiralangan subdomen va server kvotalari esa suiste’molni cheklashi kerak.",
            },
        ],
        diagramLabel: "WHost auth, owner-scoped DRF and web views, Ed25519 one-time key provisioning and revocation flow",
        diagram: `<svg viewBox="0 0 860 220" role="img" aria-label="WHost auth, owner-scoped DRF and web views, Ed25519 one-time key provisioning and revocation flow">
            ${arrowDefs("wh")}
            <rect width="860" height="220" fill="#000"/>
            ${box(16, 68, 150, 84, "User Auth", "Email · Google", "GitHub (allauth)")}
            ${box(208, 64, 184, 92, "Web &amp; DRF API", "owner-scoped queries", "subdomain + quota checks", true)}
            ${box(434, 64, 182, 92, "services.py", "Ed25519 keypair", "fingerprint_for()")}
            ${box(658, 20, 186, 78, "One-Time Response", "private key delivered", "never persisted", true)}
            ${box(658, 122, 186, 78, "Database State", "public key · fingerprint", "rotate/delete → revoke")}
            ${line("wh", 166, 110, 205, 110)}
            ${line("wh", 392, 110, 431, 110)}
            <path d="M 616 96 L 637 96 L 637 59 L 655 59" fill="none" stroke="#ff7733" stroke-width="1.5" marker-end="url(#wh-a)"/>
            <path d="M 616 126 L 637 126 L 637 161 L 655 161" fill="none" stroke="#6d6d6d" stroke-width="1.5" marker-end="url(#wh-d)"/>
        </svg>`,
        diagramCaption: {
            en: "Only the public key and fingerprint enter the database; the private key exists only during the initial response.",
            ru: "В базу записываются только открытый ключ и fingerprint; закрытый ключ существует лишь в первом ответе.",
            uz: "Bazaga faqat ochiq kalit va fingerprint yoziladi; yopiq kalit faqat dastlabki javobda mavjud bo‘ladi.",
        },
        decisions: [
            {
                title: { en: "One-time Ed25519 SSH keys", ru: "Однократная выдача Ed25519", uz: "Bir martalik Ed25519 kalitlar" },
                code: "backend/apps/servers/services.py",
                body: {
                    en: "<code>generate_keypair()</code> and <code>fingerprint_for()</code> create Ed25519 keys on demand. The private key is rendered once in <code>key_ready.html</code> and discarded; rotating a key revokes the previous record immediately.",
                    ru: "<code>generate_keypair()</code> и <code>fingerprint_for()</code> создают ключи Ed25519 по запросу. Закрытый ключ показывается один раз на <code>key_ready.html</code> и не сохраняется; при замене старый ключ сразу отзывается.",
                    uz: "<code>generate_keypair()</code> va <code>fingerprint_for()</code> Ed25519 kalitlarini so‘rov paytida yaratadi. Yopiq kalit <code>key_ready.html</code> da bir marta beriladi va saqlanmaydi; almashtirilganda eskisi darhol bekor qilinadi.",
                },
            },
            {
                title: { en: "Owner isolation & soft-delete", ru: "Изоляция владельцев и удаление", uz: "Egalik cheklovi va bekor qilish" },
                code: "views.py · api.py · models.py",
                body: {
                    en: "Every web view and DRF API endpoint filters records strictly by the authenticated owner, blocking cross-user access. Soft-deleting a server automatically revokes all linked SSH keys so old credentials cannot linger.",
                    ru: "Каждое веб-представление и DRF-эндпоинт фильтруют данные по текущему владельцу. При мягком удалении сервера все связанные SSH-ключи автоматически отзываются.",
                    uz: "Har bir web sahifa va DRF endpoint so‘rovni joriy egasiga cheklaydi. Server soft-delete qilinganda unga tegishli barcha SSH kalitlar avtomatik bekor qilinadi.",
                },
            },
            {
                title: { en: "Auth, subdomains & quotas", ru: "Вход, поддомены и квоты", uz: "Kirish, subdomen va kvotalar" },
                code: "validators.py · middleware.py",
                body: {
                    en: "Account onboarding supports email, Google and GitHub through <code>django-allauth</code>. Subdomain allocation blocks reserved system names, and per-account server quotas cap resource usage cleanly.",
                    ru: "Вход работает через email, Google и GitHub с помощью <code>django-allauth</code>. Выделение поддоменов блокирует зарезервированные имена, а квоты ограничивают число серверов на аккаунт.",
                    uz: "Kirish <code>django-allauth</code> orqali email, Google va GitHub bilan ishlaydi. Subdomen ajratish zahiralangan nomlarni bloklaydi, kvotalar esa akkaunt bo‘yicha server sonini cheklaydi.",
                },
            },
        ],
        outcomeTitle: { en: "04 · Verification & Outcome", ru: "04 · Проверка и результат", uz: "04 · Tekshiruv va natija" },
        outcomeIntro: {
            en: "Security invariants are verified by 27 automated tests in <code>backend/apps/servers/tests.py</code>, covering:",
            ru: "Правила безопасности проверены 27 автоматическими тестами в <code>backend/apps/servers/tests.py</code>:",
            uz: "Xavfsizlik qoidalari <code>backend/apps/servers/tests.py</code> dagi 27 ta avtomatik test bilan tekshirilgan:",
        },
        outcomeItems: [
            {
                en: "One-time private-key response with zero private-key persistence in the database.",
                ru: "Однократная выдача закрытого ключа без сохранения в базе данных.",
                uz: "Yopiq kalit bir marta berilishi va bazada saqlanmasligi.",
            },
            {
                en: "Cross-user access denial across both HTML views and DRF API routes.",
                ru: "Запрет доступа к чужим серверам в веб-панели и DRF API.",
                uz: "Web panel va DRF API’da begona serverlarga kirish bloklanishi.",
            },
            {
                en: "Key revocation on rotation and soft deletion, reserved subdomain blocking and server quota enforcement.",
                ru: "Отзыв ключей при замене и удалении, блокировка системных поддоменов и лимиты серверов.",
                uz: "Rotatsiya va o‘chirishda kalit bekor qilinishi, himoyalangan subdomenlar va server limiti nazorati.",
            },
        ],
    },
    {
        slug: "radioglobe",
        shortName: "RadioGlobe",
        title: {
            en: "RadioGlobe — World Radio Streaming",
            ru: "RadioGlobe — Онлайн-радио",
            uz: "RadioGlobe — Onlayn radio",
        },
        seoTitle: "RadioGlobe Case Study — Shamsiddin Shamsiyev",
        seoDesc: "Backend architecture case study for RadioGlobe: async Python audio proxy with HMAC tokens, IPv4/IPv6 SSRF checks, Redis concurrency limits and 30-way health worker.",
        lead: {
            en: "Async Python backend and background worker pipeline that safely proxies live audio streams, guards every redirect against SSRF and filters out dead stations automatically.",
            ru: "Асинхронный backend на Python и фоновый worker, который безопасно проксирует аудиопотоки, проверяет каждый redirect на SSRF и автоматически отключает неработающие станции.",
            uz: "Asinxron Python va fon worker asosidagi backend: jonli audio oqimlarni xavfsiz proksilaydi, har bir redirectda SSRF ni tekshiradi va ishlamaydigan stansiyalarni avtomatik o‘chiradi.",
        },
        stack: "Python · Async API · Async SQLAlchemy · PostgreSQL · Redis",
        year: "2026",
        metricLabel: { en: "Health Worker", ru: "Проверка потоков", uz: "Oqim tekshiruvi" },
        metricValue: { en: "30-way parallel", ru: "30 потоков параллельно", uz: "30 ta parallel oqim" },
        links: [
            { label: { en: "Source Code", ru: "Исходный код", uz: "Manba kodi" }, url: "https://github.com/shamsiyevshamsiddin19/radio-world-streaming", icon: "ri-github-line", primary: true },
        ],
        problemIntro: {
            en: "Streaming thousands of external radio stations inside an HTTPS web app introduces three practical backend hazards:",
            ru: "Воспроизведение тысяч внешних радиостанций внутри HTTPS-приложения создаёт три практические проблемы на сервере:",
            uz: "Minglab tashqi radiostansiyalarni HTTPS sahifada ijro etish backendda uchta aniq muammoni keltirib chiqaradi:",
        },
        problems: [
            {
                en: "Many stations still broadcast over plain HTTP, which modern browsers block as mixed content on HTTPS pages.",
                ru: "Многие станции вещают по обычному HTTP, который браузеры блокируют на HTTPS-страницах.",
                uz: "Ko‘plab stansiyalar hali HTTP orqali ishlaydi va brauzerlar ularni HTTPS sahifada bloklaydi.",
            },
            {
                en: "A naive audio proxy exposes the server to SSRF (including redirect chains to private IPv4/IPv6 ranges) and unbounded bandwidth abuse.",
                ru: "Обычный прокси открывает сервер для SSRF-атак (включая цепочки redirect на локальные IPv4/IPv6) и неконтролируемой нагрузки.",
                uz: "Oddiy proksi serverni SSRF hujumlariga (jumladan redirect orqali lokal IPv4/IPv6 manzillarga) va cheksiz trafik yuklamasiga ochib qo‘yadi.",
            },
            {
                en: "External streams frequently go offline or return HTTP 200 with empty bodies, leaving users clicking dead links.",
                ru: "Внешние потоки часто отключаются или отвечают HTTP 200 без аудиоданных, из-за чего каталог быстро устаревает.",
                uz: "Tashqi oqimlar tez-tez uziladi yoki HTTP 200 qaytarib bo‘sh javob beradi.",
            },
        ],
        diagramLabel: "RadioGlobe async Python SSRF-safe audio proxy and background ingest plus health checker worker architecture",
        diagram: `<svg viewBox="0 0 860 270" role="img" aria-label="RadioGlobe async Python SSRF-safe audio proxy and background ingest plus health checker worker architecture">
            ${arrowDefs("rg")}
            <rect width="860" height="270" fill="#000"/>
            ${box(16, 28, 132, 78, "Client", "HTTPS audio player")}
            ${box(190, 20, 212, 94, "Async API /stream/{id}", "expiring HMAC token", "Redis per-IP limit", true)}
            ${box(444, 20, 194, 94, "ssrf_guard.py", "IPv4/IPv6 blocklist", "re-checked on redirect")}
            ${box(680, 28, 164, 78, "Upstream Stream", "HTTP / HTTPS audio")}
            ${line("rg", 148, 67, 187, 67)}
            ${line("rg", 402, 67, 441, 67)}
            ${line("rg", 638, 67, 677, 67)}
            <line x1="16" y1="138" x2="844" y2="138" stroke="#222" stroke-dasharray="4 4"/>
            <text x="20" y="156" fill="#a6a6a6" font-family="Outfit, sans-serif" font-size="10" letter-spacing="1.5">BACKGROUND WORKER</text>
            ${box(16, 168, 212, 82, "ingest.py", "multi-mirror UUID sync", "archive removed stations")}
            ${box(278, 168, 248, 82, "health_checker.py", "30-way parallel · backoff", "real bytes · 5-fail disable", true)}
            ${box(576, 168, 268, 82, "PostgreSQL + Redis", "station catalog &amp; health state", "async SQLAlchemy")}
            ${line("rg", 228, 209, 275, 209, true)}
            ${line("rg", 526, 209, 573, 209)}
        </svg>`,
        diagramCaption: {
            en: "The request path protects the server on every redirect; the background worker keeps catalog health accurate independently.",
            ru: "Путь запроса защищает сервер при каждом redirect; фоновый worker отдельно поддерживает актуальность каталога.",
            uz: "So‘rov oqimi serverni har bir redirectda himoyalaydi; fon worker esa katalog sog‘lomligini alohida saqlaydi.",
        },
        decisions: [
            {
                title: { en: "SSRF-safe async audio proxy", ru: "SSRF-защищённый аудиопрокси", uz: "SSRF dan himoyalangan proksi" },
                code: "stream_proxy.py · ssrf_guard.py",
                body: {
                    en: "Playback requests require a stream-bound expiring HMAC token and stay capped per IP in Redis. Before opening an upstream connection and on every redirect hop, <code>_resolve_all()</code> and <code>_ip_is_blocked()</code> reject private or local IPv4/IPv6 targets.",
                    ru: "Запросы на поток требуют временный HMAC-токен, привязанный к станции, и ограничиваются по IP через Redis. Перед подключением и на каждом redirect <code>_resolve_all()</code> и <code>_ip_is_blocked()</code> блокируют локальные IPv4/IPv6 адреса.",
                    uz: "Oqim so‘rovi stansiyaga bog‘langan muddatli HMAC tokenni talab qiladi va Redis orqali bir IP uchun cheklanadi. Ulanishdan oldin ham, har bir redirectda ham <code>_resolve_all()</code> va <code>_ip_is_blocked()</code> lokal IPv4/IPv6 manzillarni bloklaydi.",
                },
            },
            {
                title: { en: "Real-byte health checking", ru: "Проверка реальных аудиоданных", uz: "Audio bayti bilan tekshirish" },
                code: "apps/worker/health_checker.py",
                body: {
                    en: "The async worker checks 30 streams concurrently with exponential backoff. Instead of trusting HTTP status alone, it verifies real audio bytes arrive and disables a stream after five consecutive failures.",
                    ru: "Асинхронный worker проверяет 30 потоков одновременно с увеличением интервала попыток. Он проверяет реальное поступление аудиобайтов и отключает поток после пяти ошибок подряд.",
                    uz: "Async worker 30 ta oqimni parallel tekshiradi va exponential backoff qo‘llaydi. U faqat HTTP statusga ishonmay, real audio baytlari kelishini tekshiradi va 5 ta ketma-ket xatodan keyin oqimni o‘chiradi.",
                },
            },
            {
                title: { en: "Multi-mirror UUID ingestion", ru: "Синхронизация по UUID", uz: "UUID bo‘yicha sinxronlash" },
                code: "apps/worker/ingest.py",
                body: {
                    en: "Stations are ingested across multiple mirrors using a stable UUID key. Only changed metadata gets updated, while stations removed from upstream sources are archived instead of breaking existing references.",
                    ru: "Станции синхронизируются из нескольких зеркал по стабильному UUID. Обновляются только изменившиеся поля, а исчезнувшие из источника станции архивируются.",
                    uz: "Stansiyalar bir nechta manbadan barqaror UUID bo‘yicha sinxronlanadi. Faqat o‘zgargan ma’lumot yangilanadi, manbadan yo‘qolgan stansiyalar esa arxivlanadi.",
                },
            },
        ],
        outcomeTitle: { en: "04 · Outcome", ru: "04 · Результат", uz: "04 · Natija" },
        outcomeIntro: {
            en: "The async audio proxy eliminates browser mixed-content errors without turning the server into an open relay. Combined with the 30-way health checker and UUID sync pipeline, the station catalog stays clean and responsive under continuous background updates.",
            ru: "Асинхронный аудиопрокси убирает ошибки mixed-content без риска открытого ретранслятора. В связке с параллельной проверкой 30 потоков и синхронизацией по UUID каталог остаётся чистым и актуальным.",
            uz: "Asinxron audio proksi serverni ochiq relay’ga aylantirmasdan mixed-content muammosini yechadi. 30 ta parallel tekshiruv va UUID sinxronizatsiyasi bilan katalog doim toza va dolzarb qoladi.",
        },
        outcomeItems: [],
    },
];

module.exports = { CASE_STUDIES };
