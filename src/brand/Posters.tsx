import {Fragment} from 'react';
import * as stylex from '@stylexjs/stylex';
import {ScaledCanvas} from './ScaledCanvas';
import {Newsprint, ScreeningRoom} from './ScreeningRoom';
import {SprocketRule} from './SprocketRule';
import {FilmFrame} from './FilmFrame';
import {Logo} from './Logo';

/**
 * Posters and social: the paper, off the screen.
 *
 * Each piece is drawn at its real size and scaled to fit the page. Print sizes are in CSS
 * pixels at 96 per inch, so A3 is 1123 × 1587 and A4 is 794 × 1123; type set at 24 px on the
 * canvas prints at 18 pt. Social sizes are the platform's own: 1080 × 1350 for a post and
 * 1080 × 1920 for a story.
 *
 * The rules are the site's: Times pieces are black and white, school pieces are BIHZ blue
 * with white type, and films sit in the Screening Room.
 */

const serif = 'var(--font-family-heading)';
const body = 'var(--font-family-body)';
const typewriter = 'var(--font-family-code)';

const s = stylex.create({
  sheet: {
    width: '100%',
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: 'var(--color-background-body)',
    color: 'var(--color-text-primary)',
  },
  pad: {display: 'flex', flexDirection: 'column', flexGrow: 1, minHeight: 0},
  credit: {fontFamily: body, fontWeight: 600, fontVariantCaps: 'all-small-caps', letterSpacing: '0.04em'},
  secondary: {color: 'var(--color-text-secondary)'},
  foot: {display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 48, marginBlockStart: 'auto'},
  rule: {
    height: 0,
    borderBlockStartWidth: '2px',
    borderBlockStartStyle: 'solid',
    borderBlockStartColor: 'currentColor',
  },
  double: {
    height: 0,
    borderBlockStartWidth: '7px',
    borderBlockStartStyle: 'double',
    borderBlockStartColor: 'currentColor',
  },
  m0: {margin: 0},

  // Screening poster, A3
  a3Pad: {paddingInline: 80, paddingBlock: 72, gap: 40},
  a3When: {fontFamily: serif, fontWeight: 700, fontSize: 96, lineHeight: 1.02, letterSpacing: '-0.02em', textWrap: 'balance'},
  a3Where: {fontFamily: serif, fontSize: 52, lineHeight: 1.1},
  a3Line: {color: 'inherit', fontFamily: body, fontSize: 32, lineHeight: 1.4, maxWidth: '34ch'},
  a3Small: {fontFamily: body, fontSize: 26, lineHeight: 1.4},
  a3Credit: {fontSize: 28},

  // Notice poster, A4
  blue: {backgroundColor: 'var(--bihz-blue-solid)', color: 'var(--bihz-on-blue)'},
  a4Pad: {paddingInline: 64, paddingBlock: 64, gap: 32},
  a4Head: {fontFamily: serif, fontWeight: 700, fontSize: 88, lineHeight: 1.04, letterSpacing: '-0.02em', textWrap: 'balance'},
  a4Body: {color: 'inherit', fontFamily: body, fontSize: 34, lineHeight: 1.4, maxWidth: '32ch'},
  a4Facts: {display: 'grid', gridTemplateColumns: 'auto 1fr', columnGap: 32, rowGap: 14, margin: 0},
  a4Term: {fontFamily: body, fontWeight: 600, fontSize: 30},
  a4Value: {fontFamily: typewriter, fontWeight: 700, fontSize: 36, margin: 0, fontVariantNumeric: 'tabular-nums'},
  a4Credit: {fontSize: 26},

  // Social post, 1080 × 1350
  postPad: {paddingInline: 88, paddingBlock: 80, gap: 36},
  postHead: {fontFamily: serif, fontWeight: 700, fontSize: 92, lineHeight: 1.04, letterSpacing: '-0.02em', textWrap: 'balance'},
  postDeck: {fontFamily: body, fontSize: 40, lineHeight: 1.4, maxWidth: '30ch'},
  postCredit: {fontSize: 32},
  postSmall: {fontFamily: body, fontSize: 30},
  spacer: {flexGrow: 1},

  // Social story, 1080 × 1920
  storyPad: {paddingInline: 80, paddingBlock: 96, gap: 44},
  storyHead: {fontFamily: serif, fontWeight: 700, fontSize: 104, lineHeight: 1.02, letterSpacing: '-0.02em'},
  storyWhere: {fontFamily: body, fontSize: 48, lineHeight: 1.25},
  storyLine: {fontFamily: body, fontSize: 38, lineHeight: 1.35, maxWidth: '28ch'},
  sticker: {
    alignSelf: 'center',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: 560,
    height: 128,
    boxShadow: 'inset 0 0 0 2px var(--color-border-emphasized)',
    fontFamily: body,
    fontSize: 28,
    color: 'var(--color-text-secondary)',
  },
});

export type ScreeningPosterProps = {
  title: string;
  runtime: string;
  reel?: string;
  /** Day and time in words, e.g. "Friday, Dec. 18, 3:30 p.m." */
  when: string;
  where: string;
  line: string;
  /** e.g. "Free. Forty seats, first come." */
  entry: string;
};

/** A3 portrait, black and white: the film is the club's work. */
export function ScreeningPoster({title, runtime, reel, when, where, line, entry}: ScreeningPosterProps) {
  return (
    <Newsprint>
      <ScaledCanvas width={1123} height={1587} label={`Screening poster, A3: ${title}`} hasEdge>
        <span {...stylex.props(s.sheet)}>
          <SprocketRule variant="strip" />
          <span {...stylex.props(s.pad, s.a3Pad)}>
            <FilmFrame title={title} runtime={runtime} reel={reel} size="tv" />
            <span {...stylex.props(s.credit, s.a3Credit)}>A BIHZ Times film</span>
            <span {...stylex.props(s.a3When)}>{when}</span>
            <span {...stylex.props(s.a3Where)}>{where}</span>
            <span {...stylex.props(s.rule)} aria-hidden="true" />
            <p {...stylex.props(s.a3Line, s.m0)}>{line}</p>
            <span {...stylex.props(s.foot)}>
              <span {...stylex.props(s.a3Small)}>{entry}</span>
              <Logo tone="ink" height={260} alt="BIHZ Times" />
            </span>
          </span>
          <SprocketRule variant="strip" />
        </span>
      </ScaledCanvas>
    </Newsprint>
  );
}

export type NoticePosterProps = {
  title: string;
  body: string;
  facts: [string, string][];
  from: string;
  posted: string;
};

/** A4 portrait, solid BIHZ blue with white type: the school speaking. No club logo. */
export function NoticePoster({title, body: text, facts, from, posted}: NoticePosterProps) {
  return (
    <Newsprint>
      <ScaledCanvas width={794} height={1123} label={`Notice poster, A4: ${title}`}>
        <span {...stylex.props(s.sheet, s.blue)}>
          <span {...stylex.props(s.pad, s.a4Pad)}>
            <span {...stylex.props(s.a4Head)}>{title}</span>
            <p {...stylex.props(s.a4Body, s.m0)}>{text}</p>
            <span {...stylex.props(s.rule)} aria-hidden="true" />
            <dl {...stylex.props(s.a4Facts)}>
              {facts.map(([term, value]) => (
                <Fragment key={term}>
                  <dt {...stylex.props(s.a4Term)}>{term}</dt>
                  <dd {...stylex.props(s.a4Value)}>{value}</dd>
                </Fragment>
              ))}
            </dl>
            <span {...stylex.props(s.foot)}>
              <span {...stylex.props(s.credit, s.a4Credit)}>{from}</span>
              <span {...stylex.props(s.a4Body)}>{posted}</span>
            </span>
          </span>
        </span>
      </ScaledCanvas>
    </Newsprint>
  );
}

export type SocialPostProps = {headline: string; deck: string; credit: string};

/** 1080 × 1350, black and white: the nameplate, then one story. */
export function SocialPost({headline, deck, credit}: SocialPostProps) {
  return (
    <Newsprint>
      <ScaledCanvas width={1080} height={1350} label={`Social post: ${headline}`} hasEdge>
        <span {...stylex.props(s.sheet)}>
          <span {...stylex.props(s.pad, s.postPad)}>
            <Logo tone="ink" height={220} alt="BIHZ Times" />
            <span {...stylex.props(s.double)} aria-hidden="true" />
            <span {...stylex.props(s.spacer)} />
            <span {...stylex.props(s.postHead)}>{headline}</span>
            <p {...stylex.props(s.postDeck, s.secondary, s.m0)}>{deck}</p>
            <span {...stylex.props(s.credit, s.postCredit)}>{credit}</span>
            <span {...stylex.props(s.spacer)} />
            <span {...stylex.props(s.rule)} aria-hidden="true" />
            <span {...stylex.props(s.postSmall)}>Full story: link in our bio.</span>
          </span>
        </span>
      </ScaledCanvas>
    </Newsprint>
  );
}

export type SocialStoryProps = {title: string; runtime: string; reel?: string; when: string; where: string; line: string};

/** 1080 × 1920, the Screening Room: a film premiere. The link sticker sits in the marked space. */
export function SocialStory({title, runtime, reel, when, where, line}: SocialStoryProps) {
  return (
    <ScreeningRoom>
      <ScaledCanvas width={1080} height={1920} label={`Social story: ${title}`}>
        <span {...stylex.props(s.sheet)}>
          <SprocketRule variant="strip" />
          <span {...stylex.props(s.pad, s.storyPad)}>
            <Logo tone="paper" height={280} alt="BIHZ Times" />
            <span {...stylex.props(s.spacer)} />
            <FilmFrame title={title} runtime={runtime} reel={reel} size="tv" />
            <span {...stylex.props(s.storyHead)}>{when}</span>
            <span {...stylex.props(s.storyWhere)}>{where}</span>
            <p {...stylex.props(s.storyLine, s.secondary, s.m0)}>{line}</p>
            <span {...stylex.props(s.spacer)} />
            <span {...stylex.props(s.sticker)}>Link sticker goes here</span>
          </span>
          <SprocketRule variant="strip" />
        </span>
      </ScaledCanvas>
    </ScreeningRoom>
  );
}
