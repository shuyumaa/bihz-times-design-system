import {useId} from 'react';
import * as stylex from '@stylexjs/stylex';

/**
 * SprocketRule — the BIHZ signature divider, taken from the film strip in the logo.
 *
 * As a divider it appears once per view: under the masthead. Film frames carry their own
 * perforations as part of the frame artwork; that is the film, not a divider.
 * Never use it between paragraphs or around cards. Ordinary separation is a hairline
 * (Astryx <Divider />).
 *
 * - "strip": a solid band with punched holes, like the logo's film.
 * - "perforation": the holes alone, for a lighter break inside a page.
 */
export type SprocketRuleProps = {
  variant?: 'strip' | 'perforation';
  /** Visually decorative by default. Pass a label when the rule marks a real boundary. */
  label?: string;
};

const styles = stylex.create({
  root: {
    display: 'block',
    width: '100%',
    color: 'var(--color-text-primary)',
    flexShrink: 0,
  },
  strip: {height: 18},
  perforation: {height: 8},
});

export function SprocketRule({variant = 'strip', label}: SprocketRuleProps) {
  const id = useId().replace(/:/g, '');
  const isStrip = variant === 'strip';
  const h = isStrip ? 18 : 8;
  return (
    <svg
      {...stylex.props(styles.root, isStrip ? styles.strip : styles.perforation)}
      role={label ? 'separator' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
      preserveAspectRatio="none">
      <defs>
        <pattern id={`holes-${id}`} width="20" height={h} patternUnits="userSpaceOnUse">
          {isStrip ? (
            <>
              <rect width="20" height={h} fill="white" />
              <rect x="4" y="5" width="11" height="8" rx="1.6" fill="black" />
            </>
          ) : (
            <rect x="4" y="0" width="11" height={h} rx="1.6" fill="white" />
          )}
        </pattern>
        <mask id={`mask-${id}`}>
          <rect width="100%" height={h} fill={`url(#holes-${id})`} />
        </mask>
      </defs>
      <rect width="100%" height={h} fill="currentColor" mask={`url(#mask-${id})`} />
    </svg>
  );
}
