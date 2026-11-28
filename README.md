# Building Centre Srinagar

```
bcs-web/
├── client/   React 18 + Vite + Tailwind CSS + Framer Motion (website + admin panel UI)
│   ├── src/        pages, admin, components, store (talks to the API)
│   └── public/     logo, favicon, catalogue photos
└── server/   Node.js + Express API (login, content, uploads, enquiries)
    ├── src/        index.js (routes), schema.js (validation), seed.js (first-run content)
    ├── data/       db.json database        ← back this up (created on first start)
    └── uploads/    uploaded photos & PDFs  ← back this up
```

## Default admin login (change it after first sign-in)
| Email | Password |
|---|---|
| `admin@bcs.local` | `Bcs@2026` |

Change it in **Admin → Settings → Admin login**. For production, set `ADMIN_EMAIL` and `ADMIN_PASSWORD` in `server/.env` *before* the first start.

## Run in development
From the `bcs-web` folder:
```bash
npm install      # installs root, server and client
npm run dev      # API on http://localhost:5000 + website on the URL Vite prints (usually :5173)
```
Or run each part in its own terminal:
```bash
cd server && npm install && npm run dev
cd client && npm install && npm run dev
```
The client's dev server forwards `/api` and `/uploads` to `http://localhost:5000`. Set `API_URL` to change that address.

Admin panel: `/admin`

## Production
```bash
cp server/.env.example server/.env   # set ADMIN_PASSWORD, JWT_SECRET, NODE_ENV=production
npm install
npm run build                        # builds client/dist
npm start                            # server serves the API + client/dist on PORT (default 5000)
```
- Run it under a process manager such as `pm2 start src/index.js --name bcs --cwd server`.
- Put Nginx or Apache in front with HTTPS and set `TRUST_PROXY=1`.
- To host the client separately (for example on a CDN), deploy `client/dist` and proxy `/api` and `/uploads` to the server on the same domain. Login cookies are same-site.
- Keep `server/data` and `server/uploads` on persistent disk, or point `DATA_DIR` and `UPLOAD_DIR` at one.

## API overview
| Method | Path | Auth | Purpose |
|---|---|---|---|
| POST | `/api/auth/login` | – | Sign in with `{ email, password }` (10 failed attempts per 15 min) |
| POST | `/api/auth/logout` | – | Sign out |
| GET | `/api/auth/me` | ✔ | Current admin |
| PUT | `/api/auth/credentials` | ✔ | Change email or password (signs out other sessions) |
| GET | `/api/content` | – | All public content |
| POST | `/api/enquiries` | – | Public enquiry form (rate-limited, honeypot) |
| GET / PUT / DELETE | `/api/enquiries[/:id]` | ✔ | Manage enquiries |
| POST / PUT / DELETE | `/api/c/:collection[/:id]` | ✔ | Create, update or delete products, gallery, events, announcements, notices, leadership, savings |
| POST | `/api/c/:collection/:id/move` | ✔ | Reorder |
| POST | `/api/c/:collection/reset` | ✔ | Restore catalogue defaults |
| PUT | `/api/settings` | ✔ | Site settings |
| POST | `/api/upload` | ✔ | Upload an image, PDF or Word file (max 10 MB) |
| GET / POST | `/api/backup`, `/api/restore` | ✔ | JSON backup and restore |

## Security
- Passwords hashed with bcrypt (cost 12). Sessions are signed JWTs in httpOnly, SameSite cookies that expire after 8 hours.
- Every write needs an `X-BCS` header, which blocks cross-site requests (CSRF).
- Every collection has a field whitelist and validation, and unsafe URLs are rejected.
- Uploads are limited to image, PDF and Word types, get random names, and are served with `nosniff`. Unused files are cleaned up automatically.
- Helmet security headers with a Content-Security-Policy.

## Changing the database later
All storage is in the "database" section of `server/src/index.js`. To move to MongoDB or PostgreSQL, replace that section; the routes and the client stay the same.
