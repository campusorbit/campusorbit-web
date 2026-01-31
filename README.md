# CampusOrbit Web — Marketing & Product Website

Public-facing marketing website for the CampusOrbit education platform. Features the landing page, pricing tiers, platform overview, and demo request flow. Built with **Next.js 16**, **React 19**, **TypeScript**, and **Tailwind CSS v4**.

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| **Framework** | Next.js 16 (App Router) |
| **Language** | TypeScript 5.7 |
| **UI Components** | shadcn/ui (Radix UI primitives) |
| **Styling** | Tailwind CSS v4 |
| **Charts** | Recharts |
| **Icons** | Lucide React |
| **Analytics** | Vercel Analytics |
| **Theme** | next-themes (light/dark) |
| **Forms** | react-hook-form + zod |

---

## Pages & Sections

| Page | Route | Description |
|------|-------|-------------|
| Landing | `/` | Hero, feature overview, testimonials, CTA |
| Pricing | `/pricing` | 3-tier pricing (Base / Standard / Premium) |
| Marketplace | `/marketplace` | Third-party integrations showcase |
| Dashboard Demo | `/dashboard` | Interactive demo with mock data |
| ERP Demo | `/erp/*` | Finance, Operations, Inventory demos |
| LMS Demo | `/lms/*` | Courses & learning management demo |
| CRM Demo | `/crm/*` | Admissions lead pipeline demo |
| Campus | `/campus/*` | News & directory demos |
| Profile | `/profile` | User profile demo |

---

## Project Structure

```
campusorbit-web/
├── app/
│   ├── page.tsx              # Landing page
│   ├── pricing/              # Pricing tiers page
│   ├── marketplace/          # Integrations showcase
│   ├── dashboard/            # Dashboard demo
│   ├── erp/                  # ERP module demos
│   │   ├── finance/
│   │   ├── operations/
│   │   └── inventory/
│   ├── lms/                  # LMS module demos
│   │   └── courses/
│   ├── crm/                  # CRM / Leads demo
│   │   └── leads/
│   ├── campus/               # Campus news & directory
│   │   ├── news/
│   │   └── directory/
│   ├── profile/              # Profile demo
│   ├── layout.tsx            # Root layout
│   └── globals.css           # Global styles & theme
├── components/
│   ├── dashboard-layout.tsx  # Main layout wrapper
│   └── ui/                   # shadcn/ui components
├── lib/
│   ├── auth-context.tsx      # Mock auth with 6 roles
│   └── mock-data.ts          # All demo data
├── package.json
├── tsconfig.json
└── tailwind.config.ts
```

---

## Getting Started

### Prerequisites

- Node.js 18+

### 1. Install Dependencies

```bash
cd campusorbit-web
npm install
```

### 2. Start Development Server

```bash
npm run dev
```

Open **http://localhost:3000** in your browser.

### 3. Build for Production

```bash
npm run build
npm start
```

---

## Pricing Tiers

The pricing page showcases three tiers with feature comparison:

| Tier | Highlights |
|------|-----------|
| **Base** (🎯) | Student Info System, Basic Fee Management, AI Assistant |
| **Standard** (⭐) | + Report Cards, Substitution Manager, GPS Tracking |
| **Premium** (👑) | + Multi-campus, Biometric, Website Mgmt, API Access |

---

## Platform Overview (ERP · LMS · CRM)

### ERP — Operational Backbone
- Fee management with Razorpay/PayU integration
- GPS-based transport tracking with parent alerts
- Biometric attendance & leave management
- Inventory tracking & vendor management

### LMS — Learning Hub
- Course management with study materials
- Assignment submission & grading
- AI-powered tools (ChatGPT integration ready)
- Timetable substitution manager

### CRM — Growth Engine
- Lead pipeline with Kanban-style management
- QR code tracking for physical media
- Source analytics & conversion rates
- Automated follow-up engagement

### Marketplace
- Third-party integrations (Vedantu, GrayQuest, MetabookXR)
- Fee financing options
- Developer program for custom integrations

---

## Role-Based Demo Access

The website includes a fully interactive demo with 6 roles:

| Role | Access |
|------|--------|
| **Admin** | Full system control & analytics |
| **Teacher** | Courses, grading, attendance, timetable |
| **Student** | Assignments, grades, materials |
| **Parent** | Child progress, fees, announcements |
| **Finance** | Fee tracking, payment reports |
| **Employee** | Student records, campus operations |

Switch roles using the profile dropdown — all demo data is mock and local.

---

## Design

- **Theme**: Light blue primary, clean modern aesthetic
- **Layout**: Responsive with collapsible sidebar
- **Animations**: Smooth transitions & hover effects
- **Fonts**: System font stack via Tailwind

---

## Deployment

### Vercel (Recommended)

```bash
npm run build
vercel deploy
```

### Environment Variables

Create `.env.local`:

```env
NEXT_PUBLIC_API_URL=your_api_url   # Optional — only if connecting to backend
```
