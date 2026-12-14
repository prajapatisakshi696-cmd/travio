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

The production database starts with empty tables. Accounts and trips created in local SQLite are not copied to Postgres, so users will need to create an account on the deployed site unless you explicitly migrate existing data.

To add clearly labeled demo trips to the configured database, run `npm run seed:demo`. Without `DATABASE_URL` or `POSTGRES_URL`, this seeds the local SQLite database; with one of those variables set, it seeds the connected Postgres database. The script is idempotent and only creates fictional hosts marked as demo accounts.

OTP, social sign-in, and password reset delivery need external providers and are not configured in this project yet.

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
