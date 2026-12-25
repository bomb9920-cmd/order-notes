# Manager Tasks & Meeting Notes

Password-locked notes, in Lao and English (switch with the ລາວ / EN button):
- **Manager task** (`type: order`): what the manager asked for, who asked, date given, **deadline** (date + time) to send it. Shows "due today / N days left / overdue"; "Done & sent" closes it.
- **Meeting** (`type: meeting`): topic, date, who attended, what was talked about, decisions & next steps; optional "need to send" flag.

Database changes are in `migrate-*.sql` (run with `npx wrangler d1 execute order-notes-db --remote --file=migrate-1.sql`).

- **Live link:** https://order-notes.bom-accounting.workers.dev
- **Hosting:** Cloudflare Worker (`src/index.js`) + static files in `public/`. Deploy with `npx wrangler deploy` in this folder.
- **Data:** D1 database `order-notes-db`, table `notes` (see `schema.sql`). Create the table with `npm run db:init`.
- **Admin password:** a Worker secret, `ADMIN_PASSWORD`. Change it with `npx wrangler secret put ADMIN_PASSWORD`.
  The page sends it as `Authorization: Bearer ...` on every `/api` call; it is kept in the browser tab's sessionStorage until Lock or the tab closes.

## API
- `POST /api/login` – checks the password
- `GET /api/notes` – all notes
- `PUT /api/notes/:id` – create or update `{type: order|meeting, title, who, date YYYY-MM-DD, body, status: send|draft|sent, created, deadline YYYY-MM-DD, dtime HH:MM, extra}`
- `DELETE /api/notes/:id`
