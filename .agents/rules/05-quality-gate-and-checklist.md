---
trigger: always_on
description: "Frontend quality checklist across viewports (1440, 1024, 820, 768, 390, 320), accessibility, and strict prohibitions ('Never')."
---

# Quality Gate, Responsive Verification & Strict Prohibitions

Before considering any page or frontend component finished, verify it against the viewport checklist, accessibility standards, and non-negotiable prohibitions.

## 1. Viewport & Responsive Checklist

* **First Screen:** Fills the viewport alone at 1440x900 without the second section peeking in. Main action button is visible above the fold.
* **One Section Per Screen:** Sections measure 1 or 2 screens tall. No awkward half-empty sections or crowded margins.
* **Equal Content Edges:** Left and right content edges align to container wraps or grid columns across all screen widths.
* **Visual Drawing:** Every visual, chart, and thumbnail draws correctly across all standard breakpoints: 1440, 1024, 820, 768, 390, and 320 px. Refused 3D/effects show a still fallback image.
* **Mobile (390 & 320 px):**
  * Sections expand naturally with their content; no overlapping text or elements hidden behind fixed bottom bars.
  * Touch targets: Every link and button outside running body text is at least 44px tall, with at least 8px spacing between adjacent tap targets.
  * Zero horizontal overflow (`off-viewport`) at 320px width.
  * Form inputs and action buttons take full width on mobile viewports.

## 2. Accessibility & Technical Standards

* **Controls & Headings:** Every button and input has an accessible name, visible label, and proper focus ring (`focus-visible`). Headings descend sequentially (`h1` -> `h2` -> `h3`) without skipping levels.
* **Skip Link & Tab Navigation:** Tab reaches the skip link first. Menu toggle buttons clearly indicate expanded state (`aria-expanded`).
* **Text Contrast:** Ensure WCAG AA contrast ratio across all text and background combinations.
* **Performance:** Optimize image formats and dimensions; prevent layout shifts (CLS) by giving images explicit aspect ratios.

## 3. Strict Prohibitions ("Never")

* **NEVER** use scroll-triggered fade-ins on every section, text parallax, or scroll-jacking.
* **NEVER** pass off generic stock photos as the client's actual product, people, or facility.
* **NEVER** invent fake customer reviews, fabricated statistics, or imitation logos.
* **NEVER** use violet or lavender in the page's own design palette (accent, ground, gradient, or effect tint) unless explicitly mandated by third-party brand assets.
* **NEVER** use placeholders or lorem ipsum in production deliverables.
