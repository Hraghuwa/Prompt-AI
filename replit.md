# Raghuwanshi Caters - Luxury Wedding Catering Website

## Overview

This is a premium luxury catering website for Raghuwanshi Caters, an Indian catering company established in 1990. The website targets high-net-worth Indian families, luxury wedding planners, and premium corporate clients. The primary goal is driving immediate inquiries and bookings through call and WhatsApp CTAs.

The site features a royal Indian luxury design aesthetic with deep maroon, royal black, ivory, and antique gold accents. It's built as a single-page application with multiple sections showcasing services, gallery, testimonials, and contact functionality.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight React router)
- **Styling**: Tailwind CSS v4 with custom CSS variables for luxury theme colors (gold, royal)
- **UI Components**: shadcn/ui component library with Radix UI primitives
- **Animations**: Framer Motion for scroll animations and transitions
- **State Management**: TanStack React Query for server state
- **Forms**: React Hook Form with Zod validation

### Backend Architecture
- **Runtime**: Node.js with Express 5
- **Language**: TypeScript with ESM modules
- **API Structure**: RESTful endpoints under `/api` prefix
- **Build Tool**: esbuild for server bundling, Vite for client

### Database Layer
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema Location**: `shared/schema.ts` (shared between client and server)
- **Migrations**: Drizzle Kit with `db:push` command
- **Current Tables**: `inquiries` table for contact form submissions

### Project Structure
```
client/           # React frontend
  src/
    components/   # UI components (layout, sections, ui)
    pages/        # Page components
    hooks/        # Custom React hooks
    lib/          # Utilities and query client
server/           # Express backend
  index.ts        # Entry point
  routes.ts       # API route definitions
  storage.ts      # Database operations
  db.ts           # Database connection
shared/           # Shared code between client/server
  schema.ts       # Drizzle schema definitions
```

### Build Process
- Development: Vite dev server with HMR proxied through Express
- Production: Vite builds static assets to `dist/public`, esbuild bundles server to `dist/index.cjs`

## External Dependencies

### Database
- PostgreSQL (configured via `DATABASE_URL` environment variable)
- Drizzle ORM for type-safe database operations
- connect-pg-simple for session storage (available but may not be in use)

### UI/Design
- Google Fonts: Playfair Display, Cormorant Garamond, Montserrat
- Lucide React for icons
- Embla Carousel for testimonials slider

### Replit-Specific
- @replit/vite-plugin-runtime-error-modal for error display
- @replit/vite-plugin-cartographer and dev-banner for development
- Custom meta images plugin for OpenGraph tags with Replit domains

### Form Handling
- react-hook-form with @hookform/resolvers
- Zod for schema validation (shared via drizzle-zod)