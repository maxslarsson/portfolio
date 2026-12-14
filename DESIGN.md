---
name: Max Larsson ICD-ML-1
description: maxlarsson.dev drawn as the interface control drawing for a unit called MAX LARSSON.
colors:
  paper: "#f4f6f5"
  ink: "#15181a"
  graphite: "#4b5458"
  live: "#c46508"
typography:
  display-unit:
    fontFamily: "osifont, Arial Narrow, sans-serif"
    fontSize: "min(calc((66cqi - 72px) / 4), 124px)"
    fontWeight: 400
    lineHeight: 0.9
    letterSpacing: "0.01em"
  display:
    fontFamily: "osifont, Arial Narrow, sans-serif"
    fontSize: "clamp(56px, 9vw, 120px)"
    fontWeight: 400
    lineHeight: 0.9
    letterSpacing: "0.04em"
  headline:
    fontFamily: "osifont, Arial Narrow, sans-serif"
    fontSize: "clamp(44px, 7.4vw, 104px)"
    fontWeight: 400
    lineHeight: 0.92
    letterSpacing: "0.04em"
  title:
    fontFamily: "osifont, Arial Narrow, sans-serif"
    fontSize: "clamp(24px, 2.3vw, 30px)"
    fontWeight: 400
    lineHeight: 1.05
    letterSpacing: "0.04em"
  connector:
    fontFamily: "osifont, Arial Narrow, sans-serif"
    fontSize: "20px"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0.04em"
  signal:
    fontFamily: "osifont, Arial Narrow, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: "0.04em"
  flag:
    fontFamily: "osifont, Arial Narrow, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: "0.04em"
  label:
    fontFamily: "osifont, Arial Narrow, sans-serif"
    fontSize: "11px"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0.08em"
  body:
    fontFamily: "B612, ui-sans-serif, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.65
  body-notes:
    fontFamily: "B612, ui-sans-serif, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.55
  body-sm:
    fontFamily: "B612, ui-sans-serif, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.55
  designator:
    fontFamily: "B612 Mono, ui-monospace, monospace"
    fontSize: "13px"
    fontWeight: 400
    letterSpacing: "0.02em"
    fontFeature: '"tnum"'
  code:
    fontFamily: "B612 Mono, ui-monospace, monospace"
    fontSize: "12px"
    fontWeight: 400
    letterSpacing: "0.02em"
    fontFeature: '"tnum"'
spacing:
  set: "8px"
  set-wide: "14px"
  trim: "18px"
  trim-wide: "26px"
  field: "16px"
  field-wide: "clamp(24px, 2.4vw, 40px)"
  section: "32px"
  bus: "26px"
components:
  sheet:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    padding: "{spacing.trim}"
  sheet-field:
    padding: "{spacing.field}"
  title-block-cell:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    padding: "6px 10px 8px"
  title-block-label:
    textColor: "{colors.graphite}"
    typography: "{typography.label}"
  flag:
    textColor: "{colors.ink}"
    typography: "{typography.flag}"
    padding: "4px 6px 4px 10px"
    height: "40px"
  flag-wide:
    height: "32px"
  flag-current:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  pinout-row:
    textColor: "{colors.ink}"
    typography: "{typography.signal}"
    padding: "6px 8px 6px 0"
  wire-marker:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    padding: "1px 3px"
  action-link:
    textColor: "{colors.ink}"
    padding: "0 14px"
    height: "44px"
  system-box:
    textColor: "{colors.ink}"
    padding: "12px 14px 14px"
  video-toggle:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    padding: "0 12px"
    height: "40px"
    width: "72px"
---

# Design System: Max Larsson ICD-ML-1

## Overview

**Creative North Star: "The Interface Control Drawing"**

The site is one interface control drawing, ICD-ML-1, for a unit called MAX LARSSON. Every route is a numbered sheet in that set, framed the way a drafter frames a sheet: a thin trim line, zone bands numbered and lettered around the edge, a heavy drawing border, and a title block in the bottom-right corner. Max is unit A1. J1 is the contact pinout, J2 is a wire harness with one branch and plug per write-up, and J3 is an off-sheet connector to the sheet about life outside work. A visitor reads how to connect to the unit and what is wired to it, and the drawing vocabulary does the work of navigation: flags are links between sheets, pinout tables are contact and spec lists, the harness is the project index.

The material is a print on cool white bond. Near-black ink draws everything at three line weights, graphite carries annotation, and one Kapton amber appears only when a net goes live under the pointer or keyboard focus. Lettered things are set in osifont, an ISO 3098 CAD lettering face, sentences in B612, and designators and numbers in B612 Mono. Depth comes from line weight and from knockouts where one part crosses a line, never from shadow or fill. Motion is limited to 160ms color fades, a 3px nudge on write-up action arrows that reduced motion turns off, and the dashed amber flow that runs along a lit harness, which never starts for anyone who prefers reduced motion.

The drawing rejects the dark developer portfolio and the cream-vellum title-block sheet. The paper stays cool and near-white, never cream, aged or dark, and the site is light only (`color-scheme: light`).

**Key Characteristics:**
- One drawing set with one numbering scheme: sheet numbers, plugs and wires all come from `src/lib/drawing.ts`.
- Ink linework at three weights (thin 1px, medium 1.25px, thick 2px); no shadows, no rounded rectangles, no tinted fills.
- Amber draws live nets only: hover and focus continuity, never text and never at rest.
- Three faces with fixed jobs: osifont uppercase lettering, B612 for reading, B612 Mono for designators.
- Phones keep the drawing: sheet 1 hangs every connector off one vertical bus instead of turning into cards.

## Colors

Ink and graphite on cool bond paper, with amber kept for live signal.

### Primary
- **Drawing Ink** (#15181a): all linework, lettering and prose; the fill of the current sheet's flag; the selection background; the focus outline; 16.4:1 on paper.

### Secondary
- **Graphite** (#4b5458): annotation. Title-block and table field labels, pin numbers, plug designators beside titles, dates, reading times and sheet numbers in harness meta, tag lists, net names, "Ref photo", the role sub-line, the scrollbar thumb. 7.1:1 on paper, so it is legible text, not a disabled tint.

### Tertiary
- **Kapton Amber** (#c46508, token `live`): the energized net. Flag outlines and points, harness trunk, lead, marker, plug and flow dashes, connector entry wires and the phone bus, hover underlines on text links and harness titles, and the borders of action links, the video toggle and a block-diagram box whose link is hovered. 3.7:1 on paper, which clears the 3:1 bar for lines and graphics and falls short of the 4.5:1 that body text needs.

### Neutral
- **Bond Paper** (#f4f6f5): page and sheet ground; the knockout fill behind designators, wire markers, leads, stubs, plugs and flag points; text on the current flag and in selections; the `theme-color` meta.

### Named Rules
**The Live Net Rule.** Amber appears only while a net is live, under `:hover`, `:focus-visible` or `:focus-within`, and only on strokes: borders, SVG strokes, underlines and the dashed flow. No glyph is ever amber and no area is ever filled with it. With the pointer off the page and nothing focused, the linework holds no amber at all.

**The Print Rule.** The drawing is printed in ink and graphite on paper. Tints, washes, opacity and color gradients do not exist; `linear-gradient` appears only as a way to draw a stroke (zone ticks, flow dashes, a bus segment split at its tap). Evidence media (the cold flow video, write-up screenshots, project thumbnails) keep their own color inside a thin ink frame. Only the unit's reference photo is shown in grayscale.

## Typography

**Lettering Font:** osifont (fallback Arial Narrow, sans-serif), applied through `.lettering`: uppercase, 0.04em tracking, weight 400. It is the single-weight ISO 3098 hand of a CAD drawing, so it reads as something lettered onto the sheet rather than typeset.
**Reading Font:** B612 (fallback ui-sans-serif, system-ui, sans-serif), 400 and 700 with italics, drawn for cockpit displays. Every sentence of prose on the site is B612.
**Designator Font:** B612 Mono (fallback ui-monospace, monospace), applied through `.code`: tabular numerals, 0.02em tracking. It carries anything a wire list would print.

### Hierarchy
- **Display, unit name** (osifont 400, sized to the unit's container up to 124px, line-height 0.9, 0.01em): "MAX LARSSON" only. The size divides the unit's inline size by `--larsson-em: 4` so LARSSON fills its column: `(66cqi - 72px) / 4` on the landscape sheet, `(100cqi - 44px) / 4` on phones.
- **Display, sheet title** (osifont 400, clamp(56px, 9vw, 120px), line-height 0.9): the lettered title of a sheet without a unit (Cornell, Projects). The 404's "NC" is the one larger mark (clamp(88px, 16vw, 200px), line-height 0.85).
- **Headline** (osifont 400, clamp(44px, 7.4vw, 104px), line-height 0.92, balanced): the write-up title, with its plug designator in graphite mono at clamp(14px, 1.4vw, 18px) before it.
- **Title** (osifont 400, clamp(24px, 2.3vw, 30px), line-height 1.05): write-up section headings, ruled underneath with a medium line. The Cornell Rocketry heading on sheet 2 runs at clamp(26px, 3.4vw, 38px).
- **Connector** (osifont 400, 20px, line-height 1): pinout captions, the J2 harness head, "Notes:", the education caption. Always set beside its mono designator at 13px.
- **Signal** (osifont 400, 17px, line-height 1.2; 16px under 640px): pinout row names. Harness plug titles share the voice at 17px, 24px from 640px, and 28px on the projects sheet.
- **Flag** (osifont 400, 16px, line-height 1.1, balanced): the name on an off-sheet flag.
- **Body** (B612 400, 17px, line-height 1.65, 36em measure): write-up prose. Sheet 1 notes run 16px/1.55 at 62ch; summaries and captions 15px/1.5 to 1.55; block-diagram text 14px/1.5; write-up intros clamp(17px, 1.5vw, 19px)/1.55 at 60ch.
- **Label** (osifont 400, 11px, line-height 1, 0.08em, graphite): title-block field names, table column headers, write-up fact labels. Education row labels run 12px. 11px is the floor for any text on a sheet.
- **Designator** (B612 Mono 400, 13px, 0.02em, tabular): A1, A1-J1, A1-J2 and the like. Harness meta, net names and zone numerals on the landscape sheet run 12px; wire markers, a flag's "SH n" and phone zone numerals run 11px.

### Named Rules
**The Three Voices Rule.** Lettered things (names, headings, labels, signals, captions) are osifont, sentences are B612, and addressed things (designators, sheet and pin numbers, dates, reading times, handles) are B612 Mono. A heading is never set in B612, and a sentence is never set in osifont.

**The Single Weight Rule.** osifont has one weight, 400. Lettering gets its hierarchy from size, tracking and the line drawn under or around it, never from bold. B612 700 exists only for `<strong>` inside write-ups.

## Layout

The page is a stack of sheets (`.set`: 10px apart with 8px outer padding, 14px and 14px from 1024px). Each sheet has a trim margin (18px, 26px from 1024px) that holds the zone bands, and a drawing field inside a thick border (padding 16px, clamp(24px, 2.4vw, 40px) from 1024px). The field is an inline-size container.

Zone bands number columns right to left, 8 to 1 from 1024px and 4 to 1 below it, and letter rows top to bottom down to A. A sheet gets as many row letters as its length needs: D to A for sheets 1 and 2, B to A for sheet 3, F to A for projects, H to A for write-ups, C to A for the 404. Band numerals are B612 Mono 11px (12px from 1024px).

- **Sheet 1, landscape (1024px and up):** two equal columns with areas `index / unit j2 / j3 j1 / notes j1 / notes tb`, no column gap, row gap 22px. The sheet fills the first viewport (`min-height: calc(100svh - 28px)`). Connector wires run a gap of clamp(40px, 4vw, 64px).
- **Sheet 2, Cornell:** sheet title beside the education table, then the rocketry section as View B (1.35fr) beside the block diagram (1fr), title block bottom right; column gap 48px.
- **Sheet 3, Outside of work:** the in-flag and J3 pinout on the left (up to 480px), title block on the right (up to 560px).
- **Projects sheet:** header, then the detail harness at full width capped at 1040px, then the title block in a `minmax(320px, 0.42fr)` column.
- **Write-up sheets:** prose column beside a spec column (280px to 340px) that sticks at `top: 24px`; column gap clamp(40px, 5vw, 96px), row gap 40px; prev/next flags across the bottom below a medium rule; title block last.
- **Breakpoints:** 640px (harness name and meta share a row, thumbnails appear, the lead lengthens), 1024px (landscape sheets, wide zone bands, wider trim, flags drop to 32px). A 560px container query moves the title block from two columns to four.
- **Rhythm:** 32px between sections on content sheets, 28px on phone sheet 1 and 22px on the landscape sheet 1. Prose stops at 62ch for notes and summaries and at 36em for write-ups.

### Named Rules
**The Title Block Corner Rule.** Every sheet, the 404 included, ends with a title block in its bottom-right corner.

**The One Bus Rule.** Under 1024px, sheet 1 keeps its wiring. One medium line leaves a connector stub on the unit's bottom edge, runs down the gutter 20px in from the field edge, passes the notes, taps J2, J1 and J3 with short horizontal entries, and ends at J3. Interfaces sit 26px in from the field edge to make room for it.

## Elevation & Depth

The drawing is flat. Hierarchy comes from three line weights on `:root` and from knockouts: a paper-filled part (the A1 designator, a wire marker, a lead, a stub, a plug, a flag point) breaks the line behind it the way a drafter breaks a crossing line.

- **Thin (1px):** the outer trim line, table row rules, title-block cell dividers, image and video frames, mounting holes, zone ticks, the rule over the role line, text-link underlines at rest, block-diagram boxes.
- **Medium (1.25px):** objects and wires. The unit outline, flags, harness trunk and leads, wire markers, plug glyphs, connector stubs and entries, the phone bus, caption and table end rules, write-up heading rules, action links, the video toggle, nets on the block diagram.
- **Thick (2px):** the drawing border, zone-band centre marks, the title block's top and left edges, "built by me" boxes, the first action link on a write-up, the left edge of code blocks, hover underlines and focus outlines.

**Shadow Vocabulary:** none. No `box-shadow`, `drop-shadow` or `text-shadow` exists in the build.

### Named Rules
**The Line Weight Rule.** Emphasis is a heavier line, never a shadow, a fill or a color. Thick marks a border or something Max built, medium marks an object or a wire, thin marks a reference or a rule.

## Shapes

Corners are square everywhere. The only round forms are drawn features: four mounting holes on the unit (9px circles crossed by a 15px thin crosshair) and the open wire end on the 404 (a 14px circle). An off-sheet flag is a rectangle closed by a pointed end, drawn as an SVG path with `vector-effect: non-scaling-stroke` so the point keeps the medium weight at any height. A harness plug is a 34 by 22 SVG backshell: tapered entry, body rectangle, latch line. The write-up action arrow is a line and a filled triangle in `currentColor`.

Images sit in a thin ink frame. The reference photo is `src/assets/headshot.png`, unedited, served by Astro's `<Image>` at 1x and 2x and turned grayscale with `filter: grayscale(1)`.

## Components

### Drawing set and designators
The numbering is data, not copy. `src/lib/drawing.ts` holds the drawing number (`DWG_NO = "ICD-ML-1"`) and `SHEETS`: 1 Home (`/`), 2 Cornell (`/#cornell`), 3 Outside of work (`/#outside-of-work`), 4 Projects (`/projects`). `getDrawingSet()` orders projects by their `order` field and gives each one plug `P{n}`, wire `W{n}`, sheet `4 + n` and a reading time of words / 200, rounded, at least 1 minute. The set's sheet count is `4 + plugs`, 9 today. The unit is A1, and its connectors are A1-J1 (contact), A1-J2 (projects harness) and A1-J3 (outside of work). A write-up's spec table takes its plug as designator, and its facts read "From A1-J2 W{n}". The sheet index (`SHEET_INDEX`) lists Home, Cornell and Projects; sheet 3 is reached only through J3.

### Sheet frame
*The drafter's sheet every page is drawn on.* `Sheet.astro` takes a `label` and `zoneLetters`. A thin ink trim line holds the four zone bands in its margin; a thick ink border encloses the field. Ticks between zones are thin lines 45% of the band deep; each band has a thick centre mark. The sheet is a labelled `<section>`; the bands are `aria-hidden`.

### Title block
*The sheet's identity, always bottom right.* `TitleBlock.astro` is a `<dl>` grid with ink showing through 1px gaps as hairlines between paper cells (padding 6px 10px 8px), a thin outer border with thick top and left edges. Fields: Title (full width, lettering clamp(20px, 2.2cqi, 26px)), Dwg no (mono), Sheet "n OF N" (mono), Drawn "M. Larsson" (lettering), and Scale "NONE" or, on write-ups, Date in ISO form (mono). Field names are labels in graphite. Values are 15px. Two columns, four from a 560px container.

### Off-sheet flag
*Every link between sheets.* `Flag.astro` is an anchor: a medium-weight rectangle open on its pointed side, closed by the SVG point. The `to` reference ("SH 4", "P3") sits first in mono 11px graphite, then the name in flag lettering. `direction="out"` points right; `direction="in"` points left, reverses the order and serves back links ("From A1-J2", "Back to the unit") and the previous write-up. Height 40px on phones, 32px from 1024px; padding 4px 6px 4px 10px.
- **Hover and focus:** outline and point turn amber (160ms, `--ease`); focus adds the ink outline at 4px offset.
- **Current sheet:** `aria-current="page"` fills the flag with ink, sets the text and reference in paper, and fills the point with ink.
- Used for the sheet index, "All projects" under J2, J3 on sheet 1, back links, and prev/next on write-ups (which wrap from last to first).

### Pinout table
*Contacts and specs as a connector pinout.* `Pinout.astro` renders a real `<table>`: a caption of mono designator (13px) and connector name (20px) over a medium rule; column headers (Pin, Signal, Mates with) as graphite labels; rows with thin rules, padding 6px 8px 6px 0; pin numbers in graphite mono 3.5ch wide; signal names in signal lettering; a medium rule closing the table. The "Mates with" column appears only when a pin has a mate, set in mono with `.link` anchors (inline-block, 3px block padding). Used for A1-J1 Contact, A1-J3 Outside of work (headers Pin, Function) and each write-up's "Built with" table.

### Wire harness (signature)
*The project index, drawn as the J2 harness.* `Harness.astro` draws a trunk as a band 8px wide between two medium lines, running down the left of an ordered list. Each branch taps the trunk at `--tap` (18px, 22px in detail) with a lead: an 8px bundle, paper filled, carrying a wire marker sleeve (W1 to W5: mono 11px, medium border, paper ground, padding 1px 3px), running 28px (44px from 640px, 56px for the detail variant from 640px) into a plug glyph. The last branch closes the trunk with an L turn; on sheet 1 the head caps the top of the trunk where the J2 bundle enters. Beside the plug: the plug designator in graphite mono 12px, the project title in lettering, and meta (reading time; in detail also ISO date and "SH n") in graphite mono 12px uppercase. The detail variant on the projects sheet adds the summary (body-sm, 62ch), tags as a graphite lettered list (14px) labelled "Built with", and a 176px 4:3 thumbnail in a thin frame from 640px.
- **Continuity hover:** hovering or focusing a branch sets its `--line` to amber (lead, marker and plug strokes) and sets `--trunk` to amber on every earlier branch and the head, so the run lights from the connector to that plug and no further. The title underline turns amber at 2px. With motion allowed, 6px amber dashes on an 11px period flow down the lit trunk and across the lead (0.5s linear, infinite).
- **Hit area and focus:** the whole branch is the link's target (`.name::after` covers it). The link's own outline is suppressed and the branch draws a 2px ink outline at 2px offset instead.

### Unit A1 (signature, sheet 1)
*Max, drawn as the unit.* A medium outline with the designator "A1" (mono 13px) set into its top edge on a paper knockout, mounting holes at the four corners, the reference photo as View A (thin frame, caption "View A" and graphite "Ref photo" in 12px lettering), the name at display-unit size, and the role (lettering clamp(15px, 3.2cqi, 21px) under a thin rule) over "Cornell CS senior" in graphite. The unit is an inline-size container so the name fits it. Padding 22px 20px 20px on phones, 26px 28px 24px on the landscape sheet.

### Connector entries and the phone bus
*The wires from the unit to each interface.* On the landscape sheet, each connector leaves the unit at a stub (a 12 by 26 medium rectangle on paper): J2 as an 8px bundle straight into the harness trunk, J1 as a wire that drops past the unit's corner and runs into the pinout caption, J3 as a wire dropping from the unit's foot into its flag. Hovering any pin, branch or flag on an interface sets that interface's `--line` amber, lighting its entry. On phones, the bus from the One Bus Rule replaces the stubs; each length of bus is split at its tap into an upper and a lower segment, and a live interface lights the bus from the unit down to its own tap only.

### Block diagram (sheet 2)
*The launch system, operator to rocket.* A vertical list of boxes (thin outline, padding 12px 14px 14px, name in lettering 19px, body in B612 14px/1.5) joined by nets: a medium vertical line with the link name in graphite mono 12px uppercase. Boxes Max built take a thick outline, keyed by the lettered legend "Heavy outline: built by me". A built box carries a "Read the write-up" `.link`; hovering it turns that box's outline amber.

### Links
*Ink underlines that light on contact.* `.link` (and every link in write-up prose) inherits ink, underlines at 1px in `currentColor`, offset 0.22em. Hover and focus turn the underline amber at 2px (160ms).

### Action links (write-ups)
*Demo and source, as boxed callouts.* Lettering 17px, min-height 44px, padding 0 14px, a medium ink border (thick on the `primary` action, which is the demo when one exists), and a drawn arrow (24 by 10) that slides 3px right on hover. Hover and focus turn the border amber.

### Write-up body
A project with a `hero` in its frontmatter shows it under the action links as View A: an image at full column width, or a video through the shared video view, each in a thin frame with "View A" lettered before its caption. Prose follows in body style at a 36em measure. Section headings in title style over a medium rule. Every paragraph that holds an image is counted and captioned in 15px lettering, from "View B" when there is a hero and from "View A" when there is not. Images and video sit in a thin frame at full width. Tables run between medium rules with thin row rules, lettered uppercase headers, and a graphite lettered first column. Code blocks have a thin frame with a thick left edge, 15px mono; inline code is mono at 0.88em.

### Contents
A write-up with three or more sections lists them in the spec column under the facts, as a numbered table: "Contents" lettered at 20px over a medium rule, then one row per section with a graphite mono number and a lettered `.link`, thin rules between rows. Overview, the top of the body, comes first. The section in view fills its row in ink with paper text, like the current sheet's flag. On desktop it rides with the sticky spec column. A click sends `project_section_jumped`.

### Charts
Highcharts figures in write-ups (`src/components/charts`, themed in `src/lib/charts/theme.ts`) are printed like the rest of the sheet: ink, graphite and paper fills, square corners, thin ink outlines, labels in B612 and code in B612 Mono. A stacked bar tells its parts apart by fill, never by hue. Amber appears only on the outline of the mark under the pointer, and the tooltip is a paper box in a thin ink frame. A chart counts as a View, and its caption is lettered like an image's. In the Flick pipeline, steps take the thick outline, data the thin one, and the typed-AST hand-off is filled in ink.

### Video view
`ViewVideo.astro` draws every video: the cold flow footage on sheet 2 and video heroes on write-ups. The frame takes the poster's aspect ratio and is capped at min(36rem, 75svh) tall, so a phone recording sits centred at a readable size. Its one `<button>`: lettering 15px, paper ground, medium ink border, at least 72 by 40, in the frame's bottom-right corner. Hidden until the script runs; hover and keyboard focus turn the border amber. The video plays only while half of it is on screen, starts paused under reduced motion, pauses if the visitor switches to reduced motion, and stays paused once the visitor pauses it. On write-ups a toggle sends `project_video_toggled`.

### Focus and selection
Global `:focus-visible` is a 2px ink outline at 3px offset (flags 4px, harness branches drawn on the branch at 2px). Selection is paper text on ink. The scrollbar is graphite on paper.

## Do's and Don'ts

### Do:
- **Do** take every sheet number, sheet count, plug (P{n}) and wire (W{n}) from `SHEETS` and `getDrawingSet()` in `src/lib/drawing.ts`; a new route gets a `SHEETS` entry before it gets a page.
- **Do** end every sheet with `TitleBlock` in its bottom-right corner, carrying `DWG_NO` and "Sheet n OF N".
- **Do** set each connector or plug name beside its mono designator (A1-J1, P3), designator first.
- **Do** use `.lettering` for names, headings, labels and signals, B612 for sentences, and `.code` for designators, numbers, dates and handles.
- **Do** draw every line with `--thin` (1px), `--medium` (1.25px) or `--thick` (2px), and knock lines out with a paper fill where a part crosses them.
- **Do** light a run by switching `--line`, `--trunk` or the bus segment variables to `--color-live`, pairing every `:hover` with `:focus-visible` or `:focus-within`.
- **Do** gate any looping or travelling motion, and smooth scrolling, on `prefers-reduced-motion: no-preference`.
- **Do** frame evidence media (screenshots, video, thumbnails) in a thin ink line and leave their color alone.
- **Do** keep `data-contact-link` and `data-contact-method` on every contact anchor (Pinout pins with a `contactMethod`).
- **Do** keep `data-project-link` and `data-project-id` on every link to a write-up, and `data-source="home"` on those on the home page (Harness `source="home"` and the page's `write()` helper).
- **Do** keep `data-event` on write-up demo and source links inside `[data-project-actions]`, with `data-project-id` on the write-up sheet's wrapper so `captureProjectEvent` can find the project.
- **Do** keep flags as real anchors, marking the current sheet with `aria-current="page"`.

### Don't:
- **Don't** set any text in amber, fill any area with amber, or show amber at rest.
- **Don't** add shadows, rounded rectangles, tinted panels, opacity washes or color gradients; circles are for mounting holes and wire ends, and `linear-gradient` only draws strokes.
- **Don't** put the drawing on a dark ground or on cream or vellum paper.
- **Don't** bold osifont or letter it in sentence case.
- **Don't** add a fourth face, a system display face or an icon font; glyphs on a sheet are drawn in SVG or CSS.
- **Don't** set text on a sheet smaller than 11px.
- **Don't** turn phone sheets into cards; sheet 1 stacks its parts on the bus in drawing order.
