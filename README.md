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

With the backend on port 3000, run the frontend on port 3001 with
`npm run dev -- --port 3001` and open [http://localhost:3001](http://localhost:3001).
Copy `.env.example` to `.env` when setting up a new checkout. Set
`BACKEND_BASE_URL` there to the backend's base URL, such as `http://localhost:3000`.

## PhonePe checkout

Set `CHECKOUT_RETURN_URL` in the backend environment to the frontend's
`/checkout/result` page, such as `http://localhost:3001/checkout/result` for local
sandbox testing. The backend appends `paymentId` to this URL. The result page
checks the authenticated payment status every five seconds while payment is pending.

Checkout sends the cart total in rupees. The backend must create the order at
that total before the frontend can redirect to PhonePe. A fixed backend
`ICARD_AMOUNT` supports only carts with a matching total.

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
