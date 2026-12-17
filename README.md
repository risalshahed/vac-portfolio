# Virtual Assist Club website

Marketing site for [virtualassistclub.com](https://virtualassistclub.com). Next.js 16 (App Router), React 19, TypeScript and Tailwind CSS v4. Project rules are in [CLAUDE.md](CLAUDE.md).

This project uses **pnpm only**.

```bash
pnpm install
pnpm dev      # http://localhost:3000
pnpm lint
pnpm build
```

## Editing content

All copy lives in `content/*.ts`. Values starting with `TODO:` are founder placeholders and are hidden on the live site until filled in.

## Contact form email

Copy `.env.example` to `.env.local` (or set the same vars on your host):

| Variable             | Purpose                                       |
| -------------------- | --------------------------------------------- |
| `RESEND_API_KEY`     | Resend API key                                |
| `CONTACT_TO_EMAIL`   | Where enquiries are delivered                 |
| `CONTACT_FROM_EMAIL` | Sender address on a domain verified in Resend |

`/contact` is statically generated, so these are read **at build time**. If any is missing, the page shows an "Email us" block with a prefilled mailto link instead of the form. After adding or changing them, rebuild/redeploy.

## Database

MySQL through Prisma. Set `DATABASE_URL` in `.env` (see `.env.example`); `.env` is not committed.

- Tables are defined in `prisma/schema.prisma`. After changing it, run `pnpm db:migrate`.
- On a server, run `pnpm db:deploy` to create or update the tables before starting the site.
- Bookings from `/contact#book` are saved in `bookings`. `slot_utc` is always UTC and unique; deleting a row frees the slot.
- `pnpm db:studio` opens a browser view of the data.
- In server code, use `getDb()` from `lib/db.ts`. Pages are static, so call it from server actions, not from pages.
