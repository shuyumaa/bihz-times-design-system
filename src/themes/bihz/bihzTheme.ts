/**
 * BIHZ Times: the Astryx theme for the paper and the screening room.
 *
 * Light mode is "Newsprint": ink on white paper, for reading.
 * Dark mode is "Screening Room": white type on black, for films and the TV channel,
 * and the logo's own ground.
 *
 * Built on Astryx's neutral theme. Every brand decision lives here, so pages stay
 * plain Astryx: change the brand in this file, never in page code.
 */
import {defineTheme} from '@astryxdesign/core/theme';
import {neutralTheme} from '@astryxdesign/theme-neutral';

/**
 * Raw values. Pages never read these; they read the semantic tokens below.
 * Two voices share one paper:
 *   Times (the club's journalism) is black and white, exactly like the logo.
 *   BIHZ (the school speaking: notices, ASA times, the channel frame) is blue.
 */
export const ink = {
  // Times: true black and white, matching the logo file.
  black: '#000000',
  graphite: '#4D4D4D', // secondary type, 8.4:1 on paper
  pencil: '#8C8C8C', // emphasized rules and control edges, 3.4:1 on paper
  hairline: '#D4D4D4', // column rules
  wash: '#F2F2F2', // muted ground
  paper: '#FFFFFF',
  // Screening Room: the logo's own ground.
  screen: '#000000',
  screenRaised: '#141414',
  screenPopover: '#1F1F1F',
  screenRule: '#333333',
  silver: '#B3B3B3', // secondary type on screen, 9.9:1
  projector: '#FFFFFF',
  // BIHZ: the school's blue. Confirm against the school's official value before print.
  // One blue, never tinted. On paper it can set type; on the screen it is only ever a
  // ground with white type on it. No pale washes, no light "on dark" blues.
  bihzBlue: '#1E4BA6', // 7.9:1 with white, 7.9:1 on paper
  // Darkroom safelight: reserved for live broadcasts, breaking news, changes and errors.
  // Like the blue, on the screen it is a ground. The one exception is form error text in
  // Screen mode, which needs a red that reads on black: a true red, not coral.
  safelight: '#AD111D', // 7.3:1 with white, so it clears the TV's 7:1 rule
  safelightType: '#FF4D4D', // form errors on black only, 6.4:1
} as const;

const serif = 'ui-serif, "New York", "Source Serif 4", Georgia, "Times New Roman", serif';
const typewriter = '"Courier Prime", "American Typewriter", "Courier New", ui-monospace, monospace';

export const bihzTheme = defineTheme({
  name: 'bihz',
  extends: neutralTheme,

  typography: {
    // An editorial ramp: a 17px reading size and a 1.25 step for headline drama.
    scale: {base: 17, ratio: 1.25},
    body: {family: 'Source Serif 4', fallbacks: 'Georgia, serif'},
    heading: {weight: 'bold', weights: {1: 'bold', 2: 'bold', 3: 'bold', 4: 'semibold', 5: 'semibold', 6: 'semibold'}},
    code: {family: 'Courier Prime', fallbacks: '"Courier New", monospace'},
  },

  // Newsprint has no rounded corners.
  radius: {base: 0, multiplier: 0},

  // Projector tempo: quick and mechanical, never bouncy.
  motion: {tempo: 0.9, character: 'crisp'},

  tokens: {
    // Type families. New York renders on Apple devices (ui-serif); Source Serif 4 everywhere else.
    '--font-family-body': serif,
    '--font-family-heading': serif,
    '--font-family-code': typewriter,

    // Ground and surfaces: [Newsprint, Screening Room]
    '--color-background-body': [ink.paper, ink.screen],
    '--color-background-surface': [ink.paper, ink.screen],
    '--color-background-card': [ink.paper, ink.screenRaised],
    '--color-background-popover': [ink.paper, ink.screenPopover],
    '--color-background-muted': [ink.wash, '#FFFFFF14'],
    '--color-background-inverted': [ink.black, ink.projector],

    // Type
    '--color-text-primary': [ink.black, ink.projector],
    '--color-text-secondary': [ink.graphite, ink.silver],
    '--color-text-disabled': [ink.pencil, '#737373'],
    '--color-text-accent': [ink.black, ink.projector],
    '--color-icon-primary': [ink.black, ink.projector],
    '--color-icon-secondary': [ink.graphite, ink.silver],
    '--color-icon-accent': [ink.black, ink.projector],

    // Accent is ink itself. The paper has no brand blue.
    '--color-accent': [ink.black, ink.projector],
    '--color-accent-muted': ['#0000001A', '#FFFFFF24'],
    '--color-on-accent': [ink.paper, ink.screen],

    // Rules
    '--color-border': [ink.hairline, ink.screenRule],
    '--color-border-emphasized': [ink.pencil, '#737373'],
    '--color-border-control': ['#757575', '#8C8C8C'],
    '--color-skeleton': [ink.hairline, ink.screenRule],
    '--color-track': [ink.hairline, ink.screenRule],
    '--color-overlay-hover': ['#0000000D', '#FFFFFF14'],
    '--color-overlay-pressed': ['#0000001A', '#FFFFFF24'],
    '--color-shadow': ['#00000024', '#00000099'],

    // BIHZ blue is the "info" role: the school speaking. One value in both modes; on the
    // screen it is a ground (white type on blue), so "info" text there is white.
    '--color-info': [ink.bihzBlue, ink.bihzBlue],
    '--color-on-info': [ink.paper, ink.paper],
    '--color-info-muted': [ink.paper, ink.screen],
    '--color-text-info': [ink.bihzBlue, ink.projector],
    '--color-on-info-muted': [ink.bihzBlue, ink.projector],
    '--color-background-blue': [ink.paper, ink.screen],
    '--color-text-blue': [ink.bihzBlue, ink.projector],
    '--color-border-blue': [ink.bihzBlue, ink.bihzBlue],
    '--color-icon-blue': [ink.bihzBlue, ink.projector],

    // Safelight: errors and "live" share the one red. No pink error washes.
    '--color-error': [ink.safelight, ink.safelightType],
    '--color-on-error': [ink.paper, ink.screen],
    '--color-error-muted': [ink.paper, ink.screen],
    '--color-text-error': [ink.safelight, ink.safelightType],
    '--color-on-error-muted': [ink.safelight, ink.safelightType],

    // A newspaper has no traffic lights. Success and warning are set in ink, with words.
    '--color-success': [ink.black, ink.projector],
    '--color-on-success': [ink.paper, ink.screen],
    '--color-success-muted': [ink.paper, ink.screen],
    '--color-text-success': [ink.black, ink.projector],
    '--color-on-success-muted': [ink.black, ink.projector],
    '--color-warning': [ink.black, ink.projector],
    '--color-on-warning': [ink.paper, ink.screen],
    '--color-warning-muted': [ink.paper, ink.screen],
    '--color-text-warning': [ink.black, ink.projector],
    '--color-on-warning-muted': [ink.black, ink.projector],

    // Focus is a solid ink ring, offset like a printer's registration mark.
    '--focus-outline-color': 'var(--color-text-primary)',
    '--focus-outline-width': '2px',
    '--focus-outline-offset': '3px',

    '--shadow-low': '0 1px 2px light-dark(#00000014, #00000066)',
    '--shadow-med': '0 6px 18px -6px light-dark(#00000029, #000000A6)',
    // Field status rings follow the same palette instead of Astryx's stock red and green.
    '--shadow-inset-error': 'inset 0 0 0 2px var(--color-error)',
    '--shadow-inset-success': 'inset 0 0 0 2px var(--color-text-primary)',
    '--shadow-inset-warning': 'inset 0 0 0 2px var(--color-text-primary)',
    // Hover and selected rings: ink, not Astryx's stock interface blue.
    '--shadow-inset-hover': 'inset 0 0 0 2px var(--color-border-emphasized)',
    '--shadow-inset-selected': 'inset 0 0 0 2px var(--color-text-primary)',

    // Code samples are set like a typescript: ink, graphite and the one blue.
    // No rainbow editor palette on a newspaper page.
    '--color-syntax-keyword': [ink.bihzBlue, ink.projector],
    '--color-syntax-string': [ink.graphite, ink.silver],
    '--color-syntax-comment': [ink.graphite, ink.silver],
    '--color-syntax-number': [ink.black, ink.projector],
    '--color-syntax-function': [ink.black, ink.projector],
    '--color-syntax-type': [ink.bihzBlue, ink.projector],
    '--color-syntax-variable': [ink.black, ink.projector],
    '--color-syntax-operator': [ink.graphite, ink.silver],
    '--color-syntax-constant': [ink.black, ink.projector],
    '--color-syntax-tag': [ink.bihzBlue, ink.projector],
    '--color-syntax-attribute': [ink.black, ink.projector],
    '--color-syntax-property': [ink.black, ink.projector],
    '--color-syntax-punctuation': [ink.graphite, ink.silver],
    '--color-syntax-background': [ink.paper, ink.screen],
  },

  localTokens: {
    // School type: blue on paper, white on the screen (where blue is only a ground).
    '--bihz-blue': `light-dark(${ink.bihzBlue}, ${ink.projector})`,
    // The ground: the same blue in both modes, always with white type on it.
    '--bihz-blue-solid': ink.bihzBlue,
    '--bihz-on-blue': ink.paper,
    // Safelight as a ground (live labels, change tags), with white type, in both modes.
    '--bihz-safelight': ink.safelight,
    '--bihz-on-safelight': ink.paper,
    // A framed notice: paper inside a blue frame on paper. On the screen a thin blue line
    // falls under 3:1 against black, so the notice turns solid there.
    '--bihz-notice-ground': `light-dark(transparent, ${ink.bihzBlue})`,
    '--bihz-rule-heavy': '3px',
    '--bihz-rule-double': '5px double var(--color-text-primary)',
    '--bihz-measure': '68ch',
    // Neutral's deprecated stock-blue fill, unused by any part; pinned to BIHZ blue so
    // no other blue ships in the stylesheet.
    '--astryx-theme-neutral-color-status-fill-accent': ink.bihzBlue,
  },

  components: {
    // Editorial text roles. Use <Text type="headline"> and friends; never raw sizes.
    text: {
      'type:nameplate': {
        fontFamily: 'var(--font-family-code)',
        fontSize: 'clamp(2.75rem, 7vw, 5.25rem)',
        fontWeight: '700',
        lineHeight: '0.95',
        letterSpacing: '-0.035em',
      },
      'type:headline-xl': {
        fontFamily: 'var(--font-family-heading)',
        fontSize: 'clamp(2.25rem, 4.6vw, 3.75rem)',
        fontWeight: '700',
        lineHeight: '1.04',
        letterSpacing: '-0.022em',
        textWrap: 'balance',
      },
      'type:headline': {
        fontFamily: 'var(--font-family-heading)',
        fontSize: 'clamp(1.5rem, 2.6vw, 2.125rem)',
        fontWeight: '700',
        lineHeight: '1.12',
        letterSpacing: '-0.015em',
        textWrap: 'balance',
      },
      'type:headline-sm': {
        fontFamily: 'var(--font-family-heading)',
        fontSize: '1.25rem',
        fontWeight: '700',
        lineHeight: '1.2',
        letterSpacing: '-0.008em',
        textWrap: 'balance',
      },
      'type:deck': {
        fontFamily: 'var(--font-family-body)',
        fontSize: '1.1875rem',
        fontWeight: '400',
        lineHeight: '1.45',
        color: 'var(--color-text-secondary)',
        textWrap: 'pretty',
      },
      'type:article': {
        fontFamily: 'var(--font-family-body)',
        fontSize: '1.1875rem',
        fontWeight: '400',
        lineHeight: '1.6',
        textWrap: 'pretty',
      },
      'type:byline': {
        fontFamily: 'var(--font-family-body)',
        fontSize: '0.875rem',
        fontWeight: '600',
        lineHeight: '1.4',
        fontVariantCaps: 'all-small-caps',
        letterSpacing: '0.045em',
      },
      'type:dateline': {
        fontFamily: 'var(--font-family-body)',
        fontSize: '0.875rem',
        fontWeight: '400',
        lineHeight: '1.5',
        color: 'var(--color-text-secondary)',
      },
      'type:timecode': {
        fontFamily: 'var(--font-family-code)',
        fontSize: '0.875rem',
        fontWeight: '700',
        lineHeight: '1.3',
        fontVariantNumeric: 'tabular-nums',
      },
      'type:caption': {
        fontFamily: 'var(--font-family-body)',
        fontSize: '0.8125rem',
        fontStyle: 'italic',
        lineHeight: '1.45',
        color: 'var(--color-text-secondary)',
      },
      'type:section': {
        fontFamily: 'var(--font-family-heading)',
        fontSize: '0.9375rem',
        fontWeight: '700',
        lineHeight: '1.3',
        letterSpacing: '0.01em',
      },
    },

    // Buttons are typeset, not pill-shaped.
    button: {
      base: {
        borderRadius: '0',
        fontFamily: 'var(--font-family-body)',
        fontWeight: '600',
        letterSpacing: '0.005em',
      },
      // An ink keyline. Drawn as an inset shadow: the button's own border is atomic and wins over the theme.
      'variant:secondary': {
        backgroundColor: 'transparent',
        boxShadow: 'inset 0 0 0 1px var(--color-text-primary)',
      },
      'variant:ghost': {
        textDecorationLine: 'underline',
        textUnderlineOffset: '0.22em',
        textDecorationThickness: '1px',
      },
    },

    badge: {
      base: {
        borderRadius: '0',
        fontFamily: 'var(--font-family-body)',
        fontWeight: '600',
      },
      'variant:neutral': {
        backgroundColor: 'transparent',
        color: 'var(--color-text-primary)',
        boxShadow: 'inset 0 0 0 1px var(--color-text-primary)',
      },
      // New variants. "live": on air or breaking, in safelight. "school": BIHZ speaking, in blue.
      'variant:live': {
        backgroundColor: 'var(--bihz-safelight)',
        color: 'var(--bihz-on-safelight)',
      },
      'variant:school': {
        backgroundColor: 'var(--bihz-blue-solid)',
        color: 'var(--bihz-on-blue)',
      },
    },

    token: {
      base: {borderRadius: '0'},
    },

    card: {
      base: {
        borderRadius: '0',
        boxShadow: 'inset 0 0 0 1px var(--color-border)',
      },
    },

    // <Card variant="school">: a school notice, the one place blue owns a region.
    // (Card's built-in "blue" variant maps to the same tokens.)
    divider: {
      'variant:strong': {
        borderColor: 'var(--color-text-primary)',
      },
    },

    link: {
      base: {
        color: 'var(--color-text-primary)',
        textDecorationLine: 'underline',
        textDecorationThickness: '1px',
        textUnderlineOffset: '0.2em',
        textDecorationColor: 'var(--color-border-emphasized)',
        ':hover': {textDecorationColor: 'var(--color-text-primary)'},
      },
    },

    blockquote: {
      base: {
        borderInlineStartWidth: '0',
        paddingInlineStart: '0',
        borderBlockStart: 'var(--bihz-rule-heavy) solid var(--color-text-primary)',
        borderBlockEnd: '1px solid var(--color-text-primary)',
        paddingBlock: 'var(--spacing-4)',
        fontSize: '1.5rem',
        lineHeight: '1.3',
        fontStyle: 'italic',
        color: 'var(--color-text-primary)',
      },
    },

    'text-input': {
      base: {borderRadius: '0'},
    },
  },
});

export const colorModes = ['light', 'dark'];
