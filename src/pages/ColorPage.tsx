import {Text} from '@astryxdesign/core/Text';
import {VStack, HStack} from '@astryxdesign/core/Stack';
import {Grid} from '@astryxdesign/core/Grid';
import {Table} from '@astryxdesign/core/Table';
import {Badge} from '@astryxdesign/core/Badge';
import {DocPage, DocSection} from '../docs/DocPage';
import {Swatch, DoDont, DoDontPair} from '../docs/kit';
import {ratio, grade} from '../docs/contrast';
import {ink} from '../themes/bihz/bihzTheme';


const PAIRS: {fg: string; bg: string; fgName: string; bgName: string; use: string}[] = [
  {fg: ink.black, bg: ink.paper, fgName: 'Ink', bgName: 'Paper', use: 'Headlines, body'},
  {fg: ink.graphite, bg: ink.paper, fgName: 'Graphite', bgName: 'Paper', use: 'Decks, captions, secondary text'},
  {fg: ink.pencil, bg: ink.paper, fgName: 'Pencil', bgName: 'Paper', use: 'Rules and control edges only, never text'},
  {fg: ink.bihzBlue, bg: ink.paper, fgName: 'BIHZ blue', bgName: 'Paper', use: 'Notice frames and credits, schedule times'},
  {fg: ink.paper, bg: ink.bihzBlue, fgName: 'White', bgName: 'BIHZ blue', use: 'Solid notice, Now row, ticker label, TV band'},
  {fg: ink.safelight, bg: ink.paper, fgName: 'Safelight', bgName: 'Paper', use: 'Form errors on paper'},
  {fg: ink.paper, bg: ink.safelight, fgName: 'White', bgName: 'Safelight', use: 'Live badge, change tag, breaking screen'},
  {fg: ink.projector, bg: ink.screen, fgName: 'Projector', bgName: 'Screen', use: 'Text in the Screening Room'},
  {fg: ink.silver, bg: ink.screen, fgName: 'Silver', bgName: 'Screen', use: 'Secondary text on screen'},
  {fg: ink.safelightType, bg: ink.screen, fgName: 'Error red', bgName: 'Screen', use: 'Form errors on screen, nothing else'},
];

const WHERE = [
  {color: 'Blue', part: 'Notice, framed', how: '2px frame, credit in blue type. Solid in Screen mode'},
  {color: 'Blue', part: 'Notice, solid', how: 'Ground, white type'},
  {color: 'Blue', part: 'Schedule', how: 'Times in blue type on paper; the Now row is a ground'},
  {color: 'Blue', part: 'Ticker label, From BIHZ badge', how: 'Ground, white type'},
  {color: 'Blue', part: 'TV channel band', how: 'Ground, white type'},
  {color: 'Blue', part: 'Logo on blue', how: 'Ground under the white logo'},
  {color: 'Red', part: 'Live badge, ticker live mark', how: 'Ground, white type'},
  {color: 'Red', part: 'Schedule change tag', how: 'Ground, white type'},
  {color: 'Red', part: 'TV breaking screen', how: 'Full-stage ground, white type'},
  {color: 'Red', part: 'Form errors', how: 'Field ring and message text'},
];

const ROLES = [
  {token: '--color-background-body', role: 'Page ground', light: 'Paper', dark: 'Screen'},
  {token: '--color-text-primary', role: 'Headlines and body', light: 'Ink', dark: 'Projector'},
  {token: '--color-text-secondary', role: 'Decks, captions, meta', light: 'Graphite', dark: 'Silver'},
  {token: '--color-accent', role: 'Primary buttons, selection', light: 'Ink', dark: 'Projector'},
  {token: '--color-border', role: 'Column rules, dividers', light: 'Hairline', dark: 'Screen rule'},
  {token: '--color-border-emphasized', role: 'Strong rules, inputs', light: 'Pencil', dark: '#737373'},
  {token: '--bihz-blue', role: 'School type: notice credits, schedule times', light: 'BIHZ blue', dark: 'Projector'},
  {token: '--bihz-blue-solid', role: 'School ground, always with white type', light: 'BIHZ blue', dark: 'BIHZ blue'},
  {token: '--bihz-safelight', role: 'Live and change ground, always with white type', light: 'Safelight', dark: 'Safelight'},
  {token: '--color-error', role: 'Form error text and field ring', light: 'Safelight', dark: 'Error red'},
  {token: '--color-success, --color-warning', role: 'Form states: carried by words, in ink', light: 'Ink', dark: 'Projector'},
  {token: '--color-background-muted', role: 'Example stages, code', light: 'Wash', dark: 'White at 8%'},
];

export function ColorPage(_: {onNavigate: (id: string) => void}) {
  return (
    <DocPage
      title="Color"
      deck="The club's journalism is black and white, like the logo. The school's notices and timetables use one blue. One red marks live broadcasts, changes and errors."
      outline={[
        {id: 'times', label: 'Times: ink and paper', level: 2},
        {id: 'screen', label: 'The Screening Room', level: 2},
        {id: 'bihz', label: 'BIHZ blue', level: 2},
        {id: 'safelight', label: 'Safelight', level: 2},
        {id: 'where', label: 'Where color appears', level: 2},
        {id: 'roles', label: 'Semantic roles', level: 2},
        {id: 'contrast', label: 'Contrast', level: 2},
        {id: 'rules', label: 'Rules', level: 2},
      ]}>
      <DocSection
        id="times"
        title="Times: ink and paper"
        intro="Black #000 and white #FFF, the same values as the logo file. The three greys are mixes of that black, with no warm or cool cast.">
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
        intro="Dark mode uses the logo's own ground, #000. Films, the TV channel and video players use it even on a light page.">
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
        intro="Used when the school is speaking: notices, ASA timetables, deadlines and the TV channel frame. There is one blue and no tints of it. #1E4BA6 is a working match; check it against the school's official blue before anything goes to print.">
        <Grid columns={{minWidth: 200, max: 3}} gap={5}>
          <Swatch name="BIHZ blue" token="--bihz-blue-solid, --color-info" light={ink.bihzBlue} role="Grounds with white type; type on paper" contrast={`${ratio(ink.paper, ink.bihzBlue)} with white, ${ratio(ink.bihzBlue, ink.paper)} on paper`} />
          <VStack gap={2}>
            <Text type="headline-sm">On paper</Text>
            <Text type="supporting">
              Blue can set type: a notice frame and its credit, schedule times. It can also be a ground with white type.
            </Text>
          </VStack>
          <VStack gap={2}>
            <Text type="headline-sm">On the screen</Text>
            <Text type="supporting">
              Blue is only a ground with white type, never type on black. Dark blue type on black fails contrast, and
              a lighter blue would be a second blue.
            </Text>
          </VStack>
        </Grid>
      </DocSection>

      <DocSection
        id="safelight"
        title="Safelight"
        intro="Named after the red lamp in a darkroom. It marks a live broadcast, a change to the timetable or an error. Like blue, it is a ground with white type; error text in a form is the only place it sets type.">
        <Grid columns={{minWidth: 200, max: 3}} gap={5}>
          <Swatch name="Safelight" token="--bihz-safelight, --color-error" light={ink.safelight} role="Live badge, change tag, breaking screen" contrast={`${ratio(ink.paper, ink.safelight)} with white, ${ratio(ink.safelight, ink.paper)} on paper`} />
          <Swatch name="Error red" token="--color-error (Screen)" light={ink.safelightType} role="Form error text on black only" contrast={`${ratio(ink.safelightType, ink.screen)} on screen`} />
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
        id="where"
        title="Where color appears"
        intro="Every place blue or red is used in the system. If a design needs color somewhere not listed here, raise it on the Contribute page first.">
        <Table
          data={WHERE}
          density="balanced"
          columns={[
            {key: 'color', header: 'Color'},
            {key: 'part', header: 'Part'},
            {key: 'how', header: 'How'},
          ]}
        />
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
          <DoDont kind="do" note="Make a headline more important with size and weight, in black." />
          <DoDont kind="dont" note="Color a club headline, a button or a link blue to make it stand out." />
          <DoDont kind="do" note="Pair safelight with a word: “Live,” “Breaking,” “Moved to Room 204.”" />
          <DoDont kind="dont" note="Use red for decoration, for sports team colors or for emphasis in a story." />
          <DoDont kind="do" note="Put films and video in the Screening Room, even on a light page." />
          <DoDont kind="dont" note="Tint the paper cream or the screen grey-blue. Paper is #FFF; the screen is #000." />
          <DoDont kind="do" note="On the screen, put white type on a blue or red ground." />
          <DoDont kind="dont" note="Add a pale blue wash, a light “on dark” blue, or green and amber status colors." />
        </DoDontPair>
      </DocSection>
    </DocPage>
  );
}
