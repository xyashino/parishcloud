# SaaS Application - Parafia.cloud (MVP)

### Main Problem

Most parishes have outdated, slow websites or no websites at all, because available solutions (e.g., WordPress) are too complicated to operate and maintain for non-technical people (priests). There is a lack of a simple tool that allows for quick website setup and editing without the need to worry about servers, plugin updates, and security.

### Minimum Viable Product (MVP) Feature Set

* **Client Dashboard (Next.js):** Account registration, parish profile management, subdomain selection (`xyz.parafia.cloud`).
* **Payments and Subscriptions (Stripe):**
* Stripe Checkout integration.
* Support for subscription model (e.g., Basic Plan / Premium Plan).
* Automatic blocking of editing access in case of missing payment.
* Client panel for downloading invoices and managing payment card.


* **Visual Editor (TinaCMS):** Intuitive content editing (announcements, intentions, gallery) in "Visual Editing" mode directly on the page preview.
* **Page Templates (Astro):** 3 ready-made templates (e.g., Classic, Modern, Minimalist) with built-in image optimization and SEO.
* **Publishing:** "Publish" button in the panel, triggering build and deployment of the static site on Cloudflare Pages.

### What is NOT included in MVP

* AI features (OCR of announcements from photos, content generation).
* Data import from existing parish websites.
* Advanced online intention booking calendar.
* Custom mailing/newsletter system for parishioners.
* Parish store.

### Success Criteria

* **Conversion:** 5% of free trial users decide on a paid subscription after the first month.
* **Implementation Time:** A new parish is able to launch a working website and connect payment in less than 15 minutes.
* **Performance:** Each client site achieves a minimum score of 95/100 in Google Lighthouse (Performance & SEO).
* **Payment Stability:** 100% correctly processed transactions and invoices generated through Stripe.

### Technology Stack

* **Frontend (Dashboard):** Next.js
* **Templates (Client Sites):** Astro (Static Site Generation)
* **CMS:** TinaCMS (with custom backend)
* **Database:** Supabase (PostgreSQL + JSONB)
* **Payments:** Stripe
* **Infrastructure:** Nx (Monorepo), Cloudflare Pages (Hosting)