# Admin panel setup guide (Divine Construction & Services)

Ei guide follow korle apni `apnar-website/admin`-e login kore phone ba computer theke website-er lekha, chhobi, project, sorkari kaj, dam, review, team ar blog nije bodlate parben. Code lagbe na.

**Ek bar setup korte 20–30 minute lage. Sob kichu free.**

---

## Admin panel theke ja ja bodlano jabe

| Admin-e menu | Website-e kothay bodlay |
|---|---|
| 📞 Contact details | Phone, WhatsApp, email, thikana, Facebook/Instagram link (sob page-e) |
| 🖼️ Home page slider photos | Home page-er boro chhobi gulo |
| 🏛️ Government projects | Govt. projects page-er sonkhya, card ar table, ar Home page |
| 🏠 Projects gallery | Projects page ar Home page-er gallery |
| 💰 Packages and rates | Services page-er Basic/Classic/Premium dam |
| ⭐ Client reviews | Home ar About page-er review |
| 👷 Team | About page-er team |
| 📝 Blog articles | Blog page ar Home page-er blog |

Service page-er bistarito lekha (JCB, piling ityadi) ekhono HTML file-e ache. Egulo bodlate chaile amake bolben.

---

## Step 1 – GitHub account khulun

1. **github.com**-e jan, **Sign up** chepe free account khulun (Gmail diye).
2. Username mone rakhun, jemon `divineconstruction`.

## Step 2 – Website-er file GitHub-e rakhun

1. GitHub-e login kore upore dan dike **+** → **New repository** chapun.
2. Repository name: **`divine-website`**. **Private** select korun. **Create repository** chapun.
3. Notun page-e **"uploading an existing file"** link-e click korun.
4. Computer-e **Documents › Divine Construction Website** folder khulun. Bhetorer **sob file ar folder** (`index.html`, onno `.html` page, `assets`, `content`, `admin`) select kore browser-e tene chhere din.
5. Niche **Commit changes** chapun.

## Step 3 – Admin-e apnar GitHub naam bosan

✅ **Already done:** `admin/config.yml`-e `divineconstructionservice-hash/divine-website` bosano ache. Repository-r naam hubohu **divine-website** rakhle ei step skip korun. Onno naam dile nicher moto bodlan.

1. GitHub-e `divine-website` repository-te **admin** folder → **config.yml** khulun.
2. Pencil ✏️ (Edit) chapun.
3. `repo: YOUR-GITHUB-USERNAME/divine-website` line-e **YOUR-GITHUB-USERNAME** muchhe **apnar GitHub username** likhun.
   Jemon: `repo: divineconstruction/divine-website`
4. **Commit changes** chapun.

*(Chaile username amake bolben, ami file-ta thik kore debo.)*

## Step 4 – Netlify-te website chalu korun

1. **app.netlify.com**-e jan, **Sign up with GitHub** chapun.
2. **Add new site → Import an existing project → GitHub** chapun. Permission chaile **Authorize** korun.
3. **divine-website** repository select korun.
4. **Build command** khali rakhun. **Publish directory**-te **`.`** (shudhu ekta dot) din.
5. **Deploy** chapun. 1 minute-e website chalu hobe, jemon `https://random-name.netlify.app`.
6. **Site configuration → Change site name**-e naam din, jemon `divineconstruction` → `https://divineconstruction.netlify.app`.

## Step 5 – Admin login chalu korun (GitHub OAuth)

1. **github.com/settings/developers** khulun → **OAuth Apps** → **New OAuth App**.
2. Bhorun:
   - **Application name:** `Divine Admin`
   - **Homepage URL:** apnar Netlify link, jemon `https://divineconstruction.netlify.app`
   - **Authorization callback URL:** `https://api.netlify.com/auth/done`
3. **Register application** chapun.
4. **Client ID** copy korun. **Generate a new client secret** chepe **secret**-o copy korun. Secret kauke diben na, chat-eo pathaben na.
5. Netlify-te apnar site → **Site configuration → Access & security → OAuth** → **Install provider** → **GitHub** select kore Client ID ar Secret paste korun → **Install**.

## Step 6 – Admin panel byabohar korun 🎉

1. **`https://divineconstruction.netlify.app/admin`** khulun.
2. **Login with GitHub** chapun.
3. Bam dike menu theke ja bodlate chan khulun, jemon **🏛️ Government projects**.
4. Lekha bodlan, **Add work** chepe notun kaj jog korun, chhobi upload korun.
5. Upore **Publish → Publish now** chapun.
6. **1–2 minute por** website-e notun tottho chole ashbe.

Phone theke-o same link-e login kore edit kora jay.

---

## Pore domain kinle

Netlify-te **Domain management → Add a domain**-e `divineconstructionservice.in` (ba je domain kinben) likhun. Tarpor GitHub OAuth App-er **Homepage URL** notun domain-e bodle din. Admin tokhon `https://divineconstructionservice.in/admin`-e chalbe.

## Kono shomosya hole

- **Login-er por "Not Found" ba error:** Step 3-e username ar repository naam thik ache kina dekhun.
- **Login window khule bondho hoye jay:** Step 5-er callback URL hubohu `https://api.netlify.com/auth/done` kina dekhun.
- **Publish korar por-o bodlay ni:** 2 minute opekkha kore page reload korun (Ctrl + F5).
