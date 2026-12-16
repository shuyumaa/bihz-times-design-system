import {Text} from '@astryxdesign/core/Text';
import {Grid} from '@astryxdesign/core/Grid';
import {Table} from '@astryxdesign/core/Table';
import {DocPage, DocSection} from '../docs/DocPage';
import {Swatch} from '../docs/kit';
import {ratio, grade} from '../docs/contrast';
import {ink} from '../themes/bihz/bihzTheme';

const PAIRS: {fg: string; bg: string; name: string}[] = [
  {fg: ink.black, bg: ink.paper, name: 'Ink on paper'},
  {fg: ink.graphite, bg: ink.paper, name: 'Graphite on paper'},
  {fg: ink.bihzBlue, bg: ink.paper, name: 'Blue on paper'},
  {fg: ink.paper, bg: ink.bihzBlue, name: 'White on blue'},
  {fg: ink.paper, bg: ink.safelight, name: 'White on safelight'},
  {fg: ink.silver, bg: ink.screen, name: 'Silver on black'},
  {fg: ink.safelightType, bg: ink.screen, name: 'Error red on black'},
];

export function ColorPage(_: {onNavigate: (id: string) => void}) {
  return (
    <DocPage title="Color" deck="Black and white for the club. Blue for the school. Red for live and errors.">
      <Grid columns={{minWidth: 240, max: 4}} gap={4}>
        <Swatch size="lg" name="Ink" value={ink.black} on={ink.paper} />
        <Swatch size="lg" name="Paper" value={ink.paper} on={ink.black} />
        <Swatch size="lg" name="BIHZ blue" value={ink.bihzBlue} on={ink.paper} />
        <Swatch size="lg" name="Safelight" value={ink.safelight} on={ink.paper} />
      </Grid>

      <DocSection id="greys" title="Greys">
        <Grid columns={{minWidth: 150, max: 6}} gap={5}>
          <Swatch name="Graphite" value={ink.graphite} token="--color-text-secondary" />
          <Swatch name="Pencil" value={ink.pencil} token="--color-border-emphasized" />
          <Swatch name="Hairline" value={ink.hairline} token="--color-border" />
          <Swatch name="Wash" value={ink.wash} token="--color-background-muted" />
          <Swatch name="Raised" value={ink.screenRaised} token="--color-background-card" />
          <Swatch name="Silver" value={ink.silver} token="--color-text-secondary" />
        </Grid>
      </DocSection>

      <DocSection id="rule" title="On the screen" intro="Blue and red are grounds with white type. Never colored type on black.">
        <Grid columns={{minWidth: 240, max: 2}} gap={4}>
          <Swatch size="lg" name="Now" value={ink.bihzBlue} on={ink.paper} />
          <Swatch size="lg" name="Live" value={ink.safelight} on={ink.paper} />
        </Grid>
      </DocSection>

      <DocSection id="contrast" title="Contrast">
        <Table
          data={PAIRS}
          density="balanced"
          columns={[
            {
              key: 'sample',
              header: 'Sample',
              renderCell: r => (
                <span style={{backgroundColor: r.bg, color: r.fg, padding: '4px 10px', fontWeight: 600, boxShadow: 'inset 0 0 0 1px var(--color-border)'}}>
                  Aa
                </span>
              ),
            },
            {key: 'name', header: 'Pair'},
            {key: 'ratio', header: 'Ratio', renderCell: r => <Text type="body" hasTabularNumbers>{ratio(r.fg, r.bg)}</Text>},
            {key: 'grade', header: 'Grade', renderCell: r => grade(r.fg, r.bg)},
          ]}
        />
      </DocSection>
    </DocPage>
  );
}
