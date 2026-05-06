# Design Brief: YouTube Title & Description Maker

**Purpose:** Fast, intuitive AI-powered generation tool for creators. Confidence through instant suggestions, clarity through visual hierarchy.

**Tone:** Modern minimalist with technical precision. Functional speed tempered by subtle polish. Calm efficiency.

## Palette (Light / Dark)

| Token | Light | Dark |
|-------|-------|------|
| **Primary (CTA)** | 0.55 0.24 24 (red) | 0.68 0.18 24 (warm red) |
| **Background** | 0.98 0 0 (off-white) | 0.12 0 0 (almost black) |
| **Card** | 1.0 0 0 (white) | 0.16 0 0 (charcoal) |
| **Muted** | 0.92 0 0 (light grey) | 0.2 0 0 (dark grey) |
| **Border** | 0.88 0.02 254 (cool grey) | 0.25 0.02 254 (subtle grey) |
| **Foreground** | 0.15 0 0 (near black) | 0.95 0 0 (off-white) |

## Typography

| Role | Font | Usage |
|------|------|-------|
| **Display (Headings)** | Space Grotesk | Titles, generated suggestions, section headers |
| **Body (UI/Copy)** | Inter | Instructions, labels, descriptions, metadata |
| **Mono** | System mono | N/A for this tool |

## Structural Zones

| Zone | Treatment | Intent |
|------|-----------|--------|
| **Header** | `bg-card` + `border-b` solid | Persistent navigation area |
| **Main Content** | `bg-background` | Primary workspace |
| **Input Section** | `bg-card` with light border | Visual containment for controls |
| **Suggestion Cards** | `bg-card` elevated shadow | Distinct, tappable generation results |
| **Sidebar (History)** | `bg-muted/40` with border-r | Context-aware navigation |

## Component Patterns

- **Buttons:** Tight radius (4px), solid fills, no outlines. Primary in red accent, secondary in muted grey.
- **Cards:** 2px border (color-border), rounded-sm (4px), `shadow-md` by default. Elevation via shadow, not padding offset.
- **Input Fields:** `bg-input` (light grey), `border-border`, rounded-sm. Active state: `ring-2 ring-primary/50`.
- **History Items:** Inline text with hover highlight. Active item: bold + light background.
- **Copy Button:** Icon-only, text transforms on success ("Copied!").

## Motion & Interaction

- **Transition Default:** `transition-smooth` (0.3s cubic-bezier for all interactive elements).
- **Hover States:** Opacity shift on buttons (0.9x), shadow elevation on cards (+2px vertical).
- **Active States:** Opacity 0.75 on button press, no bouncing.
- **Toast Notifications:** Slide in from bottom-right, 3s auto-dismiss, semantic color (success green, error red).

## Signature Detail

Generative suggestion cards display **3 options per category** (titles, descriptions) with visual tokens: title cards bold/compact, description cards larger/multi-line. Each card has a mini "Copy" button that triggers inline feedback (button text changes to "✓ Copied" for 1.5s). This creates a rhythm of scan-and-clip confidence.

## Anti-Patterns

- No gradients, no shadows > 15px blur, no motion > 0.4s.
- No "Learn More" or marketing prose; every UI element is functional.
- Sidebar is optional in mobile (collapse to burger menu).

## Constraints

- Tool operates at high density but with generous vertical breathing.
- Accessibility: WCAG AA minimum; all interactive elements keyboard navigable.
- Responsive: Mobile-first (`sm:`, `md:`, `lg:` breakpoints).
