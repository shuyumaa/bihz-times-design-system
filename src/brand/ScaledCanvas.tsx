import {useLayoutEffect, useRef, useState, type ReactNode, type Ref} from 'react';
import * as stylex from '@stylexjs/stylex';

/**
 * ScaledCanvas: draws a fixed-size design (a wall screen, a poster, a social post) at its
 * real pixel size, then scales it to fit the space it is given.
 *
 * Inside the canvas, sizes are the real ones: 28 px on a 1080p screen means 28 px on that
 * screen, wherever the preview is shown. Use it for anything that leaves the website.
 */
export type ScaledCanvasProps = {
  /** The design's real width in px. */
  width: number;
  /** The design's real height in px. */
  height: number;
  /** Names the design for screen readers, e.g. "Screening poster, A3". */
  label: string;
  children: ReactNode;
  /** Fill the window instead of keeping the design's aspect ratio. */
  isFullscreen?: boolean;
  /** Passed to the outer element, e.g. for requestFullscreen. */
  outerRef?: Ref<HTMLElement>;
  /** Extra content laid over the canvas at screen size, such as an exit button. */
  overlay?: ReactNode;
  /** Draw a hairline round the preview, for paper pieces shown on a paper page. */
  hasEdge?: boolean;
};

const styles = stylex.create({
  outer: {
    width: '100%',
    position: 'relative',
    overflow: 'hidden',
    backgroundColor: 'var(--color-background-body)',
  },
  full: {position: 'fixed', inset: 0, zIndex: 10, aspectRatio: 'auto', backgroundColor: '#000000'},
  canvas: {position: 'absolute', top: 0, left: 0, transformOrigin: '0 0'},
  edge: {
    position: 'absolute',
    inset: 0,
    pointerEvents: 'none',
    boxShadow: 'inset 0 0 0 1px var(--color-border-emphasized)',
  },
});

export function ScaledCanvas({width, height, label, children, isFullscreen = false, outerRef, overlay, hasEdge = false}: ScaledCanvasProps) {
  const own = useRef<HTMLElement | null>(null);
  const [fit, setFit] = useState({scale: 0.25, left: 0, top: 0});

  useLayoutEffect(() => {
    const el = own.current;
    if (!el) return;
    const measure = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      const scale = Math.min(w / width, h / height);
      setFit({scale, left: (w - width * scale) / 2, top: (h - height * scale) / 2});
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [width, height, isFullscreen]);

  const setRef = (el: HTMLElement | null) => {
    own.current = el;
    if (typeof outerRef === 'function') outerRef(el);
    else if (outerRef) (outerRef as {current: HTMLElement | null}).current = el;
  };

  return (
    <section
      ref={setRef}
      {...stylex.props(styles.outer, isFullscreen && styles.full)}
      style={isFullscreen ? undefined : {aspectRatio: `${width} / ${height}`}}
      aria-label={label}>
      <span
        {...stylex.props(styles.canvas)}
        style={{width, height, transform: `translate(${fit.left}px, ${fit.top}px) scale(${fit.scale})`}}>
        {children}
      </span>
      {hasEdge ? <span {...stylex.props(styles.edge)} aria-hidden="true" /> : null}
      {overlay}
    </section>
  );
}
