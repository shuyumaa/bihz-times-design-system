---
name: BIHZ Times
description: One paper for the newsroom and the screening room. The BIHZ Times design system, built on Astryx with the bihz theme.
colors:
  ink-black: "#000000"
  graphite: "#4D4D4D"
  pencil: "#8C8C8C"
  control-edge: "#757575"
  hairline: "#D4D4D4"
  wash: "#F2F2F2"
  paper: "#FFFFFF"
  screen: "#000000"
  screen-raised: "#141414"
  screen-popover: "#1F1F1F"
  screen-rule: "#333333"
  silver: "#B3B3B3"
  projector: "#FFFFFF"
  bihz-blue: "#1E4BA6"
  safelight: "#AD111D"
  error-on-screen: "#FF4D4D"
typography:
  headline-xl:
    fontFamily: "ui-serif, \"New York\", \"Source Serif 4\", Georgia, \"Times New Roman\", serif"
    fontSize: "clamp(2.25rem, 4.6vw, 3.75rem)"
    fontWeight: 700
    lineHeight: 1.04
    letterSpacing: "-0.022em"
  headline:
    fontFamily: "ui-serif, \"New York\", \"Source Serif 4\", Georgia, \"Times New Roman\", serif"
    fontSize: "clamp(1.5rem, 2.6vw, 2.125rem)"
    fontWeight: 700
    lineHeight: 1.12
    letterSpacing: "-0.015em"
  headline-sm:
    fontFamily: "ui-serif, \"New York\", \"Source Serif 4\", Georgia, \"Times New Roman\", serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.008em"
  section:
    fontFamily: "ui-serif, \"New York\", \"Source Serif 4\", Georgia, \"Times New Roman\", serif"
    fontSize: "0.9375rem"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "0.01em"
  deck:
    fontFamily: "ui-serif, \"New York\", \"Source Serif 4\", Georgia, \"Times New Roman\", serif"
    fontSize: "1.1875rem"
    fontWeight: 400
    lineHeight: 1.45
  article:
    fontFamily: "ui-serif, \"New York\", \"Source Serif 4\", Georgia, \"Times New Roman\", serif"
    fontSize: "1.1875rem"
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: "ui-serif, \"New York\", \"Source Serif 4\", Georgia, \"Times New Roman\", serif"
    fontSize: "17px"
    fontWeight: 400
  byline:
    fontFamily: "ui-serif, \"New York\", \"Source Serif 4\", Georgia, \"Times New Roman\", serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "0.045em"
    fontFeature: "\"c2sc\", \"smcp\""
  dateline:
    fontFamily: "ui-serif, \"New York\", \"Source Serif 4\", Georgia, \"Times New Roman\", serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.5
  caption:
    fontFamily: "ui-serif, \"New York\", \"Source Serif 4\", Georgia, \"Times New Roman\", serif"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.45
  timecode:
    fontFamily: "\"Courier Prime\", \"American Typewriter\", \"Courier New\", ui-monospace, monospace"
    fontSize: "0.875rem"
    fontWeight: 700
    lineHeight: 1.3
    fontFeature: "\"tnum\""
  nameplate:
    fontFamily: "\"Courier Prime\", \"American Typewriter\", \"Courier New\", ui-monospace, monospace"
    fontSize: "clamp(2.75rem, 7vw, 5.25rem)"
    fontWeight: 700
    lineHeight: 0.95
  title-card-sm:
    fontFamily: "\"Courier Prime\", \"American Typewriter\", \"Courier New\", ui-monospace, monospace"
    fontSize: "1rem"
    fontWeight: 700
  title-card-md:
    fontFamily: "\"Courier Prime\", \"American Typewriter\", \"Courier New\", ui-monospace, monospace"
    fontSize: "clamp(1.125rem, 2.4vw, 1.625rem)"
    fontWeight: 700
  title-card-lg:
    fontFamily: "\"Courier Prime\", \"American Typewriter\", \"Courier New\", ui-monospace, monospace"
    fontSize: "clamp(1.5rem, 4vw, 2.75rem)"
    fontWeight: 700
  ticker-label:
    fontFamily: "ui-serif, \"New York\", \"Source Serif 4\", Georgia, \"Times New Roman\", serif"
    fontSize: "1.375rem"
    fontWeight: 700
  schedule-tv:
    fontFamily: "ui-serif, \"New York\", \"Source Serif 4\", Georgia, \"Times New Roman\", serif"
    fontSize: "1.75rem"
    fontWeight: 700
  specimen-serif:
    fontFamily: "ui-serif, \"New York\", \"Source Serif 4\", Georgia, \"Times New Roman\", serif"
    fontSize: "clamp(4rem, 9vw, 7.5rem)"
    fontWeight: 400
  specimen-typewriter:
    fontFamily: "\"Courier Prime\", \"American Typewriter\", \"Courier New\", ui-monospace, monospace"
    fontSize: "clamp(3.5rem, 8vw, 6.5rem)"
    fontWeight: 700
rounded:
  none: "0px"
spacing:
  "1": "4px"
  "2": "8px"
  "3": "12px"
  "4": "16px"
  "5": "20px"
  "6": "24px"
  "8": "32px"
  "10": "40px"
components:
  button-primary:
    backgroundColor: "{colors.ink-black}"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.ink-black}"
    rounded: "{rounded.none}"
  badge-live:
    backgroundColor: "{colors.safelight}"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
  badge-school:
    backgroundColor: "{colors.bihz-blue}"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
  notice-framed:
    backgroundColor: "transparent"
    textColor: "{colors.ink-black}"
    padding: "16px 20px"
  notice-solid:
    backgroundColor: "{colors.bihz-blue}"
    textColor: "{colors.paper}"
    padding: "16px 20px"
  ticker-label:
    backgroundColor: "{colors.bihz-blue}"
    textColor: "{colors.paper}"
    padding: "0 20px"
    height: "64px"
  schedule-time:
    textColor: "{colors.bihz-blue}"
    typography: "{typography.timecode}"
  schedule-now:
    backgroundColor: "{colors.bihz-blue}"
    textColor: "{colors.paper}"
  schedule-change:
    backgroundColor: "{colors.safelight}"
    textColor: "{colors.paper}"
  tv-breaking:
    backgroundColor: "{colors.safelight}"
    textColor: "{colors.paper}"
  card:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.none}"
---

# Design System: BIHZ Times

## Overview

**Creative North Star: "The Broadsheet and the Screening Room"**

BIHZ Times is a student newspaper and a film club under one masthead, and the system is built as both rooms of that one building. Paper mode is the broadsheet: true black ink on white, a serif for reading, hairline column rules, square corners, a double rule under the nameplate. Screen mode is the screening room: the logo's own black ground with white type, where films, title cards and the hallway channel always sit. The two voices that share the page are kept apart by colour: the Times (the club's journalism) is strictly black and white like the logo, and BIHZ blue appears only where the school itself speaks.

Hierarchy comes from type size, weight and rules before it comes from colour. Ornament is limited to what the logo already owns: the typewriter of the wordmark and the perforations of the film strip. Pages arrive still; on the web, motion only answers something a person did. On BIHZ TV the ticker crawls and slides cut.

Astryx (`@astryxdesign/core` 0.7.24, extending `@astryxdesign/theme-neutral`) is the main system. Every brand decision lives in the `bihz` theme (`src/themes/bihz/bihzTheme.ts`); pages stay plain Astryx and the brand components in `src/brand/` are written in StyleX against theme tokens.

The build refuses: gradient text, glass panels and glowing edges; rounded cards for every story; tracked all-caps labels above headings; meta strings joined with dots or bars; arrows on links and buttons; emoji or clip-art icons; big-number stat tiles; stock photos; fade-up animation; and a brand-blue accent on everything.

**Key Characteristics:**
- True black (#000) and white (#FFF) for the Times; no brand accent on the paper.
- Two modes: Paper (light, reading) and Screen (dark, #000 ground, film and TV).
- One blue (BIHZ, the school's voice) and one red (safelight: live, changes, errors). No tints of either.
- On the screen, colour is only ever a ground with white type.
- Serif for every word you read; Courier Prime typewriter for timecodes, 24-hour times and title cards.
- Radius 0 everywhere; separation by hairline rules and space, not boxes or shadows.
- The sprocket rule divides once per view, under the masthead.

## Colors

A monochrome press palette with two reserved signal colours, each owned by one speaker. Every colour has a Paper value and a Screen value; tokens resolve with `light-dark()` from the mode.

### Primary
- **Ink Black** (#000000): all Times type, the accent role itself (`--color-accent` is ink), the primary button, strong and double rules, the focus ring. Becomes **Projector** (#FFFFFF) in Screen mode.
- **Paper** (#FFFFFF): the Paper-mode ground for body, surface, card and popover. On-accent text.

### Secondary
- **BIHZ Blue** (#1E4BA6, 7.9:1 with white and on paper): the school speaking. One value, no tints. On paper it may set type (notice frames and credits, schedule times) or be a ground with white type. On the screen it is only a ground: `--bihz-blue` resolves to white there, and `--bihz-blue-solid` stays blue. Mapped to Astryx's `info` role. Used for notices, the schedule's Now row, the `school` badge, the ticker label and the BIHZ TV band. A stand-in until the school's official blue is confirmed; confirm before print.

### Tertiary
- **Safelight** (#AD111D, 7.3:1 with white): the darkroom red, a ground with white type in both modes. Local `--bihz-safelight`. Used for the `live` badge, the Live ticker label, the schedule change tag ("Moved to Room 204"), the BIHZ TV breaking screen and, on paper, form error text.
- **Error on Screen** (#FF4D4D, 6.4:1 on black): form error text in Screen mode, nothing else. `--color-error` resolves to it on the dark ground.
- Success and warning are ink: the words carry the state. Muted status grounds are the page ground; there are no pink, green or amber washes.

### Neutral
- **Graphite** (#4D4D4D, 8.4:1 on paper): secondary text, decks, datelines, captions. **Silver** (#B3B3B3, 9.9:1 on screen) in Screen mode.
- **Pencil** (#8C8C8C): emphasized borders, link underlines at rest, disabled text. 3.4:1, so never for reading text.
- **Control Edge** (#757575; #8C8C8C on dark): input and control outlines.
- **Hairline** (#D4D4D4; **Screen Rule** #333333 on dark): column rules, list rows, card keylines, skeletons, tracks.
- **Wash** (#F2F2F2): the muted ground.
- **Screen** (#000000), **Screen Raised** (#141414), **Screen Popover** (#1F1F1F): the Screening Room's ground, cards and popovers.

### Named Rules
**The Two Voices Rule.** The Times is black and white; blue means the school is speaking. If a block is the club's own reporting, it carries no blue. A school notice, ASA time or the TV frame is the only place blue owns a region.

**The Ground Rule.** On the screen, blue and red are only grounds with white type. No pale washes, no lighter "on dark" blues. Code samples are set in ink, graphite and the one blue.

**The Safelight Rule.** Red appears only for live, changes and errors. It is never decoration, never a highlight, never a second accent.

**The Ink Accent Rule.** The accent token is ink itself. Emphasis is a bigger or bolder headline, not a colour.

## Typography

**Reading Font:** `ui-serif, "New York", "Source Serif 4", Georgia, "Times New Roman", serif`. Apple's New York renders where the system has it; self-hosted Source Serif 4 (variable, 200 to 900, roman and italic) everywhere else. One serif carries headings, body, bylines and captions alike, as in a broadsheet.

**Typewriter Font:** `"Courier Prime", "American Typewriter", "Courier New", ui-monospace, monospace`, self-hosted at 400 and 700. Taken from the wordmark. Used for timecodes, runtimes, 24-hour schedule times, film title cards and code.

The Astryx scale runs from a 17px base on a 1.25 ratio. Pages use the editorial text roles through `<Text type="…">`; never raw sizes.

### Hierarchy
- **Headline XL** (700, clamp 2.25 to 3.75rem, 1.04, -0.022em, balanced): the lead story only, one per page.
- **Headline** (700, clamp 1.5 to 2.125rem, 1.12, -0.015em, balanced): standard stories and page titles.
- **Headline SM** (700, 1.25rem, 1.2, -0.008em): briefs, rail items, notice titles, schedule captions.
- **Section** (700, 0.9375rem, 1.3, 0.01em): a section name inside a page, in sentence case.
- **Deck** (400, 1.1875rem, 1.45, secondary colour, pretty wrap): the one sentence under a headline that says why it matters.
- **Article** (400, 1.1875rem, 1.6, pretty wrap): running story text, held to a 68ch measure (`--bihz-measure`).
- **Body** (400, 17px): interface and supporting text.
- **Byline** (600, 0.875rem, 1.4, 0.045em, all-small-caps): credited names. Small caps on mixed-case names, the newspaper convention; not an all-caps label.
- **Dateline** (400, 0.875rem, 1.5, secondary): dates, lengths, folio line.
- **Caption** (italic, 0.8125rem, 1.45, secondary): what is shown, then the credit.
- **Timecode** (Courier Prime 700, 0.875rem, 1.3, tabular figures): runtimes, reels, times.

### Component sizes
Fixed to one part each, not for general use: the type nameplate (`clamp(2.75rem, 7vw, 5.25rem)`), title-card titles in FilmFrame (1rem, `clamp(1.125rem, 2.4vw, 1.625rem)`, `clamp(1.5rem, 4vw, 2.75rem)`, 64px on TV), the ticker label (1.375rem), schedule cells on TV (1.75rem), and the two face specimens on the Type page. Sizes inside a ScaledCanvas (BIHZ TV, posters) are real pixels on that canvas.

### Named Rules
**The Typewriter Rule.** The typewriter speaks for the machine: timecodes, 24-hour times, title cards. Everything a person reads as prose is serif.

**The Sentence Case Rule.** Headlines, labels, buttons and badges are sentence case. No all-caps labels, no eyebrows or kickers above a headline; section names live in the section bar.

## Layout

A broadsheet of twelve equal columns (`repeat(12, minmax(0, 1fr))`) inside a 1440px page, with 32px margins on desktop and 16px on phones. Columns have no gap; each column after the first carries a 1px hairline rule on its leading edge with 20px (`--spacing-5`) of padding either side. Below 900px the columns stack and each rule turns into a top rule. Common spans: 8 + 4 (lead and rail), 4 + 4 + 4, 5 + 7, 6 + 6.

Breakpoints: phone to 760px (one column, ears hide, the Paper/Screen toggle moves under the nameplate, the section bar wraps); tablet 761 to 900px; laptop 901 to 1099px (12-column grid); desktop 1100px and up, content stops at 1440px. BIHZ TV is a fixed 1920 by 1080 canvas scaled to fit, with 96px (5%) safe margins, a 120px blue top band, a 600px schedule rail and a 96px ticker.

Spacing is the Astryx 4px scale: 4px label to value, 8px headline to deck in briefs, 12px in stories, 16px paragraphs and phone margin, 20px column gutter, 24px between stories, 32px desktop margin and between page bands, 40px between sections. More space sits above a heading than below it. Lines stay between 45 and 75 characters.

Print: the page prints as a newspaper page at 10.5pt with 18mm by 16mm margins; the section bar, mode switch, footer and buttons drop away.

## Elevation & Depth

Flat. The page has no shadows; rules and space do the work of depth. Cards and the masthead ears draw a keyline as an inset shadow (`inset 0 0 0 1px var(--color-border)`) rather than a lift.

**Shadow Vocabulary:**
- `--shadow-low` (`0 1px 2px light-dark(#00000014, #00000066)`): popovers, menus and dialogs, so they read as above the page.
- `--shadow-med` (`0 6px 18px -6px light-dark(#00000029, #000000A6)`): the larger floating layer from the same family.

**The Flat Paper Rule.** Nothing on the page casts a shadow. Only things that float over the page (popovers, menus, dialogs) do.

## Shapes

Square everywhere: the theme sets radius base 0 with multiplier 0, and buttons, badges, tokens, cards and inputs are overridden to `borderRadius: 0`. The only circles are the ticker's live dot and person avatars. Sprocket holes keep their small film radius (1.6 in the SVG pattern, 2px on the ticker separator) because they are drawn from the logo.

Rules, quietest to loudest, each with one job:
- **Hairline** (1px, `--color-border`): between stories, list rows, column rules. Astryx `<Divider />`.
- **Strong** (1px, ink): between bands of a page. `<Divider variant="strong" />`.
- **Heavy** (3px, `--bihz-rule-heavy`): the top of a pull quote; the current section's underline in the section bar.
- **Double** (5px double ink, `--bihz-rule-double`): only on the folio line under the nameplate.
- **Sprocket** (`SprocketRule`): the film strip from the logo. As a divider it appears once per view, under the masthead (the `perforation` variant). Film frames carry their own `strip` perforations top and bottom as part of the frame artwork; that is the film, not a divider.

**The Longhand Rule.** In StyleX, borders are written as longhands (`borderBlockEndWidth`, `borderBlockEndStyle`, `borderBlockEndColor`), never shorthand; StyleX drops the shorthand.

## Components

Astryx components themed by `bihz`, plus brand components in `src/brand/`.

**Buttons.** Typeset, not pill-shaped. Serif 600, 0.005em tracking, radius 0. Primary is solid ink with paper text. Secondary is transparent with a 1px ink keyline drawn as `inset 0 0 0 1px` (the button's own border is atomic and would win over the theme). Ghost is underlined text (1px, 0.22em offset). Labels are verb and object, no arrows. Icons are Heroicons outline beside a word.

**Links.** Ink text with a 1px underline at 0.2em offset in Pencil, darkening to ink on hover. Link text says where it goes; no arrows. A story's whole headline is its link: no underline at rest, a 1px underline on hover, the ink focus ring.

**Badges.** Serif 600, radius 0, one or two words in sentence case. Neutral is an ink keyline on transparent. `live` is solid safelight; `school` is solid BIHZ blue. Badges are for counts and these two states only.

**Cards.** Square with a hairline inset keyline. A story is not a card; use Card only for a separate, movable item, such as one film in a list.

**Inputs.** Square; control edge #757575 (#8C8C8C on dark). Errors in safelight: what went wrong, then the fix.

**Focus.** A 2px solid ink ring (`--focus-outline-color` follows text primary) offset 3px, like a printer's registration mark.

**Masthead (signature).** Ears, nameplate, folio line, section bar. The nameplate is the logo file (ink tone on Paper, paper tone on Screen), never re-typeset. Left ear holds the motto; right ear the Paper/Screen switch; both are keylined boxes that hide below 760px. The folio line has the 5px double rule above and a 1px ink rule below, carrying date, edition and volume. The section bar is serif 600 at 0.9375rem; the current section gets a 3px ink underline, hover a 3px Pencil one. A sprocket perforation closes the masthead.

**Story.** `lead` (Headline XL, deck, byline, media and caption above), `standard` (Headline, deck, byline), `brief` (Headline SM and one secondary line). No "Read more" buttons.

**Byline.** Credit in small caps, then a house-style date ("Dec. 14, 2026") and length, separated by space, never by dots or bars.

**Caption.** Italic secondary serif: what is shown, then the credit.

**Notice (signature).** The school speaking, the one place blue owns a region. 16px by 20px padding. `framed` for inline notices: the page ground inside a full 2px blue frame, credit in blue (it turns solid in Screen mode, where a thin blue line falls under 3:1 on black). `solid` for the one urgent notice on a page or screen: blue ground, white type. The issuer is credited after the body in byline style, never as a label above the title.

**Schedule.** A timetable with hairline row rules. The time column is typewriter 700, tabular, in BIHZ blue. The current row is a solid blue ground with white type and the word "Now"; a change sits on a safelight tag with white type. On TV every cell grows to 1.75rem.

**FilmFrame (signature).** A 16:9 title card, not a fake photo, always in the Screening Room: a sprocket strip top and bottom, a keylined gate, the title centred in typewriter 700 (max 22ch), reel and runtime in timecode at the corners. Replace it with a real still as soon as one exists.

**Ticker.** The TV crawl. Inverted ground, a blue label (serif 700); when live, the label turns safelight with a white dot and reads "Live"; headlines in serif 600 separated by a small sprocket hole, a 60 to 70s linear loop. Pauses on hover, focus and a visible Pause button; under reduced motion it stops and wraps as a static line. Moving copy is aria-hidden with a static list for screen readers.

**ScreeningRoom.** Renders children in the dark mode of the theme whatever the page mode. Film frames, video and the TV channel always sit inside it.

**Columns.** The 12-column broadsheet grid with hairline column rules (see Layout).

**ScaledCanvas.** Draws a fixed-size design at its real pixel size and scales it to fit. Used by BIHZ TV and the posters.

**BIHZ TV (TvChannel).** Four fixed regions on a 1920 by 1080 canvas: the 120px blue top band (logo in paper tone, channel name, date in words, 24-hour time), a stage of one slide at a time (film, story or notice) cutting every 12 seconds, a 600px schedule rail, and the 96px ticker. Smallest type 28px, headlines 56 to 76px bold serif, 30 words per slide at most, 7:1 contrast or better. The ticker is the only motion. Three states: `programme`; `breaking` (a safelight ground takes the stage and rail, 104px white headline, who says so and "Until 19:30" in the typewriter; ticker label Live); `standby` (no band or ticker: the logo, a 200px typewriter clock, the date, and when the channel is back). An empty schedule rail says "No after-school activities today."

**Posters (print and social).** Drawn at real size with ScaledCanvas: the A3 screening poster (paper, sprocket strips top and bottom, title card, day and room in large serif, logo bottom right), the A4 notice poster (solid blue, white serif, When and Where in the typewriter, no club logo), the 1080 by 1350 social post (paper, logo and double rule, one story) and the 1080 by 1920 social story (Screening Room, title card, space kept for the link sticker).

## Do's and Don'ts

### Do:
- **Do** set Times content in true black (#000000) on white (#FFFFFF), or white on #000000 in Screen mode.
- **Do** use BIHZ blue (#1E4BA6) only where the school speaks: notices, ASA times, the `school` badge, the TV band and ticker label. On the screen, only as a ground.
- **Do** keep safelight (#AD111D) for live, changes and errors, as a ground with white type.
- **Do** set every reading word in the serif stack (`ui-serif, "New York", "Source Serif 4"`) and timecodes, 24-hour times and title cards in Courier Prime.
- **Do** use the editorial text roles (`headline-xl`, `headline`, `headline-sm`, `deck`, `article`, `byline`, `dateline`, `caption`, `timecode`, `section`); never raw sizes.
- **Do** keep every corner square (radius 0).
- **Do** separate stories with hairline column rules and space; use Card only for a separate, movable item.
- **Do** write borders in StyleX as longhands (width, style, colour).
- **Do** caption and credit every photo and still; use a FilmFrame title card until a real still exists.
- **Do** make anything that moves pausable, and still under reduced motion.
- **Do** change the brand in the `bihz` theme, never in page code.

### Don't:
- **Don't** add a brand-blue accent to Times content, buttons or links.
- **Don't** add a pale blue wash, a lighter blue for dark mode, or green and amber status colours.
- **Don't** use the sprocket rule as a divider more than once per view, between paragraphs or around cards.
- **Don't** put an eyebrow or kicker label above a headline, or set labels in all caps.
- **Don't** add arrows to links or buttons; name the action instead.
- **Don't** join meta strings with dots or bars; set them apart with space.
- **Don't** add shadows to anything that sits on the page; only popovers, menus and dialogs float.
- **Don't** use gradient text, glass panels, glows, emoji icons, stat tiles or stock photos.
- **Don't** animate page loads, section entrances or scrolling.
- **Don't** re-typeset the nameplate; it is the logo file.
- **Don't** use Title Case for headlines, labels or badges; sentence case only.

**Guide copy.** Doc pages show the thing first. A section intro is one short line or nothing; specs are short Facts rows or table cells, never paragraphs. No outline rail. Colour pages use large Swatch plates (name and hex set inside the colour).
