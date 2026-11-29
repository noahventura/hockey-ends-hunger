# Deploying hockeyendshunger.com

The live site is `/var/www/hockeyendshunger.com` on the Linode (log in as root). The original site, from before the 2026 redesign, is kept on the `v1-original` branch (see "Going back" below).

## 1. Build (on the Mac, in this project)

```bash
npm install
npm run build
```

This deletes and rewrites `hockeyendshunger.com/`, the whole deploy:

```
hockeyendshunger.com/
  index.html       the site: /, /about, /previous-events, /upcoming-events, /sponsors
  assets/          JS, CSS and images (fingerprinted names)
  og.jpg  favicon.png  apple-touch-icon.png  hockey-ends-hunger-2026.ics  vite.svg
```

## 2. Back up (on the server)

```bash
cp -a /var/www/hockeyendshunger.com /root/heh-backup-$(date +%F)
cp /etc/nginx/sites-enabled/hockeyendshunger.com /root/heh-nginx-backup-$(date +%F).conf
```

## 3. Upload (on the Mac)

```bash
rsync -rtvz hockeyendshunger.com/ root@<linode-ip>:/var/www/hockeyendshunger.com/
```

No `--delete`: older files in `assets/` stay, so a visitor with an old page cached doesn't get a blank screen. They are harmless. In a few weeks you can clear them out by adding `--delete` to the same command once.

## 4. Fix permissions (on the server)

```bash
chown -R root:root /var/www/hockeyendshunger.com
chmod -R u=rwX,go=rX /var/www/hockeyendshunger.com
```

nginx needs no change for a normal deploy. Its content block (`server_name www.hockeyendshunger.com`) has two locations: `location /assets/` caches build files for a year, and `location /` answers every route with `index.html`, so a refresh on `/about` works. The old `/v2` preview block was removed on 2026-11-29; an old `/v2/...` link now just shows the home page.

## 5. Check

```bash
for p in / /about /previous-events /upcoming-events /sponsors; do
  curl -s -o /dev/null -w "%{http_code}  $p\n" "https://www.hockeyendshunger.com$p"
done
```

Every line should be `200`.

## Going back

**Fastest: restore the backups from step 2.**

```bash
rsync -a --delete /root/heh-backup-<date>/ /var/www/hockeyendshunger.com/
cp /root/heh-nginx-backup-<date>.conf /etc/nginx/sites-enabled/hockeyendshunger.com && nginx -t && systemctl reload nginx
```

**From the repo: the original site lives on the `v1-original` branch.** Its built files are committed in `hockeyendshunger.com/`, so you don't need to build it:

```bash
git switch v1-original
rsync -rtvz hockeyendshunger.com/ root@<linode-ip>:/var/www/hockeyendshunger.com/
git switch main
```
