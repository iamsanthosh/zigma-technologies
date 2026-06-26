# Zigma Technologies Website

Modern, CMS-driven marketing site for [Zigma Technologies](https://www.zigmatechnologies.in/) — solar EPC, AMC field services, EV integration, industrial automation, and power backup solutions.

## Stack

- Next.js 16 (App Router) + TypeScript
- Tailwind CSS v4
- Prisma + SQLite
- Framer Motion
- JWT admin authentication

## Quick Start

### Prerequisites

- Node.js 20+
- npm

### Setup

```bash
cd C:\Users\iamsa\Projects\zigma-technologies
npm install
cp .env.example .env   # or copy manually on Windows
npm run db:setup       # creates DB + seeds content
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Admin Panel

- URL: [http://localhost:3000/admin](http://localhost:3000/admin)
- Email: `admin@zigma-technologies.com`
- Password: `ZigmaAdmin2026!`

Change credentials in `.env` before seeding, or update via database directly.

### Admin Features

| Section | Editable content |
|---------|------------------|
| Site Content | Every label, heading, paragraph, SEO meta, nav, footer, form text |
| Services | Titles, descriptions, priority, features |
| Projects | Case study cards |
| Testimonials | Client quotes |
| Stats | Homepage metric blocks |

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run db:setup` | Push schema + seed database |
| `npm run db:seed` | Re-seed content (resets CMS data) |
| `npm run lint` | Run ESLint |

## Project Structure

```
src/
  app/              # Pages & API routes
  components/       # UI, layout, admin, sections
  lib/              # Prisma, auth, content helpers
prisma/
  schema.prisma     # Database schema
  seed.ts           # Initial content from legacy site + new verticals
DESIGN.md           # Full design & architecture document
```

## Architecture

All user-facing copy is stored in the database (`ContentEntry` keys + entity models). React components receive content via server-side data fetching — no hardcoded marketing text.

See [DESIGN.md](./DESIGN.md) for site analysis, brand direction, content schema, and deployment notes.

## Production

1. Use PostgreSQL instead of SQLite
2. Set a strong `JWT_SECRET`
3. Change admin credentials
4. Deploy to Vercel/Railway/Docker

## License

Private — Zigma Technologies
