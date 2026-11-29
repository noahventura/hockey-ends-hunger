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
  v2/index.html    sends old /v2/... preview links to the same page without /v2
  assets/          JS, CSS and images (fingerprinted names)
  og.jpg  favicon.png  apple-touch-icon.png  hockey-ends-hunger-2026.ics  vite.svg
```

## 2. Back up (on the server)

```bash
cp -a /var/www/hockeyendshunger.com /root/heh-backup-$(date +%F)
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

## 5. nginx: nothing to change

The config set up on 2026-11-25 already does the right thing:

- `location /` answers every route with `index.html`, so a refresh on `/about` works.
- `location /v2/` answers every old preview link with `v2/index.html`, which redirects it to the same page without `/v2`. For example, `/v2/about` goes to `/about`.
- `location /assets/` caches build files for a year.

Optional, later: once nobody uses the old `/v2` links, you can replace the `location /v2/ { ... }` block with a server-side redirect and delete `hockeyendshunger.com/v2/`:

```nginx
    location /v2/ {
        rewrite ^/v2/(.*)$ /$1 permanent;
    }
```

Then run `nginx -t && systemctl reload nginx`.

## 6. Check

```bash
for p in / /about /previous-events /upcoming-events /sponsors /v2/ /hockey-ends-hunger-2026.ics; do
  curl -s -o /dev/null -w "%{http_code} %{content_type}  $p\n" "https://www.hockeyendshunger.com$p"
done
```

Every line should be `200`. Then open `https://www.hockeyendshunger.com/v2/about` on a phone. It should land on `/about`.

## Going back

**Fastest: restore the server backup from step 2.**

```bash
rsync -a --delete /root/heh-backup-<date>/ /var/www/hockeyendshunger.com/
```

**From the repo: the original site lives on the `v1-original` branch.** Its built files are committed in `hockeyendshunger.com/`, so you don't need to build it:

```bash
git switch v1-original
rsync -rtvz hockeyendshunger.com/ root@<linode-ip>:/var/www/hockeyendshunger.com/
git switch main
```
