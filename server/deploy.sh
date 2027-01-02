#!/usr/bin/env bash
# ./server/deploy.sh [repo-yo'li] — faqat ommaviy fayllarni joylash.
set -euo pipefail
host=shamsiyev-uz
src="${1:-}"
tmp=$(mktemp -d)
stage=''
remote() { ssh -o BatchMode=yes -o StrictHostKeyChecking=yes "$host" "$@"; }
cleanup() {
    rm -rf -- "$tmp"
    if [[ $stage =~ ^/tmp/shamsiyev\.[a-zA-Z0-9]{8}$ ]]; then
        remote "rm -rf -- '$stage'" || true
    fi
}
trap cleanup EXIT
if [[ -z $src ]]; then
    git clone -q --depth 1 -b main https://github.com/shamsiyevshamsiddin19/shamsiyev.uz.git "$tmp/site"
    src="$tmp/site"
fi
cd "$src"
npm ci --no-audit --no-fund
npm run build
stage=$(remote 'mktemp -d /tmp/shamsiyev.XXXXXXXX')
[[ $stage =~ ^/tmp/shamsiyev\.[a-zA-Z0-9]{8}$ ]]
rsync -rt \
    --exclude='/assets/css/main.css' \
    --exclude='/assets/js/script.js' --exclude='/assets/js/showcase.js' \
    --exclude='/assets/js/i18n.js' --exclude='/assets/js/cursor.js' --exclude='/assets/js/commands.js' --exclude='/assets/js/case-study.js' \
    -e 'ssh -o BatchMode=yes -o StrictHostKeyChecking=yes' \
    index.html cv.html resume.html 404.html robots.txt llms.txt sitemap.xml favicon.svg favicon.ico favicon-48x48.png favicon-96x96.png favicon-192x192.png favicon-512x512.png apple-touch-icon.png site.webmanifest profile.json projects assets "$host:$stage/"

remote "sudo -n bash -s -- '$stage'" <<'REMOTE'
set -euo pipefail
live=/var/www/shamsiyev.uz
[[ -d $live && ! -L $live ]]
nginx -t
exec 9>/run/shamsiyev-deploy.lock
flock -n 9
backup=$(mktemp -d /root/shamsiyev-portfolio.XXXXXXXX)
next=$(mktemp -d /var/www/.shamsiyev.XXXXXXXX)
cp -R "$1"/. "$next"/
chown -R nginx:nginx "$next"
chmod -R u=rwX,go=rX "$next"
rollback() {
    if [[ -d $backup/site ]]; then
        if [[ -d $live ]]; then mv "$live" "$backup/failed"; fi
        mv "$backup/site" "$live"
        restorecon -R "$live"
    fi
}
trap rollback EXIT
mv "$live" "$backup/site"
mv "$next" "$live"
restorecon -R "$live"
for path in assets/docs/resume/shamsiddin-shamsiyev-{en,ru,uz}.{pdf,docx} assets/css/resume.css index.html cv.html resume.html projects/wstore.html projects/profur.html projects/radioglobe.html projects/albomlar.html projects/subtitr-desktop.html projects/document-convertor-bot.html projects/kino-bot.html projects/study-timer.html projects/whost.html projects/subtitr-bot.html projects/student-services-bot.html projects/tatu-lms-bots.html projects/quiz-bot.html projects/session-prep-bot.html assets/css/main.min.css assets/css/case-study.css assets/css/colors.css assets/js/i18n.min.js assets/js/script.min.js assets/js/showcase.min.js assets/js/commands.min.js assets/js/case-study.min.js favicon.svg favicon.ico favicon-48x48.png favicon-96x96.png favicon-192x192.png favicon-512x512.png apple-touch-icon.png site.webmanifest assets/images/social-preview-v1.png robots.txt llms.txt sitemap.xml; do
    curl -fsS --max-time 10 --resolve shamsiyev.uz:443:127.0.0.1 "https://shamsiyev.uz/$path" | cmp - "$live/$path"
done
trap - EXIT
echo "Zaxira nusxasi — $backup/site"
REMOTE
echo "Tayyor — https://shamsiyev.uz/"
