---
trigger: glob
globs: "*.html, *.jsx, *.tsx, *.css, *.js, *.vue, *.svelte"
description: "Visual asset selection, photography standards, diagram cards, micro-animations, hero entrance, and WebGL/shader limits."
---

# Visuals, Motion & Effects Rules

Visual assets, photographs, icons, and micro-interactions must adhere to professional restraint and authentic execution.

## 1. Visual & Asset Standards

* **Real Photography:** Use real, licensed, or authentic photographs where they fit. Stand-in photographs must represent the actual kind of object or environment. Never pass off mood stock as the client's actual product.
* **Full-Color Real Icons:** Use real full-colour icons for third-party tools and applications. Do not use drawn imitation icons or generic emoji glyphs for functional UI navigation.
* **Diagram Cards:** Use clear diagram cards (e.g., a central hub with branching lanes, sequential processors, active pulses along lines) to explain architecture and workflows.
* **Photographic Scale:** Show products at true scale; hero objects must dominate their frame rather than sit floating in a small grey box. Swatches must actively change the displayed image.

## 2. Motion & Micro-Interactions

* **Hover Responses:** Every interactive element must answer the pointer:
  * Linked cards lift 2px with smooth shadow expansion.
  * Photographs zoom 1.02–1.03 within their frame.
  * Buttons step on hover and press on click (`active:scale-95` or `active:scale-[0.99]`).
  * Text links draw underlines smoothly.
* **Entrance Animation:** The hero enters once on load using `data-enter`. No repeated re-triggering.
* **No Scroll-Triggered Fades:** Never use card fades that trigger upon scrolling down, scroll-jacking, or text parallax.
* **Card Loops:** Looping cards cycle smoothly in 2.5–4 seconds, repeat indefinitely, pause/restart on hover, and include a pause control if moving past 5 seconds.
* **Respect Reduced Motion:** When `prefers-reduced-motion` is active, all animations must rest, transitions must be instantaneous, and no content may remain hidden.
* **Shader & WebGL Constraints:** Shaders and 3D scenes are permitted only on technical topics (tech, software, gaming, hardware). Maintain a strict limit of at most 4 live WebGL contexts per page.
