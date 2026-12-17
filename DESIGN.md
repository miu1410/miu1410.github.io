# DESIGN.md — M. Miftahuddin Zuhri, S.T. Civil Engineering Portfolio

Documented design system grounded in Civil, Geotechnical, and Infrastructure Engineering monographs (following `frontend-design`, `web-design-guidelines`, and `ui-motion-craft`).

## 1. Visual Direction & Domain Grounding
- **Subject Matter**: Civil & Geotechnical Infrastructure Supervision, Structural Quality Control (QC), Hydraulic Flood Control Research, and Multi-Standard ISO QHSE Management.
- **Material Palette**:
  - **Obsidian Slate (Dark Default)**: Warm dark basalt canvas (`hsl(24, 9%, 6%)`), elevated structural slab (`hsl(24, 8%, 10%)`), crisp bone-white ink (`hsl(36, 26%, 94%)`), stone secondary copy (`hsl(32, 10%, 66%)`), and brushed brass/champagne technical accent (`hsl(36, 44%, 68%)`).
  - **Alabaster Monograph (Light Theme)**: Archival drafting paper (`hsl(38, 33%, 96%)`), deep espresso ink (`hsl(24, 16%, 10%)`), and aged brass accent (`hsl(28, 52%, 36%)`).

## 2. Typographic Rules & Anti-Slop Discipline
- **Display & Section Headings**: `Cormorant Garamond` / editorial serif with `text-wrap: balance`, clean sentence-case authority, and **zero** repetitive colored-italic single-word gimmicks on section `<h2>` titles.
- **Body & Interface Copy**: `Plus Jakarta Sans` (`line-height: 1.65`, `max-width: 62ch`, `text-wrap: pretty`).
- **Technical Data & Stationing**: `JetBrains Mono` with `font-variant-numeric: tabular-nums` for highway stationing (`KM 409–410`), ISO codes (`9001 · 14001 · 45001 · 31000`), GPA (`3.26`), EPT (`520`), and gallery counters (`1 / 7`).

## 3. Interaction, Motion & Accessibility Floor
- **Keyboard Accessibility**: High-contrast `2px solid var(--accent)` `:focus-visible` rings (`outline-offset: 3px`) across all buttons, links, tabs, and thumbnails.
- **Physical Feedback**: GPU-composited `transform: scale(0.98)` tactile press response (`120ms`) and `2px` top scroll-progress bar (`transform: scaleX()`).
- **Full-Screen Lightbox**: Dedicated darkroom inspection mode (`object-fit: contain`) with `←` / `→` / `Esc` keyboard navigation for inspecting real field construction photos, AutoCAD drawings, and ISO certificates without cropping.
- **Mobile Touch Ergonomics**: `>= 16px` form inputs (no iOS zoom), `touch-action: manipulation`, and zero horizontal overflow from `360px` upward.
