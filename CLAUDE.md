# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

### Development
- `npm run dev` - Start Next.js development server
- `npm run build` - Build static site for production (exports to `out/`)
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

### Key Notes
- Static export enabled (`nextConfig.output = 'export'`)
- Images are unoptimized for static export
- ESLint ignores build errors
- Site uses Next.js 14.1 with App Router

## Tech Stack

### Core Framework
- **Next.js 14.1.0** with App Router (RSC enabled)
- **TypeScript** for type safety
- **Tailwind CSS** for styling with custom theme

### UI Components
- **shadcn/ui** component system using Radix UI primitives
- **Framer Motion** for animations
- **Particle.js** for background effects
- **Custom fonts**: Inter, Cormorant, Cinzel

### Styling Architecture
- **Custom color system**: Navy/gold theme with CSS variables
- **Dark mode** support via `next-themes`
- **Tailwind animations** for UI interactions
- **Component variants** via `class-variance-authority`

## Project Structure

### Key Directories
```
app/                    # Next.js App Router pages
├── globals.css         # Global styles + Tailwind
├── layout.tsx          # Root layout (providers, fonts)
├── page.tsx            # Homepage
├── about/              # About page
├── careers/            # Career listings and roles
├── solutions/          # Product offerings
└── contact/            # Contact page

components/             # React components
├── ui/                 # shadcn/ui reusable components
├── sections/           # Landing page sections
├── navigation.tsx      # Main navigation
├── footer.tsx          # Site footer
└── particles-background.tsx # Particle.js wrapper

lib/                    # Utilities
└── utils.ts            # Helper functions
hooks/                  # Custom React hooks
└── use-toast.ts        # Toast notification context
```

### Special Pages
- **Careers section** with detailed role pages
- **Solutions section** showcasing alpha generation, backtesting, trading systems
- **Investor login** page at `/investor-login`

## Custom Configuration

### Tailwind Config
- Extended color palette with navy/gold scheme
- Custom font families (Inter, Cormorant, Cinzel)
- Custom animations for accordion and scroll indicators

### Build Setup
- Static export configuration in `next.config.js`
- Custom theme provider exports under `components/theme-provider.tsx`
- No API routes (static site only)