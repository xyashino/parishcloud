# Product Requirements Document (PRD) - Parafia.cloud

## 1. Product Overview

**Parafia.cloud** is a specialized Software-as-a-Service (SaaS) platform enabling Catholic parishes to deploy professional, maintenance-free websites.

Technically, it is a **Headless CMS solution** built on **Next.js**. In the MVP phase, the platform operates on a **"Concierge" model**: accounts and repositories are provisioned manually by the Super Admin to ensure high quality and personal touch, while the technical architecture remains automated (Git-backed content, ISR).

## 2. User Problem

* **Complexity & Time:** Priests do not want to configure servers or click through setup wizards. They want a working solution handed to them.
* **Maintenance:** Existing sites are often neglected and insecure.
* **Cost:** Custom agencies are too expensive.

**Solution:** A managed platform where the priest receives a login to a fully set-up website, requiring only simple text edits thereafter.

## 3. Functional Requirements

### 3.1 Client Dashboard (Priest View)

The simplified hub for the parish priest.

* **Login:** Access via email/password provided by the Admin.
* **Dashboard Home:** Quick links to "Edit Site", "Messages", "Settings".
* **Message Center:** View and delete contact form submissions (GDPR).
* **Settings:** Basic profile management (Change Password). **No billing section.**

### 3.2 Visual Editor (Next.js + TinaCMS)

* **Core Functionality:** Same as v2.2 (Git-based content, Supabase Storage for images, Restricted Toolbar).
* **Scope:** User can edit text, upload photos, and manage intentions. User cannot break the layout or change the template (this is Admin-managed).

### 3.3 Public Website (Next.js + Middleware)

* **Multi-tenancy:** Handled via Middleware (Subdomains).
* **SEO:** Automated sitemaps and meta tags.
* **Performance:** Vercel ISR (Instant Publish).

### 3.4 Access Control (Manual Management)

*Replaces Payments & Subscription.*

* **Status Flags:** Every parish record in Supabase has a `status` column (`active`, `suspended`, `demo`).
* **Enforcement:**
* `active`: Full access to Dashboard and Editor.
* `suspended`: Editor access revoked (403), Public site remains online (soft block).


* **Trial/Billing:** Managed offline (e.g., bank transfer). Admin manually toggles status based on external payment.

### 3.5 Infrastructure (Nx Monorepo)

* **Stack:** Next.js, Supabase (Auth/DB/Storage), Vercel, GitHub (Bot).
* **No Stripe:** Stripe libraries removed from dependencies.

### 3.6 Super Admin Dashboard (New Module)

A restricted area (`/sys-admin`) accessible only to users with `role: super_admin`.

* **Lead Management:**
* View list of inquiries from the Landing Page contact form (stored in DB).
* Status tracking (New, Contacted, Onboarded).


* **Account Provisioning (The "Concierge" Flow):**
* **"Create Parish" Form:** Admin inputs Parish Name, City, Subdomain, and Priest's Email.
* **Trigger Factory:** Clicking "Create" triggers the GitHub Bot to clone the repo and link it to the new entry in Supabase.
* **Initial Seeding:** Admin can input "Initial Data" (Mass times, Welcome text) during creation, which is committed to the repo immediately.


* **User Management:**
* Ability to reset passwords.
* Ability to toggle `status` (Active/Suspended).
* "Login as User" (Impersonation) to debug or fix content for the client.



## 4. Product Boundaries

### 4.1 In Scope (MVP)

* **Super Admin Panel:** For manual onboarding and account management.
* **Offline Billing:** Manual activation/deactivation of accounts.
* **Email Acquisition:** Landing page collects emails; no self-service sign-up.
* **Concierge Setup:** Admin sets up the initial content structure.

### 4.2 Out of Scope (MVP)

* **Stripe Integration:** No credit card processing.
* **Self-Service Registration:** Users cannot register themselves; they must be invited.
* **Stock Images:** (Deferred).

## 5. User Stories

| ID | Title | Description | Acceptance Criteria |
| --- | --- | --- | --- |
| **US-001** | **Admin Provisioning** | As a Super Admin, I want to create a new parish account and repo so I can onboard a client. | 1. Admin fills "New Parish" form.<br>

<br>2. System creates private GitHub repo.<br>

<br>3. System creates Supabase User & Parish record.<br>

<br>4. Invite email is sent to the Priest. |
| **US-002** | **Initial Seeding** | As a Super Admin, I want to set the initial address and mass times during setup so the site is ready on delivery. | 1. Creation form includes "Seed Data" fields.<br>

<br>2. Data is written to `contact.json` and `home.md` in the new repo.<br>

<br>3. Site deploys with correct info immediately. |
| **US-003** | **Lead View** | As a Super Admin, I want to see who contacted us via the Landing Page so I can call them. | 1. Admin sees table of leads (Email, Phone, Name).<br>

<br>2. Admin can mark lead as "Processed". |
| **US-004** | **Manual Suspension** | As a Super Admin, I want to block editor access if a client hasn't paid the invoice. | 1. Admin toggles status to `suspended`.<br>

<br>2. Priest sees "Contact Support" message when trying to edit.<br>

<br>3. Public site remains visible. |
| **US-005** | **Visual Editing** | As a Priest, I want to log in and see my site ready to edit without any setup wizard. | 1. User logs in with provided credentials.<br>

<br>2. Dashboard is immediately available.<br>

<br>3. Site content matches what Admin set up. |

## 6. Success Metrics

| Metric | Target | Measurement Method |
| --- | --- | --- |
| **Provisioning Time** | < 2 min | Time for Admin to fill the form and system to generate the repo. |
| **System Stability** | 99.9% | Uptime of the Admin Dashboard and Editor. |
| **Lead Response Time** | < 24h | Operational metric (not code): Time from Lead submission to Admin changing status to "Contacted". |
