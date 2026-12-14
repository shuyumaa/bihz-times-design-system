/**
 * BIHZ Times — the Astryx theme for the paper and the screening room.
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
  bihzBlue: '#1E4BA6', // 7.9:1 with white
  bihzBlueOnDark: '#8DB0F5', // 9.0:1 on black
  bihzWash: '#E9EEF8',
  bihzWashOnDark: '#0F1E40',
  // Darkroom safelight: reserved for live broadcasts, breaking news and errors.
  safelight: '#B3121F',
  safelightOnDark: '#FF6B5E',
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

    // BIHZ blue is the "info" role: the school speaking.
    '--color-info': [ink.bihzBlue, ink.bihzBlueOnDark],
    '--color-on-info': [ink.paper, ink.screen],
    '--color-info-muted': [ink.bihzWash, ink.bihzWashOnDark],
    '--color-text-info': [ink.bihzBlue, ink.bihzBlueOnDark],
    '--color-on-info-muted': [ink.bihzBlue, ink.bihzBlueOnDark],
    '--color-background-blue': [ink.bihzWash, ink.bihzWashOnDark],
    '--color-text-blue': [ink.bihzBlue, ink.bihzBlueOnDark],
    '--color-border-blue': [ink.bihzBlue, ink.bihzBlueOnDark],
    '--color-icon-blue': [ink.bihzBlue, ink.bihzBlueOnDark],

    // Safelight: errors and "live" share the one warm hue.
    '--color-error': [ink.safelight, ink.safelightOnDark],
    '--color-on-error': [ink.paper, ink.screen],
    '--color-error-muted': ['#FBEAEA', '#3A0E0B'],
    '--color-text-error': [ink.safelight, ink.safelightOnDark],
    '--color-on-error-muted': [ink.safelight, ink.safelightOnDark],

    // Focus is a solid ink ring, offset like a printer's registration mark.
    '--focus-outline-color': 'var(--color-text-primary)',
    '--focus-outline-width': '2px',
    '--focus-outline-offset': '3px',

    '--shadow-low': '0 1px 2px light-dark(#00000014, #00000066)',
    '--shadow-med': '0 6px 18px -6px light-dark(#00000029, #000000A6)',
  },

  localTokens: {
    '--bihz-safelight': `light-dark(${ink.safelight}, ${ink.safelightOnDark})`,
    '--bihz-blue': `light-dark(${ink.bihzBlue}, ${ink.bihzBlueOnDark})`,
    '--bihz-blue-solid': ink.bihzBlue,
    '--bihz-blue-wash': `light-dark(${ink.bihzWash}, ${ink.bihzWashOnDark})`,
    '--bihz-rule-heavy': '3px',
    '--bihz-rule-double': '5px double var(--color-text-primary)',
    '--bihz-measure': '68ch',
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
        color: 'var(--color-on-error)',
      },
      'variant:school': {
        backgroundColor: 'var(--bihz-blue)',
        color: 'var(--color-on-info)',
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
