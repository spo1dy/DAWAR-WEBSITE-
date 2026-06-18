# ApptFlow

A Next.js appointment booking app with a hidden admin panel at `/admin`.

## Routes

| Path | Description |
|------|-------------|
| `/` | Public home page |
| `/book` | Booking form |
| `/admin` | Admin login + dashboard (not linked from public site) |

**Admin credentials:** `admin` / `admin123`

---

## Local Development

```bash
npm install
npm run dev
# Open http://localhost:3000
```

---

## Deploy to Vercel

### Option A — Vercel CLI (fastest)

```bash
npm install -g vercel
vercel
# Follow prompts — it auto-detects Next.js
```

### Option B — GitHub + Vercel Dashboard

1. Push this folder to a GitHub repo
2. Go to [vercel.com](https://vercel.com) → **Add New Project**
3. Import your GitHub repo
4. Leave all settings as default (Vercel auto-detects Next.js)
5. Click **Deploy**

Your app will be live at `https://your-project.vercel.app`  
Admin panel at `https://your-project.vercel.app/admin`

---

## Changing Admin Credentials

Edit `src/lib/data.ts`:

```ts
export const ADMIN_CREDS = { user: "admin", pass: "admin123" };
```

> For production, move credentials to environment variables and use a proper auth solution.
