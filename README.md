# Community Support & Digital Services Hub

Next.js and React app for the Community Support, Education & Digital Services platform.

## Project Structure

```text
app/              Next.js App Router pages and global CSS
components/       Shared React components like the main menu and hero slider
data/             Website copy, menu items, services, audiences, and slider data
locales/          Future English, Somali, and Arabic translation files
lib/              Shared helpers and service clients
lib/supabase/     Supabase browser/admin client setup
public/images/    Local website images
supabase/         Supabase notes and future database migrations
node_modules/     Installed npm packages after npm install
```

## Main Pages

```text
/               Homepage
/contact        Request support, appointments, and consultations
/resources      Resource center with search and filtering
/blog           Blog and knowledge hub
/dashboard      Admin dashboard scaffold
```

## Run

```bash
npm install
npm run dev
```

Open:

```text
http://localhost:3000
```

If another app is already using port 3000, run this app on 3001:

```bash
PORT=3001 npm run dev
```

Then open:

```text
http://localhost:3001
```

## Build

```bash
npm run build
npm start
```

## Supabase

Copy `.env.example` to `.env.local` when you connect Supabase:

```bash
cp .env.example .env.local
```

Then fill in:

```text
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
```
