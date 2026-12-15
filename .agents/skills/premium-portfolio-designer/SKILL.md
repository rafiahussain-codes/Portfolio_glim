---
name: premium-portfolio-designer
description: Guides the design, development, optimization, and verification of high-converting, accessible, responsive, and visually refined professional portfolio websites. Use when building, redesigning, auditing, or polishing a personal or agency portfolio.
---

# Premium Portfolio Designer

Use this skill to design, build, and verify professional portfolio websites that balance visual craft, performance, accessibility, and conversion.

## Core Standards

### 1. Premium UI/UX Design Principles
- **Visual Hierarchy**: Establish a clear focal point per section (hero value proposition, featured work, proof, CTA).
- **Restraint & Whitespace**: Use generous negative space to let work breathe; avoid visual clutter, competing gradients, or gratuitous badges.
- **Cohesive Color System**: Define semantic tokens (background, surface, primary text, muted text, accent, border) with light/dark mode parity if supported.
- **Consistent Elevation & Borders**: Prefer subtle 1px borders or soft, layered shadows over heavy drop shadows.

### 2. Modern Frontend Development
- **Semantic HTML5**: Use `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, and `<footer>` appropriately.
- **Clean Architecture**: Separate layout primitives, reusable UI components, and content/data modules.
- **Modern CSS**: Leverage CSS Grid, Flexbox, custom properties, `clamp()`, container queries, and `:has()` where appropriate.
- **Progressive Enhancement**: Ensure core content and navigation work without fragile client-side dependencies.

### 3. Responsive Layouts
- **Mobile-First Breakpoints**: Design from small screens up (`320px` -> `768px` -> `1024px` -> `1280px+`).
- **Zero Horizontal Overflow**: Verify no element causes horizontal scrolling at any viewport width.
- **Touch-Friendly Targets**: Keep interactive elements at least `44x44px` on touch devices with adequate spacing.

### 4. Professional Typography & Spacing
- **Type Scale**: Use a deliberate scale (e.g., fluid `clamp()` headings) with clear contrast between display, heading, body, and caption styles.
- **Readability**: Constrain body copy line length to `60–75ch` and use comfortable line height (`1.5–1.7` for body, `1.1–1.25` for headings).
- **Spacing Rhythm**: Use a consistent spacing scale (e.g., 4px/8px base) for padding, gaps, and section cadence.

### 5. Smooth & Accessible Animations
- **Purposeful Motion**: Animate only to clarify state changes, guide attention, or add subtle polish.
- **GPU-Friendly Properties**: Prefer `transform` and `opacity`; avoid animating layout properties (`width`, `height`, `top`, `left`).
- **Reduced Motion**: Always respect `@media (prefers-reduced-motion: reduce)` by disabling or simplifying non-essential motion.

### 6. Image Optimization & Gallery Design
- **Modern Formats & Sizing**: Serve WebP/AVIF with explicit `width` and `height` (or `aspect-ratio`) to prevent Cumulative Layout Shift (CLS).
- **Loading Strategy**: Eager-load above-the-fold hero media (`fetchpriority="high"`); lazy-load below-the-fold gallery items (`loading="lazy"`).
- **Gallery Craft**: Present case studies and project thumbnails with consistent aspect ratios, crisp hover states, and clear project context (role, outcome, stack).

### 7. SEO Best Practices
- **Metadata**: Include unique `<title>`, `<meta name="description">`, canonical URL, and Open Graph / Twitter Card tags.
- **Heading Structure**: Use a single `<h1>` per page and logical `<h2>`–`<h3>` hierarchy without skipping levels.
- **Structured Data**: Add JSON-LD (`Person`, `CreativeWork`, or `WebSite`) where applicable.

### 8. Accessibility Testing
- **Keyboard Navigation**: Every interactive control must be reachable and operable via `Tab`, `Enter`, `Space`, and `Escape`, with visible `:focus-visible` outlines.
- **Color Contrast**: Meet WCAG AA minimum contrast (`4.5:1` for normal text, `3:1` for large text and UI components).
- **Screen Reader Support**: Provide descriptive `alt` text for meaningful images, `aria-hidden="true"` for decorative icons, and accessible names for icon-only buttons.

### 9. Browser-Based Visual Verification
- **Multi-Viewport Inspection**: Verify rendered pages in a real browser across desktop, tablet, and mobile viewports.
- **Interactive State Checks**: Test hover, focus, active, modal/drawer, and form submission states visually.
- **Console & Network Hygiene**: Confirm zero console errors, zero broken assets, and clean Core Web Vitals (LCP, CLS, INP).

### 10. Conversion-Focused Portfolio Design
- **Clear Positioning**: State who you are, what you do, and who you help within the first screen.
- **Outcome-Oriented Case Studies**: Highlight problem, approach, and measurable impact—not just screenshots.
- **Frictionless Contact**: Place clear, low-friction CTAs (email copy, contact form, or booking link) in the hero, after featured work, and in the footer.

---

## Implementation Checklist

- [ ] Define design tokens (colors, typography scale, spacing, radii, shadows).
- [ ] Build semantic HTML structure with single `<h1>` and landmark regions.
- [ ] Implement responsive grid/flex layouts across mobile, tablet, and desktop.
- [ ] Add fluid typography and `60–75ch` reading measure for prose.
- [ ] Optimize all images (modern formats, dimensions, lazy loading, `alt` text).
- [ ] Implement subtle `transform`/`opacity` transitions with `prefers-reduced-motion` support.
- [ ] Add SEO metadata (title, description, Open Graph, JSON-LD).
- [ ] Wire up conversion elements (above-the-fold CTA, case study outcomes, footer contact).

## Quality Assurance Checklist

- [ ] **Visual**: No horizontal overflow, clipped text, or misaligned grids at 375px, 768px, and 1440px.
- [ ] **Accessibility**: Full keyboard navigation works; `:focus-visible` is clear; WCAG AA contrast passes.
- [ ] **Performance**: No layout shifts (CLS), fast LCP, no unoptimized multi-megabyte images.
- [ ] **SEO**: Valid heading hierarchy, complete meta tags, descriptive link text.
- [ ] **Browser Verification**: Inspected in Chrome DevTools with zero console errors or failed network requests.
