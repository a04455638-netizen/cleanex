# CLEANIX Design System

## 1. Visual Direction
CLEANIX uses a bright, lightweight, conversion-focused service aesthetic:
- Bright white (`#FFFFFF`) and soft mint-tinted (`#F8FFFD`) surfaces
- Mint (`#38E0C4`), turquoise (`#24CFC8`), and deep green (`#063D32`) accents
- Pill-shaped (`rounded-full`) CTA buttons and softly rounded (`rounded-2xl`) cards
- Clean, high-contrast typography with full Uzbek Latin and Russian Cyrillic support

## 2. Color System
| Token | Hex | Usage |
| --- | --- | --- |
| `--cleanix-mint` | `#38E0C4` | Primary CTA background, active highlights |
| `--cleanix-turquoise` | `#24CFC8` | Focus rings, brand accents |
| `--cleanix-deep-green` | `#063D32` | Secondary CTA, dark brand surfaces, primary CTA ink |
| `--cleanix-emerald` | `#10B981` | Positive metrics, success states |
| `--background` | `#FFFFFF` | Primary page background |
| `--background-soft` | `#F8FFFD` | Section & subtle surface background |
| `--foreground` | `#102820` | Primary body & heading text |
| `--foreground-secondary` | `#5B6B65` | Muted descriptions & secondary labels |
| `--border` | `#DDEEE8` | Card, input, and table borders |

## 3. Typography
- **Primary Sans**: `Plus Jakarta Sans` (supports Latin & Cyrillic-ext)
- **Monospace**: `JetBrains Mono` (order IDs, hex codes, tabular metrics)
- **Hierarchy**:
  - Hero Heading: `36px–48px`, `font-extrabold` (`800`), `tracking-tight`
  - Section Heading: `24px–30px`, `font-bold` (`700`)
  - Card Title: `16px–18px`, `font-bold` (`700`)
  - Body Text: `14px–16px`, `font-normal` (`400`)

## 4. Spacing & Layout
- Max container width: `1200px` (`max-w-[1200px]`)
- Standard section vertical spacing: `py-10` to `py-16`
- Card padding: `p-5` to `p-6` (`20px–24px`)

## 5. Button System
- **Primary**: `#38E0C4` background, `#063D32` text, `rounded-full`
- **Secondary**: `#063D32` background, `#FFFFFF` text, `rounded-full`
- **Outline**: `#FFFFFF` background, `#DDEEE8` border, hover `#24CFC8`
- **Ghost / Subtle**: Transparent or `#E9FBF6` background
- All buttons support `disabled` and `loading` states with `focus-visible:ring-2`.

## 6. Motion Rules
- Restrained, purposeful transitions defined in `src/lib/motion.ts`
- Global `<MotionConfig reducedMotion="user">` in `src/app/layout.tsx`
- Presets: `fadeInVariants`, `revealUpVariants`, `staggerContainerVariants`, `dialogVariants`, `accordionVariants`.

## 7. Responsive Behavior
- Mobile-first grid layouts (`grid-cols-1` -> `sm:grid-cols-2` -> `lg:grid-cols-4`)
- Horizontal overflow protection on tables (`overflow-x-auto`)
- Accessible touch targets (`h-10` / `h-11` minimum for interactive controls).
