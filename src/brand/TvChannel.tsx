import {useEffect, useRef, useState, type ReactNode} from 'react';
import * as stylex from '@stylexjs/stylex';
import {ScreeningRoom} from './ScreeningRoom';
import {ScaledCanvas} from './ScaledCanvas';
import {Logo} from './Logo';
import {FilmFrame} from './FilmFrame';
import {Schedule, type ScheduleItem} from './Schedule';
import {Ticker} from './Ticker';

/**
 * TvChannel: BIHZ TV, the hallway channel.
 *
 * Drawn at 1920 × 1080 and scaled to fit, so it looks the same on a wall screen and in this
 * guide. Layout, as the club asked: a feature stage on the left, the ASA schedule on the right,
 * and a headline ticker along the bottom. The frame is BIHZ blue, because the channel is the
 * school's screen; what plays inside it is Times, black and white.
 *
 * Three states:
 * - "programme": the normal loop of slides, the schedule rail and the ticker.
 * - "breaking": school news that cannot wait. A safelight ground takes the stage and the rail
 *   until it is over, and the ticker label turns to Live.
 * - "standby": outside school hours. The logo, the clock and when the channel is back.
 *
 * Distance rules: nothing smaller than 28 px at 1080p, a 5% safe margin, one idea per slide,
 * and each slide holds for 12 seconds. On the web, one Pause control stops both the slides and
 * the ticker (WCAG 2.2.2); it sits outside the picture so the wall screen never shows it.
 */
export type TvSlide =
  | {kind: 'film'; title: string; runtime: string; reel?: string; line: string}
  | {kind: 'story'; headline: string; deck: string; credit: string}
  | {kind: 'notice'; title: string; body: string; from: string};

export type TvState =
  | {kind: 'programme'}
  | {kind: 'breaking'; title: string; body: string; from: string; until: string}
  | {kind: 'standby'; backAt: string; firstUp: ReactNode};

export type TvChannelProps = {
  slides: TvSlide[];
  schedule: ScheduleItem[];
  headlines: string[];
  /** Which screen to show. Defaults to the programme loop. */
  state?: TvState;
  /** Seconds each slide holds. */
  hold?: number;
  /** Fill the window (for the real screen) instead of fitting the container. */
  isFullscreen?: boolean;
  /** Called when the viewer leaves full screen: Esc, the exit button, or the browser's own control. */
  onExit?: () => void;
  /** A still frame for documentation: no rotation, no crawl, no controls. */
  isStill?: boolean;
  /** Show this time instead of the live clock (for still frames). */
  at?: Date;
  /** The slide to start on. */
  startAt?: number;
};

const W = 1920;
const H = 1080;
const WHITE = 'var(--bihz-on-blue)';

const styles = stylex.create({
  canvas: {
    width: W,
    height: H,
    display: 'grid',
    gridTemplateRows: '120px 1fr 96px',
    backgroundColor: 'var(--color-background-body)',
    color: 'var(--color-text-primary)',
  },
  canvasStandby: {gridTemplateRows: '1fr'},
  top: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingInline: 96,
    backgroundColor: 'var(--bihz-blue-solid)',
    color: WHITE,
  },
  brand: {display: 'flex', alignItems: 'center', gap: 28},
  channel: {fontFamily: 'var(--font-family-heading)', fontWeight: 700, fontSize: 44, letterSpacing: '-0.01em'},
  clock: {fontFamily: 'var(--font-family-code)', fontWeight: 700, fontSize: 52, fontVariantNumeric: 'tabular-nums'},
  date: {fontFamily: 'var(--font-family-body)', fontSize: 30, marginInlineEnd: 32},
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
  slideDeck: {fontFamily: 'var(--font-family-body)', fontSize: 36, lineHeight: 1.35, color: 'var(--color-text-secondary)', margin: 0, maxWidth: '36ch'},
  credit: {fontFamily: 'var(--font-family-body)', fontSize: 28, fontWeight: 600, fontVariantCaps: 'all-small-caps', letterSpacing: '0.04em'},
  pager: {fontFamily: 'var(--font-family-code)', fontSize: 28, fontVariantNumeric: 'tabular-nums', marginBlockStart: 'auto'},
  filmWrap: {width: 980},
  notice: {
    display: 'flex',
    flexDirection: 'column',
    gap: 24,
    padding: 56,
    backgroundColor: 'var(--bihz-blue-solid)',
    color: WHITE,
  },
  from: {fontSize: 30, fontWeight: 600, fontVariantCaps: 'all-small-caps', letterSpacing: '0.04em', fontFamily: 'var(--font-family-body)'},
  noticeBody: {color: 'inherit', fontSize: 38, lineHeight: 1.35, fontFamily: 'var(--font-family-body)', margin: 0},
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
  railHead: {fontFamily: 'var(--font-family-heading)', fontWeight: 700, fontSize: 40, lineHeight: 1.15, margin: 0},
  railEmpty: {color: 'inherit', fontFamily: 'var(--font-family-body)', fontSize: 32, lineHeight: 1.35, margin: 0},
  railEmptyNote: {fontFamily: 'var(--font-family-body)', fontSize: 28, lineHeight: 1.35, color: 'var(--color-text-secondary)', margin: 0},

  // Breaking: the safelight takes the stage and the rail, edge to edge, with white type.
  breaking: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    gap: 36,
    paddingInline: 96,
    paddingBlock: 56,
    backgroundColor: 'var(--bihz-safelight)',
    color: 'var(--bihz-on-safelight)',
    minHeight: 0,
  },
  breakingHead: {
    color: 'inherit',
    fontFamily: 'var(--font-family-heading)',
    fontWeight: 700,
    fontSize: 104,
    lineHeight: 1.02,
    letterSpacing: '-0.02em',
    textWrap: 'balance',
    maxWidth: '18ch',
    margin: 0,
  },
  breakingBody: {color: 'inherit', fontFamily: 'var(--font-family-body)', fontSize: 44, lineHeight: 1.3, maxWidth: '38ch', margin: 0},
  breakingFoot: {display: 'flex', alignItems: 'baseline', gap: 48},
  until: {fontFamily: 'var(--font-family-code)', fontWeight: 700, fontSize: 40, fontVariantNumeric: 'tabular-nums'},

  // Standby: off the air. Nothing moves; the clock turns over once a minute.
  standby: {
    display: 'grid',
    gridTemplateColumns: 'auto 1fr',
    alignItems: 'center',
    columnGap: 120,
    paddingInline: 192,
  },
  standbyText: {display: 'flex', flexDirection: 'column', gap: 20},
  standbyClock: {fontFamily: 'var(--font-family-code)', fontWeight: 700, fontSize: 200, lineHeight: 1, fontVariantNumeric: 'tabular-nums'},
  standbyDate: {fontFamily: 'var(--font-family-body)', fontSize: 40, color: 'var(--color-text-secondary)'},
  standbyRule: {
    height: 0,
    marginBlock: 28,
    borderBlockStartWidth: '2px',
    borderBlockStartStyle: 'solid',
    borderBlockStartColor: 'var(--color-border)',
  },
  standbyBack: {fontFamily: 'var(--font-family-heading)', fontWeight: 700, fontSize: 64, lineHeight: 1.1, margin: 0},
  standbyNext: {fontFamily: 'var(--font-family-body)', fontSize: 36, lineHeight: 1.35, color: 'var(--color-text-secondary)', margin: 0, maxWidth: '34ch'},

  // Web controls live outside the broadcast picture, so the wall screen never shows them.
  controls: {display: 'flex', justifyContent: 'flex-end', paddingBlockStart: 'var(--spacing-2)'},
  control: {
    appearance: 'none',
    backgroundColor: 'transparent',
    color: 'var(--color-text-primary)',
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: 'var(--color-text-primary)',
    paddingInline: 'var(--spacing-3)',
    paddingBlock: 'var(--spacing-1)',
    fontFamily: 'var(--font-family-body)',
    fontSize: '0.9375rem',
    fontWeight: 600,
    cursor: 'pointer',
    ':focus-visible': {outline: '2px solid var(--focus-outline-color)', outlineOffset: 3},
  },
  // Hidden on the wall; appears when someone reaches for it with a mouse or the keyboard.
  exit: {
    position: 'absolute',
    top: 'var(--spacing-4)',
    right: 'var(--spacing-4)',
    zIndex: 1,
    opacity: {default: 0, ':hover': 1, ':focus-visible': 1},
    backgroundColor: '#FFFFFF',
    color: '#000000',
    borderWidth: 0,
    paddingInline: 'var(--spacing-3)',
    paddingBlock: 'var(--spacing-2)',
    fontFamily: 'var(--font-family-body)',
    fontWeight: 600,
    cursor: 'pointer',
    ':focus-visible': {outline: '2px solid #FFFFFF', outlineOffset: 3},
  },
});

/** A wall clock people check against the bell: it turns over exactly on the minute. */
function useClock(at?: Date) {
  const [now, setNow] = useState(() => at ?? new Date());
  useEffect(() => {
    if (at) {
      setNow(at);
      return;
    }
    let t = 0;
    const tick = () => {
      const d = new Date();
      setNow(d);
      t = window.setTimeout(tick, 60_000 - (d.getSeconds() * 1000 + d.getMilliseconds()) + 20);
    };
    tick();
    return () => window.clearTimeout(t);
  }, [at]);
  return now;
}

function Slide({slide}: {slide: TvSlide}) {
  if (slide.kind === 'film') {
    return (
      <>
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
        <h2 {...stylex.props(styles.slideHead)}>{slide.title}</h2>
        <p {...stylex.props(styles.noticeBody)}>{slide.body}</p>
        <span {...stylex.props(styles.from)}>{slide.from}</span>
      </section>
    );
  }
  return (
    <>
      <h2 {...stylex.props(styles.slideHead)}>{slide.headline}</h2>
      <p {...stylex.props(styles.slideDeck)}>{slide.deck}</p>
      <span {...stylex.props(styles.credit)}>{slide.credit}</span>
    </>
  );
}

function Rail({schedule}: {schedule: ScheduleItem[]}) {
  return (
    <aside {...stylex.props(styles.rail)} aria-label="After-school activities">
      {schedule.length > 0 ? (
        <Schedule caption="After school today" items={schedule} size="tv" />
      ) : (
        <>
          <h2 {...stylex.props(styles.railHead)}>After school today</h2>
          <p {...stylex.props(styles.railEmpty)}>No after-school activities today.</p>
          <p {...stylex.props(styles.railEmptyNote)}>This week’s timetable is on the BIHZ Times website.</p>
        </>
      )}
    </aside>
  );
}

export function TvChannel({
  slides,
  schedule,
  headlines,
  state = {kind: 'programme'},
  hold = 12,
  isFullscreen = false,
  onExit,
  isStill = false,
  at,
  startAt = 0,
}: TvChannelProps) {
  const outer = useRef<HTMLElement | null>(null);
  const [index, setIndex] = useState(startAt);
  const [isPausedByViewer, setPaused] = useState(false);
  const now = useClock(at);
  const isPaused = isStill || isPausedByViewer;

  // Full screen: ask the browser for the real thing, and leave on Esc or the browser's own exit.
  useEffect(() => {
    if (!isFullscreen) return;
    const el = outer.current;
    el?.requestFullscreen?.().catch(() => {});
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onExit?.();
    };
    const onChange = () => {
      if (!document.fullscreenElement) onExit?.();
    };
    window.addEventListener('keydown', onKey);
    document.addEventListener('fullscreenchange', onChange);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('fullscreenchange', onChange);
      if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    };
  }, [isFullscreen, onExit]);

  useEffect(() => {
    if (isPaused || state.kind !== 'programme') return;
    const t = window.setInterval(() => setIndex(i => (i + 1) % slides.length), hold * 1000);
    return () => window.clearInterval(t);
  }, [slides.length, hold, isPaused, state.kind]);

  const time = now.toLocaleTimeString('en-GB', {hour: '2-digit', minute: '2-digit'});
  const date = now.toLocaleDateString('en-US', {weekday: 'long', month: 'long', day: 'numeric'});
  const slide = slides[index % slides.length];
  const clock = (
    <time {...stylex.props(state.kind === 'standby' ? styles.standbyClock : styles.clock)} dateTime={now.toISOString()}>
      {time}
    </time>
  );

  let picture;
  if (state.kind === 'standby') {
    picture = (
      <span {...stylex.props(styles.canvas, styles.canvasStandby)}>
        <span {...stylex.props(styles.standby)}>
          <Logo tone="paper" height={300} alt="BIHZ Times" />
          <span {...stylex.props(styles.standbyText)}>
            {clock}
            <span {...stylex.props(styles.standbyDate)}>{date}</span>
            <span {...stylex.props(styles.standbyRule)} aria-hidden="true" />
            <h2 {...stylex.props(styles.standbyBack)}>BIHZ TV is back at {state.backAt}</h2>
            <p {...stylex.props(styles.standbyNext)}>{state.firstUp}</p>
          </span>
        </span>
      </span>
    );
  } else {
    picture = (
      <span {...stylex.props(styles.canvas)}>
        <header {...stylex.props(styles.top)}>
          <span {...stylex.props(styles.brand)}>
            <Logo tone="paper" height={92} alt="BIHZ Times" />
            <span {...stylex.props(styles.channel)}>BIHZ TV</span>
          </span>
          <span>
            <span {...stylex.props(styles.date)}>{date}</span>
            {clock}
          </span>
        </header>
        {state.kind === 'breaking' ? (
          <section {...stylex.props(styles.breaking)} aria-label={state.title}>
            <h2 {...stylex.props(styles.breakingHead)}>{state.title}</h2>
            <p {...stylex.props(styles.breakingBody)}>{state.body}</p>
            <span {...stylex.props(styles.breakingFoot)}>
              <span {...stylex.props(styles.from)}>{state.from}</span>
              <span {...stylex.props(styles.until)}>Until {state.until}</span>
            </span>
          </section>
        ) : (
          <span {...stylex.props(styles.main)}>
            <article {...stylex.props(styles.stage)}>
              <Slide slide={slide} />
              <span {...stylex.props(styles.pager)} aria-label={`Slide ${(index % slides.length) + 1} of ${slides.length}`}>
                {(index % slides.length) + 1} / {slides.length}
              </span>
            </article>
            <Rail schedule={schedule} />
          </span>
        )}
        <Ticker
          label={state.kind === 'breaking' ? 'Live' : 'BIHZ Times'}
          isLive={state.kind === 'breaking'}
          items={headlines}
          duration={70}
          size="tv"
          isPaused={isPaused}
          hasControl={false}
        />
      </span>
    );
  }

  const hasControl = !isFullscreen && !isStill && state.kind !== 'standby';

  return (
    <>
      <ScreeningRoom>
        <ScaledCanvas
          width={W}
          height={H}
          label="BIHZ TV channel"
          isFullscreen={isFullscreen}
          outerRef={outer}
          overlay={
            isFullscreen ? (
              <button type="button" {...stylex.props(styles.exit)} onClick={() => onExit?.()}>
                Exit full screen
              </button>
            ) : null
          }>
          {picture}
        </ScaledCanvas>
      </ScreeningRoom>
      {hasControl ? (
        <span {...stylex.props(styles.controls)}>
          <button type="button" {...stylex.props(styles.control)} aria-pressed={isPausedByViewer} onClick={() => setPaused(p => !p)}>
            {isPausedByViewer ? 'Play the channel' : 'Pause the channel'}
          </button>
        </span>
      ) : null}
    </>
  );
}
