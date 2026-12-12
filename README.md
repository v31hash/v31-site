# www.venture31.com

The Venture31 marketing site: plain HTML, CSS and a little JavaScript, built from the approved mockups. No WordPress, no build step. WHMCS stays at `/billing` and handles buying, logins, tickets and the knowledge base.

## Pages

| Address | File |
|---|---|
| `/` | `index.html` |
| `/cloud-hosting/` | `cloud-hosting/index.html` |
| `/migration/` | `migration/index.html` |
| `/domains/` | `domains/index.html` |
| `/about/` | `about/index.html` |
| `/support/` | `support/index.html` |
| `/joseph/` | `joseph/index.html` (digital business card, not in the menu or sitemap) |
| not found | `404.html` |

Shared styles are in `assets/css/site.css`, shared script in `assets/js/site.js`. The header and footer are repeated in each page, so a menu change means editing all six pages (find and replace works).

## Before going live

1. **WHMCS product and department IDs.** Open `assets/js/site.js` and set the numbers at the top:
   ```js
   plans: { start: 12, grow: 13, scale: 14 },
   departments: { tech: 1, billing: 2, sales: 3 }
   ```
   Find a product's ID in WHMCS > System Settings > Products/Services > edit the product (`id=` in the address bar). Same for Support Departments.
   The pages also contain these as fallback links (`pid=1`, `deptid=1`…). If your IDs differ, find and replace them too, so links still work for the rare visitor without JavaScript.
2. **Domain prices** on `/domains/` come live from WHMCS data feeds (`/billing/feeds/domainprice.php`). Make sure each listed ending (.com, .ca, .net, .org, .co, .io) has pricing in WHMCS > System Settings > Domain Pricing, or remove its row.
3. **Knowledge base search** on `/support/` sends visitors to `/billing/index.php?rp=/knowledgebase/search`. Test it once WHMCS is live with articles.
4. **Founder photo** on `/about/` (removed for now): save it as `assets/img/joseph.jpg` and add it where the comment `Founder photo goes here later` sits in `about/index.html`.
5. **Old WordPress addresses:** add `Redirect 301` lines to `.htaccess` for each old page.

## Deploying with cPanel Git

`.cpanel.yml` copies the site into `public_html`. It only copies files in and never deletes, so `/billing` and any other folders are safe. If you add a new top-level page folder, add it to the `cp -Rf` line in `.cpanel.yml`.

Switch-over from WordPress:
1. Take a full cPanel backup.
2. Move the WordPress files (`wp-admin`, `wp-content`, `wp-includes`, `index.php`, `wp-*.php`, `xmlrpc.php`, `license.txt`, `readme.html`) into `public_html/_old-wp/`. Save a copy of the old `.htaccess` there too. Do not touch `billing/` or subdomain folders.
3. Deploy this repo (cPanel > Git Version Control > Manage > Pull or Deploy > Deploy HEAD Commit).
4. Test: home page, a plan's "Get" button reaches the WHMCS cart, domain search, client login, opening a ticket.
5. Delete `_old-wp/` and the WordPress database after a few weeks.

## Not included yet

- VPS Hosting page: waiting on prices. The mockup is ready to convert.
- Live chat assistant: the Support page offers tickets, email and guides for now.
