# Nexmora Engineering — Industrial Manufacturing Website

A modern, fully responsive industrial manufacturing company website with a secure Admin Panel. Built with **Next.js 15**, **React 19**, **Tailwind CSS 4**, **Framer Motion**, and **Firebase** (Firestore, Authentication, Storage).

## Features

### Public Website
- **Home** — Hero, services, manufacturing process, featured products/projects, testimonials, contact form
- **About** — Company overview, mission, vision, team, infrastructure
- **Services** — Dynamic services from Firestore (real-time updates)
- **Products** — Category filter, search, product inquiry modal
- **Projects** — Before/after images, client info, completion dates
- **Gallery** — Category-filtered image gallery with lightbox
- **Departments** — Dynamic department listings
- **Contact** — Form, Google Maps, business hours, WhatsApp

### Admin Panel (`/admin`)
- Firebase Email/Password authentication
- Dashboard with stats & recent inquiries
- CRUD for Services, Products, Projects, Departments, Gallery
- Inquiry management with status updates & CSV export
- Website settings (logo, contact, SEO, social links)

### Design
- Dark industrial theme with neutral steel-grey accents (`#d1d5db`)
- Framer Motion scroll animations
- Fully responsive (mobile, tablet, desktop)
- WhatsApp floating button

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | Next.js 15, React 19, Tailwind CSS 4, Framer Motion |
| Database | Firebase Firestore |
| Auth | Firebase Authentication |
| Storage | Firebase Storage |
| Hosting | Vercel / Firebase Hosting |

## Project Structure

```
/app                 # Next.js App Router pages
/components          # UI, layout, pages, admin components
/admin               # Admin route group
/firebase            # Firebase initialization
/hooks               # useAuth, useFirestore, useSettings
/services            # Firestore & Storage services
/utils               # Types & helpers
/public              # Static assets
/styles              # Global CSS
/scripts             # Seed guide
```

## Firebase Setup

1. Create a project at [Firebase Console](https://console.firebase.google.com)
2. Enable **Authentication** → Email/Password → Create admin user
3. Enable **Firestore Database** (production mode)
4. Enable **Storage**
5. Deploy security rules:
   ```bash
   firebase deploy --only firestore:rules,storage
   ```
6. Copy `.env.example` to `.env.local` and fill in your Firebase config

### Firestore Collections

| Collection | Purpose |
|------------|---------|
| `services` | Manufacturing services |
| `products` | Product catalog |
| `projects` | Completed projects |
| `departments` | Company departments |
| `gallery` | Image gallery |
| `inquiries` | Customer inquiries |
| `testimonials` | Client testimonials |
| `settings` | Site settings (doc ID: `site`) |
| `users` | Admin users (optional) |

## Getting Started

```bash
# Install dependencies
npm install

# Configure environment
cp .env.example .env.local
# Edit .env.local with your Firebase credentials

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) for the website and [http://localhost:3000/admin/login](http://localhost:3000/admin/login) for the admin panel.

## Deployment

### Vercel
1. Push to GitHub
2. Import project in Vercel
3. Add environment variables from `.env.example`
4. Deploy

### Firebase Hosting
```bash
npm run build
firebase init hosting
firebase deploy
```

## Admin Usage

1. Login at `/admin/login` with your Firebase admin credentials
2. Add **Services**, **Products**, **Projects**, etc. via respective modules
3. Upload images — stored in Firebase Storage, URLs saved in Firestore
4. Content appears on the public site **in real-time** via Firestore listeners
5. Manage inquiries and update site settings from the dashboard

## SEO

- Dynamic meta titles per page
- `sitemap.xml` and `robots.txt` auto-generated
- Open Graph tags in root layout
- Configure SEO fields in Admin → Settings

## License

Private — Nexmora Engineering
