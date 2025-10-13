# Smart CampusMap - Replit Agent Guide

## Overview

Smart CampusMap is a campus navigation and discovery platform designed for Copperbelt University. The application helps students and staff find rooms, discover campus businesses, track events, and navigate the campus efficiently. Built with a focus on mobile-first design and real-time location services, it provides essential campus information at users' fingertips.

**Core Purpose:** Enable students to find available study rooms, locate campus businesses, discover events, and navigate the campus within 30 seconds.

**Tech Stack:**
- Frontend: React with TypeScript, Vite build system
- UI Framework: shadcn/ui (Radix UI primitives) with Tailwind CSS
- Map Integration: Leaflet for interactive campus maps
- State Management: TanStack Query (React Query)
- Backend: Express.js server with TypeScript
- Database: PostgreSQL via Neon serverless (Drizzle ORM)
- Design System: Material Design principles with Google Maps-inspired patterns

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Component Structure:**
- **Page-based routing:** Client-side routing implemented through state management in `App.tsx`
- **Page components:** Landing, Dashboard, Map, Rooms, Businesses, Events, and Profile pages
- **Shared components:** Reusable UI components for cards (BusinessCard, EventCard, RoomCard), navigation (BottomNav), map controls, and search functionality
- **Design system:** Built on shadcn/ui component library with custom Tailwind configuration for consistent theming

**State & Data Management:**
- TanStack Query for server state and API data fetching
- Custom query client configuration with credential handling and error management
- Local storage for user preferences (theme, landing page visibility)
- In-memory mock data for development (rooms, businesses, events, locations)

**Routing Strategy:**
- Single-page application with conditional rendering based on state
- Bottom navigation for mobile, supporting Map, Rooms, Businesses, Events, and Profile tabs
- Landing page shown only on first visit (controlled via localStorage)

**UI/UX Patterns:**
- Mobile-first responsive design with bottom navigation
- Dark/light theme support with system preference detection
- Touch-optimized controls (minimum 44px touch targets)
- Material Design elevation patterns for depth (hover-elevate, active-elevate-2 classes)
- Map-centric interface as primary interaction surface

### Backend Architecture

**Server Framework:**
- Express.js with TypeScript (ESM modules)
- Vite middleware integration for development HMR
- Custom logging middleware for API request tracking
- Error handling middleware with status code normalization

**API Design:**
- RESTful API pattern (routes prefixed with `/api`)
- Placeholder route registration in `server/routes.ts`
- Storage abstraction layer for database operations
- Session management ready (connect-pg-simple for PostgreSQL sessions)

**Storage Layer:**
- **Interface-based design:** `IStorage` interface defines contract for data operations
- **In-memory implementation:** `MemStorage` class for development/testing
- **User management:** CRUD operations for user entities (getUser, getUserByUsername, createUser)
- **Extensibility:** Easy to swap implementations (memory → database) without changing consumers

**Build & Deployment:**
- Development: tsx for TypeScript execution with hot reload
- Production: Vite builds client, esbuild bundles server into single ESM file
- Static asset serving configured for production builds

### Data Storage

**Database Configuration:**
- **PostgreSQL via Neon Serverless:** WebSocket-based connection pooling for serverless environments
- **ORM:** Drizzle ORM with type-safe schema definitions
- **Schema location:** `shared/schema.ts` for shared types between client and server
- **Migration strategy:** Drizzle Kit for schema migrations (`db:push` command)

**Current Schema:**
- Users table with UUID primary key, username (unique), and password fields
- Zod validation schemas for insert operations
- Type inference for TypeScript integration

**Design Rationale:**
- Shared schema ensures type consistency across full stack
- Neon serverless chosen for edge deployment compatibility
- Drizzle ORM provides lightweight, type-safe database operations without heavy runtime overhead

### External Dependencies

**Mapping & Location Services:**
- **Leaflet 1.9.4:** Core mapping library for interactive campus maps
- Custom marker system with status-based color coding (green=free, red=occupied, purple=business)
- User location tracking with geolocation API
- Tile layer: OpenStreetMap (configurable for alternative providers)

**UI Component Libraries:**
- **Radix UI:** Unstyled, accessible component primitives (dialogs, dropdowns, sheets, etc.)
- **shadcn/ui:** Pre-styled component collection built on Radix UI
- **Tailwind CSS:** Utility-first CSS framework with custom design tokens
- **Lucide React:** Icon library for consistent iconography

**Typography & Fonts:**
- Google Fonts CDN for web fonts
- **Inter:** Primary UI font (body text, labels)
- **Poppins:** Display font (headings, CTAs)
- **JetBrains Mono:** Monospace font (room numbers, coordinates)

**Development Tools:**
- **Vite:** Build tool and dev server with plugin ecosystem
- **TypeScript:** Type safety across entire codebase
- **React Query:** Data fetching, caching, and synchronization
- **React Hook Form + Zod:** Form validation (ready for implementation)

**Third-party Integrations (Configured):**
- Session storage: PostgreSQL session store (connect-pg-simple)
- Error tracking: Replit-specific plugins for development debugging
- Build optimizations: esbuild for server bundling, Vite for client optimization

**Design Tokens:**
- HSL-based color system with CSS variables for theme switching
- Custom elevation system using opacity-based shadows
- Responsive breakpoints aligned with Tailwind defaults (mobile: <768px)
- Border radius system: sm=3px, md=6px, lg=9px