<div align="center">

# BIDS — Real Estate Wholesaling Platform

### All-in-one operating system for real estate wholesalers. Seller outreach, buyer distribution, disposition, and analytics in one dashboard.

[![Live Demo](https://img.shields.io/badge/Live_Demo-bids--dashboard.vercel.app-6D28D9?style=for-the-badge&logo=vercel&logoColor=white)](https://bids-dashboard.vercel.app)
[![Next.js](https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![Tailwind](https://img.shields.io/badge/Tailwind-v4-38BDF8?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)

### → [View the live dashboard](https://bids-dashboard.vercel.app)

</div>

---

## What This Is

BIDS is an all-in-one platform that replaces the 10+ separate tools a real estate wholesaler juggles (skip tracing, SMS blasts, buyer distribution, contract signing, disposition tracking) with a single dashboard. It consolidates a $1,150 to $2,250 per month stack into one $497 per month product.

**This repository contains the frontend dashboard** — the full Next.js 16 + React 19 + Tailwind v4 interface. 32 pages spanning the entire wholesaling lifecycle, built with a production-grade component system.

> **Note on the backend:** The backend (Convex functions, n8n automation workflows, CRM integrations, buyer-matching engine, and disposition logic) is proprietary and kept private. I'm happy to walk through the architecture and give a live backend demo on a call.

---

## The Product

| Capability | What It Does |
|------------|--------------|
| **Seller Outreach** | Driving-for-dollars intake, skip tracing, SMS and RVM campaigns, AI voice agents |
| **Deal Intake** | Property enrichment, comp analysis, MAO calculation, contract generation |
| **Buyer Distribution** | Intelligent buyer matching by area, price, and property type; SMS blast with response tracking |
| **Calling Center** | 12-tab workspace: outbound, inbound, AI transfer, power dialer, disposition notes, live transcript |
| **Disposition** | Auto-match locked deals to the top cash buyers, dispatch in seconds, track engagement |
| **Analytics** | Real-time KPIs across seller pipeline, buyer engagement, and financial performance |

---

## Screens

The dashboard includes 32 routes across these areas:

```
Marketing site      /  ·  /features  ·  /how-it-works  ·  /faq  ·  /pricing
Dashboard           /dashboard  ·  /dashboard/analytics  ·  /dashboard/leads
Seller pipeline     /sellers  ·  /deals  ·  /contracts
Buyer side          /buyers  ·  /distributions  ·  /dashboard/campaigns
Calling center      /outbound  ·  /conversations  ·  /dashboard/calls
Operations          /finances  ·  /team  ·  /marketing  ·  /onboarding
Settings & tools    /settings  ·  /tools  ·  /help
```

---

## Tech Stack

- **Framework:** Next.js 16 (App Router, React 19 Server Components)
- **Styling:** Tailwind CSS v4 + `tw-animate-css`
- **Components:** Shadcn UI + Base UI primitives
- **Motion:** Framer Motion (magnetic buttons, tilt cards, meteors, number tickers)
- **Icons:** Lucide React
- **Language:** TypeScript (strict)

The component library includes a full design system: `ui/` primitives (button, card, dialog, table, tabs, dropdown, select, tooltip, sheet, and more), plus custom `motion/`, `funnel/`, `dashboard/`, and `landing/` component families.

---

## Live Demo

**[bids-dashboard.vercel.app](https://bids-dashboard.vercel.app)** — explore the full interface with sample data.

## Running Locally

```bash
git clone https://github.com/rafiulislam4246/bids-dashboard
cd bids-dashboard
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

The frontend renders with sample data so you can explore the full interface without backend credentials. Copy `.env.example` to `.env.local` if you wire up your own backend.

---

## About

Built by **Rafiul Islam** — AI Voice Agent Systems Architect and Full-Stack SaaS Engineer.

- Portfolio: [rafiul-dev.vercel.app](https://rafiul-dev.vercel.app)
- The backend architecture (Convex, n8n workflows, CRM and buyer-matching engine) is available for a live walkthrough on request.

---

## License

The frontend code in this repository is shared for portfolio and reference purposes. The BIDS product, brand, and backend systems are proprietary.
