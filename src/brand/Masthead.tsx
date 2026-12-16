import * as stylex from '@stylexjs/stylex';
import {Text} from '@astryxdesign/core/Text';
import {VStack} from '@astryxdesign/core/Stack';
import {SegmentedControl, SegmentedControlItem} from '@astryxdesign/core/SegmentedControl';
import {Logo} from './Logo';
import {SprocketRule} from './SprocketRule';

/**
 * Masthead: the top of every BIHZ Times page: ears, nameplate, folio line, section bar.
 *
 * The nameplate is the logo file, never re-typeset. The folio line carries the date,
 * the edition and the volume, the three things a reader of a paper expects to find there.
 */
export type Section = {id: string; label: string};

export type MastheadProps = {
  mode: 'light' | 'dark';
  onModeChange: (mode: 'light' | 'dark') => void;
  sections: Section[];
  current: string;
  onNavigate: (id: string) => void;
  edition: string;
  volume: string;
  motto: string;
};

const MQ_NARROW = '@media (max-width: 760px)';

const styles = stylex.create({
  root: {
    display: 'flex',
    flexDirection: 'column',
    paddingInline: {default: 'var(--spacing-8)', [MQ_NARROW]: 'var(--spacing-4)'},
    paddingBlockStart: 'var(--spacing-5)',
    maxWidth: 1440,
    marginInline: 'auto',
    width: '100%',
  },
  plate: {
    display: 'grid',
    gridTemplateColumns: {default: '1fr auto 1fr', [MQ_NARROW]: '1fr'},
    alignItems: 'center',
    gap: 'var(--spacing-6)',
    paddingBlockEnd: 'var(--spacing-4)',
  },
  ear: {
    display: {default: 'flex', [MQ_NARROW]: 'none'},
    flexDirection: 'column',
    gap: 'var(--spacing-1)',
    maxWidth: '22ch',
    paddingBlock: 'var(--spacing-2)',
    paddingInline: 'var(--spacing-3)',
    boxShadow: 'inset 0 0 0 1px var(--color-border)',
  },
  earEnd: {justifySelf: 'end', alignItems: 'flex-end', textAlign: 'end', visibility: {default: null, '@media print': 'hidden'}},
  nameplate: {justifySelf: 'center'},
  modeNarrow: {display: {default: 'none', [MQ_NARROW]: 'flex', '@media print': 'none'}, justifyContent: 'center'},
  folio: {
    display: 'grid',
    gridTemplateColumns: {default: '1fr auto 1fr', [MQ_NARROW]: '1fr'},
    alignItems: 'baseline',
    gap: 'var(--spacing-3)',
    borderBlockStartWidth: '5px',
    borderBlockStartStyle: 'double',
    borderBlockStartColor: 'var(--color-text-primary)',
    borderBlockEndWidth: '1px',
    borderBlockEndStyle: 'solid',
    borderBlockEndColor: 'var(--color-text-primary)',
    paddingBlock: 'var(--spacing-2)',
    textAlign: {default: 'start', [MQ_NARROW]: 'center'},
  },
  folioCenter: {textAlign: 'center', display: {default: 'block', [MQ_NARROW]: 'none'}},
  folioEnd: {textAlign: {default: 'end', [MQ_NARROW]: 'center'}, display: {default: 'block', [MQ_NARROW]: 'none'}},
  nav: {
    display: {default: null, '@media print': 'none'},
    overflowX: 'auto',
    scrollbarWidth: 'none',
    borderBlockEndWidth: '1px',
    borderBlockEndStyle: 'solid',
    borderBlockEndColor: 'var(--color-border)',
  },
  list: {
    display: 'flex',
    // On phones the bar wraps into rows so every section stays in sight; nothing hides off-screen.
    flexWrap: {default: 'nowrap', [MQ_NARROW]: 'wrap'},
    justifyContent: 'center',
    gap: {default: 'var(--spacing-1)', [MQ_NARROW]: '0'},
    margin: 0,
    padding: 0,
    listStyle: 'none',
    width: {default: 'max-content', [MQ_NARROW]: '100%'},
    minWidth: '100%',
  },
  link: {
    display: 'block',
    paddingInline: {default: 'var(--spacing-3)', [MQ_NARROW]: 'var(--spacing-2)'},
    paddingBlock: {default: 'var(--spacing-3)', [MQ_NARROW]: 'var(--spacing-2)'},
    color: 'var(--color-text-primary)',
    fontFamily: 'var(--font-family-heading)',
    fontSize: '0.9375rem',
    fontWeight: 600,
    textDecoration: 'none',
    whiteSpace: 'nowrap',
    borderBlockEndWidth: '3px',
    borderBlockEndStyle: 'solid',
    borderBlockEndColor: 'transparent',
    ':hover': {borderBlockEndColor: 'var(--color-border-emphasized)'},
    ':focus-visible': {outline: '2px solid var(--focus-outline-color)', outlineOffset: -2},
  },
  linkCurrent: {
    borderBlockEndColor: 'var(--color-text-primary)',
    ':hover': {borderBlockEndColor: 'var(--color-text-primary)'},
  },
});

export function Masthead({mode, onModeChange, sections, current, onNavigate, edition, volume, motto}: MastheadProps) {
  const today = new Date();
  const date = today.toLocaleDateString('en-US', {weekday: 'long', month: 'long', day: 'numeric', year: 'numeric'});
  const modeControl = (
    <SegmentedControl
      label="Paper"
      size="sm"
      value={mode}
      onChange={v => onModeChange(v as 'light' | 'dark')}>
      <SegmentedControlItem value="light" label="Paper" />
      <SegmentedControlItem value="dark" label="Screen" />
    </SegmentedControl>
  );
  return (
    <header {...stylex.props(styles.root)}>
      <VStack xstyle={styles.plate}>
        <VStack xstyle={styles.ear}>
          <Text type="caption">{motto}</Text>
        </VStack>
        <a
          {...stylex.props(styles.nameplate)}
          href="#/front"
          onClick={e => {
            e.preventDefault();
            onNavigate('front');
          }}>
          <Logo tone={mode === 'dark' ? 'paper' : 'ink'} height={164} alt="BIHZ Times, front page" />
        </a>
        <VStack xstyle={[styles.ear, styles.earEnd]}>
          <Text type="dateline">Read on paper or screen</Text>
          {modeControl}
        </VStack>
        <VStack xstyle={styles.modeNarrow}>{modeControl}</VStack>
      </VStack>
      <p {...stylex.props(styles.folio)}>
        <Text type="dateline">
          <time dateTime={today.toISOString().slice(0, 10)}>{date}</time>
        </Text>
        <span {...stylex.props(styles.folioCenter)}>
          <Text type="dateline">{edition}</Text>
        </span>
        <span {...stylex.props(styles.folioEnd)}>
          <Text type="dateline">{volume}</Text>
        </span>
      </p>
      <nav {...stylex.props(styles.nav)} aria-label="Sections">
        <ul {...stylex.props(styles.list)}>
          {sections.map(s => (
            <li key={s.id}>
              <a
                {...stylex.props(styles.link, current === s.id && styles.linkCurrent)}
                href={`#/${s.id}`}
                aria-current={current === s.id ? 'page' : undefined}
                onClick={e => {
                  e.preventDefault();
                  onNavigate(s.id);
                }}>
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <SprocketRule variant="perforation" />
    </header>
  );
}
