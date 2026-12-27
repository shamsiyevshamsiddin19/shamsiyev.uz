# Shamsiddin Shamsiyev — [shamsiyev.uz](https://shamsiyev.uz/)

Shaxsiy portfolio. Monitor loyihalarni, daftar tarjimai holni, devordagi neon belgi aloqa bo‘limini ochadi. Xonani sudrab, rakursni biroz o‘zgartirish mumkin.

## Ishga tushirish

Node.js 22.12+ bilan `npm ci` va `npm run dev` buyruqlarini bajaring. `npm run build` tarqatish uchun `dist/` katalogini tayyorlaydi. Sinov uchun `npx playwright install chromium` bilan brauzerni o‘rnating, `npm run preview -- --port 4912` ni ishga tushiring va alohida terminalda `npm test` buyrug‘ini bajaring.

## Ish xonasi

`room/workroom.glb` — Blender’da tayyorlangan, chegaralangan rakursga mo‘ljallangan 3D relyef. Three.js tekstura sifatida `public/room.webp` faylini ishlatadi. WebGL ishlamasa ham shu rasm va uchta havola orqali bo‘limlarni ochish mumkin.

## Server

`server/deploy.sh` mahalliy kodni yig‘adi va faqat tayyor fayllarni SSH orqali `shamsiyev-uz` serveriga yuboradi. Nginx sozlamasi va avvalgi nashr serverning yopiq katalogiga saqlanadi. Skript Nginx sozlamasini sinaydi va HTTPS orqali bosh sahifani yig‘ilgan fayl bilan taqqoslaydi.
