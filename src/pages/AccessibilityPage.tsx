import * as stylex from '@stylexjs/stylex';
import {Text} from '@astryxdesign/core/Text';
import {Table} from '@astryxdesign/core/Table';
import {Badge} from '@astryxdesign/core/Badge';
import {DocPage, DocSection} from '../docs/DocPage';
import {ink} from '../themes/bihz/bihzTheme';
import {grade, ratio} from '../docs/contrast';

const st = stylex.create({
  sample: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: 72,
    height: 48,
    fontFamily: 'var(--font-family-heading)',
    fontWeight: 700,
    fontSize: '1.5rem',
    boxShadow: 'inset 0 0 0 1px var(--color-border)',
  },
});

const pairs: [string, string, string, string][] = [
  ['Body on paper', ink.black, ink.paper, 'Paper'],
  ['Secondary on paper', ink.graphite, ink.paper, 'Paper'],
  ['Blue type on paper', ink.bihzBlue, ink.paper, 'Paper'],
  ['White on BIHZ blue', ink.paper, ink.bihzBlue, 'Paper and Screen'],
  ['Safelight on paper', ink.safelight, ink.paper, 'Paper'],
  ['White on safelight', ink.paper, ink.safelight, 'Paper and Screen'],
  ['Control edge on paper', '#757575', ink.paper, 'Paper'],
  ['Body on screen', ink.projector, ink.screen, 'Screen'],
  ['Secondary on screen', ink.silver, ink.screen, 'Screen'],
  ['Error text on screen', ink.safelightType, ink.screen, 'Screen'],
];

export function AccessibilityPage(_: {onNavigate: (id: string) => void}) {
  return (
    <DocPage title="Accessibility" deck="WCAG 2.2 AA. On a phone, with a screen reader, with motion off, from across a corridor.">
      <DocSection id="a-contrast" title="Contrast">
        <Table
          density="compact"
          data={pairs.map(([pair, fg, bg]) => ({pair, fg, bg}))}
          columns={[
            {
              key: 'sample',
              header: 'Sample',
              renderCell: r => (
                <span {...stylex.props(st.sample)} style={{color: r.fg, background: r.bg}} aria-hidden="true">
                  Aa
                </span>
              ),
            },
            {key: 'pair', header: 'Pair'},
            {key: 'ratio', header: 'Ratio', renderCell: r => <Text type="body" hasTabularNumbers>{ratio(r.fg, r.bg)}</Text>},
            {
              key: 'grade',
              header: 'Grade',
              renderCell: r => {
                const g = grade(r.fg, r.bg);
                return <Badge label={g} variant={g === 'Fail' ? 'live' : 'neutral'} />;
              },
            },
          ]}
        />
      </DocSection>

      <DocSection id="a-checklist" title="Before you publish">
        <Table
          density="compact"
          data={[
            {check: 'Alt text on every image'},
            {check: 'Subtitles on every film'},
            {check: 'One h1, headings in order'},
            {check: 'Links say where they go'},
            {check: 'Works by keyboard, focus visible'},
            {check: 'Nothing by colour alone'},
            {check: 'Reads at 200% zoom and 320 px'},
            {check: 'Checked in Paper and Screen'},
            {check: 'Ticker stops under reduced motion'},
          ]}
          columns={[{key: 'check', header: 'Check'}]}
        />
      </DocSection>
    </DocPage>
  );
}
