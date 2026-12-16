# GoDaddy (cPanel) par deployment

Website do hisson mein chalti hai:

| Hissa | Kahan | Kya chahiye |
| --- | --- | --- |
| Website + `/admin` (Next.js) | `domain.com`, cPanel **Setup Node.js App** | Node.js 22 |
| API (Laravel, `backend/`) | `api.domain.com` | PHP 8.3, MySQL |

`main` par push karte hi GitHub Actions dono ko FTP se upload karta hai:

- `.github/workflows/deploy-frontend.yml`: website build karta hai, upload karta hai aur app restart karta hai (`tmp/restart.txt`).
- `.github/workflows/deploy-backend.yml`: `composer install --no-dev` ke baad Laravel upload karta hai. Server ki `.env`, uploads, logs aur volunteer documents ko nahi chhedta.

Har deploy tabhi chalta hai jab `FTP_SERVER` aur us ka apna folder secret (`BACKEND_FTP_DIR` ya `FRONTEND_FTP_DIR`) mojood ho; warna skip ho jata hai. Dono workflows **Actions → workflow → Run workflow** se haath se bhi chalaye ja sakte hain.

Upload `lftp` se hota hai: ek saath 8 files jati hain, connection kat jaye to khud dobara jurta hai, aur server par jo files pehle se mojood hon wo dobara nahi bhejta. Pehli upload lambi hoti hai; beech mein fail ho jaye to workflow dobara chala dein, wo wahin se aage barhega.

Neeche `domain.com` ki jagah apna domain aur `USERNAME` ki jagah apna cPanel username likhein (cPanel ke right side par "Current User" mein likha hota hai).

## Step 1: cPanel kholein

GoDaddy account → **My Products** → **Web Hosting** → **Manage** → **cPanel Admin**.

## Step 2: PHP 8.3

1. cPanel → **MultiPHP Manager**: `domain.com` aur baad mein `api.domain.com` ke liye **PHP 8.3** chunein → Apply.
2. Agar **Select PHP Version** ka option ho, to wahan Extensions mein `pdo_mysql`, `mbstring`, `openssl`, `fileinfo`, `curl`, `xml`, `zip`, `intl`, `bcmath` on hon.

## Step 3: MySQL database

cPanel → **MySQL Database Wizard**:

1. Database ka naam, jaise `pen` (cPanel aage username laga deta hai: `USERNAME_pen`).
2. User aur mazboot password (Password Generator se). Password kahin mehfooz likh lein.
3. **ALL PRIVILEGES** de kar **Next Step**.

Poore naam (database aur user) note kar lein; ye Step 8 mein lagenge.

## Step 4: API ka subdomain

cPanel → **Domains** → **Create A New Domain**:

- Domain: `api.domain.com`
- "Share document root" ka tick **hata dein**
- Document Root: `api/public`

Phir cPanel → **SSL/TLS Status** → `api.domain.com` select kar ke **Run AutoSSL**, taa ke `https` chale.

## Step 5: FTP account

cPanel → **FTP Accounts** → **Add FTP Account**:

- Log in: jaise `deploy` (poora naam `deploy@domain.com` banega)
- Password: mazboot password (likh lein)
- Directory: field mein sirf `/` likhein, taa ke account ki access poore home folder par ho, sirf `public_html` par nahi
- **Create FTP Account**

Usi page par neeche **Special FTP Accounts** ya apne account ke saath **Configure FTP Client** mein **FTP Server** ka naam likha hota hai (aksar `ftp.domain.com`). Ye bhi note kar lein.

Agar Directory mein `/` na chale, to cPanel ka apna username aur password bhi FTP par chalta hai.

## Step 6: GitHub secrets

GitHub par repo kholein → **Settings** (upar wali tab) → left menu **Secrets and variables** → **Actions** → **Secrets** tab → **New repository secret**. Har secret ke liye Name aur Secret likh kar **Add secret**:

| Name | Value |
| --- | --- |
| `FTP_SERVER` | Step 5 ka FTP server, jaise `ftp.domain.com` |
| `FTP_USERNAME` | Step 5 ka poora login, jaise `deploy@domain.com` |
| `FTP_PASSWORD` | Step 5 ka password |
| `BACKEND_FTP_DIR` | `api/` |
| `FRONTEND_FTP_DIR` | `pen-website/` |
| `PEN_API_URL` | `https://api.domain.com` |

- Folder wale secrets ke aakhir mein `/` zaroori hai.
- Secret save hone ke baad dobara nazar nahi aata, sirf badla ja sakta hai. Ye theek hai.
- **Certificate ka naam:** agar deploy "certificate common name doesn't match" ka error de, to server FTP par apne hosting provider ka certificate dikhata hai. Browser mein `https://SERVER-IP:2083` khol kar certificate ka **Common Name** dekhein (jaise `*.hostingcare.net`). Phir **Variables** tab → **New repository variable**: Name `FTP_CERT_DOMAIN`, Value `hostingcare.net` (bina `*.`). Workflow `FTP_SERVER` ke IP se usi naam ke saath connect karega aur certificate poora check karega.
- **Variables** tab mein iske ilawa sirf SSH wali setting aati hai (neeche dekhein).

## Step 7: API upload

GitHub → **Actions** → left mein **Deploy API (backend)** → **Run workflow** → **Run workflow**. Green tick ka intezar karein.

Fail ho jaye to workflow kholein aur "Upload by FTP" ka error dekhein. Agar TLS ya connection ka error ho, to `.github/workflows/deploy-backend.yml` aur `deploy-frontend.yml` mein `protocol: ftps` ko `protocol: ftp` kar ke push karein.

## Step 8: API ki `.env`

1. cPanel → **File Manager** → upar right **Settings** → **Show Hidden Files (dotfiles)** → Save.
2. `api` folder kholein. `.env.example` par right click → **Copy** → naam `.env`.
3. `.env` par right click → **Edit**, aur ye lines badlein:

   ```
   APP_ENV=production
   APP_DEBUG=false
   APP_URL=https://api.domain.com
   LOG_LEVEL=error
   DB_HOST=localhost
   DB_DATABASE=USERNAME_pen
   DB_USERNAME=USERNAME_pen
   DB_PASSWORD=Step 3 ka password
   FORMS_PROXY_KEY=koi lamba random text (40+ harf)
   ```

   `APP_KEY` khali rehne dein; agla step use bhar dega. `FORMS_PROXY_KEY` ki value kahin likh lein, ye Step 11 mein lagegi.

## Step 9: Database tables aur content (Cron Job se, SSH ke baghair)

cPanel → **Cron Jobs** → Common Settings: **Once Per Minute** → Command mein ye ek line (`USERNAME` badal kar):

```
cd /home/USERNAME/api && ( grep -q '^APP_KEY=base64' .env || /usr/local/bin/ea-php83 artisan key:generate --force; /usr/local/bin/ea-php83 artisan migrate --seed --force; [ -e public/storage ] || /usr/local/bin/ea-php83 artisan storage:link ) >> storage/logs/setup.log 2>&1
```

**Add New Cron Job** → 2 minute intezar → is cron ko **Delete** kar dein. Phir File Manager mein `api/storage/logs/setup.log` kholein: migrations "DONE" aur seeding ka nateeja dikhna chahiye.

Ye command dobara chal jaye to nuqsaan nahi: key sirf ek dafa banti hai aur seeder sirf khaali tables bharta hai.

Agar `ea-php83` na mile, to cPanel → MultiPHP Manager mein PHP ka path dekhein, ya `/usr/local/bin/php` try karein.

## Step 10: Pehla admin user

Cron Jobs mein ek dafa ye command lagayein (email, naam aur password apna):

```
cd /home/USERNAME/api && ADMIN_PASSWORD='kam-az-kam-12-harf-ka-password' /usr/local/bin/ea-php83 artisan admin:create you@example.org --name="PEN Admin" >> storage/logs/setup.log 2>&1
```

- Password mein `%` aur `'` na rakhein (cron inhein theek se nahi parhta).
- 1–2 minute baad cron **foran delete** karein, kyun ke password cron mein likha hai.
- `setup.log` mein "Admin user ... created" dikhna chahiye.
- Login ke baad admin panel mein apna password badal lein.

Check: browser mein `https://api.domain.com/api/content` kholein. JSON (lamba text) aana chahiye.

## Step 11: Website ki Node.js app

cPanel → **Setup Node.js App** → **Create Application**:

| Field | Value |
| --- | --- |
| Node.js version | 22 (na ho to sab se nayi 20+ wali) |
| Application mode | Production |
| Application root | `pen-website` |
| Application URL | `domain.com` |
| Application startup file | `server.js` |

Isi page par **Environment variables** → **Add Variable**:

- `PEN_API_URL` = `https://api.domain.com`
- `PEN_FORMS_KEY` = wahi value jo Step 8 mein `FORMS_PROXY_KEY` thi

**Create** dabayein. **"Run NPM Install" na dabayein**; build apna `node_modules` saath laati hai.

Agar `domain.com` par pehle se koi purani Node app chal rahi hai, to pehle uski files ka backup lein, phir us app ko **Stop** aur **Delete** karein (ya uska URL badal dein), taa ke `domain.com` nayi app ko mil sake.

## Step 12: Website upload

GitHub → **Actions** → **Deploy website (frontend)** → **Run workflow**. Green tick ke baad cPanel → Setup Node.js App → app ke saath **Restart**.

`https://domain.com` aur `https://domain.com/admin` kholein, aur Step 10 wale email/password se login karein.

Agar SSL error aaye to SSL/TLS Status se `domain.com` ke liye bhi AutoSSL chalayein.

## Is ke baad

Har `main` push par badla hua hissa khud upload ho jayega. Jab kisi update mein `backend/database/migrations` mein nayi file aaye, to Step 9 wala cron ek dafa dobara lagayein aur delete karein.

### SSH mil jaye to (optional)

SSH on hone par migrations har deploy par khud chalengi:

- Secrets: `SSH_HOST`, `SSH_USERNAME`, `SSH_KEY` (private key), `BACKEND_SSH_DIR` (jaise `/home/USERNAME/api`)
- **Variables** tab → **New repository variable**: Name `DEPLOY_SSH`, Value `true`

## Backups

`api/storage/app/private/submissions` mein volunteer documents hote hain aur `api/storage/app/public` mein admin uploads. Ye aur MySQL database cPanel ke **Backup** mein shamil rakhein.
