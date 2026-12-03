# Changelog

## Phase 02 — Premium Brand Identity, Design System, and Landing Style Direction
- Created original geometric CLEANIX brand mark and wordmark (`src/components/brand/cleanix-logo.tsx`, `src/app/icon.svg`).
- Established centralized CSS variables and Tailwind v4 semantic tokens in `src/app/globals.css`.
- Configured `Plus Jakarta Sans` and `JetBrains Mono` with Latin and Cyrillic support in `src/app/layout.tsx`.
- Created restrained Motion presets with `prefers-reduced-motion` support (`src/lib/motion.ts`).
- Built reusable core UI components in `src/components/ui/`: `Button`, `Input`, `PhoneInput`, `Select`, `Checkbox`, `Switch`, `Badge`, `StatusBadge`, `Card`, `ServiceCard`, `StatsCard`, `TrustCard`, `FeatureCard`, `Dialog`, `Dropdown`, `Tabs`, `Tooltip`, `Toast`, `EmptyState`, `LoadingState`, `Skeleton`, and `Table`.
- Added `/design-system` showcase route (`src/app/design-system/page.tsx`) for visual and responsive review.
- Updated `docs/DESIGN_SYSTEM.md`.

## Phase 03 — Landing Page Structure, Header, and Hero Section
- Implemented two-level responsive `Header` (`src/components/layout/header.tsx`) with CLEANIX logo, tagline, UZ/RU language switcher, "Demo olish" & "Kirish" CTAs, main navigation with "Tez kunda" badges for upcoming sections, and mobile drawer.
- Built `HeroSection` (`src/components/landing/hero-section.tsx`) with two-column composition: headline, CTAs ("Bepul boshlash", "Demoni ko‘rish"), three benefit indicators, and a soft organic mint-turquoise dashboard + floating courier status mockup clearly labeled as demo data.
- Built `QuickBenefits` strip (`src/components/landing/quick-benefits.tsx`) with four core value propositions.
- Assembled `src/app/page.tsx` with semantic anchor containers (`#home`, `#features`, `#industries`, `#how-it-works`, `#benefits`, `#pricing`, `#faq`, `#contact`) and functional Demo request modal.
