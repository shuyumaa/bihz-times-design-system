import * as stylex from '@stylexjs/stylex';

/**
 * Logo: the BIHZ Times mark: the typewriter wordmark and the unicorn in a film strip.
 *
 * The artwork is the club's own file. Three tones; the Brand page shows the four grounds they may sit on:
 * - "ink": black art on paper (light pages, print)
 * - "paper": white art for the Screening Room, the TV and photos
 * - "original": the master file, white on its black square
 * Never recolor it, never set it in blue, never redraw the wordmark in a font.
 */
export type LogoProps = {
  tone: 'ink' | 'paper' | 'original';
  /** Rendered height in px. The minimum is 48 (screen) or 18 mm (print). */
  height?: number;
  /** Set when the logo is the page's name. Leave empty when a visible title already says "BIHZ Times". */
  alt?: string;
};

const SRC = {
  ink: '/brand/bihz-logo-ink.png',
  paper: '/brand/bihz-logo-paper.png',
  original: '/brand/bihz-logo-original.jpg',
} as const;

const RATIO = {ink: 806 / 835, paper: 806 / 835, original: 1079 / 1101} as const;

const styles = stylex.create({
  img: {display: 'block', maxWidth: '100%', height: 'auto'},
});

export function Logo({tone, height = 120, alt = 'BIHZ Times'}: LogoProps) {
  const width = Math.round(height * RATIO[tone]);
  return (
    <img
      {...stylex.props(styles.img)}
      src={SRC[tone]}
      width={width}
      height={height}
      alt={alt}
      decoding="async"
    />
  );
}
