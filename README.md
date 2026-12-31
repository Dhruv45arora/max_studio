# Madox Studioz

Production website and admin panel for Madox Studioz, a film production studio in Dehradun.

## Stack

- Next.js 16 (App Router, TypeScript, Server Components, Server Actions)
- Tailwind CSS
- Prisma ORM 8 with hosted Postgres (Prisma Postgres or Neon)
- Vercel Blob for uploaded images
- Zod validation
- Deploy target: Vercel

## Local setup

1. Install Node.js 22.18+ or 24/26.
2. Copy `.env.example` to `.env`.
3. Create a Postgres database and set `DATABASE_URL`.
4. Generate an admin password hash:

```bash
npm install
npm run hash-password -- "choose-a-strong-password"
```

5. Put the hash in `ADMIN_PASSWORD_HASH`, set `ADMIN_EMAIL`, and set `AUTH_SECRET` to a long random string. Next.js expands `$` in `.env` files, so escape every dollar sign in the bcrypt hash, for example `ADMIN_PASSWORD_HASH="\$2b\$12\$..."`. The hash-password script prints the escaped line.
6. Create tables and seed content:

```bash
npx prisma db init
npm run seed
```

`npx prisma db init` is for an empty database. After the first init, apply later contract changes with `npx prisma contract emit` and `npx prisma db migrate`.

7. Start the site:

```bash
npm run dev
```

Admin: [http://localhost:3000/admin](http://localhost:3000/admin)

If `BLOB_READ_WRITE_TOKEN` is empty, seed stores the attached photographs as local `/seed-assets/...` URLs so the site can be previewed. Production should set the Blob token so seed uploads those files to Vercel Blob.

## Deploy on Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. In Vercel, import the project. Framework preset: Next.js.
3. Add a Postgres database:
   - Prisma Postgres from the Vercel Marketplace, or
   - Neon, then copy the pooled connection string.
4. Create a Vercel Blob store and copy the read-write token.
5. Set these environment variables on the Vercel project:

| Name | Value |
| --- | --- |
| `DATABASE_URL` | Pooled Postgres URL |
| `BLOB_READ_WRITE_TOKEN` | Vercel Blob read-write token |
| `ADMIN_EMAIL` | Admin login email |
| `ADMIN_PASSWORD_HASH` | Output of `npm run hash-password -- "your-password"` |
| `AUTH_SECRET` | Long random string |
| `NEXT_PUBLIC_SITE_URL` | `https://your-domain.vercel.app` |

6. Deploy.
7. After the first successful deploy, run the schema and seed once against the production database from your machine, using the **direct** (non-pooled) connection string:

```bash
# Windows PowerShell
$env:DATABASE_URL="your-direct-postgres-url"
$env:BLOB_READ_WRITE_TOKEN="your-blob-token"
npx prisma db init
npm run seed
```

8. In Vercel, set `NEXT_PUBLIC_SITE_URL` to the live domain and redeploy if the first deploy used a placeholder.
9. Open `/admin`, sign in, and add phone, WhatsApp, email, and social links. Empty social URLs hide those icons.

## Images

Seed looks for these files in `seed-assets/`:

- `hero.jpg`
- `gallery-music-01.jpg`, `gallery-music-02.jpg`
- `gallery-wedding-01.jpg` … `gallery-wedding-07.jpg`
- `service-short-films.jpg`, `service-documentaries.jpg`, `service-music-videos.jpg`, `service-wedding-cinematography.jpg`

Founder portraits (`shivam`, `utkarsh`) were not in the attached set. Those slots show a labelled neutral frame until photos are uploaded in admin. Alt text is required on every image save.

## Admin

- `/admin` is noindex and blocked in `robots.ts`.
- Every Server Action and the Blob upload route checks the signed session cookie.
- Saving content calls on-demand cache updates so public pages refresh after an admin save.

## Notes

- Do not commit `.env`.
- Runtime code never writes image files to the local filesystem.
- Contact form includes a honeypot and rate limit.
