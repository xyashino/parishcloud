# ParishCloud - Nx Monorepo

A SaaS platform for Catholic parishes to deploy professional, maintenance-free websites.

## Project Structure

This is an Nx monorepo containing:

- **`apps/web`** - Main Next.js application (Dashboard, Editor, Public Site)
- **`libs/ui`** - Shared UI components library (Shadcn/ui)
- **`libs/templates`** - Template libraries (Classic, Modern, Minimalist)
- **`libs/data-access`** - Server-side logic for Git, Supabase, Storage
- **`libs/utils`** - Shared utilities

## Tech Stack

- **Monorepo:** Nx
- **Framework:** Next.js (App Router)
- **Language:** TypeScript
- **UI:** Tailwind CSS + Shadcn/ui
- **CMS:** TinaCMS
- **Database & Auth:** Supabase (PostgreSQL + Storage)
- **Content Source:** GitHub (Private Repos)
- **Testing:** Vitest + Playwright
- **Hosting:** Vercel

## Getting Started

### Prerequisites

- Node.js 18+
- npm
- Supabase account
- GitHub account (for bot token)

### Installation

1. Install dependencies:
```bash
npm install
```

2. Copy environment variables:
```bash
cp .env.example .env
```

3. Fill in your environment variables in `.env`:
   - Supabase URL and keys
   - GitHub bot token
   - Other required credentials

### Development

Run the development server:

```bash
npx nx serve web
```

The app will be available at `http://localhost:3000`

### Building

Build the application:

```bash
npx nx build web
```

### Testing

Run unit tests:

```bash
npx nx test
```

Run E2E tests:

```bash
npx nx e2e web-e2e
```

## Project Commands

- `nx serve web` - Start development server
- `nx build web` - Build for production
- `nx test` - Run unit tests
- `nx lint` - Run linter
- `nx graph` - Visualize project dependencies

## Architecture

The application uses a single Next.js monolith with middleware-based subdomain routing:

- `admin.parafia.cloud` → Dashboard
- `xyz.parafia.cloud/admin` → Editor
- `xyz.parafia.cloud` → Public Site

Each parish has:
- A private GitHub repository for content
- Supabase storage bucket for media
- Database record with status and configuration

## License

MIT
