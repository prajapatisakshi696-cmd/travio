This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Authentication

Password signup and login use a local SQLite database at `.data/travio.sqlite` during local development. On Vercel, configure `DATABASE_URL` (or `POSTGRES_URL`) with a hosted PostgreSQL connection string; Vercel Functions have a read-only filesystem, so a local SQLite file cannot persist there. A Neon Postgres integration from the Vercel Marketplace can provision the database and add its connection variable to the project. Add the variable for the Production environment (and Preview if needed), then redeploy. Never commit the connection string; `.env` files are ignored by Git.

Accounts and real trips created in local SQLite are not copied to Postgres, so users will need to create an account on the deployed site unless you explicitly migrate existing data. On the first Explore page request, the app idempotently adds five clearly marked sample trips and sample host records to the configured database. Sample hosts cannot log in; joining a sample trip is auto-confirmed so a new account can try the full flow.

To seed sample trips manually, run `npm run seed:demo`. Without `DATABASE_URL` or `POSTGRES_URL`, this seeds local SQLite; with one of those variables set, it seeds the connected PostgreSQL database. The script is idempotent.

### Persistent profile, rate limits, and email

Profile edits, email challenges, and shared request limits are stored in the same PostgreSQL database in production. Local development stores them in the ignored `.data/travio.sqlite` file. Trip join requests reserve capacity inside a transaction so two requests cannot take the same final place.

Email OTP login and password reset use Resend's HTTP API. Configure these server-only environment variables locally in an ignored `.env.local` file and in the Vercel project settings:

```text
RESEND_API_KEY=re_...
EMAIL_FROM=Travio <no-reply@your-verified-domain.example>
APP_BASE_URL=https://your-production-domain.example
```

Resend requires a verified sender domain for production delivery. Never put these values in client-side `NEXT_PUBLIC_` variables or commit them. Without email configuration, password login still works, but OTP/reset email requests return a service error.

The Python chatbot uses LangGraph's Postgres checkpointer when `DATABASE_URL` or `POSTGRES_URL` is set. The Render service is configured to require this durable mode; set the same Neon Postgres connection string as a secret environment variable on Render. For local development without a database URL, it falls back to in-memory chat memory, which resets when the Python process restarts.

## Production readiness

This repository is a portfolio/demo project, not a production-ready travel marketplace. The profile, email challenge, shared database rate limiting, persistent chatbot checkpointer, and transactional trip capacity paths are implemented, but they still need deployment secrets and provider setup. Before accepting real users, add automated coverage, monitoring/alerting, email deliverability and abuse controls, privacy/data-retention workflows, and operational backups. The included agency profile and traveler stories are sample content, not verified partners or customer testimonials.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
