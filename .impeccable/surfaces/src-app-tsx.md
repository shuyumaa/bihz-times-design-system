---
version: 1
slug: "src-app-tsx"
primary_target: "src/App.tsx"
related_targets: []
---

# Surface: BIHZ Times design system site

Scope: the living style guide (front page, principles, foundations, components, templates) plus the BIHZ TV channel mock.
Mode: Read (the style guide). The TV mock is an Experience sub-surface: the artifact leads.
Audience: club members who make BIHZ work, and reviewers of the brand.
Job: learn the system and copy correct patterns in seconds.
Proof: real tokens rendered live, real Astryx components themed, real logo. Sample stories are synthetic and labeled.
Constraints: Astryx as the main system; brand decisions live in the `bihz` theme; black and white logo; NYT-style broadsheet; New York serif; BIHZ is mostly blue, Times is all black and white (user, revision 2).
Open decisions: hosting, CMS, whether the TV channel ships.

## Direction contract

THESIS: The style guide is itself an edition of BIHZ Times: a broadsheet front page whose stories are the design rules. It refuses the category default of a sidebar docs app with an accent-coloured UI and rounded cards; blue appears only where the school speaks.

OWN-WORLD: True black #000 on white #FFF for the Times; Screening Room dark (#000, white type) for film and TV. BIHZ blue (#1E4BA6, stand-in) for the school's voice: notices, ASA times, the TV band. One safelight red for live, changes and errors only. Square corners, hairline column rules, a double rule under the masthead, and a sprocket-hole rule taken from the logo's film strip as the signature ornament. New York serif (Source Serif 4 fallback) for all reading; Courier Prime typewriter, from the wordmark, for datelines, timecodes and schedule times.

STORY: Members open the front page, see the logo and the edition line, read the principles as lead stories, jump by section bar to foundations or components, copy a pattern, and preview the TV channel.

FIRST VIEWPORT: The ears and nameplate (inverted logo with the BIHZ Times wordmark), a dateline strip with the edition and date, a section bar under a double rule, then a lead story across eight columns (adapted in build: the left ear says plainly what the paper is, "The news and film club of BIHZ"; the lead headline states the system's thesis, "One paper for the newsroom and the screening room", and the lead ends in a newspaper jump line, "Continued in Principles", instead of buttons) with a three-column side rail of index links. The primary action is the section bar.

FORM: Broadsheet front page (Read mode). seed: none (pinned): "like NY Times with those ancient styled fonts new york apple", plus the user's TV ask: "bottom section scrolling news, right ASA club time schedules, left etc."

FINISH: "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"
