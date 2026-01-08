# LET ME KNOW ME - Self-Discovery Test Hub

## Overview

LET ME KNOW ME is a Korean-language self-discovery platform that provides a centralized hub for various personality and aptitude assessment tests. The application offers a gentle, pastel-themed user experience designed to help users explore different aspects of their personality through tests including MBTI, Enneagram, and other personality frameworks.

The platform is built as a single-page application with a card-based navigation system. Users browse available tests from the homepage and navigate to individual test experiences. Each test provides a multi-question assessment followed by personalized, detailed results.

**Current Status (January 2026)**: Multiple fully functional tests are live including MBTI, Enneagram, Five Elements, Fortune 2026, Dark Empath, Sociopathy, Psychopathy, True Colors, DISC, Introvert/Extrovert, EQ, Dopamine, Attachment, Love Style, Inner Persona, Shadow Persona, Overload, Competition, Compatibility, ADHD, Borderline Style, Astrology, and Saju Compatibility tests.

**Saju Compatibility Test (사주 궁합)**: 
- MVP implementation using Five Elements (오행) based compatibility scoring
- Two-person input form with birth year/month/day/hour and calendar type selection
- Backend API with rate limiting, validation, and file-based result persistence
- Result page displays compatibility score (0-100), grade, element distribution charts, and relationship tips
- Note: Phase 2 will add authentic 사주 features (lunar calendar conversion, 절기-based month branches, 천간/십성/대운)

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React 18 with TypeScript, using Vite as the build tool and development server. The application follows a component-based architecture with client-side routing.

**Routing**: Wouter library provides lightweight client-side routing. Routes are defined in `App.tsx` and include:
- Home page (`/`) - Test selection hub
- MBTI test flow (`/mbti-test`, `/mbti-result`)
- Enneagram test flow (`/enneagram-test`, `/enneagram-result`)
- Not found page for undefined routes

**UI Component System**: shadcn/ui component library (New York style variant) provides the foundation for the design system. Components are built on Radix UI primitives with Tailwind CSS for styling. The design emphasizes:
- Pastel color palette with soft, welcoming tones
- Card-based layouts with 18px border radius
- Responsive grid systems (1-column mobile, 2-3 column desktop)
- Korean typography using system fonts (`-apple-system`, `Apple SD Gothic Neo`, `Noto Sans KR`)

**State Management**: React Query (TanStack Query) handles server state and data fetching. Local component state is managed with React hooks.

**Styling Approach**: Tailwind CSS with extensive custom CSS variables for theming. The design system uses HSL color notation for easy theme customization and supports both light and dark modes (though currently focused on light mode with pastel aesthetics).

### Backend Architecture

**Server Framework**: Express.js with TypeScript, supporting both development and production modes.

**Development Mode**: Vite dev server integrated as middleware, providing hot module replacement and fast refresh. The server proxies frontend requests and serves the development build.

**Production Mode**: Static file serving from the `dist/public` directory. All routes fall through to `index.html` for client-side routing support.

**API Design**: RESTful API pattern with `/api` prefix for all backend routes. Currently uses in-memory storage with a defined storage interface for future database integration.

**Build Process**: 
- Frontend built with Vite (outputs to `dist/public`)
- Backend bundled with esbuild (outputs to `dist/index.js`)
- Single production artifact for deployment

### Data Storage

**Current Implementation**: In-memory storage using a `MemStorage` class that implements the `IStorage` interface. Designed for easy migration to persistent storage.

**Schema Definition**: Drizzle ORM schema defined for PostgreSQL with a users table including:
- UUID primary key
- Username (unique)
- Password field

**Database Configuration**: Drizzle configured for PostgreSQL dialect with the Neon serverless driver. Migration files stored in the `migrations` directory.

**Data Models**: 
- Test questions stored as TypeScript constants in data files (`client/src/data/`)
- Results calculated client-side from user responses
- No persistent storage of test results - tests are single-session experiences
- No user accounts or authentication required

**Test Data Files**:
- `mbti-questions.ts` - 16 MBTI questions with two options each
- `mbti-results.ts` - 16 personality type descriptions with characteristics, strengths, and weaknesses
- `enneagram-questions.ts` - 10 Enneagram questions with 9 options each
- `enneagram-results.ts` - 9 type descriptions with characteristics, strengths, weaknesses, and growth paths

### Test Implementation Pattern

Each personality test follows a consistent pattern:

1. **Question Data**: Structured arrays of questions with multiple choice options, each mapped to personality types
2. **Test Page**: Progressive question display with progress tracking
3. **Answer Collection**: Client-side state accumulation of user responses
4. **Result Calculation**: Algorithm to determine personality type from answer distribution
5. **Result Display**: Detailed presentation of personality type with characteristics, strengths, and weaknesses

**MBTI Test**: 16 questions across 4 dimensions (E/I, S/N, T/F, J/P). Each question presents two options that map to opposite ends of a dimension. The result is calculated by tallying responses per dimension and determining the dominant side for each, producing one of 16 personality types (e.g., ISTJ, ENFP).

**Enneagram Test**: 10 questions with 9 options each. Each option maps to one of the 9 Enneagram types. The result is calculated by counting selections per type and identifying the type with the most votes. The test tracks answers per question (not aggregate scores) to properly handle backward navigation and answer changes.

## External Dependencies

### UI Framework
- **Radix UI**: Comprehensive primitive component library for accessible UI elements (dialogs, dropdowns, popovers, etc.)
- **shadcn/ui**: Pre-built component patterns configured with New York style variant
- **Lucide React**: Icon library for UI elements

### Styling
- **Tailwind CSS**: Utility-first CSS framework with custom configuration
- **class-variance-authority**: Type-safe component variants
- **tailwind-merge**: Utility for merging Tailwind classes
- **clsx**: Conditional className utility

### Data Management
- **TanStack React Query**: Server state management and data fetching
- **React Hook Form**: Form state and validation management
- **Zod**: Schema validation library
- **Drizzle ORM**: TypeScript ORM for database operations
- **Drizzle Zod**: Integration between Drizzle and Zod for schema validation

### Database
- **Neon Serverless**: PostgreSQL database driver optimized for serverless environments
- **connect-pg-simple**: PostgreSQL session store (prepared for future session management)

### Routing
- **Wouter**: Minimalist client-side router for React

### Development Tools
- **Vite**: Fast build tool and dev server
- **esbuild**: JavaScript bundler for production builds
- **TypeScript**: Type safety and better developer experience
- **@replit/vite-plugin-***: Replit-specific development enhancements (error overlay, cartographer, dev banner)

### Date Handling
- **date-fns**: Modern date utility library

### UI Enhancement
- **embla-carousel-react**: Carousel component for potential future use
- **cmdk**: Command menu component
- **vaul**: Drawer component library