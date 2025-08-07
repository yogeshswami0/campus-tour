# Campus Tour Platform

## Overview

Campus Tour is a comprehensive full-stack web application designed to help students explore and discover Indian colleges. The platform provides detailed college information, NIRF rankings, faculty directories, student social features, and a college predictor tool. It serves as a centralized hub for students to make informed decisions about their higher education journey by offering real-time data, social engagement capabilities, and interactive exploration tools.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
The client-side is built using React with TypeScript and follows a component-based architecture. Key architectural decisions include:

- **Routing**: Uses Wouter for lightweight client-side routing with dedicated pages for Home, Landing, College details, Explore, and Predictor
- **State Management**: Leverages TanStack Query for server state management, providing caching, background updates, and optimistic updates
- **UI Framework**: Built with shadcn/ui components and Radix UI primitives for consistent, accessible design system
- **Styling**: Utilizes Tailwind CSS with custom CSS variables for theming and responsive design
- **Authentication Flow**: Implements conditional routing based on authentication state, showing different experiences for authenticated vs. guest users

### Backend Architecture
The server follows a RESTful API architecture with the following patterns:

- **Framework**: Express.js server with TypeScript for type safety
- **Database Layer**: Uses Drizzle ORM for type-safe database operations with PostgreSQL
- **API Structure**: Organized route handlers in `/api` namespace with clear resource-based endpoints
- **Middleware**: Custom logging middleware for API request monitoring and error handling

### Data Storage Solutions
Database architecture is designed around educational data relationships:

- **Primary Database**: PostgreSQL with connection pooling via Neon serverless
- **Schema Management**: Drizzle Kit for database migrations and schema management
- **Data Models**: Comprehensive schema covering colleges, users, faculties, departments, NIRF rankings, placement statistics, and social features
- **Session Storage**: PostgreSQL-backed session store for authentication persistence

### Authentication and Authorization
Authentication system integrated with Replit's OIDC provider:

- **Authentication Provider**: OpenID Connect integration with Replit authentication
- **Session Management**: Server-side sessions stored in PostgreSQL with configurable TTL
- **Authorization Pattern**: Route-level protection using authentication middleware
- **User Management**: Automatic user profile creation and management with college affiliation

### Component Architecture
The frontend follows a hierarchical component structure:

- **Layout Components**: Reusable Navbar and Footer for consistent site structure
- **Page Components**: Full-page components for different routes (Home, Landing, CollegePage, etc.)
- **Feature Components**: Specialized components like CollegeCard, FacultyDirectory, StudentHub for specific functionality
- **UI Components**: Low-level shadcn/ui components for consistent design patterns

### Search and Discovery System
Implements comprehensive search capabilities:

- **Global Search**: Real-time search bar with autocomplete functionality across all colleges
- **Filtering System**: Multi-criteria filtering by type, state, and other college attributes
- **NIRF Integration**: Top college rankings display and search integration
- **College Predictor**: Form-based prediction system for college recommendations

## External Dependencies

### Database Services
- **Neon Database**: Serverless PostgreSQL database with connection pooling and WebSocket support for real-time features

### Authentication Services
- **Replit Authentication**: OIDC-based authentication system providing user identity and session management

### Development and Build Tools
- **Vite**: Frontend build tool with React plugin and development server
- **Drizzle Kit**: Database migration and schema management tools
- **TypeScript**: Type checking and compilation for both client and server code

### UI and Styling Libraries
- **Radix UI**: Headless UI components for accessibility and consistent behavior
- **Tailwind CSS**: Utility-first CSS framework for styling and responsive design
- **Lucide React**: Icon library for consistent iconography
- **shadcn/ui**: Pre-built component library built on Radix UI primitives

### Data Management
- **TanStack Query**: Server state management with caching, background updates, and optimistic updates
- **React Hook Form**: Form management with validation and error handling
- **Zod**: Schema validation for type-safe data handling
- **date-fns**: Date manipulation and formatting utilities

### Development Environment
- **ESBuild**: Fast JavaScript bundler for production builds
- **PostCSS**: CSS processing with Tailwind CSS and Autoprefixer plugins
- **Font Awesome**: Icon fonts for additional iconography needs