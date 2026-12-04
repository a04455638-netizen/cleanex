# CLEANIX Responsive Design

## Breakpoints Verified
- Mobile: `320px`, `360px`, `375px`, `390px`, `430px`
- Tablet: `768px`, `1024px`
- Desktop: `1280px`, `1440px`, `1920px`

## Key Responsive Patterns
- Global `overflow-x-hidden` on `body` in `src/app/layout.tsx`.
- Grid item `min-w-0` protection on bento tables (`src/components/landing/features-section.tsx`).
- Safe-area bottom padding (`pb-[env(safe-area-inset-bottom)]`) on mobile bottom navigation bars (`PortalShell`, `WorkspaceShell`).
- Deterministic SSR/client UZS formatting in `src/features/dashboard/utils/format.ts` to prevent hydration mismatches.
