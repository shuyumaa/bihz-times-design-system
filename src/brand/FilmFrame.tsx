import * as stylex from '@stylexjs/stylex';
import {Text} from '@astryxdesign/core/Text';
import {SprocketRule} from './SprocketRule';
import {ScreeningRoom} from './ScreeningRoom';

/**
 * FilmFrame — the stand-in image for a film until a real still exists.
 *
 * It is a title card, not a fake photo: a frame of film with the title typed on it
 * and the running time in the corner. Replace it with a real still (16:9, captioned
 * and credited) as soon as one exists.
 */
export type FilmFrameProps = {
  title: string;
  /** Running time as m:ss, e.g. "6:40". */
  runtime?: string;
  /** Reel or episode marker, e.g. "Reel 3". */
  reel?: string;
  size?: 'sm' | 'md' | 'lg' | 'tv';
};

const styles = stylex.create({
  frame: {
    display: 'flex',
    flexDirection: 'column',
    aspectRatio: '16 / 9',
    width: '100%',
    backgroundColor: 'var(--color-background-body)',
    color: 'var(--color-text-primary)',
    overflow: 'hidden',
  },
  gate: {
    flexGrow: 1,
    display: 'grid',
    gridTemplateRows: '1fr auto',
    paddingInline: 'var(--spacing-4)',
    paddingBlock: 'var(--spacing-3)',
    marginInline: 'var(--spacing-2)',
    boxShadow: 'inset 0 0 0 1px var(--color-border)',
  },
  title: {
    alignSelf: 'center',
    justifySelf: 'center',
    textAlign: 'center',
    maxWidth: '22ch',
    fontFamily: 'var(--font-family-code)',
    fontWeight: 700,
    lineHeight: 1.1,
    letterSpacing: '-0.01em',
    textWrap: 'balance',
  },
  sm: {fontSize: '1rem'},
  md: {fontSize: 'clamp(1.125rem, 2.4vw, 1.625rem)'},
  lg: {fontSize: 'clamp(1.5rem, 4vw, 2.75rem)'},
  /** Fixed sizes for the 1920 × 1080 TV canvas, where viewport units mean nothing. */
  tv: {fontSize: 64},
  tvMeta: {fontSize: 28, fontFamily: 'var(--font-family-code)', fontVariantNumeric: 'tabular-nums'},
  meta: {
    display: 'flex',
    justifyContent: 'space-between',
    gap: 'var(--spacing-3)',
  },
});

export function FilmFrame({title, runtime, reel, size = 'md'}: FilmFrameProps) {
  return (
    <ScreeningRoom>
      <figure {...stylex.props(styles.frame)} aria-label={`Title card: ${title}`}>
        <SprocketRule variant="strip" />
        <span {...stylex.props(styles.gate)}>
          <span {...stylex.props(styles.title, styles[size])}>{title}</span>
          <span {...stylex.props(styles.meta, size === 'tv' && styles.tvMeta)}>
            <Text type={size === 'tv' ? 'inherit' : 'timecode'} color="secondary">
              {reel ?? ''}
            </Text>
            {runtime ? (
              <Text type={size === 'tv' ? 'inherit' : 'timecode'} color="secondary">
                {runtime}
              </Text>
            ) : null}
          </span>
        </span>
        <SprocketRule variant="strip" />
      </figure>
    </ScreeningRoom>
  );
}
