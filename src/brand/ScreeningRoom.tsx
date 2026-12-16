import type {ReactNode} from 'react';
import {Theme} from '@astryxdesign/core/theme';
import {themes} from '../astryx-themes';

/**
 * ScreeningRoom: renders its children in the dark mode of the BIHZ theme,
 * whatever mode the page is in. Film frames, the TV channel and video players
 * always sit in the Screening Room.
 */
export function ScreeningRoom({children}: {children: ReactNode}) {
  return (
    <Theme theme={themes.bihz} mode="dark">
      {children}
    </Theme>
  );
}

/**
 * Newsprint: renders its children in the light mode of the BIHZ theme, whatever mode
 * the page is in. Posters and printed pieces always sit on paper.
 */
export function Newsprint({children}: {children: ReactNode}) {
  return (
    <Theme theme={themes.bihz} mode="light">
      {children}
    </Theme>
  );
}
