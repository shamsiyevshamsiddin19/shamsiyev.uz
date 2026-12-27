#!/usr/bin/env bash
# Mahalliy yig‘ilgan saytni alohida katalogda tekshirib, keyin asosiy domenga chiqaramiz.
set -euo pipefail
cd "$(dirname "$0")/.."
host=shamsiyev-uz
npm run build
test -s dist/index.html
test -s dist/room.webp
test -s dist/assets/workroom-*.glb
stage=$(ssh "$host" 'mktemp -d /tmp/shamsiyev.XXXXXXXX')
[[ "$stage" =~ ^/tmp/shamsiyev\.[[:alnum:]]{8}$ ]]
rsync -az dist/ "$host:$stage/site/"
rsync -az server/nginx-shamsiyev.uz.conf "$host:$stage/site.conf"
ssh "$host" "sudo -n bash -s -- '$stage'" <<'REMOTE'
set -euo pipefail
stage=$1
root=/var/www/shamsiyev.uz
config=/etc/nginx/conf.d/shamsiyev.uz.conf
backup=$(mktemp -d /root/shamsiyev-release.XXXXXXXX)
cp -a "$config" "$backup/nginx.conf"
# Joriy nusxani qayta tiklash imkonini saqlaymiz.
restore() {
    cp -a "$backup/nginx.conf" "$config"
    if [ -d "$backup/site" ]; then
        if [ -d "$root" ]; then mv "$root" "$backup/failed"; fi
        mv "$backup/site" "$root"
    elif [ "$had_site" = no ] && [ -d "$root" ]; then
        mv "$root" "$backup/failed"
    fi
    nginx -t && systemctl reload nginx
}
test -s "$stage/site/index.html"
test -s "$stage/site/room.webp"
test ! -L "$root"
had_site=no
if [ -d "$root" ]; then had_site=yes; fi
trap restore ERR
install -m 0644 "$stage/site.conf" "$config"
if [ -d "$root" ]; then mv "$root" "$backup/site"; fi
mv "$stage/site" "$root"
chown -R root:root "$root"
chmod -R u=rwX,go=rX "$root"
restorecon -R "$root" "$config"
nginx -t
systemctl reload nginx
# Nginx yangi ishchi jarayonlarini ishga tushirguncha qayta tekshiramiz.
curl --resolve shamsiyev.uz:443:127.0.0.1 -fsS --retry 4 --retry-all-errors --retry-delay 1 --max-time 5 https://shamsiyev.uz/ -o "$backup/verified.html"
cmp "$root/index.html" "$backup/verified.html"
trap - ERR
rm "$stage/site.conf"
rmdir "$stage"
printf 'https://shamsiyev.uz/ OK\n'
REMOTE
