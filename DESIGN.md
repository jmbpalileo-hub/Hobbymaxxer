---
name: Hobbymaxxer
description: Brisbane hobby discovery — from curious to committed in five minutes.
colors:
  forest:      "#1A3C2E"
  forest-deep: "#0D2018"
  fern:        "#52B788"
  leaf:        "#D9EFE3"
  leaf-pale:   "#D1FAE5"
  coral:       "#E85D3A"
  coral-pale:  "#FEF0EC"
  page:        "#F7F9F7"
  mist:        "#E2EAE4"
  ghost:       "#7F9E84"
  warn:        "#D97706"
  danger:      "#DC2626"
typography:
  display:
    fontFamily: "System (SF Pro Display / Roboto)"
    fontSize: "30px"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "System"
    fontSize: "20px"
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  title:
    fontFamily: "System"
    fontSize: "16px"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "-0.01em"
  body:
    fontFamily: "System"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "System"
    fontSize: "11px"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "0.08em"
rounded:
  sm:   "4px"
  md:   "12px"
  lg:   "16px"
  xl:   "20px"
  full: "999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "20px"
  xl: "28px"
components:
  button-primary:
    backgroundColor: "{colors.coral}"
    textColor: "#FFFFFF"
    rounded: "{rounded.xl}"
    padding: "16px 24px"
  button-primary-active:
    backgroundColor: "#CF4F2F"
    textColor: "#FFFFFF"
    rounded: "{rounded.xl}"
    padding: "16px 24px"
  button-secondary:
    backgroundColor: "#FFFFFF"
    textColor: "{colors.forest}"
    rounded: "{rounded.xl}"
    padding: "12px 20px"
  chip-active:
    backgroundColor: "{colors.forest}"
    textColor: "#FFFFFF"
    rounded: "{rounded.full}"
    padding: "8px 16px"
  chip-inactive:
    backgroundColor: "#FFFFFF"
    textColor: "{colors.ghost}"
    rounded: "{rounded.full}"
    padding: "8px 16px"
  card:
    backgroundColor: "#FFFFFF"
    textColor: "{colors.forest-deep}"
    rounded: "{rounded.xl}"
    padding: "16px"
---

# Design System: Hobbymaxxer

## 1. Overview

**Creative North Star: "The Local Expert"**

Hobbymaxxer is a knowledgeable Brisbane friend who has already tried the climbing gym at Kangaroo Point, found the right watercolour class in Fortitude Valley, and tells you what it actually costs without making you feel naive for asking. The system matches that register: warm confidence, no hype, no gamification. Every screen is a direct conversation — here's what fits you, here's where to do it, here's what it costs.

The visual language grows from a single committed choice: deep forest green (#1A3C2E) as the primary brand colour. In Brisbane this is the colour of Mt Coot-tha at midday, of the D'Aguilar Range from the Story Bridge. It is an unusual choice for a mobile app — which is why it works. It signals that this product is grounded in a real place and a real outdoors-and-creativity culture, not assembled from a SaaS component kit. Every other colour serves it. Warm coral (#E85D3A) is reserved for one thing: the action worth taking. Category colours annotate content as a field guide marks specimens.

The system explicitly rejects the Generic SaaS Dashboard — flat indigo brand colour, feature-checklist cards, data-table visual language, productivity-tool feel — and the Pastel Wellness softness of apps like Calm or Headspace, which would signal the wrong register for a product about doing things.

**Key Characteristics:**
- Deep forest green as the dominant brand colour — confident, place-specific, non-default
- Coral (#E85D3A) on primary CTAs only — one loud action per screen, everywhere else holds back
- Category colours as taxonomy top-stripes on cards — visual field-guide annotation, not decoration
- ALL CAPS label style (`tracking-widest`, ghost colour) for section headers — the typographic signature
- Segmented fill bar for barrier level — the signature component; reads like a trailhead difficulty marker
- All card shadows tinted with forest green — no neutral grey shadows in this system

## 2. Colors: The Kangaroo Point Palette

A forest primary, one coral signal, and four tonal greens. Every neutral carries a green undertone. No blues, no purples.

### Primary
- **Kangaroo Point Green** (`#1A3C2E`): The primary brand colour. Active states, headings, progress fills, selected borders, navigation active indicator, quiz option fill. The forest colour of Brisbane's south bank.
- **Near-Black Ink** (`#0D2018`): Display headings and all primary body text. Near-black with a green undertone — richer than neutral black, consistent with the system's identity.

### Secondary
- **Coral Signal** (`#E85D3A`): Primary CTA buttons only. Never used as a system colour or decorative tint. One element per screen. Its rarity is its power.
- **Coral Pale** (`#FEF0EC`): Background tint behind saved-state indicators referencing coral actions.

### Tertiary
- **Spring Green** (`#52B788`): Saved and active hobby status feedback. Success states. Tonal sibling to the primary — lighter, fresher, forward-moving.
- **Leaf** (`#D9EFE3`): Selected chip backgrounds. Active state fill on option tiles. Light enough to recede, green enough to signal selection.
- **Leaf Pale** (`#D1FAE5`): Active hobby background in saved hobby cards.

### Neutral
- **Barely-Green Page** (`#F7F9F7`): Screen background. Almost white, with just enough green undertone to feel warm. Not the cream default.
- **Mist** (`#E2EAE4`): Card borders (when used), dividers, input strokes, inactive chip borders. Green-tinted — never stone-grey.
- **Ghost** (`#7F9E84`): Secondary text, placeholders, inactive labels, section eyebrows. Reads as calm, not absent.

### Named Rules
**The One Coral Rule.** The coral (#E85D3A) is the loudest thing on any screen. At most one element per screen uses coral. Its rarity is what makes it land — the moment the user should act.

**The No-Blue Rule.** This system contains no blues, indigos, or purples. Any `#4F46E5` or variant is a sign a component was copied from a generic source. Replace with forest or ghost.

**The Green Shadow Rule.** All shadows use `#1A3C2E` as their shadow colour at low opacity (0.05–0.08). Never use `#000000` or neutral grey for shadows in this system.

## 3. Typography

**Display / All roles:** System font — SF Pro Display on iOS, Roboto on Android. No custom font loading.

**Character:** Personality is delivered entirely through weight contrast, tight tracking on display sizes, and the ALL CAPS label style. The system trusts system fonts and pushes them hard rather than reaching for a third-party face.

### Hierarchy
- **Display** (800 weight, 30px, line-height 1.1, -0.02em tracking): Screen greetings ("Hey, Jose."), tab hero headings ("Explore"). The extrabold weight at tight tracking gives authority without shouting.
- **Headline** (800 weight, 20px, line-height 1.2, -0.01em tracking): Card titles, dashboard name, quiz results heading.
- **Title** (700 weight, 16px, line-height 1.3, -0.01em tracking): Hobby names in cards, section titles where larger isn't warranted.
- **Body** (400 weight, 14px, line-height 1.5): Hobby descriptions, supporting text, secondary content. Ghost colour (#7F9E84) unless primary emphasis is needed.
- **Label** (600 weight, 11px, 0.08em tracking, ALL CAPS): Section eyebrows ("BROWSE BY CATEGORY", "TOP PICKS FOR BRISBANE", "MY HOBBIES"). The typographic signature of the system.

### Named Rules
**The Label Rule.** Section headers are ALL CAPS, `tracking-widest`, ghost colour (#7F9E84), 11px semibold. Never title-case, never the same size as body. Consistent use of this style is what makes the app read as designed rather than assembled.

**The Weight-First Rule.** Hierarchy is expressed through weight contrast before size. An extrabold 16px heading outranks a regular 22px one. Resist adding font sizes; add weight contrast instead.

## 4. Elevation

Flat-by-default with a single warm lifted state for cards. No layered shadow vocabulary, no elevation ramps. Depth is signalled by colour alone on most surfaces.

### Shadow Vocabulary
- **Card ambient** (`shadowColor: #1A3C2E, offset: (0,1), opacity: 0.06, radius: 6`): All hobby cards and venue cards. Diffuse, barely perceptible, gives cards ground without competing with category stripe colour.
- **Card subtle** (`shadowColor: #1A3C2E, offset: (0,1), opacity: 0.05, radius: 4`): Saved hobby cards in the dashboard. Slightly lighter than card ambient — same family, less insistence.

### Named Rules
**The Flat-By-Default Rule.** Screen backgrounds, section containers, list backgrounds, and filter pills are flat. Shadow appears only on the primary content unit (cards). When in doubt, no shadow.

## 5. Components

### Buttons
Warm and approachable. Generous padding, softly rounded (20px radius). Two variants in regular use.

- **Shape:** Generously rounded (20px / `rounded-xl` equivalent)
- **Primary (Coral):** `bg-coral` (#E85D3A), white text, bold 800 weight, ALL CAPS tracking, 16px × 48px padding. Used for the single most important action per screen.
- **Secondary:** White background, `border-mist`, forest-green text, same shape. Used for secondary actions (Retake quiz, Explore, Cancel).
- **States:** Active at 85% opacity. No hover distinct from active on mobile; focus ring is forest-green 2px outline.

### Category Colour Top Stripes
Not a border — a 3px tall View at the top of every card, full width, colour sourced from `hobby.category.color`. This is the field-guide taxonomy annotation. It fires before the reader looks at the name.

### Chips (Filter Pills / Category Chips)
- **Shape:** Fully rounded (999px)
- **Active:** `bg-forest` (#1A3C2E), white text, 600 weight, ALL CAPS, 0.04em tracking
- **Category active (Explore screen):** Uses the category's own colour as background. This is the one exception to the no-dynamic-bg rule — categories own their colours.
- **Inactive:** White background, `border-mist`, ghost text
- **Padding:** 8px 16px

### Cards
- **Corner Style:** Generously rounded (20px / `rounded-2xl` equivalent)
- **Background:** White (#FFFFFF)
- **Category Stripe:** 3px top stripe in `hobby.category.color` — first visual element, not decorative
- **Shadow:** Card ambient (see Elevation)
- **Border:** None (shadow + stripe replace it)
- **Internal Padding:** 16px

### HobbyCard — Barrier Bar (Signature Component)
5 equal rectangular segments (20px × 6px, 4px gap, 4px radius each). Filled segments: `bg-forest`. Empty segments: `bg-mist`. Reads like a trailhead difficulty marker from a national park sign.

Do not replace with dots, stars, or percentages. The bar is the system's identifier.

### Quiz Option Tiles
- **Default:** White background, `border-mist`, icon in `bg-page` (barely-green)
- **Selected:** `bg-leaf` background, `border-forest` 1px, icon in `bg-forest` (white icon inside)
- **Shape:** 20px radius
- **Padding:** 16px

### Search Input
- **Style:** White background, `border-mist` 1px, 12px radius, ghost search icon
- **Focus:** `border-forest` — subtle, not alarming
- **Placeholder:** Ghost colour (#7F9E84) — must meet 4.5:1 on white

### Navigation (Tab Bar)
- **Background:** White (#FFFFFF)
- **Active tint:** Forest green (#1A3C2E)
- **Inactive tint:** Ghost (#7F9E84)
- **Top border:** Mist (#E2EAE4), 1px
- **Label:** 10px, 600 weight, 0.05em tracking (matches label register)

## 6. Do's and Don'ts

### Do:
- **Do** use `#1A3C2E` for all primary interactive states: active tabs, selected options, progress bars, filled barrier segments.
- **Do** put the coral (`#E85D3A`) on exactly one primary CTA per screen. One button. One action. That's it.
- **Do** write section headers as ALL CAPS, tracking-widest, ghost colour, 11px semibold. Every section eyebrow, everywhere.
- **Do** use the segmented fill bar for barrier level — 5 segments, forest fill, mist empty. Never replace with dots.
- **Do** add a 3px category colour top stripe to every hobby card. It's the first thing the eye lands on.
- **Do** tint all shadows with `#1A3C2E` at 0.05–0.08 opacity. No grey shadows.
- **Do** use `font-extrabold tracking-tight` for display and headline roles.

### Don't:
- **Don't** use flat indigo (`#4F46E5` or any blue-purple) anywhere. This system has no blues. That colour belongs to the Generic SaaS Dashboard this product explicitly rejects.
- **Don't** use cream or warm-tan page backgrounds (`#F4F1EA` and variants). The page background is barely-green (#F7F9F7), not cream.
- **Don't** gamify. No streak counters, XP bars, percentage-complete progress, or achievement pop-ups beyond the badge system. That's Duolingo's job.
- **Don't** use coral (`#E85D3A`) as a system colour, tint, background, or decorative element. It is reserved for primary CTA buttons only.
- **Don't** use title-case semibold for section headers. They are ALL CAPS tracking-widest or they're wrong.
- **Don't** apply pastel wellness softness — no `#F0FDF4` near-white greens, no breathe-in animations, no oversized rounded-3xl modals with blurred backgrounds.
- **Don't** use neutral grey (`#94A3B8`, `#CBD5E1`, slate-* defaults) for text, borders, or shadows. Every neutral in this system carries a green undertone. Check the token before reaching for a Tailwind default.
