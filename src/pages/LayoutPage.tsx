import * as stylex from '@stylexjs/stylex';
import {Text} from '@astryxdesign/core/Text';
import {VStack} from '@astryxdesign/core/Stack';
import {Grid} from '@astryxdesign/core/Grid';
import {Table} from '@astryxdesign/core/Table';
import {Divider} from '@astryxdesign/core/Divider';
import {DocPage, DocSection} from '../docs/DocPage';
import {Facts} from '../docs/kit';
import {SprocketRule} from '../brand/SprocketRule';
import {Columns, Column} from '../brand/Columns';

const styles = stylex.create({
  grid12: {
    display: 'grid',
    gridTemplateColumns: 'repeat(12, minmax(0, 1fr))',
    gap: 'var(--spacing-1)',
    height: 200,
  },
  col: {
    backgroundColor: 'var(--color-background-muted)',
    boxShadow: 'inset 0 0 0 1px var(--color-border)',
    display: 'flex',
    alignItems: 'flex-end',
    justifyContent: 'center',
    paddingBlockEnd: 'var(--spacing-2)',
  },
  spanBox: {
    minHeight: 120,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'var(--color-background-muted)',
  },
  bar: {height: 14, backgroundColor: 'var(--color-text-primary)'},
  ruleSample: {display: 'flex', flexDirection: 'column', gap: 'var(--spacing-3)', paddingBlock: 'var(--spacing-3)'},
  heavy: {height: 0, borderBlockStartWidth: '3px', borderBlockStartStyle: 'solid', borderBlockStartColor: 'var(--color-text-primary)'},
  double: {height: 0, borderBlockStartWidth: '5px', borderBlockStartStyle: 'double', borderBlockStartColor: 'var(--color-text-primary)'},
});

const SPACING = [1, 2, 3, 4, 5, 6, 8, 10].map(n => ({token: `--spacing-${n}`, px: n * 4}));

const BREAKPOINTS = [
  {name: 'Phone', range: '≤ 760 px', cols: '1 column, 16 px margin'},
  {name: 'Tablet', range: '761–900 px', cols: '1 column, 32 px margin'},
  {name: 'Laptop', range: '901–1099 px', cols: '12 columns'},
  {name: 'Desktop', range: '≥ 1100 px', cols: '12 columns, max 1440 px'},
  {name: 'TV', range: '1920 × 1080', cols: 'Fixed, 5% safe area'},
];

const RULES = [
  {name: 'Hairline', note: 'Between stories', sample: <Divider />},
  {name: 'Strong', note: 'Between bands', sample: <Divider variant="strong" />},
  {name: 'Double', note: 'Under the nameplate', sample: <span {...stylex.props(styles.double)} />},
  {
    name: 'Sprocket',
    note: 'Once, under the masthead',
    sample: (
      <>
        <SprocketRule variant="strip" />
        <SprocketRule variant="perforation" />
      </>
    ),
  },
];

export function LayoutPage(_: {onNavigate: (id: string) => void}) {
  return (
    <DocPage title="Layout" deck="Twelve columns. Hairlines between stories, never boxes.">
      <span {...stylex.props(styles.grid12)} aria-hidden="true">
        {Array.from({length: 12}, (_, i) => (
          <span key={i} {...stylex.props(styles.col)}>
            <Text type="timecode" color="secondary">
              {i + 1}
            </Text>
          </span>
        ))}
      </span>

      <DocSection id="spans" title="Spans">
        <VStack gap={6}>
          {[
            {label: 'Lead and rail', spans: [8, 4]},
            {label: 'Three stories', spans: [4, 4, 4]},
            {label: 'Notice and screen', spans: [5, 7]},
            {label: 'Half and half', spans: [6, 6]},
          ].map(row => (
            <Columns key={row.label} label={row.label}>
              {row.spans.map((n, i) => (
                <Column key={i} span={n} isFirst={i === 0} isLast={i === row.spans.length - 1}>
                  <span {...stylex.props(styles.spanBox)}>
                    <Text type="timecode">{n}</Text>
                  </span>
                </Column>
              ))}
            </Columns>
          ))}
        </VStack>
      </DocSection>

      <DocSection id="rules" title="Rules">
        <Grid columns={{minWidth: 240, max: 2}} gap={8}>
          {RULES.map(r => (
            <VStack key={r.name} gap={2}>
              <span {...stylex.props(styles.ruleSample)}>{r.sample}</span>
              <Text type="headline-sm">{r.name}</Text>
              <Text type="body" color="secondary">
                {r.note}
              </Text>
            </VStack>
          ))}
        </Grid>
      </DocSection>

      <DocSection id="spacing" title="Spacing">
        <Table
          data={SPACING}
          density="compact"
          columns={[
            {key: 'token', header: 'Token', renderCell: r => <Text type="code" size="sm">{r.token}</Text>},
            {key: 'px', header: 'Size', renderCell: r => <Text type="body" hasTabularNumbers>{`${r.px} px`}</Text>},
            {
              key: 'bar',
              header: '',
              renderCell: r => <span {...stylex.props(styles.bar)} style={{display: 'block', width: r.px * 4}} />,
            },
          ]}
        />
      </DocSection>

      <DocSection id="breakpoints" title="Breakpoints">
        <Table
          data={BREAKPOINTS}
          columns={[
            {key: 'name', header: 'Screen'},
            {key: 'range', header: 'Width', renderCell: r => <Text type="body" hasTabularNumbers>{r.range}</Text>},
            {key: 'cols', header: 'Grid'},
          ]}
        />
      </DocSection>

      <DocSection id="shape" title="Corners and depth">
        <Facts
          rows={[
            ['Corners', 'Square'],
            ['Shadows', 'Only on popovers and dialogs'],
            ['Circles', 'Live dot and avatars only'],
          ]}
        />
      </DocSection>
    </DocPage>
  );
}
