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

## 4. nginx: send old /v2 links to the main site (on the server)

The /v2 preview is now the main site, so the server redirects every `/v2/...` link to the same page without `/v2`. For example, `/v2/about` goes to `/about`.

```bash
nano /etc/nginx/sites-enabled/hockeyendshunger.com
```

In the `server { }` block with `root /var/www/hockeyendshunger.com;`, replace the whole `location /v2/ { ... }` block with the lines below. That block is four lines, from `location /v2/ {` down to its closing `}`; it holds `try_files $uri $uri/ /v2/index.html;` and an `add_header` line.

```nginx
    # the old /v2 preview is now the main site: send its links to the same page without /v2
    location = /v2 { return 301 /; }
    location /v2/ { rewrite ^/v2/(.*)$ /$1 permanent; }
```

Leave `location /assets/` and `location /` as they are. Then:

```bash
nginx -t && systemctl reload nginx
```

## 5. Remove the old preview files and fix permissions (on the server)

```bash
rm -rf /var/www/hockeyendshunger.com/v2
chown -R root:root /var/www/hockeyendshunger.com
chmod -R u=rwX,go=rX /var/www/hockeyendshunger.com
```

## 6. Check

```bash
for p in / /about /previous-events /upcoming-events /sponsors /hockey-ends-hunger-2026.ics; do
  curl -s -o /dev/null -w "%{http_code} %{content_type}  $p\n" "https://www.hockeyendshunger.com$p"
done
curl -s -o /dev/null -w "%{http_code} -> %{redirect_url}\n" https://www.hockeyendshunger.com/v2/about
```

The first six lines should be `200`. The last should be `301 -> https://www.hockeyendshunger.com/about`.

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
