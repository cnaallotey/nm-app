# DS Beauty Care - Autonomous Engineering Workflow (`WORKFLOW.md`)

This document defines the structured end-to-end multi-agent workflow for the **DS Beauty Care** platform. It specifies the sequence of execution, hand-off contracts, inputs, outputs, and quality gates across all 6 specialized agents.

---

## Multi-Agent Workflow Pipeline Diagram

```mermaid
graph TD
    A[Brand Flyer & Requirements] --> B[Phase 0: System Architect]
    B -->|TypeScript Models & Schemas| C[Phase 1: Frontend & UI/UX]
    B -->|Content Architecture Spec| D[Phase 1: SEO & UX Writer]
    C -->|UI Layouts & Cart Drawer| E[Phase 2: Backend & Payments]
    D -->|Rich Copy & JSON-LD Schemas| C
    E -->|Moolre APIs & Order Webhooks| F[Phase 3: Admin Portal]
    C -->|Storefront Pages| G[Phase 4: QA & Security Auditor]
    E -->|Payment Flow| G
    F -->|Admin Operations| G
    G -->|Zero-Error Production Build| H[Verified Live Release]
```

---

## Detailed Pipeline Phases & Agent Hand-offs

### 🟢 Phase 0: System Architecture & Data Contracts
- **Primary Agent**: [`architect-agent`](file:///Users/mac/Documents/New%20apps%202026/dru-cosmetics/agents/architect-agent.md)
- **Skills Equipped**: `firebase-basics`, `firebase-firestore`
- **Inputs**: Brand flyer, business requirements, product categories (Tools, Serums, Masks, Accessories).
- **Execution**:
  1. Scaffold Next.js App Router structure with TypeScript and Tailwind CSS.
  2. Define strict TypeScript models in `src/types/index.ts` (`Product`, `Order`, `Transaction`, `CustomerInfo`).
  3. Formulate Firestore collection structures (`products`, `orders`, `transactions`).
  4. Generate `.env.local.example` with required Firebase and Moolre keys.
- **Quality Gate**: Type safety passes without circular imports or `any` suppressions.

---

### 🌸 Phase 1: Brand Design System & Storefront UI
- **Primary Agent**: [`design-frontend-agent`](file:///Users/mac/Documents/New%20apps%202026/dru-cosmetics/agents/design-frontend-agent.md)
- **Collaborator**: [`seo-ux-writer-agent`](file:///Users/mac/Documents/New%20apps%202026/dru-cosmetics/agents/seo-ux-writer-agent.md)
- **Skills Equipped**: `modern-web-guidance`, `top-design`, `web-design-guidelines`
- **Inputs**: Data models from `architect-agent`, DS Beauty Care color palette (`#E5007D` magenta).
- **Execution**:
  1. Build global `Header` with announcement bar, search, and live cart counter.
  2. Implement `Hero` with brand tagline *"A glowing skin is as a result of proper skincare"*.
  3. Create `ProductGrid` with filter pills (All, Tools, Serums, Masks, Accessories) and search.
  4. Develop `ProductCard` with discount badges, GHS currency formatting, and quick-add feedback.
  5. Build `CartDrawer` with quantity adjustment and free shipping threshold meter (over GH₵ 350).
  6. Add persistent floating WhatsApp quick contact widget (`0540572716`).
- **Quality Gate**: Fully responsive across mobile (375px), tablet, and desktop viewports.

---

### 🔍 Phase 2: Technical SEO & Conversion Copywriting
- **Primary Agent**: [`seo-ux-writer-agent`](file:///Users/mac/Documents/New%20apps%202026/dru-cosmetics/agents/seo-ux-writer-agent.md)
- **Skills Equipped**: `modern-web-guidance`, `web-design-guidelines`
- **Inputs**: Storefront UI templates and raw product flyer items.
- **Execution**:
  1. Author SEO-optimized product copy, skin benefit bullets, and usage routines for initial catalog (`src/lib/products/data.ts`).
  2. Implement Next.js dynamic metadata (`generateMetadata`) for product and category routes.
  3. Embed `schema.org` JSON-LD structured data (`ProductJsonLd`, `OrganizationJsonLd`).
  4. Configure dynamic XML sitemap (`src/app/sitemap.ts`) and crawler directives (`src/app/robots.ts`).
- **Quality Gate**: Valid JSON-LD schema with zero Google Rich Results errors.

---

### 💳 Phase 3: Backend, Database & Moolre Payment Gateway
- **Primary Agent**: [`backend-payments-agent`](file:///Users/mac/Documents/New%20apps%202026/dru-cosmetics/agents/backend-payments-agent.md)
- **Skills Equipped**: `firebase-firestore`, `firebase-auth-basics`, `security-review`
- **Inputs**: Cart items, customer contact, and delivery location.
- **Execution**:
  1. Build `/api/orders/create` to persist pending orders.
  2. Integrate Moolre Payment Gateway client (`src/lib/moolre/index.ts`).
  3. Implement `/api/payments/moolre/initialize` for Ghana Mobile Money (MTN, Telecel, AT) and Card checkout.
  4. Build `/api/payments/moolre/webhook` to securely handle asynchronous payment events.
  5. Provide an instant sandbox payment simulation trigger for frictionless testing.
  6. Implement Order Tracking page (`/orders/[id]`) with live status stepper and celebratory confetti.
- **Quality Gate**: Atomic transaction writes and idempotent webhook handling.

---

### 🛠️ Phase 4: Admin Management Portal & Operations
- **Primary Agent**: [`admin-portal-agent`](file:///Users/mac/Documents/New%20apps%202026/dru-cosmetics/agents/admin-portal-agent.md)
- **Skills Equipped**: `firebase-firestore`, `firebase-auth-basics`, `web-design-guidelines`
- **Inputs**: Orders and products service APIs.
- **Execution**:
  1. Build `/admin` Dashboard overview with total revenue (GH₵), order metrics, and recent activity.
  2. Implement `/admin/products` catalog CRUD with real-time stock toggles and price editing.
  3. Implement `/admin/orders` with fulfillment status switcher (`Pending`, `Paid`, `Processing`, `Shipped`, `Delivered`) and direct customer WhatsApp links.
  4. Implement `/admin/transactions` with Moolre transaction ledger and network channel breakdown.
- **Quality Gate**: Immediate UI synchronization on product/order updates.

---

### 🛡️ Phase 5: QA, Security Verification & Release
- **Primary Agent**: [`qa-security-agent`](file:///Users/mac/Documents/New%20apps%202026/dru-cosmetics/agents/qa-security-agent.md)
- **Skills Equipped**: `security-review`, `firebase-security-rules-auditor`
- **Inputs**: Complete compiled codebase.
- **Execution**:
  1. Run TypeScript compiler and production build (`npm run build`).
  2. Verify webhook secret validation and client security rules.
  3. Validate end-to-end checkout flow from landing page to order receipt.
- **Quality Gate**: `npm run build` exits with code `0` and 0 errors across all routes.

---

## Operational Runbooks

### 1. Adding a New Product Runbook
```mermaid
sequenceDiagram
    participant Admin as Store Admin
    participant Portal as /admin/products
    participant Service as products/service.ts
    participant DB as Cloud Firestore
    participant Storefront as Customer /products/[id]

    Admin->>Portal: Click "Add New Product" & enter details
    Portal->>Service: saveProduct(newProduct)
    Service->>DB: setDoc('products', id, newProduct)
    DB-->>Storefront: Instant catalog update
    Storefront-->>Admin: New product live with SEO JSON-LD
```

### 2. Customer Checkout & Moolre Payment Runbook
```mermaid
sequenceDiagram
    participant Customer as Customer
    participant Checkout as /checkout
    participant Moolre as Moolre Gateway API
    participant Webhook as /api/payments/moolre/webhook
    participant Receipt as /orders/[id]

    Customer->>Checkout: Fills delivery info & selects MTN MoMo
    Checkout->>Moolre: initializePayment(orderId, amount, phone)
    Moolre-->>Customer: Prompts MoMo PIN authorization on phone
    Customer->>Moolre: Enters MoMo PIN
    Moolre->>Webhook: POST webhook event (payment.success)
    Webhook->>Receipt: Updates order status to 'paid' & records tx
    Receipt-->>Customer: Displays confirmed receipt with confetti
```
