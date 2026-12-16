import {useState} from 'react';
import * as stylex from '@stylexjs/stylex';

/**
 * Ticker: the news crawl along the bottom of the BIHZ TV channel.
 *
 * Accessibility: the moving copy is aria-hidden. A static list carries the same items
 * for screen readers. The crawl pauses on hover and focus, has a visible pause button,
 * and never moves under prefers-reduced-motion. There it wraps as a static line instead.
 */
export type TickerProps = {
  /** The label that names the strip, e.g. "BIHZ Times" or "Live". */
  label: string;
  items: string[];
  /** Seconds for one full pass. Longer is calmer; keep it readable from across a hall. */
  duration?: number;
  isLive?: boolean;
  /** "tv" sets type for reading across a room: 36 px headlines on a 1080p canvas. */
  size?: 'page' | 'tv';
  /** Hold the crawl from outside, e.g. when BIHZ TV's channel control pauses everything. */
  isPaused?: boolean;
  /** Show the strip's own Pause button. Off when a parent control owns pausing. */
  hasControl?: boolean;
};

const crawl = stylex.keyframes({
  from: {transform: 'translateX(0)'},
  to: {transform: 'translateX(-50%)'},
});

const styles = stylex.create({
  root: {
    display: 'grid',
    gridTemplateColumns: 'auto 1fr auto',
    alignItems: 'stretch',
    backgroundColor: 'var(--color-background-inverted)',
    color: 'var(--color-background-body)',
    minHeight: 64,
    overflow: 'hidden',
  },
  label: {
    display: 'flex',
    alignItems: 'center',
    gap: 'var(--spacing-2)',
    paddingInline: 'var(--spacing-5)',
    backgroundColor: 'var(--bihz-blue-solid)',
    color: 'var(--bihz-on-blue)',
    fontFamily: 'var(--font-family-heading)',
    fontWeight: 700,
    fontSize: '1.375rem',
    whiteSpace: 'nowrap',
  },
  // Live: the label becomes a safelight ground, with a white recording dot beside the word.
  labelLive: {backgroundColor: 'var(--bihz-safelight)', color: 'var(--bihz-on-safelight)'},
  liveDot: {
    width: 10,
    height: 10,
    borderRadius: '50%',
    backgroundColor: 'currentColor',
  },
  tvLiveDot: {width: 18, height: 18},
  viewport: {
    overflow: 'hidden',
    display: 'flex',
    alignItems: 'center',
    maskImage: 'linear-gradient(90deg, transparent 0, black 3%, black 97%, transparent 100%)',
  },
  track: {
    display: 'flex',
    width: 'max-content',
    animationName: crawl,
    animationTimingFunction: 'linear',
    animationIterationCount: 'infinite',
    willChange: 'transform',
    '@media (prefers-reduced-motion: reduce)': {
      animationName: 'none',
      width: 'auto',
      flexWrap: 'wrap',
    },
  },
  paused: {animationPlayState: 'paused'},
  item: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 'var(--spacing-5)',
    paddingInlineEnd: 'var(--spacing-5)',
    fontFamily: 'var(--font-family-body)',
    fontSize: '1.5rem',
    fontWeight: 600,
    whiteSpace: 'nowrap',
  },
  // A sprocket hole separates headlines, as on the logo's film.
  hole: {
    width: 14,
    height: 10,
    borderRadius: 2,
    backgroundColor: 'currentColor',
    opacity: 0.5,
    flexShrink: 0,
  },
  pause: {
    appearance: 'none',
    borderWidth: 0,
    borderStyle: 'none',
    borderInlineStartWidth: '1px',
    borderInlineStartStyle: 'solid',
    borderInlineStartColor: 'var(--color-border)',
    backgroundColor: 'transparent',
    color: 'inherit',
    paddingInline: 'var(--spacing-4)',
    fontFamily: 'var(--font-family-body)',
    fontSize: '0.9375rem',
    cursor: 'pointer',
    ':focus-visible': {outline: '2px solid currentColor', outlineOffset: -4},
  },
  tvRoot: {minHeight: 96},
  tvLabel: {fontSize: 36, paddingInline: 48},
  tvItem: {fontSize: 36, gap: 40, paddingInlineEnd: 40},
  tvPause: {fontSize: 28, paddingInline: 32},
  srOnly: {
    position: 'absolute',
    width: 1,
    height: 1,
    overflow: 'hidden',
    clipPath: 'inset(50%)',
    whiteSpace: 'nowrap',
  },
});

export function Ticker({label, items, duration = 60, isLive = false, size = 'page', isPaused: isHeldOutside = false, hasControl = true}: TickerProps) {
  const tv = size === 'tv';
  const [isPaused, setPaused] = useState(false);
  const [isHeld, setHeld] = useState(false);
  const loop = [...items, ...items];
  return (
    <section {...stylex.props(styles.root, tv && styles.tvRoot)} aria-label={`${label} headlines`}>
      <span {...stylex.props(styles.label, tv && styles.tvLabel, isLive && styles.labelLive)}>
        {isLive ? <span {...stylex.props(styles.liveDot, tv && styles.tvLiveDot)} aria-hidden="true" /> : null}
        {label}
      </span>
      <span
        {...stylex.props(styles.viewport)}
        onMouseEnter={() => setHeld(true)}
        onMouseLeave={() => setHeld(false)}>
        <span
          {...stylex.props(styles.track, (isPaused || isHeld || isHeldOutside) && styles.paused)}
          style={{animationDuration: `${duration}s`}}
          aria-hidden="true">
          {loop.map((text, i) => (
            <span key={i} {...stylex.props(styles.item, tv && styles.tvItem)}>
              {text}
              <span {...stylex.props(styles.hole)} />
            </span>
          ))}
        </span>
        <ul {...stylex.props(styles.srOnly)}>
          {items.map(text => (
            <li key={text}>{text}</li>
          ))}
        </ul>
      </span>
      {hasControl ? (
      <button
        type="button"
        {...stylex.props(styles.pause, tv && styles.tvPause)}
        aria-pressed={isPaused}
        onClick={() => setPaused(p => !p)}>
        {isPaused ? 'Play' : 'Pause'}
      </button>
      ) : null}
    </section>
  );
}
