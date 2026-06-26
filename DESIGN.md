# Zigma Technologies — Design Document

## 1. Current Site Analysis

**URL:** https://www.zigmatechnologies.in/

### Content & Structure

The existing site is a **catalog-style B2B listing** (IndiaMART-style template) focused almost entirely on **product SKUs** rather than services or brand narrative.

| Area | Current State |
|------|---------------|
| **Primary focus** | Hitachi UPS, ABB UPS, Amaron/Exide SMF batteries |
| **About** | Established 2006, Bengaluru; UPS/drives/LVS; Schneider & ABB; board repair |
| **Company facts** | Supplier & Trader, 51–200 employees, Pan India |
| **Contact** | Mr. Rupesh Malik, Bannerghatta Road, Bengaluru; rupesh.m@zigma-technologies.com |
| **Navigation** | Product categories, enquiry forms, WhatsApp chat widget |

### Branding

- Generic marketplace template — no distinct visual identity
- No cohesive color system or typography
- Product cards dominate; minimal storytelling

### Gaps & Weaknesses

1. **No growth verticals** — Solar EPC, AMC/O&M, EV charging, industrial automation are absent or invisible
2. **Product-centric, not solution-centric** — reads like a parts catalog, not a trusted integrator
3. **Outdated UX** — cluttered enquiry modals, long country dropdowns, no modern responsive design
4. **Weak SEO narrative** — title tags are product names (e.g. "200AH Amara Raja…"), not service keywords
5. **No case studies or social proof** — missing testimonials, stats, project highlights
6. **No CMS** — content locked in third-party platform
7. **Trust signals underused** — 18+ years, pan-India coverage, satisfaction not prominently communicated

### Opportunity

Reposition Zigma as a **full-stack energy & automation partner** with priority verticals (Solar EPC, AMC, EV integration) while retaining UPS/power backup heritage.

---

## 2. Brand & Visual Direction

### Personality

- **Confident, energetic, trustworthy** — communicates 100% customer satisfaction without flashy distraction
- **Industrial-meets-clean-energy** — precision engineering + solar/EV optimism

### Color Palette

| Token | Value | Usage |
|-------|-------|-------|
| Background | `#020617` (slate-950) | Page base |
| Surface | `white/3–5%` overlays | Cards, sections |
| Primary accent | Amber `#FBBF24` → Orange `#F97316` | CTAs, highlights, solar energy |
| Secondary | Emerald `#34D399` | Success, outcomes, high-priority badges |
| Text primary | `#F8FAFC` | Headlines |
| Text muted | `#94A3B8` | Body copy |

### Typography

- **Plus Jakarta Sans** — modern, readable, professional
- Scale: hero 4xl–6xl, section titles 2xl–3xl, body sm–lg

### Motion

- **Framer Motion** — subtle fade/slide on scroll (`whileInView`, once)
- No looping animations or parallax — keeps focus on content
- Smooth scroll for anchor links (services)

---

## 3. Information Architecture

```
/                     Home (hero, stats, services preview, why Zigma, testimonials, CTA)
/services             All services grouped by priority tier
/about                Story, facts, mission, vision
/projects             Case studies / project cards
/contact              Contact info + enquiry form
/admin                Admin login
/admin/dashboard      Overview
/admin/content        All CMS text entries (key/value)
/admin/services       Service entities
/admin/projects       Project entities
/admin/testimonials   Testimonial entities
/admin/stats          Homepage stat blocks
```

### Priority Vertical Ordering (Services Page)

1. **Very High:** Solar EPC + Installation + AMC + O&M
2. **Very High:** AMC & Field Service Contracts
3. **Very High:** EV Charging + Solar + Battery Storage Integration
4. **High:** Industrial Automation
5. **High:** Inverter Service & Installation
6. **Good:** UPS & Power Backup Solutions
7. **Average:** Consultancy & Contract Manufacturing

---

## 4. Component System

| Component | Purpose |
|-----------|---------|
| `SiteHeader` | Sticky nav, mobile menu — all labels from CMS |
| `SiteFooter` | Links, services, contact — all from CMS |
| `PageHero` | Inner page hero banner |
| `SectionBadge` | Eyebrow labels |
| `PrimaryButton` | CTA links |
| `FadeIn` | Scroll animation wrapper |
| `ServiceCard` / `ServiceGrid` | Priority-tagged service cards |
| `StatsGrid` | Homepage metrics |
| `TestimonialCarousel` | Client quotes grid |
| `CtaBanner` | Bottom conversion section |
| `ContactForm` | Client-side enquiry (MVP: local success state) |
| `AdminNav` | Admin sidebar navigation |
| `AdminLoginForm` | JWT session login |

**Rule:** Page components receive `content` maps and entity arrays from server — **zero hardcoded user-facing strings**.

---

## 5. Admin / Content Model Schema

### ContentEntry (key-value CMS)

Every label, heading, paragraph, SEO meta, nav item, form placeholder:

```
key: "home.hero.title"
value: "Engineering excellence..."
page: "home"
section: "hero"
label: "Hero title"        // admin-friendly
type: "text" | "textarea"
```

### Entity Models (structured repeatable content)

| Model | Fields |
|-------|--------|
| `ServiceItem` | slug, title, shortDesc, description, priority, icon, features (JSON), sortOrder |
| `ProjectItem` | slug, title, description, category, client, outcome, sortOrder |
| `TestimonialItem` | name, role, company, quote, sortOrder |
| `StatItem` | value, label, sortOrder |
| `AdminUser` | email, password (bcrypt hash) |

### API Routes

| Route | Methods | Auth |
|-------|---------|------|
| `/api/content` | GET, PUT, POST (bulk) | PUT/POST require admin |
| `/api/services` | GET, POST, PUT, DELETE | Mutations require admin |
| `/api/projects` | GET, POST, PUT, DELETE | Mutations require admin |
| `/api/testimonials` | GET, POST, PUT, DELETE | Mutations require admin |
| `/api/stats` | GET, POST, PUT, DELETE | Mutations require admin |
| `/api/auth/login` | POST | Public |
| `/api/auth/logout` | POST | Public |
| `/api/auth/session` | GET | Public |

---

## 6. Technical Architecture

```mermaid
flowchart TB
    subgraph Client
        Browser[Browser]
        AdminUI[Admin Dashboard]
        PublicPages[Public Pages]
    end

    subgraph NextJS[Next.js 16 App Router]
        RSC[Server Components]
        API[API Routes]
        MW[Middleware - Admin Auth]
    end

    subgraph Data
        Prisma[Prisma ORM]
        SQLite[(SQLite dev.db)]
    end

    Browser --> PublicPages
    Browser --> AdminUI
    PublicPages --> RSC
    AdminUI --> API
    RSC --> Prisma
    API --> MW
    MW --> Prisma
    Prisma --> SQLite
```

### Stack

- **Next.js 16** (App Router) + **TypeScript**
- **Tailwind CSS v4**
- **Prisma 6** + **SQLite** (swap to PostgreSQL for production)
- **bcryptjs** + **jose** (JWT httpOnly cookie sessions)
- **Framer Motion** (animations)

---

## 7. SEO & Accessibility

### SEO

- Per-page `generateMetadata()` driven by CMS keys (`seo.*.title`, `seo.*.description`)
- Semantic HTML: `<main>`, `<section>`, `<article>`, `<blockquote>`, heading hierarchy
- Descriptive link text from CMS (no "click here")
- Clean URLs: `/services`, `/about`, `/projects`, `/contact`

### Accessibility

- `lang="en"` on `<html>`
- Form inputs with placeholders + labels in CMS
- Mobile nav toggle with `aria-label`
- Color contrast: amber on dark slate meets WCAG for large text; body uses slate-400 on slate-950
- Focus states on inputs (`focus:border-amber-400/50`)
- Reduced motion: animations are subtle; can extend with `prefers-reduced-motion` media query

---

## 8. Deployment Notes

### Local Development

```bash
npm install
cp .env.example .env
npm run db:setup
npm run dev
```

### Production Checklist

1. Replace SQLite with **PostgreSQL** (update `DATABASE_URL` in Prisma schema)
2. Set strong `JWT_SECRET` and change default admin password
3. Run `prisma migrate deploy` + `prisma db seed`
4. Deploy to **Vercel**, **Railway**, or **Docker** with persistent DB volume
5. Configure custom domain `zigmatechnologies.in`
6. Add real contact form backend (email/CRM webhook) — MVP uses client-side success only
7. Enable HTTPS-only cookies (`secure: true` — already set for production NODE_ENV)

### Environment Variables

| Variable | Purpose |
|----------|---------|
| `DATABASE_URL` | Prisma connection string |
| `JWT_SECRET` | Admin session signing key |
| `ADMIN_EMAIL` | Seed admin email |
| `ADMIN_PASSWORD` | Seed admin password |

---

## 9. Future Enhancements

- Media library for project/service images
- Rich text editor for long-form content
- Contact form email integration (Resend/SendGrid)
- Multi-language support via content keys
- Analytics & conversion tracking
- Role-based admin permissions
