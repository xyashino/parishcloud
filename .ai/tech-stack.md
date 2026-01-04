# Technology Stack & Architecture - Parafia.cloud v2.5

This document outlines the technical choices, architecture strategy, and quality assurance protocols for the Parafia.cloud platform.

## 1. Core Stack Overview

The platform is built on a unified, type-safe stack designed for rapid development, easy maintenance, and high performance (Core Web Vitals).

| Layer               | Technology                   | Justification                                                                                   |
| :------------------ | :--------------------------- | :---------------------------------------------------------------------------------------------- |
| **Monorepo**        | **Nx**                       | Efficient code sharing between Dashboard, Templates, and Utilities.                             |
| **Framework**       | **Next.js (App Router)**     | Single framework handling SSR (Dashboard), ISR (Client Sites), and API. Native TinaCMS support. |
| **Language**        | **TypeScript**               | End-to-end type safety (Database to Frontend).                                                  |
| **UI Library**      | **Tailwind CSS + Shadcn/ui** | Rapid UI development with accessible, pre-built components.                                     |
| **CMS**             | **TinaCMS**                  | Visual editing experience directly on the frontend.                                             |
| **Database & Auth** | **Supabase**                 | Managed PostgreSQL for relational data, Authentication, and Object Storage for media.           |
| **Content Source**  | **GitHub (Private Repos)**   | Isolated content storage per client, managed via System Bot.                                    |
| **Testing**         | **Vitest + Playwright**      | **Vitest** for fast unit testing. **Playwright** for reliable E2E testing of critical flows.    |
| **Hosting**         | **Vercel**                   | Zero-config deployment with native support for Next.js Middleware and On-Demand ISR.            |

## 2. Architecture Diagram

**Model:** Single-Tenant Logic / Multi-Tenant Application (Headless CMS)

```mermaid
graph TD
    User[Priest / Admin] -->|HTTPS| Vercel[Vercel Edge Network]

    subgraph "Next.js Monolith (Vercel)"
        Middleware[Middleware (Subdomain Routing)]
        Dashboard[Dashboard (SSR)]
        Editor[TinaCMS Editor]
        PublicSite[Public Site (ISR)]
    end

    Vercel --> Middleware
    Middleware -->|admin.parafia.cloud| Dashboard
    Middleware -->|xyz.parafia.cloud/admin| Editor
    Middleware -->|xyz.parafia.cloud| PublicSite

    subgraph "Data Layer"
        SupabaseDB[(Supabase DB)]
        SupabaseStorage[Supabase Storage]
        GitHubBot[GitHub System Bot]
    end

    subgraph "Content Lake"
        RepoA[Repo: Parish A]
        RepoB[Repo: Parish B]
        RepoC[Repo: Parish C]
    end

    Dashboard -->|Auth/Data| SupabaseDB
    Editor -->|Auth Check| SupabaseDB
    Editor -->|Uploads| SupabaseStorage
    Editor -->|Commits (via Proxy)| GitHubBot
    GitHubBot -->|Manage| RepoA
    GitHubBot -->|Manage| RepoB

    PublicSite -->|Fetch JSON| RepoA
    PublicSite -->|Fetch JSON| RepoB

```

## 3. Detailed Architecture Decisions

### 3.1 Content Strategy (Git-Based)

- **Isolation:** Each client (Parish) has a dedicated **Private GitHub Repository**.
- **Automation:** Repositories are created automatically via GitHub API using a "Template Repo" during the provisioning process.
- **Security:** Users (Priests) never interact with GitHub directly. All operations go through the Next.js API Proxy using a System Bot Token.

### 3.2 Media Handling (Supabase Storage)

- To avoid "Git Bloat", binary files (images) are **NOT** stored in the git repositories.
- **Flow:**

1. User drags image to TinaCMS.
2. Custom Media Handler uploads file to Supabase Storage Bucket.
3. Only the public URL string is saved to the JSON/Markdown content file in Git.

### 3.3 Rendering Strategy (Next.js)

- **Dashboard:** Uses **SSR (Server-Side Rendering)** for dynamic user data and protected routes.
- **Public Sites:** Uses **ISR (Incremental Static Regeneration)**.
- **On-Demand Revalidation:** When a user saves changes in TinaCMS, the system triggers `revalidatePath()`.
- **Result:** Public pages are updated in < 5 seconds without a full site rebuild.

### 3.4 SEO Automation

- **Dynamic Sitemaps:** `sitemap.xml` is generated on-the-fly via Next.js Route Handlers for each subdomain.
- **Metadata:** Unique `<title>`, description, and OpenGraph tags are injected dynamically based on content from the repository.
- **Schema.org:** JSON-LD structured data (`PlaceOfWorship`) is automatically included.

## 4. Quality Assurance & Testing Strategy

To ensure stability without slowing down the MVP delivery, testing focuses on critical paths and integration logic.

| Scope            | Tool       | Strategy                                                                 |
| ---------------- | ---------- | ------------------------------------------------------------------------ |
| **Unit Testing** | **Vitest** | Focus on `libs/utils` (helpers) and `libs/data-access` (API logic). <br> |

<br>**Mocking:** All external calls (GitHub API, Supabase) must be mocked to avoid API rate limits during tests. |
| **E2E Testing** | **Playwright** | **Critical Paths only:** <br>

<br>1. Super Admin Provisioning Flow (Create Parish).<br>

<br>2. Priest Login & Editor Loading.<br>

<br>3. Public Site rendering via Middleware (checking correct content for specific subdomains). |
| **CI/CD** | **GitHub Actions** | Automated pipeline running Linting, Type Checking, and Tests on every Pull Request. Merging to `main` is blocked if tests fail. |

## 5. Development Guidelines (Nx)

- **Apps:**
- `apps/web`: The monolithic Next.js application.

- **Libs:**
- `libs/ui`: Shared Shadcn/ui components (Buttons, Inputs).
- `libs/templates`: Feature libraries containing the logic for "Classic", "Modern", and "Minimalist" themes.
- `libs/data-access`: Server-side logic for Git, Supabase, and Storage.
- `libs/utils`: Shared helpers.
