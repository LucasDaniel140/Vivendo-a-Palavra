# Igreja Vivendo a Palavra - Project Documentation

## Overview
Church website built with Next.js featuring:
- **Purpose**: Religious/church website with admin panel and public pages
- **Technology**: Next.js 15.3.3, React, TypeScript, Tailwind CSS, Radix UI
- **Current State**: Successfully running in Replit environment

## Recent Changes (September 23, 2025)
- ✅ Imported GitHub project and configured for Replit environment
- ✅ Installed all dependencies and resolved module issues
- ✅ Configured Next.js for Replit proxy with 0.0.0.0:5000 binding
- ✅ Set up environment variables structure (.env.local)
- ✅ Created Frontend workflow running on port 5000
- ✅ Fixed cross-origin warnings with allowedDevOrigins
- ✅ Configured deployment settings for autoscale

## Project Architecture

### Frontend Structure
- **Framework**: Next.js with App Router
- **Styling**: Tailwind CSS + Radix UI components
- **Port**: 5000 (configured for Replit environment)
- **Host**: 0.0.0.0 (allows Replit proxy access)

### Key Directories
- `src/app/` - Next.js app router pages
  - `(public)/` - Public pages (church info, services, etc.)
  - `admin/` - Administrative dashboard
- `src/components/` - Reusable UI components
- `src/lib/` - Utilities and external service clients
- `public/` - Static assets and images

### External Integrations
- **Supabase**: Database and authentication
- **Google AI (Genkit)**: AI functionality  
- **Stripe**: Payment processing
- **Firebase**: Additional backend services

### Environment Variables Required
```
NEXT_PUBLIC_SUPABASE_URL=https://wchizhixspqfsthajlir.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=
GOOGLE_API_KEY=
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=
STRIPE_SECRET_KEY=
FIREBASE_API_KEY=
FIREBASE_AUTH_DOMAIN=
FIREBASE_PROJECT_ID=
FIREBASE_STORAGE_BUCKET=
FIREBASE_MESSAGING_SENDER_ID=
FIREBASE_APP_ID=
```

### Workflow Configuration
- **Name**: Frontend
- **Command**: `npx next dev -H 0.0.0.0 -p 5000`
- **Port**: 5000
- **Output**: webview

### Deployment Configuration
- **Type**: autoscale (stateless web application)
- **Build**: `npm run build`
- **Run**: `npm start`

## Development Notes
- Application successfully compiles and runs
- YouTube video embeds are working
- Background video loading functional
- Cross-origin issues resolved with allowedDevOrigins
- Ready for production deployment

## User Preferences
- None specified yet