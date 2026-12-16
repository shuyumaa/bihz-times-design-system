import * as stylex from '@stylexjs/stylex';
import {Text} from '@astryxdesign/core/Text';
import {VStack} from '@astryxdesign/core/Stack';
import {Grid} from '@astryxdesign/core/Grid';
import {Table} from '@astryxdesign/core/Table';
import {Divider} from '@astryxdesign/core/Divider';
import {CodeBlock} from '@astryxdesign/core/CodeBlock';
import {DocPage, DocSection} from '../docs/DocPage';
import {Facts} from '../docs/kit';
import {SprocketRule} from '../brand/SprocketRule';
import {Columns, Column} from '../brand/Columns';

const styles = stylex.create({
  grid12: {
    display: 'grid',
    gridTemplateColumns: 'repeat(12, minmax(0, 1fr))',
    gap: 'var(--spacing-1)',
    height: 120,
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
    minHeight: 72,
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

const SPACING = [
  {token: '--spacing-1', px: 4, use: 'Between a label and its value'},
  {token: '--spacing-2', px: 8, use: 'Headline to deck in briefs'},
  {token: '--spacing-3', px: 12, use: 'Headline to deck in stories'},
  {token: '--spacing-4', px: 16, use: 'Paragraphs; mobile page margin'},
  {token: '--spacing-5', px: 20, use: 'Column gutter on each side of a rule'},
  {token: '--spacing-6', px: 24, use: 'Between stories in one column'},
  {token: '--spacing-8', px: 32, use: 'Desktop page margin; between page bands'},
  {token: '--spacing-10', px: 40, use: 'Between sections of a long page'},
];

const BREAKPOINTS = [
  {name: 'Phone', range: 'up to 760 px', layout: 'One column. 16 px margins. Ears hide; the paper toggle moves under the nameplate.'},
  {name: 'Tablet', range: '761–900 px', layout: 'One column with 32 px margins.'},
  {name: 'Laptop', range: '901–1099 px', layout: 'The 12-column grid with column rules. Outline rail hidden.'},
  {name: 'Desktop', range: '1100 px and up', layout: 'Full broadsheet; the outline rail shows on doc pages. Content stops at 1440 px.'},
  {name: 'TV', range: '1920 × 1080', layout: 'Fixed channel layout with 5% safe margins. See BIHZ TV.'},
];

export function LayoutPage(_: {onNavigate: (id: string) => void}) {
  return (
    <DocPage
      title="Layout"
      deck="A broadsheet grid of twelve columns, divided by hairline rules instead of boxes. Space groups related things; rules separate stories."
      outline={[
        {id: 'grid', label: 'The broadsheet grid', level: 2},
        {id: 'spans', label: 'Common spans', level: 2},
        {id: 'breakpoints', label: 'Breakpoints', level: 2},
        {id: 'spacing', label: 'Spacing', level: 2},
        {id: 'rules', label: 'Rules', level: 2},
        {id: 'shape', label: 'Corners and depth', level: 2},
      ]}>
      <DocSection
        id="grid"
        title="The broadsheet grid"
        intro="Twelve equal columns inside a 1440 px page, with 32 px margins on desktop and 16 px on phones. Stories take whole columns; a hairline rule sits between neighbors.">
        <span {...stylex.props(styles.grid12)} aria-hidden="true">
          {Array.from({length: 12}, (_, i) => (
            <span key={i} {...stylex.props(styles.col)}>
              <Text type="timecode" color="secondary">
                {i + 1}
              </Text>
            </span>
          ))}
        </span>
      </DocSection>

      <DocSection id="spans" title="Common spans" intro="Pick from these four. Each one appears on the front page of this guide.">
        <VStack gap={6}>
          {[
            {label: 'Lead and rail', spans: [8, 4]},
            {label: 'Three stories', spans: [4, 4, 4]},
            {label: 'Notice and screen', spans: [5, 7]},
            {label: 'Half and half', spans: [6, 6]},
          ].map(row => (
            <VStack key={row.label} gap={2}>
              <Text type="headline-sm">{row.label}</Text>
              <Columns label={row.label}>
                {row.spans.map((n, i) => (
                  <Column key={i} span={n} isFirst={i === 0} isLast={i === row.spans.length - 1}>
                    <span {...stylex.props(styles.spanBox)}>
                      <Text type="timecode">{n} of 12</Text>
                    </span>
                  </Column>
                ))}
              </Columns>
            </VStack>
          ))}
        </VStack>
        <CodeBlock
          width="100%"
          language="tsx"
          code={`<Columns label="Lead">
  <Column span={8} isFirst><Story variant="lead" … /></Column>
  <Column span={4} isLast><Story variant="brief" … /></Column>
</Columns>`}
        />
      </DocSection>

      <DocSection id="breakpoints" title="Breakpoints">
        <Table
          data={BREAKPOINTS}
          columns={[
            {key: 'name', header: 'Width'},
            {key: 'range', header: 'Range', renderCell: r => <Text type="body" hasTabularNumbers>{r.range}</Text>},
            {key: 'layout', header: 'What happens'},
          ]}
        />
      </DocSection>

      <DocSection
        id="spacing"
        title="Spacing"
        intro="The Astryx 4 px scale. Tight inside a story, generous between stories, widest between bands of the page. More space sits above a heading than below it.">
        <Table
          data={SPACING}
          density="compact"
          columns={[
            {key: 'token', header: 'Token', renderCell: r => <Text type="code" size="sm">{r.token}</Text>},
            {key: 'px', header: 'Size', renderCell: r => <Text type="body" hasTabularNumbers>{`${r.px} px`}</Text>},
            {
              key: 'bar',
              header: 'Scale',
              renderCell: r => <span {...stylex.props(styles.bar)} style={{display: 'block', width: r.px * 3}} />,
            },
            {key: 'use', header: 'Typical use'},
          ]}
        />
      </DocSection>

      <DocSection id="rules" title="Rules" intro="Four rules, from quietest to loudest. Each has one job.">
        <Grid columns={{minWidth: 240, max: 2}} gap={8}>
          <VStack gap={2}>
            <span {...stylex.props(styles.ruleSample)}>
              <Divider />
            </span>
            <Text type="headline-sm">Hairline</Text>
            <Text type="body" color="secondary">Between stories and list rows; column rules. Astryx Divider.</Text>
          </VStack>
          <VStack gap={2}>
            <span {...stylex.props(styles.ruleSample)}>
              <Divider variant="strong" />
            </span>
            <Text type="headline-sm">Strong</Text>
            <Text type="body" color="secondary">Between bands of a page. Divider variant strong.</Text>
          </VStack>
          <VStack gap={2}>
            <span {...stylex.props(styles.ruleSample)}>
              <span {...stylex.props(styles.double)} />
            </span>
            <Text type="headline-sm">Double</Text>
            <Text type="body" color="secondary">Only under the nameplate, as in a printed masthead.</Text>
          </VStack>
          <VStack gap={2}>
            <span {...stylex.props(styles.ruleSample)}>
              <SprocketRule variant="strip" />
              <SprocketRule variant="perforation" />
            </span>
            <Text type="headline-sm">Sprocket</Text>
            <Text type="body" color="secondary">
              Taken from the film strip in the logo. As a divider, once per page, under the masthead. Film frames carry
              their own perforations.
            </Text>
          </VStack>
        </Grid>
      </DocSection>

      <DocSection id="shape" title="Corners and depth">
        <Facts
          rows={[
            ['Corners', 'Square, everywhere. The radius scale is set to zero in the theme.'],
            ['Shadows', 'None on the page. Popovers, menus and dialogs float with the low shadow so they read as above.'],
            ['Boxes', 'A story is not a card. Use Card only for a separate, movable item such as one film in a list.'],
            ['Exception', 'Circles only for the live dot and person avatars.'],
          ]}
        />
      </DocSection>
    </DocPage>
  );
}
