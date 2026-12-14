import * as stylex from '@stylexjs/stylex';
import {Text} from '@astryxdesign/core/Text';
import {VStack, HStack} from '@astryxdesign/core/Stack';
import {Grid} from '@astryxdesign/core/Grid';
import {Table} from '@astryxdesign/core/Table';
import {Badge} from '@astryxdesign/core/Badge';
import {DocPage, DocSection} from '../docs/DocPage';
import {Swatch, DoDont, DoDontPair} from '../docs/kit';
import {ratio, grade} from '../docs/contrast';
import {ink} from '../themes/bihz/bihzTheme';

const styles = stylex.create({
  bar: {display: 'flex', height: 56, width: '100%', boxShadow: 'inset 0 0 0 1px var(--color-border)'},
  seg: {height: '100%'},
});

const PAIRS: {fg: string; bg: string; fgName: string; bgName: string; use: string}[] = [
  {fg: ink.black, bg: ink.paper, fgName: 'Ink', bgName: 'Paper', use: 'Headlines, body'},
  {fg: ink.graphite, bg: ink.paper, fgName: 'Graphite', bgName: 'Paper', use: 'Decks, captions, secondary text'},
  {fg: ink.pencil, bg: ink.paper, fgName: 'Pencil', bgName: 'Paper', use: 'Rules and control edges only, never text'},
  {fg: ink.bihzBlue, bg: ink.paper, fgName: 'BIHZ blue', bgName: 'Paper', use: 'School notices, schedule times'},
  {fg: ink.bihzBlue, bg: ink.bihzWash, fgName: 'BIHZ blue', bgName: 'Blue wash', use: 'Text inside a notice'},
  {fg: ink.paper, bg: ink.bihzBlue, fgName: 'Paper', bgName: 'BIHZ blue', use: 'Solid notice, ticker label'},
  {fg: ink.safelight, bg: ink.paper, fgName: 'Safelight', bgName: 'Paper', use: 'Errors, schedule changes'},
  {fg: ink.paper, bg: ink.safelight, fgName: 'Paper', bgName: 'Safelight', use: 'Live badge'},
  {fg: ink.projector, bg: ink.screen, fgName: 'Projector', bgName: 'Screen', use: 'Text in the Screening Room'},
  {fg: ink.silver, bg: ink.screen, fgName: 'Silver', bgName: 'Screen', use: 'Secondary text on screen'},
  {fg: ink.bihzBlueOnDark, bg: ink.screen, fgName: 'Blue on screen', bgName: 'Screen', use: 'Schedule times on the TV'},
  {fg: ink.safelightOnDark, bg: ink.screen, fgName: 'Safelight on screen', bgName: 'Screen', use: 'Errors on screen'},
];

const ROLES = [
  {token: '--color-background-body', role: 'Page ground', light: 'Paper', dark: 'Screen'},
  {token: '--color-text-primary', role: 'Headlines and body', light: 'Ink', dark: 'Projector'},
  {token: '--color-text-secondary', role: 'Decks, captions, meta', light: 'Graphite', dark: 'Silver'},
  {token: '--color-accent', role: 'Primary buttons, selection', light: 'Ink', dark: 'Projector'},
  {token: '--color-border', role: 'Column rules, dividers', light: 'Hairline', dark: 'Screen rule'},
  {token: '--color-border-emphasized', role: 'Strong rules, inputs', light: 'Pencil', dark: '#737373'},
  {token: '--color-info, --bihz-blue', role: 'The school speaking', light: 'BIHZ blue', dark: 'Blue on screen'},
  {token: '--color-error, --bihz-safelight', role: 'Live, breaking, errors', light: 'Safelight', dark: 'Safelight on screen'},
  {token: '--color-background-muted', role: 'Example stages, code', light: 'Wash', dark: 'White at 8%'},
];

export function ColorPage(_: {onNavigate: (id: string) => void}) {
  return (
    <DocPage
      title="Color"
      deck="Black and white is the paper. Blue is the school. Red is the safelight in the darkroom, on only when something is live or wrong."
      outline={[
        {id: 'times', label: 'Times: ink and paper', level: 2},
        {id: 'screen', label: 'The Screening Room', level: 2},
        {id: 'bihz', label: 'BIHZ blue', level: 2},
        {id: 'safelight', label: 'Safelight', level: 2},
        {id: 'proportion', label: 'Proportion', level: 2},
        {id: 'roles', label: 'Semantic roles', level: 2},
        {id: 'contrast', label: 'Contrast', level: 2},
        {id: 'rules', label: 'Rules', level: 2},
      ]}>
      <DocSection
        id="times"
        title="Times: ink and paper"
        intro="True black and true white, like the logo file. Greys are steps of the same ink, with no warm or cool cast.">
        <Grid columns={{minWidth: 170, max: 6}} gap={5}>
          <Swatch name="Ink" token="--color-text-primary" light={ink.black} role="Headlines, body, primary buttons" contrast={ratio(ink.black, ink.paper)} />
          <Swatch name="Graphite" token="--color-text-secondary" light={ink.graphite} role="Decks, captions, meta" contrast={ratio(ink.graphite, ink.paper)} />
          <Swatch name="Pencil" token="--color-border-emphasized" light={ink.pencil} role="Strong rules, field edges" contrast={ratio(ink.pencil, ink.paper)} />
          <Swatch name="Hairline" token="--color-border" light={ink.hairline} role="Column rules, dividers" />
          <Swatch name="Wash" token="--color-background-muted" light={ink.wash} role="Example stages, code" />
          <Swatch name="Paper" token="--color-background-body" light={ink.paper} role="The page" />
        </Grid>
      </DocSection>

      <DocSection
        id="screen"
        title="The Screening Room"
        intro="The dark mode is the logo's own ground: pure black. Films, the TV channel and video players always sit here, even on a light page.">
        <Grid columns={{minWidth: 170, max: 5}} gap={5}>
          <Swatch name="Screen" token="--color-background-body" light={ink.screen} role="The dark ground" />
          <Swatch name="Raised" token="--color-background-card" light={ink.screenRaised} role="Cards and panels on screen" />
          <Swatch name="Screen rule" token="--color-border" light={ink.screenRule} role="Dividers on screen" />
          <Swatch name="Silver" token="--color-text-secondary" light={ink.silver} role="Secondary text" contrast={ratio(ink.silver, ink.screen)} />
          <Swatch name="Projector" token="--color-text-primary" light={ink.projector} role="Text on screen" contrast={ratio(ink.projector, ink.screen)} />
        </Grid>
      </DocSection>

      <DocSection
        id="bihz"
        title="BIHZ blue"
        intro="The school's color. It appears when the school is speaking: notices, ASA timetables, deadlines and the TV channel frame. The value below is a working match; confirm it against the school's official blue before printing.">
        <Grid columns={{minWidth: 200, max: 3}} gap={5}>
          <Swatch name="BIHZ blue" token="--bihz-blue, --color-info" light={ink.bihzBlue} dark={ink.bihzBlueOnDark} role="Notice rules, schedule times, ticker label" contrast={`${ratio(ink.bihzBlue, ink.paper)} on paper, ${ratio(ink.bihzBlueOnDark, ink.screen)} on screen`} />
          <Swatch name="Blue wash" token="--bihz-blue-wash" light={ink.bihzWash} dark={ink.bihzWashOnDark} role="Notice ground, the current schedule row" />
          <Swatch name="Blue solid" token="--bihz-blue-solid" light={ink.bihzBlue} role="Solid notice, logo ground, TV frame" contrast={`${ratio(ink.paper, ink.bihzBlue)} with white`} />
        </Grid>
      </DocSection>

      <DocSection
        id="safelight"
        title="Safelight"
        intro="The red lamp of a darkroom. It means something is happening now, or something went wrong. If both are on one screen, the error wins.">
        <Grid columns={{minWidth: 200, max: 3}} gap={5}>
          <Swatch name="Safelight" token="--bihz-safelight, --color-error" light={ink.safelight} dark={ink.safelightOnDark} role="Live badge, breaking, errors, changes" contrast={`${ratio(ink.safelight, ink.paper)} on paper, ${ratio(ink.safelightOnDark, ink.screen)} on screen`} />
          <VStack gap={3}>
            <HStack gap={2} wrap="wrap">
              <Badge label="Live" variant="live" />
              <Badge label="From BIHZ" variant="school" />
              <Badge label="Review" variant="neutral" />
            </HStack>
            <Text type="supporting" color="secondary">
              Badges in each voice. The safelight badge always carries a word, never color alone.
            </Text>
          </VStack>
        </Grid>
      </DocSection>

      <DocSection
        id="proportion"
        title="Proportion"
        intro="On a typical page, color is a matter of a few percent. If blue or red covers more than this, something is shouting.">
        <VStack gap={2}>
          <span {...stylex.props(styles.bar)} role="img" aria-label="Paper 86 percent, ink 10 percent, BIHZ blue 3 percent, safelight 1 percent">
            <span {...stylex.props(styles.seg)} style={{flex: 86, backgroundColor: ink.paper}} />
            <span {...stylex.props(styles.seg)} style={{flex: 10, backgroundColor: ink.black}} />
            <span {...stylex.props(styles.seg)} style={{flex: 3, backgroundColor: ink.bihzBlue}} />
            <span {...stylex.props(styles.seg)} style={{flex: 1, backgroundColor: ink.safelight}} />
          </span>
          <Text type="supporting" color="secondary">
            Paper 86%, ink 10%, BIHZ blue up to 3%, safelight under 1%. The TV channel is the exception: its frame is
            blue by design.
          </Text>
        </VStack>
      </DocSection>

      <DocSection
        id="roles"
        title="Semantic roles"
        intro="Pages read roles, never raw values. These are the Astryx tokens the BIHZ theme sets, in both modes.">
        <Table
          data={ROLES}
          density="balanced"
          columns={[
            {key: 'token', header: 'Token', renderCell: r => <Text type="code" size="sm">{r.token}</Text>},
            {key: 'role', header: 'Role'},
            {key: 'light', header: 'Paper'},
            {key: 'dark', header: 'Screen'},
          ]}
        />
      </DocSection>

      <DocSection
        id="contrast"
        title="Contrast"
        intro="Measured with the WCAG formula from the values in the theme file. Body text needs 4.5:1; large headlines and controls need 3:1.">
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
            {key: 'pair', header: 'Pair', renderCell: r => `${r.fgName} on ${r.bgName}`},
            {key: 'ratio', header: 'Ratio', renderCell: r => <Text type="body" hasTabularNumbers>{ratio(r.fg, r.bg)}</Text>},
            {key: 'grade', header: 'Grade', renderCell: r => grade(r.fg, r.bg)},
            {key: 'use', header: 'Use for'},
          ]}
        />
      </DocSection>

      <DocSection id="rules" title="Rules">
        <DoDontPair>
          <DoDont kind="do" note="Make a headline more important with size and weight. Ink is enough." />
          <DoDont kind="dont" note="Color a club headline, a button or a link blue to make it stand out." />
          <DoDont kind="do" note="Pair safelight with a word: “Live,” “Breaking,” “Moved to Room 204.”" />
          <DoDont kind="dont" note="Use red for decoration, for sports team colors or for emphasis in a story." />
          <DoDont kind="do" note="Put films and video in the Screening Room, even on a light page." />
          <DoDont kind="dont" note="Tint the paper cream or the screen grey-blue. Paper is white; screen is black." />
        </DoDontPair>
      </DocSection>
    </DocPage>
  );
}
