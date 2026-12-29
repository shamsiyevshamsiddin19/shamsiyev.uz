"use strict";
/*
 * Deep engineering metadata for all 14 case studies:
 * cover visuals, 4 key metrics, named problem statements, 4-step request flows,
 * engineering decision trade-offs, module breakdown tables, edge cases and deployment.
 */

const WHOST_COVER_SVG = `<svg viewBox="0 0 640 400" role="img" aria-label="WHost Ed25519 SSH control-plane schematic">
    <defs>
        <pattern id="wh-cgrid" width="24" height="24" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="1" fill="#222"/>
        </pattern>
    </defs>
    <rect width="640" height="400" fill="#060606"/>
    <rect width="640" height="400" fill="url(#wh-cgrid)"/>
    <rect x="44" y="44" width="552" height="312" rx="10" fill="#0a0a0a" stroke="#262626"/>
    <line x1="44" y1="88" x2="596" y2="88" stroke="#262626"/>
    <circle cx="70" cy="66" r="5" fill="#ff7733"/>
    <circle cx="88" cy="66" r="5" fill="#333"/>
    <circle cx="106" cy="66" r="5" fill="#333"/>
    <text x="572" y="70" text-anchor="end" fill="#888" font-family="ui-monospace, monospace" font-size="11">whost.uz · control-plane</text>
    <text x="72" y="132" fill="#ff7733" font-family="ui-monospace, monospace" font-size="12">$ ssh-keygen -t ed25519 (in-memory)</text>
    <text x="72" y="164" fill="#c4c4c4" font-family="ui-monospace, monospace" font-size="12">fingerprint: SHA256:•••••• stored</text>
    <text x="72" y="192" fill="#c4c4c4" font-family="ui-monospace, monospace" font-size="12">private_key: delivered once → discarded</text>
    <line x1="72" y1="220" x2="568" y2="220" stroke="#222"/>
    <text x="72" y="256" fill="#fff" font-family="ui-monospace, monospace" font-size="13" font-weight="600">OWNER ISOLATION</text>
    <text x="72" y="282" fill="#a6a6a6" font-family="ui-monospace, monospace" font-size="11.5">web views + DRF API → filter(owner=request.user)</text>
    <text x="72" y="308" fill="#a6a6a6" font-family="ui-monospace, monospace" font-size="11.5">soft_delete(server) → revoke_all_keys()</text>
    <rect x="440" y="246" width="128" height="72" rx="6" fill="#0d0d0d" stroke="#ff7733"/>
    <text x="504" y="278" text-anchor="middle" fill="#ff7733" font-family="Outfit, sans-serif" font-size="22" font-weight="700">27</text>
    <text x="504" y="300" text-anchor="middle" fill="#c4c4c4" font-family="Outfit, sans-serif" font-size="11">security tests</text>
</svg>`;

const RADIOGLOBE_COVER_SVG = `<svg viewBox="0 0 640 400" role="img" aria-label="RadioGlobe SSRF-safe streaming proxy and health worker schematic">
    <defs>
        <pattern id="rg-cgrid" width="24" height="24" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="1" fill="#222"/>
        </pattern>
    </defs>
    <rect width="640" height="400" fill="#060606"/>
    <rect width="640" height="400" fill="url(#rg-cgrid)"/>
    <circle cx="215" cy="200" r="118" fill="#080808" stroke="#2d2d2d" stroke-width="1.2"/>
    <ellipse cx="215" cy="200" rx="118" ry="44" fill="none" stroke="#262626"/>
    <ellipse cx="215" cy="200" rx="54" ry="118" fill="none" stroke="#262626"/>
    <line x1="97" y1="200" x2="333" y2="200" stroke="#262626"/>
    <circle cx="176" cy="166" r="5" fill="#ff7733"/>
    <circle cx="258" cy="152" r="4" fill="#ff7733"/>
    <circle cx="242" cy="228" r="4" fill="#fff"/>
    <circle cx="164" cy="242" r="3.5" fill="#888"/>
    <path d="M 176 166 Q 218 128 258 152" fill="none" stroke="#ff7733" stroke-width="1.4" stroke-dasharray="4 4"/>
    <rect x="378" y="66" width="218" height="268" rx="10" fill="#0a0a0a" stroke="#262626"/>
    <text x="400" y="102" fill="#ff7733" font-family="ui-monospace, monospace" font-size="11.5">GET /stream/{id}</text>
    <line x1="400" y1="118" x2="574" y2="118" stroke="#222"/>
    <text x="400" y="148" fill="#fff" font-family="ui-monospace, monospace" font-size="12">HMAC token</text>
    <text x="400" y="168" fill="#a6a6a6" font-family="ui-monospace, monospace" font-size="11">stream-bound · expiring</text>
    <text x="400" y="202" fill="#fff" font-family="ui-monospace, monospace" font-size="12">SSRF guard</text>
    <text x="400" y="222" fill="#a6a6a6" font-family="ui-monospace, monospace" font-size="11">IPv4/IPv6 every redirect</text>
    <text x="400" y="256" fill="#fff" font-family="ui-monospace, monospace" font-size="12">Health worker</text>
    <text x="400" y="276" fill="#ff7733" font-family="ui-monospace, monospace" font-size="11">30x parallel · real bytes</text>
    <text x="400" y="302" fill="#a6a6a6" font-family="ui-monospace, monospace" font-size="11">5 fails → auto-disable</text>
</svg>`;

const EXTRAS = {
    "subtitr-bot": {
        coverImage: "/assets/images/projects/subtitr-bot.jpg",
        coverCaption: {
            en: "Dual-layer subtitle pipeline · Bot, Celery worker and Mini App",
            ru: "Конвейер двойных субтитров · Бот, Celery worker и Mini App",
            uz: "Ikki qatlamli subtitr quvuri · Bot, Celery worker va Mini App",
        },
        metrics: [
            { value: "Celery", label: { en: "Async worker queue", ru: "Очередь задач", uz: "Fon vazifalar navbati" } },
            { value: "Whisper", label: { en: "Groq speech-to-text", ru: "Распознавание речи", uz: "Nutqni matnga o‘girish" } },
            { value: "2-Layer", label: { en: "Bilingual subtitles", ru: "Двойные субтитры", uz: "Ikki qatlamli subtitr" } },
            { value: "Mini App", label: { en: "Floating vocab mode", ru: "Плавающий словарь", uz: "Suzuvchi lug‘at rejimi" } },
        ],
        problemTitles: [
            { en: "Event-loop starvation", ru: "Блокировка event-loop", uz: "Event-loop bloklanishi" },
            { en: "Unbounded disk growth", ru: "Переполнение диска", uz: "Disk to‘lib ketishi" },
            { en: "Shared billing & cache", ru: "Общий биллинг и кеш", uz: "Yagona to‘lov va kesh" },
        ],
        flow: [
            { title: { en: "Intake & quota", ru: "Приём и лимит", uz: "Qabul va kvota" }, mod: "bot/handlers · access.py", detail: { en: "Validates Telegram file or YouTube link and checks user tariff before enqueueing.", ru: "Проверяет файл или ссылку YouTube и тариф пользователя до постановки в очередь.", uz: "Fayl yoki YouTube havola va foydalanuvchi tarifini tekshirib navbatga qo‘yadi." } },
            { title: { en: "STT & translation", ru: "STT и перевод", uz: "STT va tarjima" }, mod: "transcribe.py · translate.py", detail: { en: "Runs Groq Whisper transcription, cleans cues, translates and builds vocabulary data.", ru: "Запускает Groq Whisper, очищает тайминги, переводит и собирает словарь.", uz: "Groq Whisper orqali matn oladi, vaqtlarni tozalaydi, tarjima va lug‘at tuzadi." } },
            { title: { en: "Subtitle render", ru: "Рендер субтитров", uz: "Subtitr renderlash" }, mod: "substyle.py · ffmpeg_utils.py", detail: { en: "Formats dual-layer ASS styles and executes FFmpeg inside an isolated job folder.", ru: "Собирает стили ASS и запускает FFmpeg в отдельной папке задачи.", uz: "Ikki qatlamli ASS uslubini tayyorlab, alohida papkada FFmpeg ni ishga tushiradi." } },
            { title: { en: "Delivery & cleanup", ru: "Выдача и очистка", uz: "Yetkazish va tozalash" }, mod: "pipeline.py · cleanup_all()", detail: { en: "Returns the video and Mini App vocab link, caches metadata and deletes temp files.", ru: "Отправляет видео и ссылку на Mini App, кеширует метаданные и удаляет временные файлы.", uz: "Video va Mini App havolasini yuboradi, natijani keshlaydi va vaqtinchalik fayllarni o‘chiradi." } },
        ],
        tradeoffs: [
            { en: "Separate Celery workers add queue setup overhead compared to asyncio tasks, but keep polling latency flat when multiple FFmpeg jobs run.", ru: "Отдельный Celery worker требует настройки очереди, но сохраняет мгновенный отклик бота при параллельном рендере FFmpeg.", uz: "Alohida Celery worker navbat sozlashni talab qiladi, ammo bir nechta FFmpeg vazifasida bot javobi sekinlashmaydi." },
            { en: "Deleting raw intermediates right after delivery trades instant re-encoding on old jobs for predictable disk usage on a compact VPS.", ru: "Удаление исходников сразу после выдачи не даёт мгновенно перекодировать старую задачу, зато удерживает диск VPS в норме.", uz: "Oraliq fayllarni darhol o‘chirish eski vazifani qayta kodlashni sekinlashtiradi, lekin kichik VPS diskini toza saqlaydi." },
            { en: "Sharing one PostgreSQL CRUD layer avoids duplicating quota logic between the Telegram bot, Mini App and Click webhook handler.", ru: "Единый слой CRUD в PostgreSQL исключает дублирование лимитов между ботом, Mini App и вебхуком Click.", uz: "Bitta PostgreSQL CRUD qatlami bot, Mini App va Click webhook o‘rtasida kvota mantiqini takrorlamaydi." },
        ],
        modules: [
            { path: "worker/pipeline.py", role: { en: "Orchestrates job directories, processing modes and cleanup", ru: "Управляет папками задач, режимами обработки и очисткой", uz: "Vazifa papkalari, ishlov rejimlari va tozalashni boshqaradi" }, tech: "Python · Celery" },
            { path: "worker/transcribe.py", role: { en: "Speech-to-text transcription and timestamped cues", ru: "Транскрипция речи и тайминги реплик", uz: "Nutqni matnga o‘girish va vaqt belgilari" }, tech: "Groq Whisper" },
            { path: "worker/substyle.py", role: { en: "Dual-layer ASS subtitle styling and FFmpeg helpers", ru: "Оформление двухслойных ASS-субтитров и FFmpeg", uz: "Ikki qatlamli ASS uslubi va FFmpeg yordamchilari" }, tech: "FFmpeg · ASS" },
            { path: "web/miniapp.py", role: { en: "Serves interactive subtitle and vocabulary Mini App API", ru: "API интерактивного словаря и Mini App", uz: "Interaktiv lug‘at va Mini App API" }, tech: "Web · HTTP" },
            { path: "web/click.py", role: { en: "Processes tariff payments and updates PostgreSQL usage", ru: "Обрабатывает оплату тарифов и обновляет лимиты", uz: "Tarif to‘lovlari va PostgreSQL limitlarini yangilaydi" }, tech: "Click API · PG" },
        ],
        edgeCases: [
            { scenario: { en: "Repeated YouTube URLs", ru: "Повторные ссылки YouTube", uz: "Takroriy YouTube havola" }, handling: { en: "<code>worker/cache.py</code> reuses previous outputs to avoid burning Whisper and translation tokens twice.", ru: "<code>worker/cache.py</code> переиспользует прошлые результаты без повторного расхода токенов.", uz: "<code>worker/cache.py</code> avvalgi natijani qayta ishlatib, Whisper va tarjima xarajatini tejaydi." } },
            { scenario: { en: "Job fails mid-render", ru: "Сбой во время рендера", uz: "Render paytidagi xato" }, handling: { en: "<code>cleanup_all(job_id)</code> clears partial media artifacts so failed runs never leak disk space.", ru: "<code>cleanup_all(job_id)</code> удаляет неполные файлы, чтобы ошибки не забивали диск.", uz: "<code>cleanup_all(job_id)</code> chala fayllarni o‘chiradi va disk band bo‘lib qolmaydi." } },
            { scenario: { en: "Long video duration", ru: "Длинное видео", uz: "Uzun video davomiyligi" }, handling: { en: "<code>access.py</code> and <code>worker/usage.py</code> enforce tariff limits before spawning expensive work.", ru: "<code>access.py</code> и <code>worker/usage.py</code> проверяют лимиты тарифа до запуска обработки.", uz: "<code>access.py</code> va <code>worker/usage.py</code> og‘ir ish boshlanishidan oldin tarif limitini tekshiradi." } },
            { scenario: { en: "Relay/download failures", ru: "Ошибки загрузки источника", uz: "Yuklashdagi uzilish" }, handling: { en: "Fallback downloaders in <code>worker/rapidapi.py</code> and <code>home_relay.py</code> handle restricted sources.", ru: "Резервные загрузчики в <code>worker/rapidapi.py</code> и <code>home_relay.py</code> обходят ограничения.", uz: "<code>worker/rapidapi.py</code> va <code>home_relay.py</code> cheklangan manbalar uchun zaxira bo‘lib ishlaydi." } },
        ],
        deployment: {
            en: "aiogram polling process + Celery worker queue + PostgreSQL + FFmpeg on Linux VPS.",
            ru: "Процесс aiogram polling + очередь Celery worker + PostgreSQL + FFmpeg на Linux VPS.",
            uz: "Linux VPS da aiogram polling + Celery worker navbati + PostgreSQL + FFmpeg.",
        },
    },
    "student-services-bot": {
        coverImage: "/assets/images/projects/mustaqilbot.jpg",
        coverCaption: {
            en: "Academic generator · 8 document formats with native OOXML",
            ru: "Генератор работ · 8 форматов с нативным OOXML",
            uz: "Akademik generator · Haqiqiy OOXML formatidagi 8 xil hujjat",
        },
        metrics: [
            { value: "8", label: { en: "Document formats", ru: "Типов документов", uz: "Hujjat turi" } },
            { value: "12", label: { en: "Slide deck layouts", ru: "Макетов слайдов", uz: "Slayd maketi" } },
            { value: "OMML", label: { en: "Native Word formulas", ru: "Нативные формулы Word", uz: "Haqiqiy Word formulasi" } },
            { value: "2x LLM", label: { en: "Claude + OpenAI fallback", ru: "Резерв Claude + OpenAI", uz: "Claude + OpenAI zaxira" } },
        ],
        problemTitles: [
            { en: "Provider outages & truncation", ru: "Сбой LLM и обрезка объёма", uz: "LLM uzilishi va hajm xatosi" },
            { en: "Broken plain-text formatting", ru: "Поломка вёрстки", uz: "Oddiy matn formatining buzilishi" },
            { en: "Billing & referral integrity", ru: "Надёжность биллинга", uz: "To‘lov va referal aniqligi" },
        ],
        flow: [
            { title: { en: "Order intake", ru: "Приём заказа", uz: "Buyurtma qabuli" }, mod: "bot/router.py", detail: { en: "Collects document type, subject, page count and reserves balance before starting.", ru: "Собирает тип работы, предмет, число страниц и резервирует баланс.", uz: "Hujjat turi, fan va bet sonini olib, generatsiyadan oldin balansni tekshiradi." } },
            { title: { en: "Chunked AI draft", ru: "Пошаговая генерация", uz: "Bo‘laklab AI yozish" }, mod: "ai/provider.py · generator.py", detail: { en: "Generates calibrated JSON sections using Claude primary with OpenAI fallback.", ru: "Формирует разделы в JSON через Claude с переключением на OpenAI.", uz: "Claude (xatoda OpenAI) orqali kerakli hajmdagi JSON bo‘limlarni yig‘adi." } },
            { title: { en: "OOXML assembly", ru: "Сборка OOXML", uz: "OOXML yig‘ish" }, mod: "docs/*_builder.py", detail: { en: "Builds tables, OMML equations, charts, title page or 12-layout PPTX slides.", ru: "Строит таблицы, формулы OMML, графики, титул или слайды в 12 макетах.", uz: "Jadval, OMML formula, grafik, titul yoki 12 maketli slaydlarni yig‘adi." } },
            { title: { en: "Delivery & credit", ru: "Выдача и учёт", uz: "Topshirish va hisob" }, mod: "payment/click.py · referral.py", detail: { en: "Sends the final DOCX/PPTX/PDF file and records referral/cashback entries.", ru: "Отправляет итоговый DOCX/PPTX/PDF и фиксирует реферальные бонусы.", uz: "Tayyor DOCX/PPTX/PDF faylni yuboradi va referal/cashbackni qayd etadi." } },
        ],
        tradeoffs: [
            { en: "Multi-step chunked generation uses more API round-trips than a single prompt, but guarantees requested page counts and prevents mid-document cutoffs.", ru: "Генерация по частям делает больше запросов к API, зато точно соблюдает число страниц и не обрывает работу.", uz: "Bo‘laklab yozish ko‘proq API so‘rovi talab qiladi, ammo bet soniga aniq tushadi va matn yarimida uzilmaydi." },
            { en: "Building native Word tables, charts and OMML equations adds builder code complexity, yet produces editable files accepted in academic workflows.", ru: "Нативные таблицы Word, графики и формулы OMML усложняют сборщики, но дают редактируемые документы.", uz: "Haqiqiy Word jadvallari va OMML formulalar kodni murakkablashtiradi, lekin tahrirlanadigan tayyor hujjat beradi." },
            { en: "Supporting a Claude → OpenAI fallback requires strict JSON normalization (<code>docs/json_utils.py</code>), but keeps orders running during provider outages.", ru: "Резерв Claude → OpenAI требует нормализации JSON (<code>docs/json_utils.py</code>), зато не останавливает заказы при сбоях.", uz: "Claude → OpenAI zaxirasi JSON normallashtirishni (<code>docs/json_utils.py</code>) talab qiladi, lekin uzilishda buyurtma to‘xtamaydi." },
        ],
        modules: [
            { path: "ai/provider.py", role: { en: "Claude primary provider with automatic OpenAI fallback", ru: "Основной Claude с переключением на OpenAI", uz: "Claude asosiy provayder va OpenAI zaxira" }, tech: "LLM APIs" },
            { path: "services/generator.py", role: { en: "Queueing and page-calibrated chunked generation", ru: "Очередь и пошаговая калибровка объёма", uz: "Navbat va bet soniga mos bo‘laklab yaratish" }, tech: "Python asyncio" },
            { path: "docs/docx_builder.py", role: { en: "Word tables, title pages and LaTeX → OMML equations", ru: "Таблицы Word, титульный лист и формулы OMML", uz: "Word jadvallari, titul va LaTeX → OMML" }, tech: "python-docx · OMML" },
            { path: "docs/pptx_builder.py", role: { en: "12 slide layouts, 6 palettes and Pexels backgrounds", ru: "12 макетов слайдов, 6 тем и фоны Pexels", uz: "12 maketli slaydlar, 6 mavzu va Pexels fon" }, tech: "python-pptx" },
            { path: "web/click_webhook.py", role: { en: "Click webhook handler, admin panel and web bridge", ru: "Вебхук Click, админ-панель и веб-мост", uz: "Click webhook, admin panel va veb-ko‘prik" }, tech: "aiohttp · PG" },
        ],
        edgeCases: [
            { scenario: { en: "Malformed LLM JSON", ru: "Битый JSON от LLM", uz: "LLM dan noto‘g‘ri JSON" }, handling: { en: "<code>docs/json_utils.py</code> strips markdown wrappers and safely repairs structured payloads before rendering.", ru: "<code>docs/json_utils.py</code> очищает обёртки Markdown и безопасно нормализует структуру.", uz: "<code>docs/json_utils.py</code> Markdown o‘ramlarini tozalab, ma’lumotni xavfsiz tiklaydi." } },
            { scenario: { en: "LaTeX formula syntax", ru: "Синтаксис формул LaTeX", uz: "LaTeX formula xatosi" }, handling: { en: "Conversion via <code>latex2mathml</code> + <code>mathml2omml</code> isolates equation failures without crashing the whole document.", ru: "Конвертация <code>latex2mathml</code> + <code>mathml2omml</code> изолирует сбой формулы от сборки всего файла.", uz: "<code>latex2mathml</code> + <code>mathml2omml</code> bosqichi xato formulani izolyatsiya qiladi, hujjat yiqilmaydi." } },
            { scenario: { en: "Primary AI rate limit", ru: "Лимит основного AI", uz: "Asosiy AI limiti" }, handling: { en: "<code>ai/provider.py</code> retries and fails over seamlessly to OpenAI mid-queue.", ru: "<code>ai/provider.py</code> автоматически переключает генерацию на OpenAI.", uz: "<code>ai/provider.py</code> avtomatik ravishda OpenAI ga o‘tib davom etadi." } },
            { scenario: { en: "Database backup safety", ru: "Сохранность базы", uz: "Baza zaxirasi" }, handling: { en: "<code>db_backup.sh</code> automates PostgreSQL snapshots alongside <code>deploy.sh</code> rollouts.", ru: "<code>db_backup.sh</code> автоматизирует снимки PostgreSQL вместе с <code>deploy.sh</code>.", uz: "<code>db_backup.sh</code> va <code>deploy.sh</code> baza zaxirasi hamda yangilanishni avtomatlashtiradi." } },
        ],
        deployment: {
            en: "aiogram 3 + aiohttp webhook/admin + async SQLAlchemy PostgreSQL + automated db_backup.sh on Linux VPS.",
            ru: "aiogram 3 + aiohttp вебхук/админка + async SQLAlchemy PostgreSQL + db_backup.sh на Linux VPS.",
            uz: "Linux VPS da aiogram 3 + aiohttp webhook/admin + async SQLAlchemy PostgreSQL + db_backup.sh.",
        },
    },
    "tatu-lms-bots": {
        coverImage: "/assets/images/projects/tatu-bots.jpg",
        coverCaption: {
            en: "Shared-core university LMS integration with encrypted credentials",
            ru: "Общее ядро интеграции с LMS и шифрованием доступов",
            uz: "Shifrlangan kirishli umumiy yadro asosida TATU LMS integratsiyasi",
        },
        metrics: [
            { value: "Fernet", label: { en: "Encrypted passwords", ru: "Шифрование паролей", uz: "Parol shifrlash" } },
            { value: "lxml", label: { en: "Typed HTML parser", ru: "Типизированный парсер", uz: "Tipga ajratilgan parser" } },
            { value: "Cron", label: { en: "Morning & deadline alerts", ru: "Утренние и дедлайн-пуши", uz: "Ertalabki va deadline push" } },
            { value: "Watchdog", label: { en: "systemd monitoring", ru: "Контроль systemd", uz: "systemd kuzatuvi" } },
        ],
        problemTitles: [
            { en: "Plaintext password risk", ru: "Риск хранения паролей", uz: "Parol ochiq qolish xavfi" },
            { en: "Expiring cookie sessions", ru: "Истечение cookie-сессий", uz: "Cookie-sessiya eskirishi" },
            { en: "Unreliable alert delivery", ru: "Стабильность уведомлений", uz: "Eslatma barqarorligi" },
        ],
        flow: [
            { title: { en: "Encrypted login", ru: "Шифрование входа", uz: "Shifrlangan kirish" }, mod: "core/crypto.py", detail: { en: "Student enters LMS credentials once; Fernet encrypts them before writing to SQLite.", ru: "Студент вводит логин и пароль один раз; Fernet шифрует их до записи в SQLite.", uz: "Talaba login/parolni bir marta kiritadi; Fernet uni SQLite ga yozishdan oldin shifrlaydi." } },
            { title: { en: "Session renewal", ru: "Сессия LMS", uz: "LMS sessiyasi" }, mod: "lms/client.py · session.py", detail: { en: "Maintains httpx cookie sessions against lms.tuit.uz and re-authenticates on expiry.", ru: "Поддерживает cookie-сессии httpx с lms.tuit.uz и обновляет их при истечении.", uz: "lms.tuit.uz bilan httpx cookie-sessiyani ushlab turadi va eskirsa qayta ulanadi." } },
            { title: { en: "HTML → models", ru: "HTML в модели", uz: "HTML → modellar" }, mod: "lms/parse.py · models.py", detail: { en: "lxml extracts schedules, courses, grades and finals into typed Python dataclasses.", ru: "lxml извлекает расписание, курсы, оценки и экзамены в dataclass-модели.", uz: "lxml jadval, fan, baho va yakuniylarni Python dataclass modellariga o‘giradi." } },
            { title: { en: "Push & stats", ru: "Уведомления и сводка", uz: "Push va statistika" }, mod: "bots/scheduler.py · stats.py", detail: { en: "APScheduler pushes morning lessons and upcoming deadlines with grade summaries.", ru: "APScheduler отправляет утреннее расписание, дедлайны и сводку оценок.", uz: "APScheduler ertalabki darslar, deadlinelar va baho statistikasini yuboradi." } },
        ],
        tradeoffs: [
            { en: "Symmetric Fernet encryption allows re-login when LMS cookies expire, whereas one-way hashing would force students to retype passwords daily.", ru: "Симметричное шифрование Fernet позволяет автоматически обновлять истёкшие cookie без повторного ввода пароля.", uz: "Simmetrik Fernet shifrlash cookie eskirganda talabadan parolni qayta so‘ramasdan sessiyani tiklash imkonini beradi." },
            { en: "Keeping SQLite (<code>aiosqlite</code>) reduces RAM overhead for student bot deployments on a small server while remaining easy to back up.", ru: "SQLite (<code>aiosqlite</code>) снижает расход памяти на небольшом сервере и упрощает резервное копирование.", uz: "SQLite (<code>aiosqlite</code>) kichik serverda RAM sarfini kamaytiradi va zaxiralashni soddalashtiradi." },
            { en: "Centralizing HTML selectors inside <code>lms/parse.py</code> isolates portal markup changes away from Telegram bot handlers.", ru: "Вынос селекторов в <code>lms/parse.py</code> изолирует изменения вёрстки портала от обработчиков бота.", uz: "HTML selektorlarni <code>lms/parse.py</code> da jamlash portal o‘zgarganda bot kodiga tegmaslikka yordam beradi." },
        ],
        modules: [
            { path: "core/crypto.py", role: { en: "Fernet symmetric encryption for stored LMS credentials", ru: "Симметричное шифрование доступов LMS через Fernet", uz: "LMS kirish ma’lumotlarini Fernet bilan shifrlash" }, tech: "cryptography" },
            { path: "lms/client.py", role: { en: "Async HTTP cookie-session client for lms.tuit.uz", ru: "Асинхронный cookie-клиент для lms.tuit.uz", uz: "lms.tuit.uz uchun async cookie-sessiya klienti" }, tech: "httpx" },
            { path: "lms/parse.py", role: { en: "Converts portal HTML into Profile/Course/Schedule models", ru: "Парсит HTML в модели Profile/Course/Schedule", uz: "HTML ni Profile/Course/Schedule modellariga ajratadi" }, tech: "lxml" },
            { path: "bots/scheduler.py", role: { en: "Morning schedule pushes and deadline reminders", ru: "Утренние уведомления и напоминания о дедлайнах", uz: "Ertalabki jadval va deadline eslatmalari" }, tech: "APScheduler" },
            { path: "scripts/smoke_lms.py", role: { en: "Manual smoke check for portal layout changes", ru: "Ручная проверка изменений вёрстки портала", uz: "Portal tuzilishi o‘zgarishini tekshiruvchi skript" }, tech: "CLI check" },
        ],
        edgeCases: [
            { scenario: { en: "Expired portal cookie", ru: "Истёкший cookie портала", uz: "Eskirgan portal cookie" }, handling: { en: "<code>lms/session.py</code> detects redirects to login and refreshes the authenticated session transparently.", ru: "<code>lms/session.py</code> определяет редирект на вход и прозрачно обновляет сессию.", uz: "<code>lms/session.py</code> login sahifasiga redirectni sezib, sessiyani qayta tiklaydi." } },
            { scenario: { en: "Unsafe HTML in course titles", ru: "Спецсимволы в названиях", uz: "Nomlardagi HTML belgilar" }, handling: { en: "<code>core/util.py</code> escapes untrusted portal strings before formatting Telegram messages.", ru: "<code>core/util.py</code> экранирует текст с портала перед отправкой в Telegram.", uz: "<code>core/util.py</code> Telegram xabaridan oldin barcha matnlarni xavfsiz escape qiladi." } },
            { scenario: { en: "Process stall or crash", ru: "Зависание или падение процесса", uz: "Jarayon to‘xtab qolishi" }, handling: { en: "<code>deploy/watchdog</code> paired with systemd restarts unhealthy bot instances automatically.", ru: "<code>deploy/watchdog</code> вместе с systemd автоматически перезапускает процесс при сбое.", uz: "<code>deploy/watchdog</code> va systemd nosoz jarayonni avtomatik qayta ishga tushiradi." } },
            { scenario: { en: "Portal DOM updates", ru: "Изменение разметки LMS", uz: "LMS sahifa o‘zgarishi" }, handling: { en: "<code>scripts/smoke_lms.py</code> verifies parsers against live markup without spamming users.", ru: "<code>scripts/smoke_lms.py</code> проверяет парсеры без рассылки уведомлений пользователям.", uz: "<code>scripts/smoke_lms.py</code> foydalanuvchilarga xabar yubormasdan parserni tekshiradi." } },
        ],
        deployment: {
            en: "Single run.py hosting polling + aiohttp admin + APScheduler, supervised by systemd and watchdog.",
            ru: "Единый run.py (polling + aiohttp admin + APScheduler) под управлением systemd и watchdog.",
            uz: "systemd va watchdog nazoratida run.py (polling + aiohttp admin + APScheduler).",
        },
    },
    "subtitr-desktop": {
        coverImage: "/assets/images/projects/subtitr-desktop.jpg",
        coverCaption: {
            en: "Offline studio · Flutter GUI + Python + hardware FFmpeg",
            ru: "Офлайн-студия · Flutter GUI + Python + аппаратный FFmpeg",
            uz: "Oflayn studiya · Flutter GUI + Python + apparat FFmpeg",
        },
        metrics: [
            { value: "3 OS", label: { en: "Linux · Windows · macOS", ru: "Linux · Windows · macOS", uz: "Linux · Windows · macOS" } },
            { value: "NVENC", label: { en: "NVENC · QSV · AMF GPU", ru: "Ускорение GPU", uz: "GPU apparat kodlash" } },
            { value: "4 LLMs", label: { en: "OpenAI · Claude · Gemini · Groq", ru: "Мульти-LLM перевод", uz: "Ko‘p provayderli tarjima" } },
            { value: "Offline", label: { en: "faster-whisper + cache", ru: "faster-whisper + кеш", uz: "faster-whisper + kesh" } },
        ],
        problemTitles: [
            { en: "Slow CPU video encoding", ru: "Медленное CPU-кодирование", uz: "CPU kodlashning sekinligi" },
            { en: "Wasted STT/LLM reruns", ru: "Повторные вызовы STT/LLM", uz: "Takroriy STT/LLM xarajati" },
            { en: "Cross-platform packaging", ru: "Кроссплатформенная сборка", uz: "3 OS uchun paketlash" },
        ],
        flow: [
            { title: { en: "Media import", ru: "Импорт медиа", uz: "Media kiritish" }, mod: "subtitr_app/ · yt-dlp", detail: { en: "Loads local video/audio or pulls URLs via yt-dlp and the Chrome extension.", ru: "Открывает локальный файл или скачивает ссылку через yt-dlp и расширение Chrome.", uz: "Lokal faylni ochadi yoki yt-dlp va Chrome kengaytmasi orqali yuklaydi." } },
            { title: { en: "Cached STT", ru: "STT с кешем", uz: "Keshli STT" }, mod: "faster-whisper · cache/", detail: { en: "Transcribes offline or via Groq Whisper and saves transcription.json locally.", ru: "Распознаёт локально или через Groq Whisper с сохранением transcription.json.", uz: "Oflayn yoki Groq Whisper bilan matn olib, transcription.json ni saqlaydi." } },
            { title: { en: "Multi-LLM & edit", ru: "Перевод и правка", uz: "Tarjima va tahrir" }, mod: "desktop_processor.py", detail: { en: "Translates lines, extracts lemmas and supports live click-to-seek editing in Flutter.", ru: "Переводит реплики, строит словарь и позволяет править с предпросмотром в Flutter.", uz: "Gaplarni tarjima qiladi, lug‘at tuzadi va Flutter’da jonli tahrir beradi." } },
            { title: { en: "Mux & export", ru: "Сборка и экспорт", uz: "Yig‘ish va eksport" }, mod: "FFmpeg · PDF · .md", detail: { en: "Burns subs via GPU FFmpeg or muxes soft .mkv/.ass plus A4 PDF / .md study sheets.", ru: "Вшивает субтитры через GPU FFmpeg или собирает .mkv/.ass и учебный A4 PDF / .md.", uz: "GPU FFmpeg bilan subtitr kuydiradi yoki .mkv/.ass va A4 PDF / .md chiqaradi." } },
        ],
        tradeoffs: [
            { en: "Supporting both soft-muxed <code>.mkv/.ass</code> and burned-in output doubles export paths, but lets learners toggle languages instantaneously without re-encoding.", ru: "Поддержка и softsub <code>.mkv/.ass</code>, и hardsub увеличивает код экспорта, зато позволяет отключать дорожки без перекодирования.", uz: "Ham <code>.mkv/.ass</code> softsub, ham kuydirilgan subtitr chiqarish kodni ko‘paytiradi, ammo foydalanuvchiga tilni qayta kodlamasdan o‘chirish imkonini beradi." },
            { en: "Keeping raw transcription and translation JSON per video consumes small local storage, yet makes font/layout re-renders nearly instant.", ru: "Хранение JSON транскрипции и перевода занимает немного места на диске, но делает смену шрифта и стиля мгновенной.", uz: "Har video uchun JSON kesh saqlash ozgina joy oladi, lekin shrift/uslub o‘zgartirishni juda tezlashtiradi." },
            { en: "Building from source natively on Linux and macOS takes longer in CI than shipping scripts, but avoids unsigned binary friction.", ru: "Нативная сборка в CI занимает больше времени, зато даёт чистые пакеты Linux и macOS <code>.dmg</code>.", uz: "Linux va macOS uchun native CI build ko‘proq vaqt oladi, ammo tayyor o‘rnatish paketini beradi." },
        ],
        modules: [
            { path: "desktop_processor.py", role: { en: "Coordinates transcription, translation, caching and exports", ru: "Координирует STT, перевод, кеш и экспорт", uz: "STT, tarjima, kesh va eksportni boshqaradi" }, tech: "Python" },
            { path: "subtitr_app/", role: { en: "Desktop GUI with click-to-seek live subtitle preview", ru: "GUI с живым предпросмотром и переходом по строке", uz: "Jonli ko‘rish va qator bo‘yicha sakrashli GUI" }, tech: "Flutter" },
            { path: "chrome-extension/", role: { en: "Captures web video URLs and bridges browser playback", ru: "Передаёт ссылки и субтитры из браузера", uz: "Brauzerdagi video havolalarni ilovaga uzatadi" }, tech: "Chrome Ext" },
            { path: "cache/", role: { en: "Per-video transcription.json and translation_*.json store", ru: "Локальный кеш транскрипции и переводов", uz: "Har bir video uchun JSON kesh ombori" }, tech: "JSON" },
            { path: "linux/ · windows/ · macos/", role: { en: "Native installers and reproducible CI build scripts", ru: "Установщики и скрипты нативной сборки под 3 ОС", uz: "3 ta OS uchun o‘rnatuvchi va build skriptlari" }, tech: "Shell · CI" },
        ],
        edgeCases: [
            { scenario: { en: "Missing GPU encoder", ru: "Нет аппаратного кодера", uz: "GPU kodlovchi yo‘qligi" }, handling: { en: "Checks NVENC/QSV/AMF availability and falls back gracefully to software FFmpeg encoding.", ru: "Проверяет доступность NVENC/QSV/AMF и при необходимости переключается на CPU FFmpeg.", uz: "NVENC/QSV/AMF mavjudligini tekshiradi, bo‘lmasa CPU FFmpeg ga tushadi." } },
            { scenario: { en: "ASS escape sequences", ru: "Управляющие символы ASS", uz: "ASS boshqaruv kodlari" }, handling: { en: "Escapes line-break sequences cleanly so literal text never splits subtitle lines unexpectedly.", ru: "Корректно экранирует спецпоследовательности ASS, чтобы текст не рвался на лишние строки.", uz: "ASS boshqaruv belgilarini xavfsiz ajratib, matn kutilmaganda bo‘linib ketishining oldini oladi." } },
            { scenario: { en: "Long episodes / series", ru: "Длинные серии и фильмы", uz: "Uzun film va seriallar" }, handling: { en: "Per-video cache folders isolate multi-episode translations and preserve progress across restarts.", ru: "Отдельные папки кеша изолируют серии и сохраняют прогресс после закрытия.", uz: "Alohida kesh papkalari har bir epizod natijasini saqlab qoladi." } },
            { scenario: { en: "No internet access", ru: "Работа без интернета", uz: "Internetsiz rejim" }, handling: { en: "Local <code>faster-whisper</code> runs offline without depending on remote STT endpoints.", ru: "Локальный <code>faster-whisper</code> работает офлайн без удалённого API.", uz: "Lokal <code>faster-whisper</code> tashqi API siz oflayn ishlaydi." } },
        ],
        deployment: {
            en: "Tested native builds on Ubuntu 24.04 and Windows 10/11, plus GitHub Actions macOS .dmg artifacts.",
            ru: "Проверено на Ubuntu 24.04 и Windows 10/11, плюс нативные артефакты macOS .dmg в GitHub Actions.",
            uz: "Ubuntu 24.04 va Windows 10/11 da sinalgan; macOS .dmg GitHub Actions’da yig‘iladi.",
        },
    },
    "quiz-bot": {
        coverImage: "/assets/images/projects/quizbot.jpg",
        coverCaption: {
            en: "Interactive Telegram poll runner · live at @tez_quizbot",
            ru: "Интерактивный бот-викторина · работает в @tez_quizbot",
            uz: "Interaktiv quiz bot · @tez_quizbot manzilida faol",
        },
        metrics: [
            { value: "2", label: { en: "TXT formats supported", ru: "Формата TXT файлов", uz: "TXT savol formati" } },
            { value: "XP", label: { en: "Levels & achievements", ru: "Уровни и достижения", uz: "Daraja va yutuqlar" } },
            { value: "Polls", label: { en: "Native Telegram quizzes", ru: "Нативные quiz-опросы", uz: "Asl Telegram poll" } },
            { value: "Live", label: { en: "@tez_quizbot", ru: "@tez_quizbot", uz: "@tez_quizbot" } },
        ],
        problemTitles: [
            { en: "Inconsistent TXT question banks", ru: "Разный формат TXT-баз", uz: "Turlicha TXT formatlari" },
            { en: "Pure scoring & progression", ru: "Отделение игровой логики", uz: "Ball va XP mantiqini ajratish" },
            { en: "Bank management at scale", ru: "Управление большой базой", uz: "Katta bazani boshqarish" },
        ],
        flow: [
            { title: { en: "TXT upload", ru: "Загрузка .txt", uz: ".txt yuklash" }, mod: "bot.py", detail: { en: "Accepts plain-text banks uploaded by teachers or students in chat.", ru: "Принимает текстовые базы вопросов прямо в чате Telegram.", uz: "Telegram chatida yuborilgan .txt savollar faylini qabul qiladi." } },
            { title: { en: "Normalize quiz", ru: "Разбор и нормализация", uz: "Tahlil va normallash" }, mod: "parser.py", detail: { en: "Parses mixed A–D + Javob: and +/- blocks into uniform question objects.", ru: "Превращает смешанные блоки A–D и +/- в единый список вопросов.", uz: "A–D + Javob: va +/- aralash savollarni bitta ro‘yxatga keltiradi." } },
            { title: { en: "Run quiz polls", ru: "Запуск quiz-опросов", uz: "Poll testlarni o‘tkazish" }, mod: "bot.py · game.py", detail: { en: "Sends native quiz polls sequentially, tracks accuracy, XP and achievements.", ru: "Последовательно отправляет quiz-опросы, считает точность, XP и достижения.", uz: "Savollarni ketma-ket poll qilib yuboradi, XP va natijalarni hisoblaydi." } },
            { title: { en: "Persist & manage", ru: "Хранение и админка", uz: "Saqlash va admin" }, mod: "db.py · web/admin_web.py", detail: { en: "Stores banks and attempts in PostgreSQL managed through the aiohttp panel.", ru: "Сохраняет базы и попытки в PostgreSQL с управлением через aiohttp-админку.", uz: "Baza va natijalarni PostgreSQL da saqlab, aiohttp panelda boshqaradi." } },
        ],
        tradeoffs: [
            { en: "Supporting both <code>A–D</code> and <code>+/-</code> syntax inside one parser adds extra branch logic, but spares non-technical users from reformatting files.", ru: "Поддержка <code>A–D</code> и <code>+/-</code> в одном парсере добавляет ветки кода, но избавляет пользователей от ручного форматирования.", uz: "Bitta parserda <code>A–D</code> va <code>+/-</code> formatini qo‘llash kodni biroz kengaytiradi, ammo foydalanuvchiga fayl tahrirlashni yuqlamaydi." },
            { en: "Isolating XP/level formulas in <code>game.py</code> keeps Telegram handlers simple and makes balance tuning safe.", ru: "Вынос формул XP в <code>game.py</code> упрощает обработчики Telegram и настройку уровней.", uz: "XP/daraja qoidalarini <code>game.py</code> ga ajratish Telegram handlerlarini sodda saqlaydi." },
            { en: "Pairing PostgreSQL with JSON snapshots (<code>storage.py</code>) keeps quiz loading fast while preserving relational user stats.", ru: "Сочетание PostgreSQL и JSON-снимков (<code>storage.py</code>) ускоряет загрузку тестов и сохраняет статистику.", uz: "PostgreSQL va JSON zaxiralarini (<code>storage.py</code>) birga ishlatish test yuklashni tezlashtiradi." },
        ],
        modules: [
            { path: "parser.py", role: { en: "Parses mixed A/B/C/D and +/- question files", ru: "Разбирает смешанные файлы A/B/C/D и +/-", uz: "Aralash A/B/C/D va +/- fayllarni o‘qiydi" }, tech: "Python" },
            { path: "game.py", role: { en: "Pure XP, level, achievement and difficulty functions", ru: "Формулы XP, уровней, достижений и сложности", uz: "XP, daraja, yutuq va murakkablik mantiqi" }, tech: "Pure Python" },
            { path: "cards.py", role: { en: "Generates summary result cards for quiz attempts", ru: "Формирует карточки результатов прохождения", uz: "Test yakuni uchun natija kartalarini chizadi" }, tech: "Rendering" },
            { path: "db.py · storage.py", role: { en: "PostgreSQL persistence and JSON quiz bank storage", ru: "Хранение в PostgreSQL и JSON-базах тестов", uz: "PostgreSQL va JSON savollar bazasi" }, tech: "PostgreSQL" },
            { path: "web/admin_web.py", role: { en: "Web admin dashboard with systemd and nginx configs", ru: "Веб-админка с конфигами systemd и nginx", uz: "systemd va nginx konfigli web admin panel" }, tech: "aiohttp" },
        ],
        edgeCases: [
            { scenario: { en: "Mixed formats in one file", ru: "Два формата в одном файле", uz: "Bitta faylda 2 format" }, handling: { en: "<code>parse_quiz()</code> detects each block independently instead of assuming one global file style.", ru: "<code>parse_quiz()</code> распознаёт каждый блок отдельно, не требуя единого стиля на весь файл.", uz: "<code>parse_quiz()</code> har bir savol blokini alohida aniqlaydi." } },
            { scenario: { en: "Missing accuracy history", ru: "Нет истории попыток", uz: "Avvalgi natija yo‘q" }, handling: { en: "<code>difficulty_from_accuracy()</code> handles <code>None</code> safely with a neutral default label.", ru: "<code>difficulty_from_accuracy()</code> безопасно обрабатывает пустую историю попыток.", uz: "<code>difficulty_from_accuracy()</code> bo‘sh tarixda xatosiz standart qiymat qaytaradi." } },
            { scenario: { en: "Answer token casing/spacing", ru: "Регистр и пробелы ответа", uz: "Javob harfi va bo‘shliq" }, handling: { en: "<code>_letter_to_index()</code> normalizes letter answers cleanly before creating Telegram polls.", ru: "<code>_letter_to_index()</code> нормализует букву ответа до отправки опроса в Telegram.", uz: "<code>_letter_to_index()</code> harf belgisini poll yaratishdan oldin normallashtiradi." } },
            { scenario: { en: "Service restarts", ru: "Перезапуск сервера", uz: "Server qayta ishga tushishi" }, handling: { en: "Quiz banks and progress survive restarts via PostgreSQL and <code>deploy/quizbot.service</code>.", ru: "База и прогресс сохраняются в PostgreSQL под управлением <code>deploy/quizbot.service</code>.", uz: "Baza va natijalar PostgreSQL hamda <code>deploy/quizbot.service</code> bilan saqlanadi." } },
        ],
        deployment: {
            en: "Live Telegram bot (@tez_quizbot) running via deploy/quizbot.service behind deploy/quizbot.nginx.conf.",
            ru: "Действующий бот (@tez_quizbot) через deploy/quizbot.service и deploy/quizbot.nginx.conf.",
            uz: "@tez_quizbot jonli Telegram boti — deploy/quizbot.service va deploy/quizbot.nginx.conf bilan.",
        },
    },
    wstore: {
        coverImage: "/assets/images/projects/wstore.jpg",
        coverCaption: {
            en: "Digital marketplace · live at wstore.uz · Django + PostgreSQL",
            ru: "Цифровой маркетплейс · wstore.uz · Django + PostgreSQL",
            uz: "Raqamli marketpleys · wstore.uz · Django + PostgreSQL",
        },
        metrics: [
            { value: "40", label: { en: "Automated tests (CI)", ru: "Автотестов в CI", uz: "Avtomatik test (CI)" } },
            { value: "SHA-256", label: { en: "Hashed API tokens", ru: "Хеши API-токенов", uz: "Xeshlangan API token" } },
            { value: "ACID", label: { en: "Atomic balance updates", ru: "Атомарный баланс", uz: "Atomik balans" } },
            { value: "3 Langs", label: { en: "UZ · RU · EN", ru: "UZ · RU · EN", uz: "UZ · RU · EN" } },
        ],
        problemTitles: [
            { en: "Duplicate payment callbacks", ru: "Повторные коллбэки оплаты", uz: "Takroriy to‘lov xabari" },
            { en: "Exposed digital downloads", ru: "Доступ к платным файлам", uz: "Pullik fayl sizib chiqishi" },
            { en: "Sensitive tokens & cards", ru: "Защита токенов и карт", uz: "Token va karta xavfsizligi" },
        ],
        flow: [
            { title: { en: "Order & checkout", ru: "Заказ и оплата", uz: "Buyurtma va to‘lov" }, mod: "apps/orders/views.py", detail: { en: "Creates a pending order and redirects the buyer to Click with the exact amount.", ru: "Создаёт заказ в ожидании и формирует ссылку Click на точную сумму.", uz: "Kutilayotgan buyurtma yaratib, xaridorni aniq summa bilan Click ga yo‘naltiradi." } },
            { title: { en: "Webhook check", ru: "Проверка вебхука", uz: "Webhook tekshiruvi" }, mod: "prepare / complete", detail: { en: "Validates signature, order existence, amount and idempotency before writing.", ru: "Проверяет подпись, наличие заказа, точную сумму и повторную обработку.", uz: "Yozishdan oldin imzo, buyurtma, aniq summa va takrorlanishni tekshiradi." } },
            { title: { en: "Atomic commit", ru: "Атомарная запись", uz: "Atomik tranzaksiya" }, mod: "PostgreSQL ACID", detail: { en: "Marks order paid and credits seller balance once inside a single transaction.", ru: "Переводит заказ в paid и один раз начисляет баланс в одной транзакции.", uz: "Bitta tranzaksiya ichida buyurtmani to‘langan deb belgilab, balansni 1 marta oshiradi." } },
            { title: { en: "Protected file", ru: "Выдача файла", uz: "Himoyalangan fayl" }, mod: "Download Gate", detail: { en: "Verifies paid status, download token and buyer ownership before streaming file.", ru: "Проверяет оплату, токен и владельца покупки перед отдачей архива.", uz: "Faylni berishdan oldin to‘lov, token va xaridor egaligini tekshiradi." } },
        ],
        tradeoffs: [
            { en: "Enforcing atomic database checks on every webhook adds slight DB locking overhead, but eliminates double-credit race conditions completely.", ru: "Атомарные проверки в БД добавляют небольшую блокировку, зато полностью убирают двойное начисление.", uz: "Har bir webhookda atomik tekshiruv kichik baza blokirovkasi qo‘shadi, lekin ikki marta balans yozilishini butunlay yo‘qotadi." },
            { en: "Proxying downloads through Django instead of direct Nginx static links trades extra Python throughput for strict per-buyer authorization.", ru: "Выдача файлов через Django вместо статики Nginx снижает скорость, зато гарантирует проверку покупателя.", uz: "Faylni ochiq Nginx havolasi o‘rniga Django orqali berish biroz resurs oladi, lekin faqat xaridorga ruxsatni kafolatlaydi." },
            { en: "Storing only SHA-256 hashes of API tokens means lost tokens cannot be recovered — users rotate them instead, removing plaintext leakage risk.", ru: "Хранение только SHA-256 хешей не даёт восстановить потерянный токен, но исключает утечку ключей из БД.", uz: "Tokenni faqat SHA-256 xeshi sifatida saqlash yo‘qolgan kalitni tiklashga yo‘l qo‘ymaydi, ammo sizib chiqish xavfini yo‘qotadi." },
        ],
        modules: [
            { path: "apps/orders/views.py", role: { en: "Click webhooks, exact-amount validation and download gate", ru: "Вебхуки Click, проверка суммы и выдача файлов", uz: "Click webhook, summa tekshiruvi va fayl darvozasi" }, tech: "Django · Click" },
            { path: "apps/orders/models.py", role: { en: "Order, download count, withdrawal and card_last4 models", ru: "Модели заказов, загрузок, выводов и card_last4", uz: "Buyurtma, yuklab olish va yechib olish modellari" }, tech: "PostgreSQL ORM" },
            { path: "apps/core/api.py", role: { en: "Seller API with SHA-256 token verification and scoping", ru: "API продавца с SHA-256 токенами и изоляцией", uz: "SHA-256 tokenli va izolyatsiyalangan sotuvchi API" }, tech: "REST · SHA-256" },
            { path: "apps/core/crypto.py", role: { en: "Encrypted payout card storage and backfill command", ru: "Шифрование карт выплат и команда миграции", uz: "To‘lov kartasini shifrlash va backfill komandasi" }, tech: "Cryptography" },
            { path: ".github/workflows/tests.yml", role: { en: "CI pipeline running 40 automated security & regression tests", ru: "CI с 40 автоматическими тестами безопасности", uz: "40 ta avtomatik testni yurgizuvchi CI quvuri" }, tech: "GitHub Actions" },
        ],
        edgeCases: [
            { scenario: { en: "Replayed Click callback", ru: "Повторный коллбэк Click", uz: "Takrorlangan Click xabari" }, handling: { en: "Second webhook sees already-completed transaction and exits without crediting the seller again.", ru: "Повторный запрос видит завершённую транзакцию и не начисляет сумму повторно.", uz: "Ikkinchi so‘rov yakunlangan tranzaksiyani ko‘rib, balansni qayta oshirmaydi." } },
            { scenario: { en: "Tampered payment amount", ru: "Подмена суммы платежа", uz: "O‘zgartirilgan to‘lov summasi" }, handling: { en: "Webhook compares received amount against the database order total and rejects mismatches.", ru: "Сумма из запроса сверяется с суммой заказа в БД; несовпадение отклоняется.", uz: "Kelgan summa bazadagi buyurtma narxi bilan qat’iy solishtiriladi." } },
            { scenario: { en: "Cross-seller API probe", ru: "Доступ к чужому продавцу", uz: "Begona sotuvchi so‘rovi" }, handling: { en: "Every seller API endpoint filters strictly by token owner so foreign records stay inaccessible.", ru: "Все выборки API ограничены владельцем токена — чужие записи недоступны.", uz: "Barcha API so‘rovlar token egasiga bog‘langan, begona yozuvlar ko‘rinmaydi." } },
            { scenario: { en: "Unauthorized download link", ru: "Чужая ссылка загрузки", uz: "Begona yuklab olish havolasi" }, handling: { en: "Requires both a valid token and ownership matching the authenticated buyer of a paid order.", ru: "Нужны одновременно валидный токен и совпадение покупателя с оплаченным заказом.", uz: "Ham yaroqli token, ham to‘langan buyurtma egasi bir vaqtda tekshiriladi." } },
        ],
        deployment: {
            en: "Production Django 5 + PostgreSQL + Gunicorn/Nginx on Oracle Cloud VPS, verified on push by GitHub Actions CI.",
            ru: "Django 5 + PostgreSQL + Gunicorn/Nginx на Oracle Cloud VPS; проверка тестами в GitHub Actions.",
            uz: "Oracle Cloud VPS da Django 5 + PostgreSQL + Gunicorn/Nginx; GitHub Actions CI bilan tekshiriladi.",
        },
    },
    "document-convertor-bot": {
        coverImage: "/assets/images/projects/document-convertor.jpg",
        coverCaption: {
            en: "Document conversion suite · PyMuPDF, LibreOffice & Tesseract OCR",
            ru: "Конвертер документов · PyMuPDF, LibreOffice и Tesseract OCR",
            uz: "Hujjat konvertori · PyMuPDF, LibreOffice va Tesseract OCR",
        },
        metrics: [
            { value: "120s", label: { en: "LibreOffice timeout", ru: "Таймаут LibreOffice", uz: "LibreOffice limiti" } },
            { value: "3 OCR", label: { en: "uzb · rus · eng models", ru: "Модели uzb · rus · eng", uz: "uzb · rus · eng OCR" } },
            { value: "Off-loop", label: { en: "Non-blocking executor", ru: "Без блокировки бота", uz: "Event-loopdan tashqarida" } },
            { value: "PG", label: { en: "asyncpg migration", ru: "Миграция на asyncpg", uz: "asyncpg migratsiyasi" } },
        ],
        problemTitles: [
            { en: "Blocking subprocess calls", ru: "Блокирующие процессы", uz: "Jarayon event-loopni qotirishi" },
            { en: "Legacy MySQL data transfer", ru: "Перенос старой базы", uz: "Eski MySQL ma’lumotlari" },
            { en: "Admin surface separation", ru: "Отдельная веб-админка", uz: "Admin panelni ajratish" },
        ],
        flow: [
            { title: { en: "File validation", ru: "Приём и проверка", uz: "Fayl qabuli" }, mod: "handlers/file_handlers.py", detail: { en: "Checks subscription, selected language (uz/ru/en) and requested conversion mode.", ru: "Проверяет подписку, язык (uz/ru/en) и выбранный режим конвертации.", uz: "Obuna, til (uz/ru/en) va konvertatsiya rejimini tekshiradi." } },
            { title: { en: "Off-loop worker", ru: "Фоновое выполнение", uz: "Tashqi oqimda ijro" }, mod: "services/converter.py", detail: { en: "Runs PyMuPDF, pdf2docx, LibreOffice or Tesseract outside the aiogram event loop.", ru: "Выполняет PyMuPDF, pdf2docx, LibreOffice и Tesseract вне event-loop.", uz: "PyMuPDF, pdf2docx, LibreOffice va Tesseract ni event-loop’dan tashqarida ishlatadi." } },
            { title: { en: "Post-processing", ru: "Постобработка", uz: "Qayta ishlash" }, mod: "merge · split · watermark", detail: { en: "Applies ZIP bundling, page range splits, watermarks or DOCX template styling.", ru: "Собирает ZIP, режет страницы, ставит водяные знаки или шаблон DOCX.", uz: "ZIP yig‘ish, sahifa qirqish, watermark yoki DOCX shablonini qo‘llaydi." } },
            { title: { en: "Delivery & stats", ru: "Выдача и статистика", uz: "Yetkazish va hisob" }, mod: "core/database.py · admin.py", detail: { en: "Returns converted file to Telegram and logs usage to PostgreSQL for /docs/admin.", ru: "Возвращает файл в Telegram и пишет статистику в PostgreSQL для /docs/admin.", uz: "Tayyor faylni qaytaradi va /docs/admin statistikasini PostgreSQL ga yozadi." } },
        ],
        tradeoffs: [
            { en: "Offloading LibreOffice to subprocesses with a 120s timeout trades peak parallel throughput for predictable RAM and zero event-loop freezes.", ru: "Вынос LibreOffice в подпроцессы с таймаутом 120с ограничивает параллельность, но бережёт RAM и не вешает бот.", uz: "LibreOffice ni 120s timeout bilan alohida jarayonga chiqarish RAM ni asraydi va bot qotib qolishini yo‘qotadi." },
            { en: "Bundling three Tesseract packs (<code>uzb+rus+eng</code>) increases container/disk footprint, but makes OCR accurate across local documents.", ru: "Три пакета Tesseract (<code>uzb+rus+eng</code>) занимают больше места, зато точно читают местные документы.", uz: "3 ta Tesseract til paketi (<code>uzb+rus+eng</code>) ko‘proq joy oladi, lekin mahalliy hujjatlarni aniq o‘qiydi." },
            { en: "Hosting the admin panel at <code>/docs/admin</code> keeps bot menus clean and minimal for everyday users.", ru: "Вынос админки на <code>/docs/admin</code> оставляет меню бота простым для обычных пользователей.", uz: "Admin panelni <code>/docs/admin</code> ga chiqarish bot menyusini sodda saqlaydi." },
        ],
        modules: [
            { path: "services/converter.py", role: { en: "PDF, DOCX, Office, ZIP, watermark and OCR converters", ru: "Конвертеры PDF, DOCX, Office, ZIP, watermark и OCR", uz: "PDF, DOCX, Office, ZIP, watermark va OCR modullari" }, tech: "PyMuPDF · LibreOffice" },
            { path: "handlers/file_handlers.py", role: { en: "Routes uploads into conversion pipelines safely", ru: "Маршрутизирует входящие файлы в конвертер", uz: "Kelgan fayllarni kerakli konvertorga yo‘naltiradi" }, tech: "aiogram 3" },
            { path: "core/database.py", role: { en: "Async PostgreSQL schema and user/stat queries", ru: "Асинхронная схема и запросы PostgreSQL", uz: "Asinxron PostgreSQL sxemasi va so‘rovlar" }, tech: "asyncpg" },
            { path: "import_mysql_dump.py", role: { en: "One-time migration script from legacy MySQL dump", ru: "Разовый перенос данных из старого MySQL-дампа", uz: "Eski MySQL bazadan bir martalik ko‘chirish" }, tech: "Migration" },
            { path: "web/admin.py", role: { en: "Web admin dashboard at /docs/admin", ru: "Веб-панель администратора на /docs/admin", uz: "/docs/admin manzilidagi web admin panel" }, tech: "Web Admin" },
        ],
        edgeCases: [
            { scenario: { en: "Hung Office file", ru: "Зависший файл Office", uz: "Qotib qolgan Office fayl" }, handling: { en: "<code>office_to_pdf(timeout=120)</code> terminates stalled LibreOffice processes cleanly.", ru: "<code>office_to_pdf(timeout=120)</code> принудительно завершает зависший LibreOffice.", uz: "<code>office_to_pdf(timeout=120)</code> qotgan LibreOffice jarayonini xavfsiz to‘xtatadi." } },
            { scenario: { en: "Invalid PDF page range", ru: "Неверный диапазон страниц", uz: "Noto‘g‘ri sahifa oralig‘i" }, handling: { en: "<code>split_pdf()</code> validates start/end bounds before extracting pages.", ru: "<code>split_pdf()</code> проверяет границы страниц до нарезки документа.", uz: "<code>split_pdf()</code> qirqishdan oldin sahifa chegaralarini tekshiradi." } },
            { scenario: { en: "Multilingual scans", ru: "Смешанные сканы", uz: "Aralash tilli skan" }, handling: { en: "Tesseract runs with <code>uzb+rus+eng</code> combined language data into editable DOCX.", ru: "Tesseract запускается сразу с <code>uzb+rus+eng</code> и отдаёт редактируемый DOCX.", uz: "Tesseract <code>uzb+rus+eng</code> bilan ishlab tahrirlanadigan DOCX qaytaradi." } },
            { scenario: { en: "Unjoined sponsor channels", ru: "Проверка подписки", uz: "Majburiy obuna" }, handling: { en: "<code>services/utils.py</code> verifies membership prior to consuming server conversion CPU.", ru: "<code>services/utils.py</code> проверяет подписку до запуска ресурсоёмкой конвертации.", uz: "<code>services/utils.py</code> konvertatsiyadan oldin obunani tekshiradi." } },
        ],
        deployment: {
            en: "Single run.py combining aiogram 3 polling + web admin (/docs/admin) + asyncpg PostgreSQL via deploy.sh.",
            ru: "run.py (aiogram 3 + веб-админка /docs/admin) + PostgreSQL asyncpg через deploy.sh.",
            uz: "deploy.sh orqali o‘rnatiladigan run.py (aiogram 3 + /docs/admin) va asyncpg PostgreSQL.",
        },
    },
    "kino-bot": {
        coverImage: "/assets/images/projects/kino-bot.jpg",
        coverCaption: {
            en: "Movie catalog bot · PHP/MySQL rewritten to aiogram 3 + PostgreSQL",
            ru: "Кинобот · переписан с PHP/MySQL на aiogram 3 + PostgreSQL",
            uz: "Kino boti · PHP/MySQL dan aiogram 3 + PostgreSQL ga ko‘chirilgan",
        },
        metrics: [
            { value: "Inline", label: { en: "Instant chat search", ru: "Мгновенный inline-поиск", uz: "Tezkor inline qidiruv" } },
            { value: "TMDB", label: { en: "Metadata integration", ru: "Интеграция метаданных", uz: "TMDB integratsiyasi" } },
            { value: "PG", label: { en: "asyncpg connection pool", ru: "Пул asyncpg", uz: "asyncpg ulanish pooli" } },
            { value: "PHP → Py", label: { en: "Zero code-loss migration", ru: "Перенос с сохранением кодов", uz: "Kodlar saqlangan migratsiya" } },
        ],
        problemTitles: [
            { en: "Fast search & concurrency", ru: "Скорость поиска", uz: "Tezkor qidiruv va parallellik" },
            { en: "Legacy catalog migration", ru: "Перенос старого каталога", uz: "Eski katalogni ko‘chirish" },
            { en: "Unified fleet admin UI", ru: "Единая админ-панель", uz: "Yagona admin interfeys" },
        ],
        flow: [
            { title: { en: "Query / code", ru: "Код или inline-запрос", uz: "Kod yoki inline qidiruv" }, mod: "handlers/user.py · inline.py", detail: { en: "Receives movie codes, random picks or inline queries from any Telegram chat.", ru: "Принимает коды фильмов, случайный выбор и inline-запросы из любого чата.", uz: "Kino kodi, tasodifiy tanlov yoki istalgan chatdagi inline so‘rovni oladi." } },
            { title: { en: "Access gate", ru: "Проверка доступа", uz: "Obuna tekshiruvi" }, mod: "callbacks.py · utils.py", detail: { en: "Checks channel membership and join-request callbacks before delivering media.", ru: "Проверяет подписку и заявки в каналы перед выдачей видео.", uz: "Videoni berishdan oldin obuna va guruh so‘rovini tekshiradi." } },
            { title: { en: "DB & TMDB", ru: "Поиск в БД и TMDB", uz: "Baza va TMDB" }, mod: "db.py · tmdb.py", detail: { en: "Queries PostgreSQL via asyncpg and enriches titles with TMDB metadata when needed.", ru: "Ищет в PostgreSQL через asyncpg и дополняет карточки через TMDB.", uz: "asyncpg bilan PostgreSQL dan qidiradi va kerak bo‘lsa TMDB dan boyitadi." } },
            { title: { en: "Web & TG admin", ru: "Управление каталогом", uz: "Katalog boshqaruvi" }, mod: "web/server.py · admin.py", detail: { en: "Content admins add movies in Telegram while stats run in the themed aiohttp panel.", ru: "Контент добавляется в Telegram, статистика и настройки — в aiohttp веб-панели.", uz: "Kontent Telegram’da qo‘shiladi, statistika aiohttp web panelda ko‘rinadi." } },
        ],
        tradeoffs: [
            { en: "Running both Telegram polling and the aiohttp web server in one entrypoint simplifies small VPS hosting, at the cost of coupling restarts.", ru: "Запуск polling и aiohttp в одном процессе упрощает деплой на малом VPS, но связывает перезапуски.", uz: "Polling va aiohttp ni bitta jarayonda yurgizish kichik VPS da oson, lekin restart birga bo‘ladi." },
            { en: "Supporting both <code>migrate_mysql_to_pg.py</code> and <code>migrate_from_json.py</code> covered legacy exports cleanly without manual SQL editing.", ru: "Два скрипта миграции (MySQL и JSON) позволили без ручной правки SQL перенести все старые данные.", uz: "Ikkita migratsiya skripti (MySQL va JSON) eski ma’lumotlarni qo‘lda SQL yozmasdan ko‘chirishni ta’minladi." },
            { en: "Separating <code>handlers/inline.py</code> from <code>user.py</code> keeps inline response formatting lean and fast for Telegram timeouts.", ru: "Выделение <code>handlers/inline.py</code> удерживает inline-ответы короткими и быстрыми для таймаутов Telegram.", uz: "<code>handlers/inline.py</code> ni ajratish inline javoblarni tez va Telegram timeoutiga mos saqlaydi." },
        ],
        modules: [
            { path: "handlers/inline.py", role: { en: "Inline movie search directly inside any chat", ru: "Inline-поиск фильмов в любом чате", uz: "Istalgan chat ichida inline kino qidiruv" }, tech: "aiogram 3" },
            { path: "db.py", role: { en: "Async PostgreSQL pool and movie/user queries", ru: "Пул PostgreSQL и запросы фильмов/пользователей", uz: "PostgreSQL pool va kino/foydalanuvchi so‘rovlari" }, tech: "asyncpg" },
            { path: "tmdb.py", role: { en: "Fetches movie details and posters via TMDB API", ru: "Получает описания и постеры через TMDB API", uz: "TMDB API orqali kino tavsifi va poster oladi" }, tech: "TMDB API" },
            { path: "migrate_mysql_to_pg.py", role: { en: "Preserves legacy catalog codes during PG migration", ru: "Перенос каталога из MySQL с сохранением кодов", uz: "Eski kodlarni saqlab MySQL dan PG ga ko‘chiradi" }, tech: "Migration" },
            { path: "web/server.py · theme.py", role: { en: "Shared-theme aiohttp web admin with bot switcher", ru: "Единая aiohttp веб-админка с переключением ботов", uz: "Bot tanlashli yagona aiohttp web admin" }, tech: "aiohttp" },
        ],
        edgeCases: [
            { scenario: { en: "Duplicate legacy records", ru: "Дубли при миграции", uz: "Migratsiyadagi takrorlar" }, handling: { en: "Migration scripts preserve catalog codes and reconcile MySQL/JSON entries into PostgreSQL cleanly.", ru: "Скрипты миграции сохраняют коды каталога и чисто сводят записи в PostgreSQL.", uz: "Migratsiya skriptlari kodlarni saqlab yozuvlarni toza ko‘chiradi." } },
            { scenario: { en: "Join-request channels", ru: "Закрытые каналы с заявкой", uz: "So‘rovli yopiq kanallar" }, handling: { en: "<code>handlers/callbacks.py</code> tracks pending requests so users are not blocked falsely.", ru: "<code>handlers/callbacks.py</code> учитывает заявки на вступление без ложных блокировок.", uz: "<code>handlers/callbacks.py</code> yuborilgan obuna so‘rovlarini inobatga oladi." } },
            { scenario: { en: "Missing TMDB result", ru: "Фильм не найден в TMDB", uz: "TMDB dan topilmagan kino" }, handling: { en: "Falls back gracefully to manual captioning and metadata stored in PostgreSQL.", ru: "Корректно откатывается на ручное описание и данные из PostgreSQL.", uz: "PostgreSQL dagi qo‘lda kiritilgan tavsif bilan ishlashda davom etadi." } },
            { scenario: { en: "Restart during admin entry", ru: "Перезапуск при добавлении", uz: "Qo‘shish paytida restart" }, handling: { en: "Explicit FSM states in <code>states.py</code> keep admin multi-step uploads structured.", ru: "Явные состояния FSM в <code>states.py</code> упорядочивают пошаговую загрузку.", uz: "<code>states.py</code> dagi aniq FSM holatlari kontent qo‘shishni tartibli ushlaydi." } },
        ],
        deployment: {
            en: "Ubuntu VPS running bot.py (aiogram 3 polling + aiohttp web admin) + PostgreSQL via deploy.sh.",
            ru: "Ubuntu VPS: bot.py (aiogram 3 + aiohttp веб-админка) + PostgreSQL через deploy.sh.",
            uz: "Ubuntu VPS da deploy.sh orqali bot.py (aiogram 3 + aiohttp admin) va PostgreSQL.",
        },
    },
    "session-prep-bot": {
        coverImage: "/assets/images/projects/sessiyabot.jpg",
        coverCaption: {
            en: "Exam-prep store · DB-backed FSM, Click bridge & HWID keys",
            ru: "Магазин материалов · FSM в БД, мост Click и HWID-ключи",
            uz: "Sessiya do‘koni · Bazadagi FSM, Click ko‘prik va HWID kalitlar",
        },
        metrics: [
            { value: "HWID", label: { en: "1-device activation lock", ru: "Привязка к 1 устройству", uz: "1 qurilmaga bog‘lash" } },
            { value: "DB FSM", label: { en: "Restart-safe state", ru: "Состояние в PostgreSQL", uz: "Restartda yo‘qolmaydi" } },
            { value: "5 Refs", label: { en: "Auto free-access unlock", ru: "Бесплатный доступ за 5", uz: "5 referalda bepul kirish" } },
            { value: "Secret", label: { en: "Authenticated Click bridge", ru: "Защищённый мост Click", uz: "INTERNAL_SECRET himoya" } },
        ],
        problemTitles: [
            { en: "Lost checkout state on restart", ru: "Потеря шага при рестарте", uz: "Restartda holat yo‘qolishi" },
            { en: "Shared download piracy", ru: "Пересылка ссылок в чатах", uz: "Kalit/havola tarqalishi" },
            { en: "Unverified bridge callbacks", ru: "Подделка коллбэков моста", uz: "Soxta ko‘prik so‘rovlari" },
        ],
        flow: [
            { title: { en: "Persistent FSM", ru: "Шаг в PostgreSQL", uz: "Bazadagi FSM qadami" }, mod: "bot.py · schema.sql", detail: { en: "Reads and saves step/temp state in PostgreSQL on every user message.", ru: "Читает и пишет step/temp состояние в PostgreSQL на каждом сообщении.", uz: "Har bir xabarda step/temp holatini PostgreSQL dan o‘qib yozadi." } },
            { title: { en: "Click or referral", ru: "Click или 5 рефералов", uz: "Click yoki 5 referal" }, mod: "click_api.py · services.py", detail: { en: "Unlocks eligibility after verified INTERNAL_SECRET callback or 5 invited users.", ru: "Открывает доступ после коллбэка с INTERNAL_SECRET или 5 рефералов.", uz: "INTERNAL_SECRET tekshirilgan to‘lov yoki 5 ta referaldan keyin ruxsat ochadi." } },
            { title: { en: "HWID key issue", ru: "Выпуск HWID-ключа", uz: "HWID kalit berish" }, mod: "services.py", detail: { en: "Normalizes device hardware ID and binds a unique activation key to it.", ru: "Нормализует HWID устройства и привязывает уникальный ключ активации.", uz: "Qurilma HWID sini normallashtirib, yagona faollashtirish kalitini bog‘laydi." } },
            { title: { en: "Admin oversight", ru: "Контроль в веб-панели", uz: "Web panel nazorati" }, mod: "admin_web.py", detail: { en: "Displays sales, users and payment logs behind aiohttp Basic Auth.", ru: "Показывает статистику, пользователей и оплаты под Basic Auth.", uz: "Basic Auth ostida savdo, foydalanuvchi va to‘lovlarni ko‘rsatadi." } },
        ],
        tradeoffs: [
            { en: "Storing FSM steps in PostgreSQL adds a lightweight query per update, but eliminates broken purchases after zero-downtime restarts.", ru: "FSM в PostgreSQL добавляет лёгкий запрос на сообщение, но полностью защищает сценарий покупки от рестартов.", uz: "FSM ni PostgreSQL da saqlash har xabarda kichik so‘rov qo‘shadi, lekin restartdan keyin buyurtma buzilmaydi." },
            { en: "Keeping <code>baza_bridge.php</code> with <code>INTERNAL_SECRET</code> let the new Python bot accept Click callbacks immediately without migrating merchant endpoints first.", ru: "Мост <code>baza_bridge.php</code> с <code>INTERNAL_SECRET</code> позволил запустить новый Python-бот без смены URL в Click.", uz: "<code>INTERNAL_SECRET</code> li <code>baza_bridge.php</code> ko‘prigi Click sozlamasini o‘zgartirmasdan yangi botni ishga tushirishga imkon berdi." },
            { en: "Binding keys to a normalized HWID stops casual link sharing while keeping activation self-service via the instruction graphic.", ru: "Привязка к нормализованному HWID пресекает пересылку доступа при простой самообслуживаемой активации.", uz: "Normallashtirilgan HWID ga bog‘lash havola tarqalishini to‘sadi va yo‘riqnoma rasmi bilan oson faollashtiriladi." },
        ],
        modules: [
            { path: "bot.py", role: { en: "Handlers backed by persistent PostgreSQL step/temp FSM", ru: "Обработчики с FSM на базе PostgreSQL", uz: "PostgreSQL FSM ga tayangan bot handlerlari" }, tech: "aiogram 3" },
            { path: "services.py", role: { en: "HWID normalization, activation keys and 5-referral logic", ru: "Нормализация HWID, ключи активации и рефералы", uz: "HWID normallash, kalit va 5-referal mantiqi" }, tech: "Domain Logic" },
            { path: "click_api.py", role: { en: "Webhook bridge authenticated by INTERNAL_SECRET", ru: "Мост вебхука Click с проверкой INTERNAL_SECRET", uz: "INTERNAL_SECRET bilan himoyalangan Click ko‘prik" }, tech: "Webhook API" },
            { path: "schema.sql · import_data.py", role: { en: "PostgreSQL schema and legacy PHP/MySQL import", ru: "Схема PostgreSQL и перенос старой базы PHP/MySQL", uz: "PostgreSQL sxemasi va eski bazadan import" }, tech: "PostgreSQL" },
            { path: "admin_web.py", role: { en: "Basic-Auth aiohttp dashboard for orders & users", ru: "aiohttp-админка заказов и пользователей под Basic Auth", uz: "Basic Auth ostida aiohttp admin panel" }, tech: "aiohttp" },
        ],
        edgeCases: [
            { scenario: { en: "HWID formatting differences", ru: "Разный формат HWID", uz: "HWID format farqlari" }, handling: { en: "<code>services.py</code> normalizes whitespace/casing before hashing or issuing the activation key.", ru: "<code>services.py</code> нормализует пробелы и регистр перед выдачей ключа.", uz: "<code>services.py</code> kalit chiqarishdan oldin bo‘shliq va registrni normallashtiradi." } },
            { scenario: { en: "Forged bridge request", ru: "Поддельный запрос моста", uz: "Soxta ko‘prik so‘rovi" }, handling: { en: "<code>click_api.py</code> rejects any callback missing the matching <code>INTERNAL_SECRET</code>.", ru: "<code>click_api.py</code> отклоняет любой запрос без верного <code>INTERNAL_SECRET</code>.", uz: "<code>click_api.py</code> mos <code>INTERNAL_SECRET</code> bo‘lmagan so‘rovni rad etadi." } },
            { scenario: { en: "Bot restart mid-checkout", ru: "Рестарт во время оплаты", uz: "To‘lov paytida restart" }, handling: { en: "User resumes at the exact stored step because FSM lives in PostgreSQL instead of RAM.", ru: "Пользователь продолжает с того же шага, так как FSM хранится в PostgreSQL.", uz: "FSM PostgreSQL da bo‘lgani uchun foydalanuvchi kelgan joyidan davom etadi." } },
            { scenario: { en: "Unauthenticated admin hit", ru: "Доступ к админке без входа", uz: "Ruxsatsiz admin kirish" }, handling: { en: "<code>admin_web.py</code> protects every management route behind Basic Auth.", ru: "<code>admin_web.py</code> закрывает все маршруты управления через Basic Auth.", uz: "<code>admin_web.py</code> barcha boshqaruv sahifalarini Basic Auth bilan himoyalaydi." } },
        ],
        deployment: {
            en: "Single main.py running polling + Click bridge API + Basic Auth admin + PostgreSQL via systemd (deploy.sh).",
            ru: "main.py (polling + Click bridge API + Basic Auth админка) + PostgreSQL через systemd (deploy.sh).",
            uz: "deploy.sh va systemd orqali main.py (polling + Click ko‘prik + Basic Auth admin) va PostgreSQL.",
        },
    },
    whost: {
        coverSvg: WHOST_COVER_SVG,
        coverCaption: {
            en: "Control-plane schematic · live at whost.uz · Ed25519 + DRF",
            ru: "Схема панели управления · whost.uz · Ed25519 + DRF",
            uz: "Boshqaruv paneli sxemasi · whost.uz · Ed25519 + DRF",
        },
        metrics: [
            { value: "27", label: { en: "Security tests", ru: "Тестов безопасности", uz: "Xavfsizlik testi" } },
            { value: "Ed25519", label: { en: "SSH key generation", ru: "Генерация SSH", uz: "SSH kalit turi" } },
            { value: "0", label: { en: "Stored private keys", ru: "Сохранённых приватных", uz: "Saqlangan yopiq kalit" } },
            { value: "3", label: { en: "Auth providers", ru: "Способа входа", uz: "Kirish usuli" } },
        ],
        problemTitles: [
            { en: "Private-key persistence risk", ru: "Риск хранения приватных ключей", uz: "Yopiq kalit saqlash xavfi" },
            { en: "Cross-user server access", ru: "Доступ к чужим серверам", uz: "Begona serverga kirish" },
            { en: "Stale keys & abuse", ru: "Устаревшие ключи и квоты", uz: "Eski kalit va kvota nazorati" },
        ],
        flow: [
            { title: { en: "Identity & quota", ru: "Вход и квота", uz: "Kirish va kvota" }, mod: "django-allauth · validators.py", detail: { en: "Authenticates via email, Google or GitHub and checks reserved subdomains & limits.", ru: "Авторизует через email, Google или GitHub, проверяет поддомен и лимит серверов.", uz: "Email, Google yoki GitHub orqali kirib, subdomen va server kvotasini tekshiradi." } },
            { title: { en: "Generate keypair", ru: "Генерация пары", uz: "Kalit jufti yaratish" }, mod: "services.py", detail: { en: "Creates Ed25519 keypair in memory and computes the public key fingerprint.", ru: "Создаёт пару Ed25519 в памяти и вычисляет fingerprint открытого ключа.", uz: "Xotirada Ed25519 kalit juftini yaratib, ochiq kalit fingerprintini oladi." } },
            { title: { en: "One-time handoff", ru: "Разовая выдача", uz: "Bir martalik berish" }, mod: "key_ready.html", detail: { en: "Sends private key once in the response; database keeps only public key & fingerprint.", ru: "Отдаёт приватный ключ один раз; в БД остаются только публичный ключ и fingerprint.", uz: "Yopiq kalit bir marta javobda beriladi; bazada faqat ochiq kalit va fingerprint qoladi." } },
            { title: { en: "Rotate / revoke", ru: "Ротация и отзыв", uz: "Yangilash va bekor" }, mod: "views.py · api.py · models.py", detail: { en: "Owner-scoped rotation or soft deletion revokes all linked keys immediately.", ru: "Ротация или удаление владельцем сразу отзывают все связанные SSH-ключи.", uz: "Egasi kalitni yangilasa yoki serverni o‘chirsa eski kalitlar darhol bekor qilinadi." } },
        ],
        tradeoffs: [
            { en: "Never persisting private keys prevents database breaches from compromising servers, even though users must regenerate if they lose the downloaded file.", ru: "Отказ от хранения приватных ключей защищает серверы при утечке БД, хотя при утере файл нужно перевыпустить.", uz: "Yopiq kalitni saqlamaslik baza sizib chiqsa ham serverni himoyalaydi; fayl yo‘qolsa yangisi yaratiladi." },
            { en: "Using soft deletion instead of hard row drops preserves audit traceability while still revoking active SSH keys immediately.", ru: "Мягкое удаление сохраняет историю аудита, но сразу отзывает действующие SSH-ключи.", uz: "Soft-delete tarixni saqlaydi, shu bilan birga faol SSH kalitlarni darhol bekor qiladi." },
            { en: "Mirroring owner checks across both HTML views and DRF viewsets avoids relying on UI hiding for tenant isolation.", ru: "Дублирование проверок владельца в веб-слое и DRF исключает обход через прямой API-запрос.", uz: "Egalik tekshiruvini web va DRF da birdek qo‘llash to‘g‘ridan-to‘g‘ri API orqali chetlab o‘tishni bloklaydi." },
        ],
        modules: [
            { path: "backend/apps/servers/services.py", role: { en: "Ed25519 keypair generation and fingerprint computation", ru: "Генерация ключей Ed25519 и расчёт fingerprint", uz: "Ed25519 kalit yaratish va fingerprint hisoblash" }, tech: "Cryptography" },
            { path: "backend/apps/servers/views.py", role: { en: "Owner-scoped web dashboard and one-time key delivery", ru: "Веб-панель владельца и разовая выдача ключа", uz: "Egasiga cheklangan panel va bir martalik kalit" }, tech: "Django" },
            { path: "backend/apps/servers/api.py", role: { en: "DRF endpoints strictly filtered by authenticated owner", ru: "DRF-эндпоинты с жёсткой изоляцией владельцев", uz: "Egasi bo‘yicha qat’iy ajratilgan DRF endpointlar" }, tech: "DRF" },
            { path: "backend/apps/servers/validators.py", role: { en: "Reserved subdomain protection and quota rules", ru: "Блокировка системных поддоменов и квоты", uz: "Zahiralangan subdomen va kvota tekshiruvi" }, tech: "Django Validators" },
            { path: "backend/apps/servers/tests.py", role: { en: "27 automated tests verifying all security invariants", ru: "27 автотестов правил безопасности", uz: "27 ta xavfsizlik qoidalarini tekshiruvchi test" }, tech: "Django TestCase" },
        ],
        edgeCases: [
            { scenario: { en: "Lost private key", ru: "Утерян приватный ключ", uz: "Yo‘qolgan yopiq kalit" }, handling: { en: "User rotates the key — old public key is revoked and a fresh keypair is shown once.", ru: "Пользователь выполняет ротацию — старый ключ отзывается, новый выдаётся один раз.", uz: "Kalit yangilanadi: eskisi bekor qilinib, yangi juftlik bir marta ko‘rsatiladi." } },
            { scenario: { en: "Foreign server ID in API", ru: "Чужой ID сервера в API", uz: "API da begona server ID" }, handling: { en: "Owner-scoped queryset denies read, rotate and delete operations consistently.", ru: "Выборка по владельцу отклоняет чтение, ротацию и удаление чужого сервера.", uz: "Egasi bo‘yicha filter ko‘rish, yangilash va o‘chirishni bloklaydi." } },
            { scenario: { en: "Reserved subdomain request", ru: "Запрос системного поддомена", uz: "Zahiralangan subdomen" }, handling: { en: "<code>validators.py</code> blocks protected names such as admin/api/mail before allocation.", ru: "<code>validators.py</code> блокирует защищённые имена до выделения поддомена.", uz: "<code>validators.py</code> tizim nomlarini ajratishdan oldin bloklaydi." } },
            { scenario: { en: "Soft-deleted server key", ru: "Ключ удалённого сервера", uz: "O‘chirilgan server kaliti" }, handling: { en: "Deletion revokes every attached SSH key in the same lifecycle operation.", ru: "Удаление отзывает все привязанные ключи в рамках одной операции.", uz: "O‘chirish jarayoni barcha bog‘langan SSH kalitlarni birga bekor qiladi." } },
        ],
        deployment: {
            en: "Live platform at whost.uz — Django + DRF + django-allauth control plane backed by 27 automated tests.",
            ru: "Действующая платформа whost.uz — панель Django + DRF + django-allauth с 27 автотестами.",
            uz: "whost.uz jonli platformasi — 27 ta avtomatik testli Django + DRF + django-allauth backendi.",
        },
    },
    radioglobe: {
        coverSvg: RADIOGLOBE_COVER_SVG,
        coverCaption: {
            en: "Streaming proxy schematic · Async Python, SSRF guard & Redis",
            ru: "Схема аудиопрокси · Async Python, SSRF-защита и Redis",
            uz: "Audio proksi sxemasi · Async Python, SSRF himoya va Redis",
        },
        metrics: [
            { value: "30×", label: { en: "Parallel health checks", ru: "Параллельных проверок", uz: "Parallel tekshiruv" } },
            { value: "5 fails", label: { en: "Auto-disable threshold", ru: "Порог отключения", uz: "O‘chirish chegarasi" } },
            { value: "IPv4/6", label: { en: "Redirect SSRF guard", ru: "SSRF-защита redirect", uz: "Redirect SSRF himoya" } },
            { value: "UUID", label: { en: "Multi-mirror catalog sync", ru: "Синхронизация зеркал", uz: "Ko‘p manbali sinxron" } },
        ],
        problemTitles: [
            { en: "HTTPS mixed-content blocks", ru: "Блокировка mixed-content", uz: "Mixed-content bloklanishi" },
            { en: "SSRF & relay abuse", ru: "SSRF и трафик-злоупотребления", uz: "SSRF va trafik suiste’moli" },
            { en: "Silent / dead streams", ru: "Мёртвые и пустые потоки", uz: "Bo‘sh yoki o‘lik oqimlar" },
        ],
        flow: [
            { title: { en: "Token & Redis cap", ru: "Токен и лимит Redis", uz: "Token va Redis limiti" }, mod: "stream_proxy.py", detail: { en: "Checks expiring stream-bound HMAC token and enforces per-IP concurrency via Redis.", ru: "Проверяет временный HMAC-токен станции и лимит потоков на IP в Redis.", uz: "Muddatli HMAC tokenni va Redis orqali bir IP dagi parallel oqim limitini tekshiradi." } },
            { title: { en: "SSRF validation", ru: "Проверка SSRF", uz: "SSRF tekshiruvi" }, mod: "ssrf_guard.py", detail: { en: "Resolves DNS and blocks private/local IPv4/IPv6 ranges before opening each hop.", ru: "Резолвит DNS и блокирует локальные IPv4/IPv6 адреса на каждом переходе.", uz: "Har bir o‘tishda DNS yechib, lokal IPv4/IPv6 diapazonlarni bloklaydi." } },
            { title: { en: "Async audio relay", ru: "Асинхронная передача", uz: "Async audio uzatish" }, mod: "httpx AsyncClient", detail: { en: "Streams upstream HTTP/HTTPS audio chunks to the browser with Origin/Referer checks.", ru: "Передаёт аудиочанки HTTP/HTTPS в браузер с проверкой Origin/Referer.", uz: "HTTP/HTTPS audio baytlarini Origin/Referer tekshiruvi bilan brauzerga uzatadi." } },
            { title: { en: "Health & sync", ru: "Проверка и синхронизация", uz: "Tekshiruv va sinxron" }, mod: "health_checker · ingest", detail: { en: "30-way worker checks real audio bytes; ingest syncs metadata across mirrors by UUID.", ru: "30-поточный worker проверяет реальные байты, ingest обновляет каталог по UUID.", uz: "30 ta parallel worker audio baytini tekshiradi; ingest UUID bo‘yicha yangilaydi." } },
        ],
        tradeoffs: [
            { en: "Re-resolving DNS and validating IP ranges on every redirect adds tiny startup latency, but closes DNS-rebinding and open-redirect SSRF vectors.", ru: "Проверка IP на каждом redirect добавляет миллисекунды при старте, зато закрывает SSRF через цепочки redirect.", uz: "Har redirectda IP tekshirish boshlanishda ozgina vaqt oladi, ammo redirect orqali SSRF yo‘lini yopadi." },
            { en: "Reading real audio bytes instead of sending HEAD requests consumes modest bandwidth, but catches stations returning HTTP 200 with dead payloads.", ru: "Чтение реальных байт вместо HEAD тратит немного трафика, но отсеивает станции с пустым HTTP 200.", uz: "HEAD o‘rniga real audio baytini o‘qish ozgina trafik sarflaydi, lekin bo‘sh HTTP 200 oqimlarni ushlaydi." },
            { en: "Archiving removed stations instead of deleting rows keeps historical references and stats consistent across mirror syncs.", ru: "Архивация исчезнувших станций вместо удаления сохраняет целостность ссылок и статистики.", uz: "Yo‘qolgan stansiyalarni o‘chirmasdan arxivlash havolalar va tarixni buzmaydi." },
        ],
        modules: [
            { path: "apps/api/app/routers/stream_proxy.py", role: { en: "HMAC-gated async proxy with Origin/Referer and Redis limits", ru: "HMAC-прокси с проверкой Origin/Referer и лимитами Redis", uz: "HMAC tokenli, Origin/Referer va Redis limitli proksi" }, tech: "Async Python · httpx" },
            { path: "apps/api/app/utils/ssrf_guard.py", role: { en: "IPv4/IPv6 DNS resolution and private-range blocklist", ru: "DNS-резолв и блокировка локальных IPv4/IPv6", uz: "IPv4/IPv6 DNS tekshiruv va bloklash ro‘yxati" }, tech: "Security · async" },
            { path: "apps/worker/health_checker.py", role: { en: "30-way parallel byte-level stream checker with backoff", ru: "30-поточная проверка байтов потока с backoff", uz: "Backoff va audio bayt tekshiruvli 30x worker" }, tech: "asyncio" },
            { path: "apps/worker/ingest.py", role: { en: "Multi-mirror UUID station sync and archival logic", ru: "Синхронизация станций по UUID и архивация", uz: "UUID bo‘yicha ko‘p manbali sinxron va arxivlash" }, tech: "SQLAlchemy async" },
            { path: "infra/radioglobe-worker.service", role: { en: "systemd unit managing the background worker lifecycle", ru: "systemd-сервис для фонового worker", uz: "Fon worker ni boshqaruvchi systemd servisi" }, tech: "systemd" },
        ],
        edgeCases: [
            { scenario: { en: "Redirect to 127.0.0.1 / ::1", ru: "Redirect на 127.0.0.1 / ::1", uz: "127.0.0.1 / ::1 ga redirect" }, handling: { en: "<code>_open_upstream()</code> re-runs <code>ssrf_guard.py</code> on every redirect target before connecting.", ru: "<code>_open_upstream()</code> повторно запускает <code>ssrf_guard.py</code> перед каждым переходом.", uz: "<code>_open_upstream()</code> har bir redirect manzilini ulanishdan oldin qayta tekshiradi." } },
            { scenario: { en: "HTTP 200 with empty body", ru: "HTTP 200 с пустым ответом", uz: "Bo‘sh HTTP 200 javob" }, handling: { en: "Worker verifies real audio bytes; five consecutive failures disable the stream automatically.", ru: "Worker проверяет реальные аудиобайты; 5 ошибок подряд отключают поток.", uz: "Worker audio baytini tekshiradi; 5 ta ketma-ket xatoda oqim o‘chadi." } },
            { scenario: { en: "Too many streams from 1 IP", ru: "Слишком много потоков с IP", uz: "1 IP dan ko‘p ulanish" }, handling: { en: "Redis concurrency counters cap simultaneous relays per client IP.", ru: "Счётчики Redis ограничивают число одновременных потоков на один IP.", uz: "Redis hisoblagichi bitta IP uchun parallel oqimlarni cheklaydi." } },
            { scenario: { en: "Mirror temporarily down", ru: "Сбой одного зеркала", uz: "Manbadagi vaqtinchalik uzilish" }, handling: { en: "Multi-mirror ingestion keeps metadata stable by matching stations on UUID.", ru: "Синхронизация по нескольким зеркалам опирается на стабильный UUID.", uz: "Ko‘p manbali sinxron stansiyalarni barqaror UUID bilan ushlab qoladi." } },
        ],
        deployment: {
            en: "Async Python API + async SQLAlchemy + PostgreSQL 16 + Redis 7 + background worker (infra/radioglobe-worker.service).",
            ru: "Async Python API + async SQLAlchemy + PostgreSQL 16 + Redis 7 + фоновый worker (infra/radioglobe-worker.service).",
            uz: "Async Python API + async SQLAlchemy + PostgreSQL 16 + Redis 7 + fon worker (infra/radioglobe-worker.service).",
        },
    },
    profur: {
        coverImage: "/assets/images/projects/profur.jpg",
        coverCaption: {
            en: "PROFUR WMS · Django 5.2, DRF & PostgreSQL append-only ledger",
            ru: "PROFUR WMS · Django 5.2, DRF и неизменяемый журнал PostgreSQL",
            uz: "PROFUR WMS · Django 5.2, DRF va PostgreSQL o‘zgarmas jurnal",
        },
        metrics: [
            { value: "2 Types", label: { en: "Whole & offcut stock", ru: "Целые и остатки", uz: "Butun va qoldiq" } },
            { value: "RBAC", label: { en: "Trade-scoped isolation", ru: "Изоляция по ролям", uz: "Rollar bo‘yicha" } },
            { value: "4-Layer", label: { en: "Immutable ledger guard", ru: "Защита журнала", uz: "Jurnal himoyasi" } },
            { value: "USD", label: { en: "Weighted-average cost", ru: "Средневзвешенная цена", uz: "O‘rtacha narx" } },
        ],
        problemTitles: [
            { en: "Dual stock geometry", ru: "Два типа остатков", uz: "Ikki xil ombor hisobi" },
            { en: "Trade isolation & gating", ru: "Изоляция и одобрение", uz: "Rollar va tasdiqlash" },
            { en: "Tamper-proof valuation", ru: "Защита истории и цены", uz: "Tarix va narx himoyasi" },
        ],
        flow: [
            { title: { en: "Approval & RBAC", ru: "Доступ и роли", uz: "Tasdiq va rollar" }, mod: "permissions.py", detail: { en: "Verifies admin approval and filters visible material groups by worker trade.", ru: "Проверяет одобрение админа и ограничивает материалы по профессии.", uz: "Admin tasdig‘i va ishchi yo‘nalishi bo‘yicha ko‘rinadigan guruhlarni ajratadi." } },
            { title: { en: "Scoped read layer", ru: "Слой выборки", uz: "Yagona selector" }, mod: "selectors.py", detail: { en: "Feeds lists, forms and DRF API from one visibility-enforced queryset layer.", ru: "Передаёт данные в списки, формы и API через единый слой queryset.", uz: "Ro‘yxat, forma va API ga bitta ruxsatli queryset qatlamidan ma’lumot beradi." } },
            { title: { en: "Atomic stock write", ru: "Атомарная запись", uz: "Atomik yozish" }, mod: "services.py", detail: { en: "Updates Whole/Offcut balances and recalculates weighted-average USD cost.", ru: "Обновляет остатки и пересчитывает средневзвешенную стоимость в USD.", uz: "Butun/qoldiq miqdorni yangilab, USD o‘rtacha narxni qayta hisoblaydi." } },
            { title: { en: "Ledger & PDF export", ru: "Журнал и PDF", uz: "Jurnal va PDF" }, mod: "models.py · pdf_export.py", detail: { en: "Appends an immutable InventoryTransaction row protected by PostgreSQL trigger.", ru: "Добавляет неизменяемую строку InventoryTransaction под защитой триггера.", uz: "PostgreSQL trigger himoyalagan o‘zgarmas harakat yozuvini qo‘shadi." } },
        ],
        tradeoffs: [
            { en: "Enforcing immutability with a PostgreSQL trigger adds migration complexity versus Python-only checks, but guarantees even shell or SQL scripts cannot rewrite history.", ru: "Триггер PostgreSQL усложняет миграции, но защищает журнал даже от прямых SQL-запросов.", uz: "PostgreSQL trigger migratsiyani biroz murakkablashtiradi, lekin jurnalni to‘g‘ridan-to‘g‘ri SQL dan ham himoyalaydi." },
            { en: "Splitting Whole and Offcut inventories avoids awkward nullable dimension columns and keeps issuance forms fast on workers' phones.", ru: "Разделение целых материалов и остатков убирает пустые колонки размеров и ускоряет мобильные формы.", uz: "Butun va qoldiqni ajratish bo‘sh o‘lcham ustunlarini yo‘qotadi va mobil formani soddalashtiradi." },
            { en: "Keeping a single USD accounting currency trades multi-currency flexibility for zero FX rounding drift in monthly workshop audits.", ru: "Единая валюта учёта USD исключает ошибки округления курсов в ежемесячных отчётах.", uz: "Bitta USD hisob valyutasi oylik hisobotlarda kurs yaxlitlash xatolarini bartaraf etadi." },
        ],
        modules: [
            { path: "apps/inventory/models.py", role: { en: "Whole/Offcut stock models and append-only InventoryTransaction", ru: "Модели остатков и неизменяемый InventoryTransaction", uz: "Butun/qoldiq modellari va o‘zgarmas InventoryTransaction" }, tech: "Django ORM · PG" },
            { path: "apps/inventory/services.py", role: { en: "Atomic arrivals, write-offs and weighted-average USD pricing", ru: "Атомарные приходы, списания и расчёт цены USD", uz: "Atomik kirim-chiqim va USD o‘rtacha narx" }, tech: "Python · Transactions" },
            { path: "apps/inventory/selectors.py", role: { en: "Unified trade-scoped query layer for views, forms and API", ru: "Единый слой запросов с фильтрацией по ролям", uz: "Rollar bo‘yicha ajratilgan yagona so‘rov qatlami" }, tech: "Django QuerySet" },
            { path: "apps/users/permissions.py", role: { en: "Approval gate and trade-level authorization rules", ru: "Правила одобрения и прав доступа по профессиям", uz: "Admin tasdig‘i va yo‘nalish ruxsat qoidalari" }, tech: "DRF · RBAC" },
            { path: "apps/inventory/pdf_export.py", role: { en: "Generates structured warehouse and movement PDF reports", ru: "Формирует структурированные PDF-отчёты склада", uz: "Ombor va harakatlar bo‘yicha PDF hisobotlar" }, tech: "PDF · Reporting" },
        ],
        edgeCases: [
            { scenario: { en: "Attempt to edit/delete ledger", ru: "Попытка изменить журнал", uz: "Jurnalni o‘zgartirish urinishi" }, handling: { en: "Rejected by model <code>save()</code>/<code>delete()</code>, queryset overrides, admin config and PostgreSQL trigger.", ru: "Отклоняется моделью, queryset, админкой и триггером PostgreSQL.", uz: "Model, queryset, admin va PostgreSQL trigger tomonidan bloklanadi." } },
            { scenario: { en: "Unapproved new worker", ru: "Неодобренный сотрудник", uz: "Tasdiqlanmagan ishchi" }, handling: { en: "Registration stays locked out of stock routes until an administrator explicitly approves the account.", ru: "Доступ к складу закрыт до явного одобрения администратором.", uz: "Admin tasdiqlamaguncha ombor sahifalari yopiq turadi." } },
            { scenario: { en: "Cross-trade material access", ru: "Доступ к чужой группе", uz: "Begona guruhga murojaat" }, handling: { en: "<code>selectors.py</code> scopes every list, form and API lookup strictly to the user's assigned trades.", ru: "<code>selectors.py</code> ограничивает все выборки только разрешёнными группами.", uz: "<code>selectors.py</code> barcha so‘rovlarni faqat ruxsat berilgan guruhga cheklaydi." } },
            { scenario: { en: "Batch price fluctuation", ru: "Изменение цены партии", uz: "Partiya narxi o‘zgarishi" }, handling: { en: "Atomic weighted-average calculation updates valuation smoothly across arrivals.", ru: "Атомарный пересчёт средневзвешенной цены удерживает точную оценку.", uz: "Atomik o‘rtacha narx hisobi umumiy qiymatni aniq ushlab turadi." } },
        ],
        deployment: {
            en: "Django 5.2 + DRF + PostgreSQL 16 + WhiteNoise + gunicorn behind Nginx (profur.shamsiyev.uz).",
            ru: "Django 5.2 + DRF + PostgreSQL 16 + WhiteNoise + gunicorn за Nginx (profur.shamsiyev.uz).",
            uz: "Nginx ortida Django 5.2 + DRF + PostgreSQL 16 + WhiteNoise + gunicorn (profur.shamsiyev.uz).",
        },
    },
    albomlar: {
        coverSvg: `<svg viewBox="0 0 640 400" role="img" aria-label="Albomlar Django music catalog schematic">
            <defs>
                <pattern id="ab-cgrid" width="24" height="24" patternUnits="userSpaceOnUse">
                    <circle cx="1" cy="1" r="1" fill="#222"/>
                </pattern>
            </defs>
            <rect width="640" height="400" fill="#060606"/>
            <rect width="640" height="400" fill="url(#ab-cgrid)"/>
            <circle cx="215" cy="200" r="112" fill="#0a0a0a" stroke="#303030" stroke-width="1.5"/>
            <circle cx="215" cy="200" r="84" fill="none" stroke="#1e1e1e"/>
            <circle cx="215" cy="200" r="56" fill="none" stroke="#242424"/>
            <circle cx="215" cy="200" r="30" fill="#121212" stroke="#ff7733" stroke-width="1.5"/>
            <circle cx="215" cy="200" r="6" fill="#ff7733"/>
            <rect x="372" y="76" width="222" height="248" rx="10" fill="#0a0a0a" stroke="#262626"/>
            <text x="394" y="112" fill="#ff7733" font-family="ui-monospace, monospace" font-size="11.5">music.services</text>
            <line x1="394" y1="128" x2="572" y2="128" stroke="#222"/>
            <text x="394" y="158" fill="#fff" font-family="ui-monospace, monospace" font-size="12">deezer.py</text>
            <text x="394" y="176" fill="#a6a6a6" font-family="ui-monospace, monospace" font-size="10.5">primary · keyless API</text>
            <text x="394" y="210" fill="#fff" font-family="ui-monospace, monospace" font-size="12">spotify.py</text>
            <text x="394" y="228" fill="#a6a6a6" font-family="ui-monospace, monospace" font-size="10.5">matching fallback</text>
            <text x="394" y="262" fill="#fff" font-family="ui-monospace, monospace" font-size="12">artwork.py</text>
            <text x="394" y="280" fill="#ff7733" font-family="ui-monospace, monospace" font-size="10.5">TheAudioDB artist art</text>
        </svg>`,
        coverCaption: {
            en: "Albomlar catalog · Django 6.1, Deezer/Spotify import & ownership guards",
            ru: "Каталог Albomlar · Django 6.1, импорт Deezer/Spotify и проверка прав",
            uz: "Albomlar katalogi · Django 6.1, Deezer/Spotify import va egalik himoyasi",
        },
        metrics: [
            { value: "4", label: { en: "Core ORM models", ru: "Модели данных", uz: "Asosiy modellar" } },
            { value: "2 APIs", label: { en: "Deezer + Spotify", ru: "Deezer + Spotify", uz: "Deezer + Spotify" } },
            { value: "3 CLI", label: { en: "Import commands", ru: "CLI-команды", uz: "CLI buyruqlar" } },
            { value: "RBAC", label: { en: "Owner-only edits", ru: "Правки владельцем", uz: "Egasi tahrirlaydi" } },
        ],
        problemTitles: [
            { en: "External API fragility", ru: "Хрупкость внешних API", uz: "Tashqi API cheklovlari" },
            { en: "Record ownership safety", ru: "Защита прав владельца", uz: "Egalik huquqi himoyasi" },
            { en: "Catalog consistency", ru: "Целостность каталога", uz: "Katalog yaxlitligi" },
        ],
        flow: [
            { title: { en: "Auth middleware", ru: "Middleware входа", uz: "Login middleware" }, mod: "middleware.py", detail: { en: "Gates catalog pages behind session auth with email login support.", ru: "Требует авторизацию для каталога с поддержкой входа по email.", uz: "Katalog sahifalarini email login bilan himoyalaydi." } },
            { title: { en: "Provider select", ru: "Выбор источника", uz: "Manba tanlash" }, mod: "providers.py", detail: { en: "Routes search/import to keyless Deezer with Spotify as fallback.", ru: "Выбирает Deezer без ключей, либо резервный Spotify.", uz: "Kalitsiz Deezer ni asosiy, Spotify ni zaxira qilib tanlaydi." } },
            { title: { en: "ORM translation", ru: "Маппинг в ORM", uz: "ORM ga o‘girish" }, mod: "importers.py", detail: { en: "Converts external JSON payloads into Genre, Artist, Album and Song rows.", ru: "Превращает ответы API в записи Genre, Artist, Album и Song.", uz: "API javoblarini Genre, Artist, Album va Song modellariga saqlaydi." } },
            { title: { en: "Artwork enrich", ru: "Обложки артистов", uz: "Rasm boyitish" }, mod: "artwork.py", detail: { en: "Fetches artist photography from TheAudioDB via management commands.", ru: "Загружает фото артистов через TheAudioDB командой управления.", uz: "CLI buyruq orqali TheAudioDB dan ijrochi rasmlarini yuklaydi." } },
        ],
        tradeoffs: [
            { en: "Using a unified translator dict adds a small abstraction layer, but swapping Deezer and Spotify requires zero changes to Django views.", ru: "Промежуточный слой словарей добавляет немного кода, зато переключение Deezer/Spotify не трогает view.", uz: "Oraliq tarjimon qatlami kodni ko‘paytirmaydi va Deezer/Spotify almashtirishda view o‘zgarmaydi." },
            { en: "Supporting SQLite locally and PostgreSQL in production keeps onboarding effortless while preserving production reliability.", ru: "SQLite локально и PostgreSQL на сервере упрощают запуск без потери надёжности.", uz: "Lokalda SQLite va serverda PostgreSQL ishlatish ishga tushirishni osonlashtiradi." },
            { en: "Enforcing authentication via middleware avoids missing @login_required on individual routes at the cost of a small allowlist.", ru: "Middleware исключает забытый @login_required на отдельных маршрутах.", uz: "Middleware alohida view’larda ruxsat unutish xavfini yo‘qotadi." },
        ],
        modules: [
            { path: "music/models.py", role: { en: "Genre, Artist, Album and Song relational schema", ru: "Схема Genre, Artist, Album и Song", uz: "Genre, Artist, Album va Song modellari" }, tech: "Django ORM" },
            { path: "music/services/providers.py", role: { en: "Selects primary Deezer or fallback Spotify provider", ru: "Выбор Deezer или резервного Spotify", uz: "Deezer yoki Spotify manbasini tanlaydi" }, tech: "Python · API" },
            { path: "music/services/importers.py", role: { en: "Translates API dictionaries into relational Django rows", ru: "Перевод ответов API в модели Django", uz: "API ma’lumotlarini Django modellariga o‘giradi" }, tech: "Django · Requests" },
            { path: "music/middleware.py", role: { en: "Site-wide login protection across catalog endpoints", ru: "Глобальная защита авторизацией", uz: "Sayt bo‘ylab login tekshiruvi" }, tech: "Middleware" },
            { path: "music/views.py", role: { en: "Catalog CRUD views with strict owner validation", ru: "CRUD каталога с проверкой владельца", uz: "Egalik tekshiruvli katalog CRUD" }, tech: "Django Views" },
        ],
        edgeCases: [
            { scenario: { en: "Spotify credentials absent", ru: "Нет ключей Spotify", uz: "Spotify kaliti yo‘q" }, handling: { en: "<code>providers.py</code> automatically defaults to keyless Deezer API.", ru: "<code>providers.py</code> автоматически использует Deezer без ключей.", uz: "<code>providers.py</code> avtomatik kalitsiz Deezer API ga o‘tadi." } },
            { scenario: { en: "Editing another user's album", ru: "Правка чужого альбома", uz: "Begona albomni tahrirlash" }, handling: { en: "Ownership guards inside <code>views.py</code> reject cross-account mutations.", ru: "Проверки владельца в <code>views.py</code> отклоняют чужие изменения.", uz: "<code>views.py</code> dagi egalik tekshiruvi ruxsatsiz o‘zgarishni bloklaydi." } },
            { scenario: { en: "Missing artist image", ru: "Нет фото артиста", uz: "Ijrochi rasmi yo‘q" }, handling: { en: "<code>fetch_artist_art</code> queries TheAudioDB safely without crashing catalog pages.", ru: "<code>fetch_artist_art</code> безопасно запрашивает TheAudioDB.", uz: "<code>fetch_artist_art</code> xatosiz TheAudioDB dan rasm qidiradi." } },
            { scenario: { en: "Local vs production DB", ru: "Локальная и боевая БД", uz: "Lokal va server bazasi" }, handling: { en: "<code>settings.py</code> switches cleanly between SQLite and PostgreSQL via <code>.env</code>.", ru: "<code>settings.py</code> переключает SQLite и PostgreSQL через <code>.env</code>.", uz: "<code>settings.py</code> <code>.env</code> orqali SQLite va PostgreSQL ni almashtiradi." } },
        ],
        deployment: {
            en: "Django 6.1 + PostgreSQL (psycopg 3) / SQLite + Pillow + Deezer/Spotify/TheAudioDB integrations.",
            ru: "Django 6.1 + PostgreSQL (psycopg 3) / SQLite + Pillow + Deezer/Spotify/TheAudioDB.",
            uz: "Django 6.1 + PostgreSQL (psycopg 3) / SQLite + Pillow + Deezer/Spotify/TheAudioDB.",
        },
    },
    "study-timer": {
        coverImage: "/assets/images/projects/study-timer.jpg",
        coverCaption: {
            en: "Zenith Study Timer · Offline OLED Pomodoro & Web Audio synth",
            ru: "Zenith Study Timer · Офлайн OLED Pomodoro и синтез Web Audio",
            uz: "Zenith Study Timer · Oflayn OLED Pomodoro va Web Audio sintez",
        },
        metrics: [
            { value: "4 Modes", label: { en: "Timer, Pomodoro, Lap, Clock", ru: "Таймер, Помодоро, Часы", uz: "Taymer, Pomodoro, Soat" } },
            { value: "6 Themes", label: { en: "OLED-tuned palettes", ru: "Темы для OLED", uz: "OLED mavzular" } },
            { value: "0 MP3", label: { en: "Synthesized Web Audio", ru: "Синтез Web Audio", uz: "Web Audio sintezi" } },
            { value: "Offline", label: { en: "Service Worker PWA", ru: "Офлайн PWA", uz: "Oflayn PWA" } },
        ],
        problemTitles: [
            { en: "Background tab drift", ru: "Отставание в фоне", uz: "Fon tabda sekinlashuv" },
            { en: "Reload state loss", ru: "Сброс при обновлении", uz: "Yangilashda yo‘qolish" },
            { en: "Heavy audio assets", ru: "Тяжёлые аудиофайлы", uz: "Og‘ir audio fayllar" },
        ],
        flow: [
            { title: { en: "Mode & preset", ru: "Режим и пресет", uz: "Rejim va preset" }, mod: "ui.js · constants.js", detail: { en: "Configures Countdown, Pomodoro, Stopwatch or Clock via mouse or keyboard.", ru: "Настраивает таймер, Pomodoro, секундомер или часы.", uz: "Taymer, Pomodoro, sekundomer yoki soatni klaviatura/sichqonchada sozlaydi." } },
            { title: { en: "Timestamp tick", ru: "Расчёт timestamp", uz: "Timestamp hisobi" }, mod: "js/engine/", detail: { en: "Derives exact remaining duration against wall-clock time without tick drift.", ru: "Считает остаток от системного времени без погрешности.", uz: "Qolgan vaqtni tizim soatidan xatosiz hisoblab boradi." } },
            { title: { en: "Persist & resume", ru: "Сохранение сессии", uz: "Saqlash va tiklash" }, mod: "storage.js", detail: { en: "Stores running state and counts only active focus duration excluding pauses.", ru: "Сохраняет сессию и считает только активное время без пауз.", uz: "Pauzalarni qo‘shmasdan haqiqiy fokus vaqtini saqlaydi." } },
            { title: { en: "Offline sound", ru: "Офлайн-звук", uz: "Oflayn ovoz" }, mod: "audio.js · sw.js", detail: { en: "Wakes AudioContext and synthesizes chimes/ambient rain locally.", ru: "Будит AudioContext и синтезирует сигналы и дождь локально.", uz: "AudioContext ni uyg‘otib, signal va yomg‘ir ovozini yaratadi." } },
        ],
        tradeoffs: [
            { en: "Synthesizing audio via Web Audio nodes takes more initial math than embedding MP3s, but guarantees instant offline playback with tiny bundle size.", ru: "Синтез звука сложнее MP3-файлов, зато даёт мгновенную офлайн-работу и минимальный вес.", uz: "Web Audio sintezi MP3 dan murakkabroq, ammo ilovani yengil va to‘liq oflayn qiladi." },
            { en: "Zero frontend framework keeps the PWA fast on low-end phones while modular ES files maintain clear separation.", ru: "Отказ от фреймворка ускоряет PWA на слабых устройствах при сохранении модульности.", uz: "Freymvorksiz yondashuv PWA ni telefonlarda juda tez qiladi." },
            { en: "Requesting notification permission strictly after user opt-in avoids annoying browser popups on first load.", ru: "Запрос уведомлений только по клику пользователя избавляет от лишних всплывающих окон.", uz: "Bildirishnoma ruxsati faqat foydalanuvchi yoqqanda so‘raladi." },
        ],
        modules: [
            { path: "js/engine/", role: { en: "Timestamp-based countdown, Pomodoro and stopwatch engines", ru: "Движки таймера, Pomodoro и секундомера", uz: "Timestamp asosidagi taymer yadrolari" }, tech: "ES Modules" },
            { path: "js/audio.js", role: { en: "Procedural chimes, singing bowl, gong and ambient synthesis", ru: "Процедурный синтез сигналов и фоновых звуков", uz: "Signal va fon tovushlari sintezi" }, tech: "Web Audio API" },
            { path: "js/storage.js", role: { en: "Persists running state, preferences and active focus stats", ru: "Хранение состояния, настроек и статистики", uz: "Holat, sozlama va statistikani saqlash" }, tech: "localStorage" },
            { path: "sw.js", role: { en: "Offline Service Worker caching all PWA resources", ru: "Service Worker для полной офлайн-работы", uz: "To‘liq oflayn keshlovchi Service Worker" }, tech: "PWA" },
            { path: "test_all.py", role: { en: "Automated Python verification of assets, DOM and logic", ru: "Автоматическая проверка ассетов и логики на Python", uz: "Python da avtomatik test to‘plami" }, tech: "Python · Tests" },
        ],
        edgeCases: [
            { scenario: { en: "Timer ends while tab closed", ru: "Таймер истёк в закрытой вкладке", uz: "Yopiq tabda taymer tugadi" }, handling: { en: "On reopen, timestamp comparison detects completion and notifies the user cleanly.", ru: "При открытии сравнение timestamp сразу сообщает о завершении.", uz: "Qayta ochilganda timestamp taqqoslanib, tugaganligi bildiriladi." } },
            { scenario: { en: "AudioContext suspended", ru: "AudioContext уснул", uz: "AudioContext uxlab qoldi" }, handling: { en: "<code>audio.js</code> wakes the audio context automatically when returning from background tabs.", ru: "<code>audio.js</code> автоматически пробуждает контекст при возврате.", uz: "<code>audio.js</code> tabga qaytilganda kontekstni avtomatik uyg‘otadi." } },
            { scenario: { en: "Paused session totals", ru: "Паузы в статистике", uz: "Pauza vaqtini hisoblash" }, handling: { en: "<code>storage.js</code> tracks elapsed active time only so pauses never inflate focus totals.", ru: "<code>storage.js</code> учитывает только активное время без пауз.", uz: "<code>storage.js</code> pauzalarni fokus vaqtiga qo‘shmaydi." } },
            { scenario: { en: "Reduced motion & keyboard", ru: "Клавиатура и reduced-motion", uz: "Klaviatura va animatsiya" }, handling: { en: "Focus trap, <code>aria-live</code> updates and <code>prefers-reduced-motion</code> are respected across all modes.", ru: "Поддержаны focus trap, <code>aria-live</code> и <code>prefers-reduced-motion</code>.", uz: "Focus trap, <code>aria-live</code> va <code>prefers-reduced-motion</code> to‘liq ishlaydi." } },
        ],
        deployment: {
            en: "Static offline-first PWA (Service Worker + Web Manifest + ES Modules) verified via test_all.py.",
            ru: "Статическое офлайн-PWA (Service Worker + Manifest + ES Modules), проверенное через test_all.py.",
            uz: "test_all.py bilan tekshirilgan statik oflayn PWA (Service Worker + Manifest + ES Modules).",
        },
    },
};

module.exports = { EXTRAS };
