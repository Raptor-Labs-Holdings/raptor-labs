# Raptor Labs website

The company site at [raptorlabs.co](https://www.raptorlabs.co): a TanStack Start (React) app, first built in Lovable and now hosted on Vercel. Every push to `main` deploys to production.

## Run it locally

```sh
npm install
npm run dev
```

## Contact form

Enquiries are emailed to the owner through [Resend](https://resend.com). Set these in Vercel (Project → Settings → Environment Variables), and in a local `.env` file to test (see `.env.example`):

- `RESEND_API_KEY`
- `CONTACT_TO_EMAIL`: where enquiries go
- `CONTACT_FROM_EMAIL`: a sender on a domain verified in Resend, e.g. `Raptor Labs <website@raptorlabs.co>`

Optional: set `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` to also save each enquiry in a `contact_submissions` table (schema in `drizzle/migrations`).

## Checks

```sh
npm run build
npm test
npm run lint
```
