# Design System Specification: Clean Healthcare & Wellness UI/UX

This document formalizes the design language, token system, and layout principles extracted from the reference layout `image_4aae66.jpg`. This specification serves as a direct instruction set for an automated design agent or developer to recreate web layouts matching this specific brand identity.

---

## 1. Design Philosophy & Tone
The design style from `image_4aae66.jpg` follows a highly professional, modern, and trustworthy layout tailored for digital healthcare, clinic scheduling, and telemedicine platforms. It balances a clean, structured corporate tech layout with smooth visual gradients and rounded soft-geometry components to appear approachable and authoritative.

*   **Primary Tone:** Trustworthy, clinical, serene, and modern.
*   **Visual Highlights:** Smooth linear gradients blending teal into soft clean backgrounds, rounded container cards, high-contrast crisp text hierarchy, and structured interactive schedulers.

---

## 2. Design Tokens (Colors & Typography)

### A. Color Palette
```yaml
Primary / Brand:
  Teal-Cyan: "#14B8A6"       # Active buttons, accents, primary brand color
  Deep-Teal: "#0D9488"       # Secondary hover states, dark clinical brand blocks
  Soft-Teal-Tint: "#E6F4F1"  # Light background blocks, highlights, tags

Backgrounds:
  Canvas-White: "#FFFFFF"    # Standard white section backgrounds
  Gradient-Start: "#D1FAE5"  # Light mint-green/teal mix at top of hero sections
  Gradient-End: "#FFFFFF"    # Seamlessly blends into white canvas
  Dark-Accent-Bg: "#0F766E"  # High-contrast solid dark teal ribbon callout

Neutrals & Text:
  Text-Primary: "#0F172A"    # Near-black Slate-900 for titles and body text
  Text-Secondary: "#475569"  # Muted Slate-600 for descriptions, subtitles
  Border-Light: "#E2E8F0"    # Crisp separation for input fields and cards
```

### B. Typography & Hierarchy
*   **Primary Font Family:** Clean, geometric sans-serif (e.g., *Inter*, *Sora*, or *Plus Jakarta Sans*).
*   **Headings:** Thick font weights (`700` or `800`) using `Text-Primary`. Key value propositions can utilize highlighted brand colors (`Teal-Cyan`) inline.
*   **Body & Descriptions:** Light or regular weights (`400`) utilizing `Text-Secondary` with comfortable line height (`1.6`).

---

## 3. Structural Layout & Component Breakdown

As demonstrated in `image_4aae66.jpg`, the landing page uses a modern multi-section grid layout:

### A. Navigation Bar
*   **Left Alignment:** Brand logo (`WeHealth` style) featuring a medical cross icon built with teal geometric shapes.
*   **Center/Right Alignment:** Simple text navigation links (`About Us`, `Facilities & Services`, `Career`, `Patients and Visitors`).
*   **Action Element:** High-contrast `Teal-Cyan` solid or outline action button (`LOGIN`) aligned to the far right.

### B. Hero Section with Gradient Glow
*   **Left Column (Value Prop):** Large bold headline using two-tone typography (e.g., "Empowering **Health** and Wellness") followed by an informational paragraph block.
*   **Right Column (Visual Centerpiece):** High-quality cutout image of a smiling medical professional. The image should be cropped cleanly or paired with a circular element containing a "Live Doctors" floating notification bubble.
*   **Background Layer:** Smooth top-down gradient originating from a soft mint/teal tint (`Gradient-Start`) melting smoothly into absolute `Canvas-White`.

### C. The Integrated Scheduling Bar (The Core Call-to-Action)
A primary user interaction point overlaying the bottom boundary of the Hero section:
*   **Container Style:** A floating horizontal pill-shaped block or sharp container block using a rich solid color (`Deep-Teal` or `Dark-Accent-Bg`).
*   **Grid Fields:** 3 drop-down selection nodes bordered smoothly by vertical split lines:
    1.  *Hospital/Location Selection*
    2.  *Specialist Department Selection*
    3.  *Doctor Availability Selection*
*   **Action Element:** A square, crisp search button with a magnifying glass icon aligned to the right edge.

### D. Facilities & Vertical Tab Selection
*   **Layout:** A split two-column section.
*   **Left Sidebar Tabs:** A vertical menu listing medical departments (`Medical Check Up`, `Dental Specialist Clinic`, `Laboratory`, `Pharmacy`, `Radiology`). The active tab uses a soft gradient highlight block or a clean teal border accent.
*   **Right Display Card:** A wide container with soft rounded corners (`border-radius: 16px`) showing a descriptive photo of the chosen department, a small subtitle header, descriptive text, and a `Learn More` CTA button.

### E. Alternate Alternating Content Block
*   Features a large, softly rounded medical portrait image (`border-radius: 40px`) aligned on one side, mirrored with a clear header block ("Connect with a Doctor Anytime & Anywhere"), an informational text layout, and a prominent call-to-action button.

### F. Dark Callout Band (Trust Ribbon)
*   A solid, full-bleed band colored in a deep medical green/teal mix (`Dark-Accent-Bg`) to break the visual continuity of the white sections.
*   Contains a centered bold white statement: *"Trust We Support to be your partner in health and wellness."* accompanied by a minimalist pill action button.

### G. Latest News & Articles Grid
*   A standard 3-column card grid template.
*   Each card features a thumbnail photo with a clean border radius, metadata text (e.g., date stamp in fine print), a short headline, a "Continue Reading" link, and minimalist card separation.

---

## 4. UI Patterns & Polish Rules
To ensure the automated agent replicates the precise styling of `image_4aae66.jpg`, apply these rules globally:
1.  **Border Radius:** Use an alternating border radius framework. High-interaction cards and large imagery use soft roundings (`16px` to `24px`), while structural element backgrounds use smooth custom curves.
2.  **Buttons (CTAs):** Primary buttons must use flat solid `Teal-Cyan` filling with clean white text, precise internal padding, and rounded edges.
3.  **Whitespace:** Ensure expansive padding between sections (`padding: 80px 0;`) to create an open, hygienic, and premium medical-tech experience.
