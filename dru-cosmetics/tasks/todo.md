# DS Beauty Care - E-Commerce Platform Tasks

## Workflow Squad & Specialized Skills

| Agent | Role | Specialized Skills |
| :--- | :--- | :--- |
| `architect-agent` | System Architect & Lead | `firebase-basics`, `firebase-firestore` |
| `design-frontend-agent` | Frontend & UI/UX Specialist | `modern-web-guidance`, `top-design`, `web-design-guidelines` |
| `seo-ux-writer-agent` | SEO & UX Content Strategist | `modern-web-guidance`, `web-design-guidelines` |
| `backend-payments-agent` | Backend & Payments Specialist | `firebase-firestore`, `firebase-auth-basics`, `security-review` |
| `admin-portal-agent` | Admin Portal Engineer | `firebase-firestore`, `firebase-auth-basics`, `web-design-guidelines` |
| `qa-security-agent` | QA & Security Release Lead | `security-review`, `firebase-security-rules-auditor` |

---

## Workflow Phases & Subagents

- [x] **Phase 0: Architecture & Environment Setup** (`architect-agent`)
  - [x] Configure Next.js App Router project structure with TypeScript, Tailwind CSS, Lucide icons
  - [x] Set up Firebase client & admin configurations and environment template (`.env.local.example`)
  - [x] Define TypeScript data models (`Product`, `Order`, `Transaction`, `CartItem`, `CustomerInfo`)

- [x] **Phase 1: Brand Design System, Storefront & Technical SEO** (`design-frontend-agent` & `seo-ux-writer-agent`)
  - [x] Setup DS Beauty Care design theme (Brand magenta `#E5007D` / `#D8006E`, luxury typography, smooth UI cards)
  - [x] Build global Navigation bar with search, cart trigger & badge, and brand logo
  - [x] Build Hero Section with brand tagline: *"A glowing skin is as a result of proper skincare"*
  - [x] Build Product Catalog & Grid with category tabs, pricing, stock badges, and quick-add to cart
  - [x] Build Product Detail Page (`/products/[id]`) with image gallery, specs, usage guide, and Add to Cart
  - [x] Implement Technical SEO: `generateMetadata`, JSON-LD structured data (`schema.org` Product, Organization), OpenGraph tags, `sitemap.ts` and `robots.ts`
  - [x] Craft conversion-optimized skincare product copy, benefits list, and usage routines
  - [x] Build Floating Cart Drawer & full Cart view (`/cart`) with quantity management and order summary
  - [x] Add direct WhatsApp floating quick-inquiry button (`0540572716`) and Snapchat link (`@drucilla_dru`)

- [x] **Phase 2: Backend, Database & Moolre Payments** (`backend-payments-agent`)
  - [x] Setup Firebase Firestore and Storage integration (with graceful offline mock mode fallback)
  - [x] Build Checkout API & Checkout page with customer contact, shipping address, and Mobile Money / Card selector
  - [x] Integrate Moolre Payment Gateway API:
    - [x] `/api/payments/moolre/initialize` - create payment session
    - [x] `/api/payments/moolre/webhook` - secure automated asynchronous event listener
    - [x] Sandbox simulation trigger for instant MoMo verification
  - [x] Build Order Confirmation & Tracking Page (`/orders/[orderId]`) with confetti and status stepper

- [x] **Phase 3: Admin Dashboard & Operations** (`admin-portal-agent`)
  - [x] Build Admin Navigation shell (`/admin` layout)
  - [x] Build Admin Dashboard Overview (Revenue analytics, order count, recent orders table)
  - [x] Build Product Management Module (Create, Read, Update, Delete products, in-stock toggle, category filters)
  - [x] Build Orders Management Module (Status filter: Pending, Paid, Shipped, Delivered; customer details; status updater)
  - [x] Build Transactions & Sales Overview (Moolre transaction history, payment verification state, revenue summaries)
  - [x] Seed realistic sample products matching the brand flyer with rich SEO copy

- [x] **Phase 5: Manual MoMo Payment & Transaction ID Verification Workflow** (`backend-payments-agent` & `admin-portal-agent`)
  - [x] Extend `CustomerInfo` & `Order` data models with `momoTransactionId` and `'manual_momo'` payment method
  - [x] Update Checkout page (`/checkout`) with MoMo transfer tutorial (0540572716) & Transaction ID input
  - [x] Update Customer Order Receipt (`/orders/[id]`) with TxID notice & status indicators
  - [x] Update Admin Orders portal (`/admin/orders`) with submitted MoMo TxID column & "Approve Payment" action button
  - [x] Verify project build (`npm run build`) with zero errors
