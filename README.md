# Lustre Press

A premium press-on nails storefront built with Next.js 16, React 19, MongoDB, Cloudinary uploads, and a secure admin dashboard.

## What is included

- Luxe storefront with landing page, shop, product detail, cart, and about page
- Light and dark mode toggle
- Session-based admin login
- Admin dashboard for creating, editing, deleting, and uploading product images
- MongoDB-backed order storage
- Dashboard alerts for new orders
- Mobile-friendly responsive design
- Demo product data and local SVG visuals so the site still looks polished before production assets are added

## Stack

- Next.js App Router
- React 19
- Tailwind CSS 4
- MongoDB with Mongoose
- Cloudinary for image uploads
- `jose` for signed admin sessions
- `zod` for backend validation

## Getting started

1. Install dependencies:

```bash
npm install
```

2. Copy the environment file:

```bash
cp .env.example .env.local
```

3. Generate a password hash for the admin account:

```bash
npm run admin:hash -- "your-admin-password"
```

4. Add the hash and your other credentials to `.env.local`.

5. Start the app:

```bash
npm run dev
```

## Required environment variables

```env
NEXT_PUBLIC_APP_URL=http://localhost:3000
MONGODB_URI=
SESSION_SECRET=
ADMIN_EMAIL=
ADMIN_PASSWORD_HASH=
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
```

## Seeding demo products

Once MongoDB is configured, you can seed the included demo catalog:

```bash
npm run db:seed
```

## Notes

- If `MONGODB_URI` is missing, the storefront will still render demo products, but checkout and admin product saves stay disabled.
- If Cloudinary is not configured, the admin panel still works with manual image URLs.
- Admin orders create dashboard alerts automatically.

## Verification

The current build has been verified with:

```bash
npm run lint
npm run build
```
