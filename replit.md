# Overview

This is a 3D Solar System Simulator built with React Three Fiber, Express.js backend, and PostgreSQL database integration. The application provides an interactive 3D visualization of our solar system where users can explore planets, control animation speed, and view detailed information about celestial bodies. The project features a modern full-stack architecture with real-time 3D graphics, comprehensive UI components, and a scalable backend structure.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **React 18** with TypeScript as the main frontend framework
- **React Three Fiber** for 3D graphics rendering and WebGL integration
- **@react-three/drei** for enhanced 3D components and utilities
- **Zustand** for state management across multiple stores (solar system, game, audio)
- **Tailwind CSS** with custom design system for styling
- **Radix UI** components for accessible, unstyled UI primitives
- **Vite** as the build tool and development server

## Backend Architecture
- **Express.js** with TypeScript for the REST API server
- **Modular routing system** with centralized route registration
- **Memory storage interface** with plans for database integration
- **Middleware stack** for JSON parsing, URL encoding, and request logging
- **Error handling** with standardized error responses

## Data Layer
- **Drizzle ORM** configured for PostgreSQL database operations
- **Schema-first approach** with TypeScript type generation
- **Zod validation** for input validation and type safety
- **Database migrations** managed through Drizzle Kit
- **Memory storage fallback** for development and testing

## State Management
- **Zustand stores** for different application domains:
  - Solar system state (planet selection, animation controls)
  - Game state management with phase transitions
  - Audio controls and sound management
- **Reactive state updates** with automatic UI synchronization
- **Local storage integration** for user preferences

## 3D Graphics Pipeline
- **Three.js** as the underlying 3D engine
- **React Three Fiber** for declarative 3D scene composition
- **Custom shader support** via vite-plugin-glsl
- **Orbital mechanics simulation** with realistic planet movements
- **Interactive camera controls** with OrbitControls
- **Dynamic lighting system** with shadow casting

## UI Component System
- **Radix UI primitives** for accessibility compliance
- **Custom component library** with consistent theming
- **CSS custom properties** for dynamic color schemes
- **Responsive design** with mobile-first approach
- **Component composition patterns** for reusability

# External Dependencies

## Database & ORM
- **@neondatabase/serverless** - Serverless PostgreSQL driver for Neon database
- **Drizzle ORM** - Type-safe database toolkit with PostgreSQL dialect
- **connect-pg-simple** - PostgreSQL session store for Express sessions

## 3D Graphics & Animation
- **Three.js ecosystem**:
  - `@react-three/fiber` - React renderer for Three.js
  - `@react-three/drei` - Useful helpers and abstractions
  - `@react-three/postprocessing` - Post-processing effects
- **vite-plugin-glsl** - GLSL shader file support

## UI Framework & Components
- **Radix UI** - Complete set of accessible UI primitives
- **Tailwind CSS** - Utility-first CSS framework
- **class-variance-authority** - Component variant management
- **cmdk** - Command palette component

## State & Data Management
- **Zustand** - Lightweight state management
- **@tanstack/react-query** - Server state synchronization
- **Zod** - Schema validation library

## Development Tools
- **Vite** - Fast build tool and development server
- **TypeScript** - Static type checking
- **ESBuild** - Fast JavaScript bundler for production
- **PostCSS** - CSS processing with autoprefixer

## Fonts & Assets
- **@fontsource/inter** - Inter font family
- **Google Fonts** integration for Space Mono font family