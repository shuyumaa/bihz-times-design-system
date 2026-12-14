# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Vite + React + TypeScript, built on Astryx (`@astryxdesign/core`, `@astryxdesign/theme-neutral` as the base theme, `@astryxdesign/cli` for scaffolding and checks) with StyleX (`@stylexjs/stylex` + `@stylexjs/unplugin`) for the brand's own components. Astryx is the main system: every page starts from Astryx components, and brand decisions live in the `bihz` theme rather than in page code.

## Users

- **Student readers** (primary): students and teachers reading BIHZ Times stories on phones and laptops, between classes and at home.
- **Film viewers**: people browsing and watching the club's films and video pieces.
- **Club members** (publishers): members who use the system to make posts, posters, slides and screens that all look like BIHZ Times.
- **Hallway TV audience** (exploratory idea from the user): people passing a screen at school that runs a BIHZ channel with a scrolling news ticker, after-school activity (ASA) times and features.

## Product Purpose

BIHZ Times is a school club that does both journalism and film: it reports news and features, and it makes films and videos. The design system gives every member one shared visual language, so a story page, a film page, a poster or the hallway TV channel all read as the same publication. Success means a new member can make something on-brand without asking how it should look.

## Positioning

A student newspaper and a film club under one masthead. The logo joins the two: a typewriter wordmark (the newsroom) wrapped in a film strip (the screening room). No other club's paper can truthfully carry both.

## Operating Context

- Readers mostly use phones, in daylight, at school.
- Films are watched on laptops and on classroom or hallway screens.
- The TV channel would run unattended on a wall screen, read from a distance, in passing.
- Club members produce work across the year; 2026–27 planning is underway.

## Capabilities and Constraints

- Confirmed: news and feature stories, club films, member-made publishing, and a hallway TV channel (mocked in the system as BIHZ TV).
- Undecided: where the site is hosted, the CMS, whether the TV channel ships, and which screens it runs on.
- The full school name behind "BIHZ" is not recorded here. Do not expand the acronym.

## Brand Commitments

- Name: **BIHZ Times** (all caps BIHZ, title-case Times).
- Logo: a white typewriter-slab wordmark and a unicorn-head silhouette wrapped in a film strip, on black. It is strictly black and white. Source: `public/brand/bihz-logo-original.jpg`.
- Binding reference from the user: "like NY Times, with those old-style fonts, New York (Apple)". So the world is a broadsheet, and the serif voice is Apple's New York.
- Colour, from the user: "BIHZ is mostly blue but Times is all black and white." So the club's journalism (Times) is true black and white, and BIHZ blue marks the school speaking: notices, after-school (ASA) times, the TV channel frame. The blue in use (#1E4BA6) is a stand-in until the school's official value is confirmed.

## Evidence on Hand

- The logo (above).
- No real stories, films, schedules, staff names or photos yet. Every sample in the design system is synthetic and labeled that way, ready for members to replace.

## Product Principles

1. One masthead, two crafts: news and film share every token.
2. Ink before ornament: Times is black and white like the logo; blue is reserved for the school's voice, and red only for live, changes and errors.
3. Members first: every component is easy for a new member to use correctly.
4. Readable at every distance: phone, laptop and wall TV.
5. Truth in print: label sample content, credit every byline, and invent no claims.

## Accessibility & Inclusion

WCAG 2.2 AA: 4.5:1 body contrast, visible keyboard focus, reduced-motion fallbacks (the TV ticker pauses), and text that stays legible from across a hallway.
