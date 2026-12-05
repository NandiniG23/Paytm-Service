# Paytm Service Portal (Next.js App Router)

Full-stack Next.js application for a digital payment services, merchant onboarding, financial service assistance, business solutions, and employment agency, complete with a JWT-protected administrator dashboard and MongoDB backend.

## Tech Stack

- **Framework:** Next.js 14 (App Router + API Route Handlers)
- **UI & Styling:** React, Tailwind CSS, Lucide React, React Hook Form, Recharts, Axios
- **Backend & Database:** MongoDB + Mongoose, JWT (`jsonwebtoken`), `bcrypt`, native FormData file uploads

## Project Structure

- `src/app/(public)/` — Public corporate website (`Home`, `Services`, `Merchant Solutions`, `Careers`, `About Us`, `Contact Us`)
- `src/app/admin/` — Protected Admin Dashboard (`Overview & Analytics`, `Services`, `Merchants`, `Jobs`, `Applications`, `Inquiries`, `Settings`)
- `src/app/api/` — Next.js API Route Handlers (Auth, Services, Merchants, Jobs, Inquiries, Site Settings, Protected Uploads)
- `src/models/` — Mongoose schemas (`User`, `Service`, `MerchantApplication`, `Job`, `JobApplication`, `Inquiry`, `SiteSettings`)
- `src/lib/` — MongoDB connection cache, JWT auth guard, file upload helper, API client
- `scripts/seed.js` — Database seeder for default admin, initial services, jobs, and site settings

## Quick Start

1. **Ensure MongoDB is running locally** on `mongodb://127.0.0.1:27017`.
2. **Install dependencies:**
   ```bash
   npm install
   ```
3. **Seed initial data (if not already seeded):**
   ```bash
   npm run seed
   ```
4. **Run the development server:**
   ```bash
   npm run dev
   ```
5. **Access the application:**
   - Public Website: `http://localhost:3000`
   - Admin Portal: `http://localhost:3000/admin/login`
   - Default Admin Credentials (configured in `.env`):
     - Email: `admin@finsevadigital.in`
     - Password: `Admin@12345`
