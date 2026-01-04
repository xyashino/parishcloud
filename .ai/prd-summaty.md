<conversation_summary>

<decisions>

1. **Scope & MVP Limits:** Custom domains are excluded from the MVP. The focus is strictly on subdomains (`xyz.parafia.cloud`).
2. **Onboarding:** A setup wizard will be implemented to pre-fill parish data (address, contact) to meet the "15-minute" launch goal.
3. **Trial Model:** 14-day free trial, no credit card required upfront.
4. **Performance & Media:**
* Strict image optimization (WebP/AVIF) at build time.
* Storage limit: 500MB per parish.
* Gallery implementation: "Album Card" component linking externally to Google Photos (no local gallery hosting).
* Stock photos provided in a read-only `_stock/` folder in TinaCMS.


5. **Content Management (TinaCMS):**
* **Rich Text:** Restricted toolbar (Bold, Italic, Lists, Links only) to prevent design breakage.
* **Menu:** 2-level navigation required. Parent items are non-clickable labels for mobile usability.
* **Intentions:** Structured data (Day, Hour, Text) with a requirement to store history and implement pagination (not just overwrite).
* **SEO:** Automated generation of Titles/Meta Descriptions; "Hidden" pages are excluded from the build.


6. **Contact Form:**
* Uses Supabase for storage (reliability).
* Includes Row Level Security (RLS) and a "Delete" button for GDPR.
* Triggers an immediate email notification to the priest via webhook.


7. **Legal & Footer:**
* "Legal Pack" generates a standard Privacy Policy.
* Footer is hardcoded (Parish details, Copyright, "Powered by", Privacy Link).


8. **Billing (Stripe):**
* Must collect Tax ID (NIP) for invoices.
* Non-payment results in a "soft block" (Publish disabled, site remains live with restrictions/branding).


9. **Deployment:**
* Frontend triggers an internal API route (`/api/publish`) which validates session/subscription before calling Cloudflare.
* Includes a "Cool-down" timer to prevent build queue flooding.
* "Construction" loading screen displayed during the initial account setup/build.
</decisions>



<matched_recommendations>

1. **Time to First Value (TTFV):** Defining the 15-minute goal as time-to-publish using a wizard with dummy/fetched data.
2. **Image Optimization:** Enforcing aggressive optimization to guarantee the 95/100 Lighthouse score.
3. **Non-Payment Strategy:** Freezing "Publish" rights rather than taking the site offline immediately to avoid user churn.
4. **Legal Compliance:** Providing a "Legal Pack" generator to solve GDPR liability for non-technical users.
5. **Build Status UI:** Implementing visual indicators (loading screens/timers) to manage user expectations regarding Static Site Generation delays.
6. **Single User Access:** Restricting MVP to a single account per parish to simplify authentication.
7. **Support Strategy:** Relying on Email/Chat support and automated lifecycle emails rather than phone support.
8. **Gallery Externalization:** Avoiding complex local gallery management in favor of Google Photos links.
9. **Security:** Using a backend proxy for deployment webhooks to hide sensitive Cloudflare URLs.
10. **Template Rigidity:** Hardcoding footers and restricting rich text options to maintain professional design standards.
</matched_recommendations>

<prd_planning_summary>

### A. Main Functional Requirements

1. **Client Dashboard (Next.js):**
* **Wizard:** Registration flow collecting Parish Name/City to auto-generate content.
* **Status UI:** Real-time "Building" indicators and "Construction" screen for first-time setup.
* **Settings:** Subdomain availability check, logo upload (displayed alongside text), Stripe portal deep link.
* **Message Center:** View/Delete contact form submissions (via Supabase).


2. **Visual Editor (TinaCMS):**
* **Restricted UI:** Simplified rich text toolbar.
* **Media:** Access to User Uploads (capped at 500MB) and Read-only Stock Library.
* **Navigation:** Management of 2-level menu structures.
* **Intentions Module:** specialized input for Weekly Mass Intentions with historical data storage.


3. **Public Website (Astro + Cloudflare Pages):**
* **Templates:** 3 variants (Classic, Modern, Minimalist) sharing identical schemas.
* **Performance:** Auto-optimization of assets to meet Core Web Vitals (95+ score).
* **Features:** Contact Form (Supabase backend), Google Photos Album Link, Auto-generated Privacy Policy.
* **Behavior:** "Hidden" pages return 404; Site degrades to "Free Tier" status on non-payment.



### B. Key User Stories & Usage Paths

1. **Onboarding:** *As a Priest, I register, enter my parish name/city, and within 2 minutes see a dashboard. While the site builds (Construction screen), I read a tip about the Legal Pack. Once ready, I see a pre-filled site.*
2. **Weekly Update:** *As a Priest, I log in on Saturday, navigate to "Intentions," add a new week of mass schedules using structured rows, and click "Publish." I wait 2 minutes (cooldown) for the live update.*
3. **Billing:** *As a Priest, I need an invoice for the curia. I click "Billing" in the dashboard, am redirected to the Stripe Portal, and download a PDF containing the correct NIP (Tax ID).*
4. **Inquiry Handling:** *As a Priest, I receive an email notification about a new message. I log in to the dashboard to verify the message details and delete it after reading to comply with data privacy.*

### C. Success Criteria & Measurement

1. **Conversion:** 5% of trial users convert to paid (Measured via Stripe Subscription events).
2. **TTFV:** User clicks "Publish" < 15 minutes after registration (Measured via internal analytics timestamps).
3. **Performance:** Live sites maintain >95 Lighthouse score (Verified via automated CI/CD audits).
4. **Reliability:** 100% correct invoice generation with NIP (Stripe Tax logs).

### D. Technical Constraints

* **Infrastructure:** Nx Monorepo, Cloudflare Pages.
* **Database:** Supabase (PostgreSQL + RLS).
* **CMS:** TinaCMS with a custom DB adapter to handle Intention history/pagination.
</prd_planning_summary>

<unresolved_issues>

1. **Intentions Pagination Complexity:** The requirement to store history and paginate intentions ("Storage of old intentions is required") adds complexity to the TinaCMS integration (which defaults to file-based/git-based content). The specific DB adapter logic for TinaCMS to handle pagination of JSONB data vs. simple file overwrites needs careful technical specification in the PRD.
2. **Email Deliverability:** While the contact form triggers an email via webhook, the specific email provider (SendGrid/Resend) and domain authentication (DKIM/SPF) for the system's sender address need to be defined to ensure these notifications don't land in spam.
</unresolved_issues>
</conversation_summary>