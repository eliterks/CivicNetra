# CivicNetra - Vite + Clerk + Convex Template

A modern SaaS template built with Vite for lightning-fast frontend development, Clerk for authentication, and Convex for real-time database functionality.

## Overview

This template provides a complete foundation for building the SaaS application with:

- **Vite** - Modern frontend tooling with instant HMR and optimized builds
- **Clerk** - Secure authentication and user management
- **Convex** - Real-time database with serverless functions
- **Tailwind CSS** - Utility-first CSS framework
- **Radix UI** - Accessible component primitives
- **React Router** - Client-side routing

## Quick Start

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Set up environment variables**
   ```bash
   npm run setup
   ```
   Copy `.env.example` to `.env` and fill in your actual values.

3. **Configure Clerk**
   - Create account at [Clerk Dashboard](https://dashboard.clerk.com/)
   - Create new application
   - Copy your keys to `.env` file

4. **Configure Convex**
   ```bash
   npm run convex:dev
   ```
   Follow the prompts to create/link your Convex project.

5. **Start development server**
   ```bash
   npm run dev
   ```

## Environment Variables

Create a `.env` file in the root directory with the following variables:

```env
# Clerk Authentication
VITE_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
CLERK_SECRET_KEY=your_clerk_secret_key
CLERK_SIGNING_KEY=your_clerk_signing_key

# Convex Database
VITE_CONVEX_URL=your_convex_deployment_url
CONVEX_DEPLOY_KEY=your_convex_deploy_key

# Optional: Supabase (if using both)
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key

# Development Tools
VITE_TEMPO=false
NODE_ENV=development
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run setup` - Show setup instructions
- `npm run convex:dev` - Start Convex development
- `npm run convex:deploy` - Deploy to Convex
- `npm run lint` - Run ESLint

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # Shadcn/ui components
│   └── wrappers/       # Layout wrappers
├── lib/                # Utility functions
├── pages/              # Page components
└── stories/            # Storybook stories
```

## Documentation

For detailed setup instructions and configuration guides, visit our [comprehensive documentation](https://tempolabsinc.mintlify.app/ViteClerkConvexStripe).
