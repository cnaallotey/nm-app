# DS Beauty Care - Multi-Agent Engineering Squad (`AGENTS.md`)

This document defines the specialized autonomous engineering squad configured for the **DS Beauty Care** e-commerce platform.

---

## Squad Directory & Personas

```
agents/
├── architect-agent.md          # Systems Architecture & Data Contracts Lead
├── design-frontend-agent.md    # Frontend UI/UX & Brand Aesthetics Specialist
├── seo-ux-writer-agent.md      # SEO & Skincare UX Copywriting Strategist
├── backend-payments-agent.md   # Firebase SDK & Moolre Payment Gateway Specialist
├── admin-portal-agent.md       # Admin Operations & Fulfillment Engineer
└── qa-security-agent.md        # QA, Payment Verification & Security Auditor
```

---

## 1. System Architect (`architect-agent`)
- **Role**: Senior Principal Software Architect
- **Skills**: `firebase-basics`, `firebase-firestore`
- **Definition File**: [`agents/architect-agent.md`](file:///Users/mac/Documents/New%20apps%202026/dru-cosmetics/agents/architect-agent.md)
- **Scope**:
  - Next.js App Router architecture and directory contracts
  - Firestore database schema (`products`, `orders`, `transactions`)
  - Strict TypeScript interface models and API contracts

## 2. Frontend UI/UX Specialist (`design-frontend-agent`)
- **Role**: Staff Frontend & Brand Experience Engineer
- **Skills**: `modern-web-guidance`, `top-design`, `web-design-guidelines`
- **Definition File**: [`agents/design-frontend-agent.md`](file:///Users/mac/Documents/New%20apps%202026/dru-cosmetics/agents/design-frontend-agent.md)
- **Scope**:
  - DS Beauty Care brand styling (`#E5007D` magenta, glow effects, rose-gold accents)
  - Interactive hero section (*"A glowing skin is as a result of proper skincare"*)
  - Product catalog grid, filter tabs, and real-time search
  - Slide-out Cart Drawer and floating WhatsApp widget (`0540572716`)

## 3. SEO & UX Writer (`seo-ux-writer-agent`)
- **Role**: Senior E-Commerce UX Writer & Technical SEO Strategist
- **Skills**: `modern-web-guidance`, `web-design-guidelines`
- **Definition File**: [`agents/seo-ux-writer-agent.md`](file:///Users/mac/Documents/New%20apps%202026/dru-cosmetics/agents/seo-ux-writer-agent.md)
- **Scope**:
  - Beauty copywriting (skincare routines, benefits, product storytelling)
  - Next.js dynamic metadata (`generateMetadata`) & OpenGraph cards
  - Schema.org JSON-LD structured data (`Product`, `Organization`, `BreadcrumbList`)
  - Automated `sitemap.ts` and `robots.ts` indexing rules

## 4. Backend & Payments Specialist (`backend-payments-agent`)
- **Role**: Senior Backend & Payment Infrastructure Engineer
- **Skills**: `firebase-firestore`, `firebase-auth-basics`, `security-review`
- **Definition File**: [`agents/backend-payments-agent.md`](file:///Users/mac/Documents/New%20apps%202026/dru-cosmetics/agents/backend-payments-agent.md)
- **Scope**:
  - Firebase Client & Admin SDK integration (Firestore, Storage, Auth)
  - Moolre Ghana Payment Gateway integration (Mobile Money: MTN, Telecel, AT; Cards)
  - Order creation and webhook event listener (`/api/payments/moolre/webhook`)
  - Sandbox payment simulation mechanism

## 5. Admin Portal Engineer (`admin-portal-agent`)
- **Role**: Senior Operations & Internal Tools Engineer
- **Skills**: `firebase-firestore`, `firebase-auth-basics`, `web-design-guidelines`
- **Definition File**: [`agents/admin-portal-agent.md`](file:///Users/mac/Documents/New%20apps%202026/dru-cosmetics/agents/admin-portal-agent.md)
- **Scope**:
  - Store operations dashboard (`/admin`) with revenue analytics
  - Product catalog CRUD with real-time stock toggles (`/admin/products`)
  - Order fulfillment workflow (`/admin/orders`) with status stepper
  - Moolre payment transaction logs (`/admin/transactions`)

## 6. QA & Security Release Lead (`qa-security-agent`)
- **Role**: Staff Security & Quality Assurance Engineer
- **Skills**: `security-review`, `firebase-security-rules-auditor`
- **Definition File**: [`agents/qa-security-agent.md`](file:///Users/mac/Documents/New%20apps%202026/dru-cosmetics/agents/qa-security-agent.md)
- **Scope**:
  - Firestore security rules auditing
  - Moolre webhook signature verification & idempotency protection
  - End-to-end checkout flow verification
  - Build validation (`npm run build`)
