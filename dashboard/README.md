# Portfolio Admin Dashboard

A Next.js 16 + shadcn/ui admin dashboard for managing the portfolio content
(projects, experience timeline, and company logos). Data is stored in
[Neon](https://neon.tech) Postgres via Drizzle ORM. Single-admin login with an
email + password.

## Tech stack

- **Next.js (App Router)** + TypeScript
- **Tailwind CSS v4** + **shadcn/ui** (LTR, English)
- **Neon** serverless Postgres
- **Drizzle ORM** + drizzle-kit
- Session auth with `jose` (JWT in an httpOnly cookie) + `bcryptjs`

## 1. Create a Neon database

1. Go to [neon.tech](https://neon.tech) and create a free project.
2. Open **Connection Details** and copy the **Pooled connection** string.
3. Paste it into `.env.local` as `DATABASE_URL`.

## 2. Configure environment

Copy `.env.example` to `.env.local` (a starter `.env.local` already exists) and
fill in the values:

```env
DATABASE_URL=postgresql://user:pass@ep-xxx-pooler.region.aws.neon.tech/db?sslmode=require
AUTH_SECRET=<32-byte hex string>
ADMIN_EMAIL=you@example.com
ADMIN_PASSWORD=your-strong-password
ADMIN_NAME=Amro Gamar Aldwlah
```

Generate an `AUTH_SECRET` with:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

## 3. Create tables and seed the admin user

```bash
npm install        # if you haven't already
npm run db:push    # creates the tables in Neon
npm run db:seed    # creates the admin user + sample content
```

`db:seed` uses `ADMIN_EMAIL` / `ADMIN_PASSWORD` from `.env.local`. Re-running it
updates the admin password (useful if you forget it).

## 4. Run it

```bash
npm run dev
```

Open <http://localhost:3000> — you'll be redirected to `/login`. Sign in with the
admin credentials, then manage content at `/dashboard`.

## Available scripts

| Script              | Description                              |
| ------------------- | ---------------------------------------- |
| `npm run dev`       | Start the dev server                     |
| `npm run build`     | Production build                         |
| `npm run db:push`   | Push the Drizzle schema to Neon          |
| `npm run db:generate` | Generate SQL migrations                |
| `npm run db:studio` | Open Drizzle Studio (visual DB browser)  |
| `npm run db:seed`   | Create/update admin user + seed content  |

## Data model

- **users** — the single admin account (email, hashed password).
- **projects** — portfolio projects (title, category, description, image, link, order, published).
- **experiences** — education & experience timeline entries.
- **companies** — logos for the "Companies I worked with" marquee.

## Deploying to Vercel

1. Push this `dashboard/` folder to a Git repo.
2. In Vercel, **New Project** → set the **Root Directory** to `dashboard`.
3. Add the env vars (`DATABASE_URL`, `AUTH_SECRET`, `ADMIN_*`) in **Settings → Environment Variables**.
4. Deploy. Run `npm run db:push` / `npm run db:seed` locally (or from the Vercel CLI) against the same Neon database.

> The dashboard is a separate app from the static portfolio site. To make the
> public site read from this database, expose the data via a small API route and
> fetch it from the site (a follow-up step).
