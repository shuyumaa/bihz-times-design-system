import {useEffect, useLayoutEffect, useRef, useState} from 'react';
import * as stylex from '@stylexjs/stylex';
import {ScreeningRoom} from './ScreeningRoom';
import {Logo} from './Logo';
import {FilmFrame} from './FilmFrame';
import {Schedule, type ScheduleItem} from './Schedule';
import {Ticker} from './Ticker';

/**
 * TvChannel — BIHZ TV, the hallway channel.
 *
 * Drawn at 1920 × 1080 and scaled to fit, so it looks the same on a wall screen and in this
 * guide. Layout, as the club asked: a feature stage on the left, the ASA schedule on the right,
 * and a headline ticker along the bottom. The frame is BIHZ blue, because the channel is the
 * school's screen; what plays inside it is Times, black and white.
 *
 * Distance rules: nothing smaller than 28 px at 1080p, a 5% safe margin, one idea per slide,
 * and each slide holds for 12 seconds.
 */
export type TvSlide =
  | {kind: 'film'; title: string; runtime: string; reel?: string; line: string}
  | {kind: 'story'; headline: string; deck: string; credit: string}
  | {kind: 'notice'; title: string; body: string; from: string};

export type TvChannelProps = {
  slides: TvSlide[];
  schedule: ScheduleItem[];
  headlines: string[];
  /** Seconds each slide holds. */
  hold?: number;
  /** Fill the window (for the real screen) instead of fitting the container. */
  isFullscreen?: boolean;
};

const W = 1920;
const H = 1080;

const styles = stylex.create({
  outer: {width: '100%', aspectRatio: '16 / 9', position: 'relative', overflow: 'hidden', backgroundColor: '#000000'},
  full: {position: 'fixed', inset: 0, zIndex: 10, aspectRatio: 'auto'},
  canvas: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: W,
    height: H,
    transformOrigin: '0 0',
    display: 'grid',
    gridTemplateRows: '120px 1fr 96px',
    backgroundColor: 'var(--color-background-body)',
    color: 'var(--color-text-primary)',
  },
  top: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingInline: 96,
    backgroundColor: 'var(--bihz-blue-solid)',
    color: '#FFFFFF',
  },
  brand: {display: 'flex', alignItems: 'center', gap: 28},
  channel: {fontFamily: 'var(--font-family-heading)', fontWeight: 700, fontSize: 44, letterSpacing: '-0.01em'},
  clock: {fontFamily: 'var(--font-family-code)', fontWeight: 700, fontSize: 52, fontVariantNumeric: 'tabular-nums'},
  date: {fontFamily: 'var(--font-family-body)', fontSize: 30, opacity: 0.9, marginInlineEnd: 32},
  main: {
    display: 'grid',
    gridTemplateColumns: '1fr 600px',
    gap: 64,
    paddingInline: 96,
    paddingBlock: 56,
    minHeight: 0,
  },
  stage: {display: 'flex', flexDirection: 'column', gap: 28, minHeight: 0},
  slideHead: {fontFamily: 'var(--font-family-heading)', fontWeight: 700, fontSize: 76, lineHeight: 1.04, letterSpacing: '-0.02em', textWrap: 'balance', margin: 0},
  slideFilmHead: {fontSize: 56},
  slideDeck: {fontFamily: 'var(--font-family-body)', fontSize: 36, lineHeight: 1.35, color: 'var(--color-text-secondary)', margin: 0, maxWidth: '36ch'},
  credit: {fontFamily: 'var(--font-family-body)', fontSize: 28, fontWeight: 600, fontVariantCaps: 'all-small-caps', letterSpacing: '0.04em'},
  kind: {
    display: 'flex',
    alignItems: 'center',
    gap: 20,
    fontFamily: 'var(--font-family-body)',
    fontSize: 30,
    fontWeight: 600,
    color: 'var(--color-text-secondary)',
  },
  pager: {fontFamily: 'var(--font-family-code)', fontSize: 28, fontVariantNumeric: 'tabular-nums'},
  filmWrap: {width: 980},
  notice: {
    display: 'flex',
    flexDirection: 'column',
    gap: 24,
    padding: 56,
    backgroundColor: 'var(--bihz-blue-solid)',
    color: '#FFFFFF',
  },
  noticeFrom: {fontSize: 30, fontWeight: 600, fontVariantCaps: 'all-small-caps', letterSpacing: '0.04em', fontFamily: 'var(--font-family-body)'},
  noticeBody: {fontSize: 38, lineHeight: 1.35, fontFamily: 'var(--font-family-body)', margin: 0},
  rail: {
    display: 'flex',
    flexDirection: 'column',
    gap: 24,
    paddingInlineStart: 48,
    borderInlineStartWidth: '2px',
    borderInlineStartStyle: 'solid',
    borderInlineStartColor: 'var(--color-border)',
    minHeight: 0,
    overflow: 'hidden',
  },
});

function useClock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const t = window.setInterval(() => setNow(new Date()), 1000 * 15);
    return () => window.clearInterval(t);
  }, []);
  return now;
}

function Slide({slide}: {slide: TvSlide}) {
  if (slide.kind === 'film') {
    return (
      <>
        <span {...stylex.props(styles.kind)}>Now showing</span>
        <span {...stylex.props(styles.filmWrap)}>
          <FilmFrame title={slide.title} runtime={slide.runtime} reel={slide.reel} size="tv" />
        </span>
        <p {...stylex.props(styles.slideDeck)}>{slide.line}</p>
      </>
    );
  }
  if (slide.kind === 'notice') {
    return (
      <section {...stylex.props(styles.notice)} aria-label={slide.title}>
        <span {...stylex.props(styles.noticeFrom)}>{slide.from}</span>
        <h2 {...stylex.props(styles.slideHead)}>{slide.title}</h2>
        <p {...stylex.props(styles.noticeBody)}>{slide.body}</p>
      </section>
    );
  }
  return (
    <>
      <span {...stylex.props(styles.kind)}>From BIHZ Times</span>
      <h2 {...stylex.props(styles.slideHead)}>{slide.headline}</h2>
      <p {...stylex.props(styles.slideDeck)}>{slide.deck}</p>
      <span {...stylex.props(styles.credit)}>{slide.credit}</span>
    </>
  );
}

export function TvChannel({slides, schedule, headlines, hold = 12, isFullscreen = false}: TvChannelProps) {
  const outer = useRef<HTMLElement>(null);
  const [fit, setFit] = useState({scale: 0.5, left: 0, top: 0});
  const [index, setIndex] = useState(0);
  const now = useClock();

  useLayoutEffect(() => {
    const el = outer.current;
    if (!el) return;
    const measure = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      const scale = Math.min(w / W, h / H);
      setFit({scale, left: (w - W * scale) / 2, top: (h - H * scale) / 2});
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [isFullscreen]);

  useEffect(() => {
    const t = window.setInterval(() => setIndex(i => (i + 1) % slides.length), hold * 1000);
    return () => window.clearInterval(t);
  }, [slides.length, hold]);

  const time = now.toLocaleTimeString('en-GB', {hour: '2-digit', minute: '2-digit'});
  const date = now.toLocaleDateString('en-US', {weekday: 'long', month: 'long', day: 'numeric'});
  const slide = slides[index];

  return (
    <ScreeningRoom>
      <section
        ref={outer}
        {...stylex.props(styles.outer, isFullscreen && styles.full)}
        aria-label="BIHZ TV channel">
        <span {...stylex.props(styles.canvas)} style={{transform: `translate(${fit.left}px, ${fit.top}px) scale(${fit.scale})`}}>
          <header {...stylex.props(styles.top)}>
            <span {...stylex.props(styles.brand)}>
              <Logo tone="paper" height={92} alt="BIHZ Times" />
              <span {...stylex.props(styles.channel)}>BIHZ TV</span>
            </span>
            <span>
              <span {...stylex.props(styles.date)}>{date}</span>
              <time {...stylex.props(styles.clock)} dateTime={now.toISOString()}>
                {time}
              </time>
            </span>
          </header>
          <span {...stylex.props(styles.main)}>
            <article {...stylex.props(styles.stage)} aria-live="polite">
              <Slide slide={slide} />
              <span {...stylex.props(styles.pager)} aria-label={`Slide ${index + 1} of ${slides.length}`}>
                {index + 1} / {slides.length}
              </span>
            </article>
            <aside {...stylex.props(styles.rail)} aria-label="After-school activities">
              <Schedule caption="After school today" items={schedule} size="tv" />
            </aside>
          </span>
          <Ticker label="BIHZ Times" items={headlines} duration={70} size="tv" />
        </span>
      </section>
    </ScreeningRoom>
  );
}
