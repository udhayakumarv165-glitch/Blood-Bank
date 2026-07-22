# Simple News Website (HTML, CSS, JS + PHP + MySQL)

A minimal, fast news website. Frontend is plain HTML/CSS/JS, backend is plain PHP with MySQL. No frameworks, no build step.

## UI
Styled with Bootstrap 5 (via CDN) + a custom stylesheet on top — hero banner, category filter pills, a featured headline card, responsive article grid, and a clean modal reader. Font Awesome (via CDN) provides the icons, and images fall back to auto-generated placeholders (picsum.photos) if you don't provide an `imageUrl`. Requires an internet connection to load the CDN assets; no local install needed.

## Structure
```
news-site/
├── index.html        # public news homepage
├── admin.html         # add/delete articles
├── css/style.css
├── js/script.js        # homepage logic
├── js/admin.js          # admin page logic
├── api/
│   ├── db.php            # database connection
│   ├── get_news.php       # GET all / one article
│   ├── add_news.php        # POST new article
│   └── delete_news.php      # POST delete article
└── database.sql           # DB schema + sample data
```

## Run locally (XAMPP / MAMP / LAMP / WampServer)
1. Install a local PHP+MySQL stack (e.g. XAMPP).
2. Copy the whole `news-site` folder into `htdocs` (XAMPP) or your server's web root.
3. Start Apache and MySQL from the control panel.
4. Open phpMyAdmin → Import → select `database.sql` (creates the `news_db` database + `news` table + sample articles).
5. If your MySQL username/password isn't `root` / empty, edit `api/db.php`.
6. Visit `http://localhost/news-site/index.html` in your browser.
7. Go to `http://localhost/news-site/admin.html` to add or delete news.

That's it — no npm install, no build step, no server restart needed.

## Deploy (any shared PHP hosting: Hostinger, InfinityFree, 000webhost, etc.)
1. Create a MySQL database in your hosting control panel and import `database.sql`.
2. Update `api/db.php` with the host/db name/username/password your host gives you.
3. Upload the whole `news-site` folder via FTP or the file manager.
4. Visit `https://yourdomain.com/news-site/index.html`.

If frontend and backend end up on different domains, open `js/script.js` and `js/admin.js` and change:
```js
const API_URL = "api";
```
to your backend's full URL, e.g. `"https://yourdomain.com/news-site/api"`.

## Notes
- `image_url` accepts any public image link (e.g. from https://picsum.photos for placeholders).
- The admin page has no login/auth — for production, add simple password protection to `admin.html` and the `add_news.php` / `delete_news.php` endpoints before going live.
