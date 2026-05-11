# GigTracker - SPEC.md

## 1. Concept & Vision

GigTracker is a freelancer-focused timesheet and invoice tracker that eliminates spreadsheets. The tagline: **"Track time. Send invoices. Get paid. No spreadsheets."** The experience should feel like a premium productivity tool — calm, confident, and trustworthy. It speaks to gig workers and freelancers who are tired of cobbling together Google Sheets, Calendly, and PayPal to run their business.

## 2. Design Language

### Aesthetic Direction
Clean SaaS minimalism — inspired by Linear, Vercel, and Notion. Light theme only. Generous whitespace, sharp typography, subtle borders. Nothing flashy — credibility through restraint.

### Color Palette
| Token       | Hex       | Usage                          |
|-------------|-----------|--------------------------------|
| background  | #f8fafc   | Page background                |
| surface     | #ffffff   | Cards, modals, nav             |
| border      | #e2e8f0   | Dividers, input borders        |
| primary     | #4f46e5   | CTAs, links, active states     |
| success     | #16a34a   | Positive indicators, checkmarks|
| danger      | #dc2626   | Errors, destructive actions    |
| text        | #0f172a   | Headings, primary content      |
| muted       | #64748b   | Secondary text, placeholders   |

### Typography
- Font: **Inter** (Google Fonts) with system-ui fallback
- Headings: font-semibold, text-tight tracking
- Body: font-normal, leading-relaxed
- Scale: Hero h1 ~4xl/5xl, Section h2 ~3xl, Card titles ~lg

### Spatial System
- Section padding: py-20 to py-24
- Card padding: p-6 or p-8
- Grid gap: gap-6 or gap-8
- Border radius: rounded-xl for cards, rounded-lg for buttons

### Motion Philosophy
- Subtle only: hover transitions on buttons (scale 1.02, color shift)
- No dramatic animations — this is a productivity tool, not a portfolio
- Smooth scroll between sections

### Visual Assets
- Icons: Lucide React (consistent stroke-width: 1.5)
- No stock photos — illustration-style UI mockups in Time Tracker Preview
- No emoji in UI — SVG icons only

## 3. Layout & Structure

### Page Flow (top to bottom)
1. **NavBar** — sticky, white surface, logo left, links center, CTAs right
2. **Hero** — full-width, centered, strong headline + subheadline + dual CTA
3. **Features** — 3x2 grid of feature cards
4. **How It Works** — 3-step horizontal layout with step numbers
5. **Time Tracker Preview** — mock app UI, shows timer running (visual proof)
6. **Testimonials** — 3-column grid with freelancer quotes
7. **Pricing** — 3-column card layout, middle card highlighted
8. **CTA** — full-width banner with strong call to action
9. **Footer** — 4-column links + copyright

### Responsive Strategy
- Mobile: single column, stacked elements, hamburger menu
- Tablet: 2-column grids
- Desktop: full layouts, centered max-w-7xl container

## 4. Features & Interactions

### NavBar
- Logo: "GigTracker" wordmark with a small clock/timer icon
- Links: Features, How It Works, Pricing (smooth scroll to sections)
- Right: Login (ghost button), Start Free (primary filled button)
- Mobile: hamburger collapses to drawer

### Hero
- Headline: "The last timesheet app you'll ever need"
- Sub: "Track hours, generate professional invoices, and get paid — without touching a spreadsheet."
- CTAs: "Start Free" (primary), "See How It Works" (secondary/ghost)
- Optional: small social proof line ("Trusted by 2,400+ freelancers")

### Features Grid (6 cards)
1. One-click Timer — start/stop tracking instantly
2. Project Tracking — organize work by client/project
3. Invoice Generator — create polished PDFs in seconds
4. Expense Logging — track non-hourly costs too
5. Client Management — keep client details in one place
6. Payment Reminders — auto-chase overdue invoices

Each card: icon + title + 1-line description. Hover: subtle shadow lift.

### How It Works (3 steps)
1. **Track** — Click start. Work. Click stop. Done.
2. **Generate** — Turn time entries into a professional invoice.
3. **Send** — Email it directly to your client. Get paid.

### Time Tracker Preview
Mock UI card showing:
- Project name dropdown (showing "Brand Redesign")
- Timer display "02:34:18" with green running dot
- Start/Stop/Pause buttons
- Recent time entries list (2-3 items)

### Testimonials (3)
Realistic freelancer personas:
1. "I used to lose track of billable hours in Google Sheets. GigTracker changed that." — Maya Chen, UX Designer
2. "Invoicing used to be the worst part of freelancing. Now it takes 2 minutes." — James Okafor, Web Developer
3. "The payment reminders alone saved me £800 in overdue invoices last quarter." — Priya Sharma, Copywriter

### Pricing (3 tiers)
| Tier    | Price       | Limits                                          | Highlight |
|---------|-------------|-------------------------------------------------|-----------|
| Free    | $0/mo       | 1 project, 10 invoices/mo                       | —         |
| Starter | $12/mo      | 5 projects, unlimited invoices                 | Most Popular |
| Growth  | $29/mo      | Unlimited projects, expense tracking, API access | — |

### CTA Banner
"Ready to stop doing your timesheets in Excel?" + "Start Free — No credit card required"

### Footer
4 columns: Product, Company, Resources, Legal
Bottom bar: copyright + "Made for freelancers everywhere"

## 5. Component Inventory

### Button
- **Primary**: bg-primary (#4f46e5), text-white, hover:opacity-90, rounded-lg, px-6 py-3
- **Ghost**: border border-border, text-text, hover:bg-slate-50, rounded-lg, px-6 py-3
- **States**: default, hover (slight scale), active (pressed), disabled (opacity-50)

### NavBar
- Sticky top-0, bg-surface, border-b border-border
- Height: 16 (py-4)
- Mobile: hamburger icon, slide-down menu

### Feature Card
- bg-surface, border border-border, rounded-xl, p-6
- Icon (Lucide, primary color), title (font-semibold), description (muted text)
- Hover: shadow-md transition

### Pricing Card
- Standard: bg-surface, border border-border, rounded-xl, p-8
- Highlighted (Starter): border-primary border-2, shadow-lg, "Most Popular" badge

### Testimonial Card
- bg-surface, border border-border, rounded-xl, p-6
- Quote text (italic), name + role

### Section Container
- max-w-7xl, mx-auto, px-6
- Section heading: centered or left-aligned depending on section

## 6. Technical Approach

### Framework & Libraries
- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS v4** (with `@import "tailwindcss"` and `@theme {}`)
- **Lucide React** for icons

### Architecture
- Single page app (all sections on one page, smooth scroll)
- `app/layout.tsx` — root layout with Inter font, metadata
- `app/page.tsx` — all sections as components
- `app/globals.css` — CSS variables, Tailwind v4 theme, custom scroll behavior

### File Structure
```
gig-tracker/
  SPEC.md
  package.json
  next.config.js
  tsconfig.json
  postcss.config.js
  .gitignore
  app/
    globals.css
    layout.tsx
    page.tsx
  public/
    (empty - no assets needed)
```

### Deployment
- Deploy to Vercel via `npx vercel --yes --token <token>`
- Framework preset: Next.js (auto-detected)
- Output: production URL (e.g., gig-tracker-xxx.vercel.app)