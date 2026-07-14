# Unique Construction — Technical Hand-off & Systems Documentation

A high-performance, responsive civil engineering portfolio and client management platform designed for **Chief Civil Engineer Kiran Patil** in Sangli, Maharashtra. This repository contains the production-ready implementation, including robust lead capture endpoints, advanced local SEO, automated communication notification pipelines, and database adapters.

---

## 1. System Architecture & Tech Stack

This website is engineered for maximum performance, security, and developer agility. It uses:
* **Frontend Framework:** Next.js 15 (React 19, App Router layout structure) & Vite (for lightning-fast preview renders).
* **Language:** TypeScript 5 (Strictly typed schemas and interfaces).
* **Styling Engine:** Tailwind CSS (Modern fluid spacing and golden beiges/deep forest-green colors).
* **Database & ORM:** Prisma ORM connected with a scalable **Supabase PostgreSQL** cloud instance.
* **Storage Provider:** Supabase Storage Bucket (`unique-portfolio`) for uploading site progress pictures and blueprints.
* **Notification Dispatchers:** NodeMailer SMTP transport (Email summaries to `kiranpatil3534@gmail.com`) and WhatsApp API Gateway Deep Links (direct mobile consultations at `+918459081484`).

```
                              [ Client Browser (Vite/NextJS) ]
                                              │
                      ┌───────────────────────┴───────────────────────┐
             (Public Form Submission)                             (Admin Login)
                      │                                               │
                      ▼                                               ▼
          [ API Route: /api/enquiry ]                        [ Admin Dashboard ]
                      │                                               │
        ┌─────────────┼─────────────┐                           ┌─────┴─────┐
        ▼             ▼             ▼                           ▼           ▼
   [ Rate Limit ]  [ Prisma ] [ Nodemailer ]             [ Status Check ] [ WhatsApp ]
   (Memory Token) (Supabase DB)  (SMTP Alert)              (Case Review)   (Click-to-chat)
```

---

## 2. Production Environment Variables Template

To activate the persistent database client, image upload buckets, and SMTP email mailers, create a `.env` file at the root using the keys defined below:

```env
# ==============================================================================
# 1. CORE APPLICATION CONTEXT
# ==============================================================================
GEMINI_API_KEY="AI_STUDIO_USER_SECRET_KEY"
APP_URL="https://uniqueconstruction.in"

# ==============================================================================
# 2. PRISMA DATABASE COORDINATES (SUPABASE POSTGRESQL)
# ==============================================================================
# Pooled connection string used by the live NextJS/Express API routes
DATABASE_URL="postgresql://postgres:[YOUR_PASSWORD]@aws-0-us-east-1.pooler.supabase.com:5432/postgres?pgbouncer=true"

# Direct connection string utilized for schema migrations and DB push operations
DIRECT_URL="postgresql://postgres:[YOUR_PASSWORD]@aws-0-us-east-1.pooler.supabase.com:5432/postgres"

# ==============================================================================
# 3. SUPABASE SECURE STORAGE & ASSETS (CLIENT SAFES)
# ==============================================================================
NEXT_PUBLIC_SUPABASE_URL="https://yourprojectid.supabase.co"
NEXT_PUBLIC_SUPABASE_ANON_KEY="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.your-anon-key-here"

# ==============================================================================
# 4. OUTBOUND EMAIL NOTIFICATIONS (NODEMAILER SMTP CONFIG)
# ==============================================================================
SMTP_HOST="smtp.gmail.com"
SMTP_PORT="587"
SMTP_SECURE="false" # Set to "true" ONLY if using Port 465 (SSL)
SMTP_USER="sender-alert-account@gmail.com"
SMTP_PASSWORD="xxxx-xxxx-xxxx-xxxx" # Gmail App Password or Resend API Token
```

---

## 3. Communication Modules

### A. Lead Notifications API Route (`src/app/api/enquiry/route.ts`)
Processes incoming form requests, enforces rate-limiting security, pushes record values to Supabase DB via Prisma, and dispatches an automated HTML-styled lead alert email summary directly to `kiranpatil3534@gmail.com`.
* If SMTP credentials are not populated in the system environment, the route intelligently prints a visual mock layout console log to prevent runtime server crashes, allowing local developers to continue sandbox testing.

### B. Dynamic WhatsApp Deep-Link Generator
Returns or executes custom formatted click-to-chat WhatsApp deep links targeting the Chief Civil Engineer's coordinates: `+918459081484`.
* **Standard Pre-filled Text Payload:**
  > *"Hello Kiran, a new construction inquiry has been received from [Client Name] for Sangli, MH. Phone: [Phone]... Details: [Message]"*
* Implemented dynamically within the **Admin Console Control Panel** (`src/components/AdminConsole.tsx`), allowing administrators to immediately review leads and launch high-conversion WhatsApp negotiations with a single click.

---

## 4. Comprehensive Search Engine Optimization (SEO)

The portal incorporates elite SEO and dynamic metadata structures to capture local "Civil Engineer in Sangli" and "turnkey builders" search queries:

### A. Robots Policy File (`src/app/robots.txt`)
Provides full index permissions for human clients, Google crawler bots, and bingbots mapping public paths (`/about`, `/services`, `/projects`, `/gallery`, `/contact`), while securely blocklisting private workspaces (`/admin`, `/dashboard`, `/api/*`).

### B. Dynamic Sitemap XML (`src/app/sitemap.ts`)
Conforms perfectly to standard search crawler indexation policies. Dynamically aggregates public routes, assigning optimal prioritization values (Home at `1.0`, Project portfolio galleries at `0.9`, other routes at `0.8`).

### C. Rich JSON-LD Local Schema
Embeds a complete structural `ConstructionBusiness` schema directly into the root public layout page headers (`src/app/(public)/layout.tsx`), defining:
* Business category (`ConstructionBusiness` and `CivilEngineering`)
* Local address coordinates (Sangli, Maharashtra)
* Founder and established credentials (Kiran Patil, Estd. 2018)
* Contact coordinates (Phone: `+918459081484`, Email: `kiranpatil3534@gmail.com`)

---

## 5. System Rate Limiting Security

Spam and API flood attacks are mitigated via a **memory-token sliding window bucket** configured on the contact endpoint:
* **Spam Constraints:** Limits submissions to **5 enquiries per minute per IP address**.
* **IP Extraction:** Parses incoming reverse-proxy Headers (`x-forwarded-for` and fallback connection states).
* **Memory Management:** Spawns a background cleanup routine that purges stale rate limit states every **2 minutes** to maintain a near-zero RAM footprint.

---

## 6. Step-by-Step Developer Setup & Commands

To get this project running in your local sandbox or live production hosting provider (Vercel, AWS, Cloud Run), follow these procedures sequentially:

### Step 1: Install System Dependencies
Execute a clean installation of all package layers:
```bash
npm install
```

### Step 2: Database Schema Synchronization & Migration
Create database tables on Supabase using the local Prisma blueprint:
```bash
npx prisma db push
```
*This synchronizes the PostgreSQL catalog directly with your Prisma model schema without bloating the system with historic migration files.*

### Step 3: Generate the Prisma Client
Build the local type-safe Prisma client:
```bash
npx prisma generate
```

### Step 4: Boot Local Development Server
Launch the active server to view visual edits in real-time:
```bash
npm run dev
```
*The local development portal binds to `http://localhost:3000`.*

### Step 5: Verify Syntax and Linting
Validate TypeScript type constraints and syntax structures:
```bash
npm run lint
```

### Step 6: Compile Production Build
Perform full ahead-of-time bundling to generate optimized production-ready HTML, CSS, and JS bundles:
```bash
npm run build
```
