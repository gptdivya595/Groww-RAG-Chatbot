# Design System Philosophy: The Fiscal Curator

This design system is built upon the concept of **"The Fiscal Curator."** In the world of mutual funds and financial FAQ assistance, trust is not built through density or heavy-handed security metaphors; it is built through clarity, breathing room, and editorial precision. 

We avoid the "template" look of traditional fintech by rejecting rigid grids and harsh borders. Instead, we use intentional asymmetry, sophisticated tonal layering, and high-contrast typography to create an experience that feels less like a software utility and more like a high-end financial publication.

---

## 1. Creative North Star: The Fiscal Curator
The goal is to move the user from a state of financial anxiety to one of informed confidence. We achieve this through:
*   **Architectural Depth:** Using layers of color rather than lines to define space.
*   **Editorial Pacing:** Leveraging the `manrope` display scale to create hierarchy that feels authoritative and curated.
*   **Glassmorphic Intelligence:** Utilizing semi-transparent surfaces for the FAQ assistant’s interactions to signify a "living" layer of information sitting atop the foundational data.

---

## 2. Color Strategy & The "No-Line" Rule

The palette is anchored by the Groww signature green, but elevated through high-end neutral transitions.

### The "No-Line" Rule
**Explicit Instruction:** Designers are prohibited from using 1px solid borders to section content. Boundaries must be defined solely through background color shifts or subtle tonal transitions.
*   Use `surface_container_low` for the main body area.
*   Use `surface_container_lowest` (pure white) for high-priority interactive cards.
*   A section shift is achieved by moving from `surface` to `surface_container`.

### Surface Hierarchy & Nesting
Treat the UI as a series of physical layers. 
*   **Base Layer:** `surface` (#f7f9fb)
*   **Content Areas:** `surface_container_low` (#f2f4f6)
*   **Interactive Components:** `surface_container_lowest` (#ffffff)
*   **Elevated Overlays:** Semi-transparent `surface_bright` with a 20px backdrop-blur.

### Signature Textures (Glass & Gradient)
To provide a premium polish, main CTAs should not be flat. Use a subtle linear gradient from `primary` (#006c4f) to `primary_container` (#00d09c) at a 135-degree angle. This "visual soul" ensures the primary action feels tactile and pressurized.

---

## 3. Typography: Editorial Authority

We use two distinct typefaces to balance character with utility.

*   **Display & Headlines (Manrope):** This is our "Editorial" voice. Use `display-lg` and `headline-lg` with generous letter-spacing (-0.02em) to create a high-end, bespoke feel. Manrope’s geometric nature conveys modern stability.
*   **Body & Utility (Inter):** The "Functional" voice. Inter is used for all FAQ content (`body-md`) and labels (`label-md`). It is optimized for readability in dense financial contexts.

**Scale Usage:**
*   **FAQ Questions:** `title-lg` (Inter, Medium weight)
*   **Assistant Responses:** `body-lg` (Inter, Regular weight)
*   **Disclaimer/Fine Print:** `label-sm` (Inter, Regular, `on_surface_variant`)

---

## 4. Elevation & Depth: Tonal Layering

Traditional drop shadows are often too "muddy" for a high-trust financial environment. We use **Tonal Layering**.

*   **The Layering Principle:** Place a `surface_container_lowest` card on a `surface_container_low` background. This creates a "soft lift" that is felt rather than seen.
*   **Ambient Shadows:** If a floating element (like a chat bubble) requires a shadow, use: `box-shadow: 0 12px 32px -4px rgba(25, 28, 30, 0.06);`. The shadow color must be a low-opacity version of `on_surface`, never pure black.
*   **The Ghost Border:** If a boundary is required for accessibility, use a "Ghost Border": `outline-variant` (#bacac1) at 15% opacity.

---

## 5. Components

### Primary Buttons
*   **Background:** Gradient of `primary` to `primary_container`.
*   **Typography:** `title-sm` (Inter, Bold, `on_primary`).
*   **Rounding:** `full` (9999px) for a modern, approachable feel.
*   **Interaction:** On hover, increase the brightness of the `primary_container` stop.

### FAQ Interaction Cards
*   **Container:** `surface_container_lowest`.
*   **Border:** None. Use a 4% ambient shadow.
*   **Rounding:** `lg` (1rem).
*   **Spacing:** 24px internal padding to ensure the financial data "breathes."

### Input Fields (Search/Query)
*   **Background:** `surface_container_high`.
*   **State:** On focus, transition background to `surface_container_lowest` and add a 1px "Ghost Border" of `primary` at 20% opacity.
*   **Rounding:** `md` (0.75rem).

### Mutual Fund "Quick-View" Chips
*   **Style:** `surface_container_highest` background with `on_surface_variant` text.
*   **Rounding:** `sm` (0.25rem).
*   **Rule:** No dividers. Use 8px of horizontal whitespace between chips.

---

## 6. Do’s and Don’ts

### Do
*   **DO** use whitespace as a functional tool. If two pieces of information are different, increase the margin rather than adding a line.
*   **DO** use `primary_fixed_dim` (#2fe0aa) for success states or "positive trend" indicators in fund performance.
*   **DO** use `tertiary` (#515f74) for secondary information like "Last Updated" or "Source."

### Don’t
*   **DON’T** use 100% opaque borders. They create visual noise that reduces the "High-Trust" feel.
*   **DON’T** use standard blue for links. Use `primary` (#006c4f) to maintain brand alignment.
*   **DON’T** crowd the layout. If an FAQ answer is long, use `surface_container_low` to wrap the specific block of text, separating it from the prompt.
*   **DON’T** use harsh shadows. If a component looks like it's "hovering" too high, it loses its grounded, trustworthy appeal. Keep it subtle.