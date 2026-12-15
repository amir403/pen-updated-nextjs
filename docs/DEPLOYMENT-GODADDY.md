# GoDaddy (cPanel) par deployment

Website do hisson mein chalti hai:

| Hissa | Kahan | Kya chahiye |
| --- | --- | --- |
| Website + `/admin` (Next.js) | `domain.com`, cPanel **Setup Node.js App** | Node.js 22 |
| API (Laravel, `backend/`) | `api.domain.com` | PHP 8.3, MySQL |

`main` branch par push karte hi GitHub Actions dono ko FTP se upload kar deta hai:

- `.github/workflows/deploy-frontend.yml`: website badle to `npm ci` aur `npm run build:vercel` chalata hai, standalone build (`server.js` + `node_modules` + `public` + `.next/static`) upload karta hai, aur `tmp/restart.txt` badal kar app restart karta hai.
- `.github/workflows/deploy-backend.yml`: `backend/` badle to `composer install --no-dev` chalata hai aur Laravel upload karta hai. Server ki `.env`, uploads, logs aur volunteer documents ko nahi chhedta.

Dono workflows GitHub par **Actions → workflow → Run workflow** se haath se bhi chalaye ja sakte hain.

Sirf badli hui files upload hoti hain (state file `.ftp-deploy-*-state.json` server par rehti hai, use delete na karein). Pehli upload mein `node_modules` aur `vendor` ki wajah se kaafi waqt lagta hai.

## 1. Ek dafa ka setup: API (`api.domain.com`)

1. **cPanel → Domains:** subdomain `api.domain.com` banayein. Folder misal ke taur par `api`, aur document root `api/public` rakhein.
2. **cPanel → MultiPHP Manager:** `api.domain.com` ke liye PHP 8.3 chunein.
3. **cPanel → MySQL Databases:** database, user aur password banayein, user ko database par **All Privileges** dein.
4. GitHub secrets set karein (neeche section 3) aur **Deploy API (backend)** workflow chalayein.
5. **cPanel → File Manager:** `api/.env` banayein (`backend/.env.example` ko copy kar ke) aur ye badlein:
   ```
   APP_ENV=production
   APP_DEBUG=false
   APP_URL=https://api.domain.com
   DB_HOST=localhost
   DB_DATABASE=...
   DB_USERNAME=...
   DB_PASSWORD=...
   FORMS_PROXY_KEY=<lamba random text>
   LOG_LEVEL=error
   ```
6. **Pehli dafa ki commands.** SSH ho to `api` folder mein chalayein. SSH na ho to **cPanel → Cron Jobs** mein har command ek dafa "Once Per Minute" par lagayein, ek minute baad cron hata dein, aur `api/storage/logs` mein nateeja dekhein:
   ```
   cd ~/api && php artisan key:generate --force
   cd ~/api && php artisan migrate --seed --force
   cd ~/api && php artisan storage:link
   ```
   Cron par PHP ka path alag ho sakta hai, jaise `/usr/local/bin/php` ya `/opt/cpanel/ea-php83/root/usr/bin/php`. cPanel ka MultiPHP Manager ya Cron Jobs page sahi path batata hai.
7. **Pehla admin:** `admin:create` password poochta hai, is liye ye SSH se chalayein:
   ```
   php artisan admin:create you@example.org --name="Admin"
   ```
   SSH na ho to developer se kahein ke isey local machine par production database ke saath chala de, ya SSH on karwayein.
8. Browser mein `https://api.domain.com/api/content` kholein. JSON aana chahiye.

## 2. Ek dafa ka setup: website (`domain.com`)

1. **cPanel → Setup Node.js App → Create Application:**
   - Node.js version: 22
   - Application mode: Production
   - Application root: misal ke taur par `pen-website`
   - Application URL: `domain.com`
   - Application startup file: `server.js`
2. Isi page par **Environment variables** add karein:
   - `PEN_API_URL` = `https://api.domain.com`
   - `PEN_FORMS_KEY` = wahi value jo API ki `.env` mein `FORMS_PROXY_KEY` hai
   - `NODE_ENV` = `production`
3. **"Run NPM Install" na dabayein.** Build apna `node_modules` khud saath laati hai.
4. **Deploy website (frontend)** workflow chalayein, phir cPanel mein app **Restart** karein.

## 3. GitHub secrets

GitHub repo → **Settings → Secrets and variables → Actions → New repository secret**:

| Secret | Value |
| --- | --- |
| `FTP_SERVER` | cPanel ka FTP host, jaise `ftp.domain.com` |
| `FTP_USERNAME`, `FTP_PASSWORD` | cPanel → FTP Accounts ka account (home folder ki access wala) |
| `FRONTEND_FTP_DIR` | Node app ka folder FTP ki nazar se, `/` par khatam: jaise `pen-website/` |
| `BACKEND_FTP_DIR` | API ka folder, `/` par khatam: jaise `api/` |
| `PEN_API_URL` | `https://api.domain.com` (build ke waqt; optional) |

GoDaddy FTP par FTPS (TLS) chalta hai. Agar connection fail ho to workflow mein `protocol: ftps` ko `ftp` kar dein.

### SSH mil jaye to (optional)

SSH on hone par API ki migrations bhi har deploy par khud chalengi:

- Secrets: `SSH_HOST`, `SSH_USERNAME`, `SSH_KEY` (private key), `BACKEND_SSH_DIR` (jaise `/home/<user>/api`)
- **Variables** tab mein: `DEPLOY_SSH` = `true`

SSH ke baghair, jab kisi update mein nayi table ya column aaye (`backend/database/migrations` mein nayi file), to section 1 ke step 6 ki tarah Cron Jobs se ek dafa ye chalayein:

```
cd ~/api && php artisan migrate --force && php artisan db:seed --force
```

`db:seed` sirf khaali tables bharta hai, admin ki edits overwrite nahi hoti.

## Backups

`api/storage/app/private/submissions` mein volunteer documents hote hain aur `api/storage/app/public` mein admin uploads. Ye aur MySQL database cPanel ke backup mein shamil rakhein.
