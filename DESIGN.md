---
name: Personal Portfolio
description: A light teal, square-edged single-page portfolio built from hairlines, white surfaces and dated entries.
colors:
  accent: "rgb(15 118 110)"
  accent-strong: "rgb(17 94 89)"
  paper: "rgb(244 247 248)"
  surface: "rgb(255 255 255)"
  tint: "rgb(230 244 242)"
  line: "rgb(207 227 225)"
  ink: "rgb(15 23 42)"
  muted: "rgb(71 85 105)"
  selection: "rgb(153 246 228)"
typography:
  display:
    fontFamily: "Space Grotesk, system-ui, sans-serif"
    fontSize: "clamp(3.5rem, 7vw, 5rem)"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.025em"
  display-compact:
    fontFamily: "Space Grotesk, system-ui, sans-serif"
    fontSize: "clamp(2rem, 11vw, 3.5rem)"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Space Grotesk, system-ui, sans-serif"
    fontSize: "1.875rem"
    fontWeight: 700
    lineHeight: "2.25rem"
  headline-compact:
    fontFamily: "Space Grotesk, system-ui, sans-serif"
    fontSize: "clamp(1.25rem, 7vw, 1.5rem)"
    fontWeight: 700
    lineHeight: 1.5
  title:
    fontFamily: "Space Grotesk, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: "1.75rem"
  title-small:
    fontFamily: "Space Grotesk, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 700
    lineHeight: "1.75rem"
  lead:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 500
    lineHeight: 1.625
  lead-wide:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 500
    lineHeight: "1.75rem"
  affiliation:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: "1.5rem"
  body:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: "1.25rem"
  nav:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: "1.25rem"
  badge:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: "1rem"
  data:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: "1.25rem"
  data-small:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: "1rem"
rounded:
  none: "0px"
  dot: "9999px"
spacing:
  "2": "0.5rem"
  "3": "0.75rem"
  "4": "1rem"
  "5": "1.25rem"
  "6": "1.5rem"
  "8": "2rem"
  "10": "2.5rem"
  "14": "3.5rem"
  "20": "5rem"
  gutter: "24px"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "#ffffff"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0.5rem 1.25rem"
    height: "2.75rem"
  button-primary-hover:
    backgroundColor: "{colors.accent-strong}"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.accent}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0.5rem 1.25rem"
    height: "2.75rem"
  button-secondary-hover:
    textColor: "{colors.accent-strong}"
  filter-button:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.muted}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0.5rem 1rem"
    height: "2.75rem"
  filter-button-hover:
    textColor: "{colors.ink}"
  filter-button-pressed:
    backgroundColor: "{colors.accent}"
    textColor: "#ffffff"
  tag:
    backgroundColor: "{colors.tint}"
    textColor: "{colors.accent-strong}"
    typography: "{typography.data-small}"
    rounded: "{rounded.none}"
    padding: "0.25rem 0.5rem"
  badge-featured:
    backgroundColor: "{colors.tint}"
    textColor: "{colors.accent-strong}"
    typography: "{typography.badge}"
    rounded: "{rounded.none}"
    padding: "0.25rem 0.5rem"
  skill-badge:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.data}"
    rounded: "{rounded.none}"
    padding: "0.375rem 0.75rem"
  card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.none}"
    padding: "1.25rem"
  contact-panel:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.none}"
    padding: "2.5rem 1.5rem"
  text-link:
    textColor: "{colors.accent}"
    typography: "{typography.label}"
    height: "2.75rem"
  text-link-hover:
    textColor: "{colors.accent-strong}"
  header:
    backgroundColor: "{colors.paper}"
    height: "4rem"
  nav-link:
    textColor: "{colors.muted}"
    typography: "{typography.nav}"
    padding: "0 0.5rem"
    height: "2.75rem"
  nav-link-current:
    textColor: "{colors.accent}"
  timeline-dot:
    backgroundColor: "{colors.accent}"
    rounded: "{rounded.dot}"
    size: "0.625rem"
---

# Design System: Personal Portfolio

## Overview

**Creative North Star: "The Coastal Ledger"**

A light, single-theme page that reads like a well-kept record with a view of the sea at the top. One photograph opens it, fading into a pale blue-grey paper. Everything below is a ledger: section titles that run out into a hairline, entries marked on a thin vertical rule, dates set in monospace, and flat white cards with square corners.

Teal is the only accent hue in the interface. It marks what can be pressed, who the work was done with, and where the reader is. Navy-black headings and slate body text do the rest. Density is moderate: compact entries and two-column grids inside a narrow measure, with generous gaps between sections.

**Key Characteristics:**
- Light only. `color-scheme: light`; no dark theme exists.
- One teal in two depths, on pale paper and white.
- Square corners everywhere except the round timeline dot.
- Flat surfaces separated by 1px borders and tone; one shadow, on the open mobile menu.
- Three self-hosted variable families: Space Grotesk, Inter, JetBrains Mono.
- One photograph, in the hero only.
- One entrance animation, the typed name; everything else that moves is a state change or scrolling.

## Colors

A cool, light palette: one deep teal carried by pale sea-tinted neutrals and a navy ink. Values live as RGB channel triplets in `src/app/globals.css` and are exposed to Tailwind by role in `tailwind.config.js`.

### Primary
- **Deep Tide Teal** (`accent`): primary button fill, secondary button text, links, affiliation lines, skill group names, the current navigation item, the timeline dot, bullet dashes, the name cursor, focus outline, text caret and, at 75% opacity, the scrollbar thumb.
- **Deeper Tide** (`accent-strong`): hover state of teal buttons and card links, and all text set on the pale teal wash.

### Neutral
- **Sea Mist Paper** (`paper`): page and header background, the colour the hero photograph fades into, and the scrollbar track.
- **White Surface** (`surface`): cards, secondary and filter buttons, skill badges, the contact panel.
- **Pale Teal Wash** (`tint`): background of technology tags and the Featured badge.
- **Teal Hairline** (`line`): section rules, card borders, the header edge, the timeline rule and dividers inside cards.
- **Navy Ink** (`ink`): headings, the hero tagline, emphasised figures in bullets, skill names, and the colour of the menu shadow.
- **Slate** (`muted`): body copy, dates, navigation links at rest.
- **Aqua Selection** (`selection`): text selection background, with navy ink.

Primary button and pressed filter text is plain white (`#ffffff`).

Borders and underlines also use the accent at partial opacity: 30% on the Featured badge, 40% on secondary buttons, 50% under the plain-text address link, 60% on featured cards.

Measured text contrast: ink on paper 16.6:1, slate on paper 7.0:1, teal on paper 5.1:1, teal on white 5.5:1, deeper teal on the wash 6.7:1, white on teal 5.5:1. Hairline and partial-opacity borders sit between 1.2:1 and 2.6:1 against their background, so they separate and decorate; text or a fill carries the meaning.

### Named Rules
**The One Teal Rule.** Teal is the only accent hue. Use it for action, affiliation, position and small group labels; keep titles in navy ink and running copy in slate.

**The Full-Strength Text Rule.** Teal text is always `accent` or `accent-strong` at full opacity. Partial opacity belongs to borders, underlines and the scrollbar.

## Typography

**Display Font:** Space Grotesk (with system-ui, sans-serif)
**Body Font:** Inter (with system-ui, sans-serif)
**Label/Mono Font:** JetBrains Mono (with ui-monospace, monospace)

**Character:** A geometric grotesk in bold for names and titles, a neutral sans for reading, and a monospace for the facts that get compared at a glance. All three are variable fonts loaded through the Next.js Google font loader with `display: swap` and self-hosted at build time. Text is antialiased.

### Hierarchy
- **Display** (700, `display` from 48em, `display-compact` below, 1.05, -0.025em): the name in the hero, held to 13ch.
- **Headline** (700, `headline` from 48em, `headline-compact` below): section titles. The contact panel title uses the 1.875rem size at every width.
- **Title** (700, 1.25rem): timeline organisations, project names, the header mark (with -0.025em tracking).
- **Title small** (700, 1.125rem): degrees, hackathons, publications.
- **Lead** (500, `lead`, `lead-wide` from 48em, ink): the hero tagline, held to 34ch.
- **Affiliation** (600, teal): the line under a title naming a role, institution or partner. It is 1rem in timelines, 0.9375rem in education and 0.875rem in hackathon cards.
- **Body** (400, 0.9375rem, 1.625, slate): bullets and card descriptions. Timeline bullets are capped at 60ch; the contact paragraph is 1rem and capped at 46ch. Education detail lines use the same size at 1.5 line height, and publication venues use 0.875rem.
- **Label** (600, 0.875rem): buttons, card links, skill group names, the header GitHub link. Navigation links use weight 500.
- **Badge** (600, 0.75rem): the Featured badge.
- **Data** (mono 400, 0.875rem): date ranges, star counts, skill names. Tags use 0.75rem; the plain-text address link uses 1rem.

Headings balance their lines, paragraphs and list items use pretty wrapping, and both may break long words. Underlines sit 4px below the baseline and are 2px thick where they signal state or a role link. No text is set in capitals by style.

### Named Rules
**The Mono Means Data Rule.** JetBrains Mono is for dates, counts, technology names and literal addresses. Sentences are never set in it.

**The Literal Names Rule.** Technology names in tags and skill badges switch ligatures off. Dates use tabular figures, join with an en dash, and break only between the two ends.

## Layout

One centred column, the shell: 64rem maximum width with a fixed 24px side gutter at every size. The header, hero text and every section share it, so their left edges align.

Breakpoints are set in em so layouts also step down when text is enlarged: `sm` 40em, `md` 48em, `lg` 64em. An `xl` step (80em) is defined and unused. The header adds one local query at 22.5em, below which the GitHub link shows only its icon.

**Rhythm.** Sections are 3.5rem apart, 5rem from `md`. A section title sits 1.5rem above its content. Card grids gap at 1rem, 1.5rem from `md`. Cards pad 1.25rem, 1.5rem from `md`. Controls sit 0.5rem to 0.75rem apart. The page ends with 4rem of space, 6rem from `md`.

**Grids.** Education, projects, hackathons and publications are one column, two from `md`. Education entries are open columns under a top hairline; the other three are cards stretched to equal height, with the footer content pushed to the bottom.

**Responsive behaviour.**
- Hero below `md`: a 14rem photo band under the header, with the text starting beneath it.
- Hero from `md`: the photo fills the section behind the text, which is vertically centred in at least `min(72svh, 41rem)`.
- Timeline: dates stack under the title below `md` and align right from `md`; the indent grows from 1.5rem to 2rem.
- Hackathon cards move the date beside the name from `lg`.
- Skills: group name above its badges, beside them in an 11rem column from `md`.
- Navigation: inline from `lg`; below it, a menu panel with one column, three from `sm`.

Anchored and focused content stops 5rem below the top so the fixed header does not cover it.

## Elevation & Depth

The system is flat. Depth comes from tone (white surfaces on tinted paper) and 1px borders. Cards do not lift or cast shadows at rest or on hover.

### Shadow Vocabulary
- **Menu drop** (`box-shadow: 0 12px 24px -12px rgb(var(--ink) / 0.25)`): only the open menu panel below `lg`, which overlaps page content.

Stacking is short: the hero photo behind its text, the fixed header at 50, the skip link at 60.

The hero photograph is softened by a paper-coloured gradient wash (`.hero-wash` in `globals.css`). Below `md` it runs top to bottom, from 20% to solid paper. From `md` it runs left to right, solid under the text and half strength at the far edge, with a fade into paper over the bottom 35%.

### Named Rules
**The Hairline Before Shadow Rule.** Separate surfaces with a border or a change of tone. A shadow is reserved for a panel that floats over content.

## Shapes

Square. Buttons, cards, badges, tags, panels and the menu have no corner radius. The one round form is the 10px timeline dot, centred on its 1px rule.

Lines are the recurring geometry: the 1px rule that completes each section title, the vertical timeline rule, the 10px teal dash before each bullet, and the divider above a project card's links.

Icons are one authored inline SVG set on a 24-unit grid with a 2-unit stroke, round caps and joins, in the current text colour. They render at 18px by default, 14px beside small text, 20px on publication cards and 24px on the menu button, and are hidden from assistive technology; the control that holds one carries the name. The icon drawings keep their own small internal radii.

## Components

Plain and exact: square, bordered, with state shown by colour, fill or underline.

Interactive controls are at least 44px tall, apart from links set inside running text and the project title link, which duplicates a full-size link in the same card. Focus is a 2px teal outline offset 3px. Hover styles apply only on devices that can hover. Buttons, inline navigation links, the header GitHub link and the publication card border ease colour over 150ms with `cubic-bezier(0.4, 0, 0.2, 1)`; other hovers change at once.

### Buttons
- **Shape:** square, 1px border, minimum height 2.75rem, 0.5rem by 1.25rem padding, 0.5rem between icon and label. Hero and header buttons tighten side padding on narrow screens; the contact button widens to 2rem.
- **Primary:** teal fill and border, white label; hover deepens both to `accent-strong`.
- **Secondary:** white fill, teal label, 40% teal border; hover takes a solid teal border and the deeper label.
- **Skip link:** a primary button held above the viewport until focused.

### Filter Buttons
A labelled group of toggle buttons with `aria-pressed`. At rest: white, hairline border, slate label, 1rem side padding. Hover: teal border, ink label. Pressed: teal fill and border, white label; in forced-colors mode it uses the system highlight colours. A slate status line below reports how many items are shown.

### Chips
- **Tag:** mono 0.75rem in `accent-strong` on the pale wash, no border. Static.
- **Featured badge:** sans 0.75rem semibold, same wash and text, 30% teal border.
- **Skill badge:** mono 0.875rem ink on white with a hairline border. Static.

### Cards / Containers
- **Corner style:** square.
- **Background:** white on paper.
- **Border:** 1px hairline; 60% teal on featured project cards, always together with the Featured badge.
- **Shadow strategy:** none.
- **Internal padding:** 1.25rem, 1.5rem from `md`. Project cards reduce the bottom to 0.5rem (0.75rem from `md`) because their link row has its own height.
- **Project card:** title and badge, description, tags, then a divided footer with teal links on the left and star count and dates on the right. The card itself is not clickable.
- **Publication card:** the whole card is the link, marked by a teal external icon. Hover turns the border teal and the title teal and underlined.
- **Contact panel:** a centred, hairline-bordered white panel, 2.5rem vertical padding, 1.5rem sides (2.5rem from `md`).

### Links
Card links are semibold teal with an external icon, underlined and deeper on hover. Role phrases inside the tagline stay ink, with a 2px teal underline, and turn teal on hover. The plain-text address link is mono ink with a half-strength teal underline.

### Navigation
A fixed paper-coloured header, 4rem tall, with a hairline below. The mark "SAN." sits left in display bold. From `lg`, section links are slate 0.875rem medium; hover is teal, and the current section is teal with a 2px underline and `aria-current`. A GitHub text link and a primary Contact button stay visible at every width. Below `lg` a 44px menu button opens a full-width panel; it closes on Escape (returning focus to the button), an outside press, focus leaving the header, a link choice, or widening past `lg`.

### Section Header
The title and a 1px hairline that fills the rest of the row, 1rem apart. Nothing sits above the title.

### Timeline (signature)
A 1px hairline down the left with a teal dot at each entry. Organisation in title type, date in mono, affiliation in teal, then dash-marked bullets. Named figures inside a bullet are set semibold in ink. Entries are separated by 2rem.

### Typed Name (signature)
The name is in the HTML from the start and holds its space. Where motion is welcome, its letters appear one at a time, 45ms apart after 150ms, with a short teal caret; the trailing underscore cursor then blinks three times at one-second steps and rests. With reduced motion the name is simply there, and smooth scrolling is off.

### Inputs
No text fields or form inputs exist.

## Do's and Don'ts

### Do:
- **Do** take colour from the role tokens (`paper`, `surface`, `tint`, `line`, `ink`, `muted`, `accent`, `accent-strong`).
- **Do** use `accent-strong` for text on the pale teal wash.
- **Do** keep corners square; round only the timeline dot.
- **Do** separate surfaces with a 1px hairline or the step from paper to white.
- **Do** give controls a 44px minimum height and keep the 2px teal focus outline, offset 3px.
- **Do** mark pressed and current states in the markup (`aria-pressed`, `aria-current`) as well as in colour.
- **Do** place content in the 64rem shell with its 24px gutter.
- **Do** write breakpoints in em, using 40em, 48em and 64em.
- **Do** draw new icons in the same 24-unit, 2-stroke set.
- **Do** gate any animation behind `prefers-reduced-motion: no-preference` and keep content present without it.

### Don't:
- **Don't** add a second accent hue to the interface.
- **Don't** set text in partial-opacity or lighter teal.
- **Don't** add shadows to cards, buttons or badges.
- **Don't** give static cards or chips a hover state; hover signals something that can be pressed.
- **Don't** set sentences in monospace.
- **Don't** add further entrance animations to sections or cards; the typed name is the single authored moment.
