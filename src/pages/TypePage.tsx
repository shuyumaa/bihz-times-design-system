import * as stylex from '@stylexjs/stylex';
import {Text} from '@astryxdesign/core/Text';
import {VStack} from '@astryxdesign/core/Stack';
import {Grid} from '@astryxdesign/core/Grid';
import {Table} from '@astryxdesign/core/Table';
import {CodeBlock} from '@astryxdesign/core/CodeBlock';
import {DocPage, DocSection, Prose} from '../docs/DocPage';
import {DoDont, DoDontPair, Facts} from '../docs/kit';

const styles = stylex.create({
  specimen: {
    display: 'flex',
    flexDirection: 'column',
    gap: 'var(--spacing-3)',
    paddingBlockStart: 'var(--spacing-4)',
    borderBlockStartWidth: '3px',
    borderBlockStartStyle: 'solid',
    borderBlockStartColor: 'var(--color-text-primary)',
  },
  serifGiant: {fontFamily: 'var(--font-family-heading)', fontSize: 'clamp(4rem, 9vw, 7.5rem)', lineHeight: 0.9, fontWeight: 700, letterSpacing: '-0.03em'},
  typeGiant: {fontFamily: 'var(--font-family-code)', fontSize: 'clamp(3.5rem, 8vw, 6.5rem)', lineHeight: 0.9, fontWeight: 700},
  glyphs: {fontFamily: 'var(--font-family-body)', fontSize: '1.375rem', lineHeight: 1.5, wordBreak: 'break-all'},
  glyphsType: {fontFamily: 'var(--font-family-code)', fontSize: '1.25rem', lineHeight: 1.5, wordBreak: 'break-all'},
  italic: {fontStyle: 'italic'},
});

type Row = {type: string; use: string; spec: string; sample: string};

const SCALE: Row[] = [
  {type: 'nameplate', use: 'Poster nameplates beside the logo; never in body pages', spec: 'Typewriter 700, 44–84 px, 0.95', sample: 'BIHZ Times'},
  {type: 'headline-xl', use: 'The lead story; one per page', spec: 'Serif 700, 36–60 px, 1.04', sample: 'Film club fills the library'},
  {type: 'headline', use: 'Standard stories, section titles', spec: 'Serif 700, 24–34 px, 1.12', sample: 'Cafeteria line moves faster'},
  {type: 'headline-sm', use: 'Briefs, card titles, notices', spec: 'Serif 700, 20 px, 1.2', sample: 'Concert tickets on sale Monday'},
  {type: 'deck', use: 'The summary under a headline', spec: 'Serif 400, 19 px, 1.45, graphite', sample: 'A math class timed every queue for a week.'},
  {type: 'article', use: 'Story body text', spec: 'Serif 400, 19 px, 1.6', sample: 'The projector was borrowed; the screen was a bedsheet.'},
  {type: 'body', use: 'Interface text, lists, tables', spec: 'Serif 400, 17 px', sample: 'Choose a section to submit to.'},
  {type: 'byline', use: 'Credits and names', spec: 'Serif 600 small caps, 14 px', sample: 'By the News Desk'},
  {type: 'dateline', use: 'Dates and filing times', spec: 'Serif 400, 14 px, graphite', sample: 'Dec. 14, 2026'},
  {type: 'caption', use: 'Photo and figure captions', spec: 'Serif italic, 13 px, graphite', sample: 'The crew sets up in the gym.'},
  {type: 'section', use: 'Small headings inside rails', spec: 'Serif 700, 15 px', sample: 'In this edition'},
  {type: 'timecode', use: 'Runtimes, schedule times, clocks', spec: 'Typewriter 700, 14 px, tabular', sample: '15:30  6:40'},
];

export function TypePage(_: {onNavigate: (id: string) => void}) {
  return (
    <DocPage
      title="Type"
      deck="New York does the reading. A typewriter, the face of the logo's wordmark, keeps the time. Two families, each with one job."
      outline={[
        {id: 'families', label: 'Families', level: 2},
        {id: 'scale', label: 'Editorial scale', level: 2},
        {id: 'reading', label: 'Reading rules', level: 2},
        {id: 'details', label: 'Details', level: 2},
        {id: 'use', label: 'Using it in code', level: 2},
      ]}>
      <DocSection id="families" title="Families">
        <Grid columns={{minWidth: 300, max: 2}} gap={8}>
          <figure {...stylex.props(styles.specimen)}>
            <span {...stylex.props(styles.serifGiant)} aria-hidden="true">
              Aa Rg
            </span>
            <Text type="headline-sm">New York, with Source Serif 4</Text>
            <Text type="body">
              Apple’s serif, the face the club asked for, drawn for screens in the tradition of old newspaper romans.
              Apple devices render New York directly through <Text type="code">ui-serif</Text>. Everyone else gets
              Source Serif 4, a licensed serif of the same build, served from our own files.
            </Text>
            <span {...stylex.props(styles.glyphs)} aria-hidden="true">
              ABCDEFGHIJKLMNOPQRSTUVWXYZ abcdefghijklmnopqrstuvwxyz 0123456789 “Quotes” — & ? !
            </span>
            <span {...stylex.props(styles.glyphs, styles.italic)} aria-hidden="true">
              Italic for film titles and captions
            </span>
            <Text type="supporting" color="secondary">
              Roles: every headline, deck, story, button and label. Weights: 400, 600, 700, and italic.
            </Text>
          </figure>
          <figure {...stylex.props(styles.specimen)}>
            <span {...stylex.props(styles.typeGiant)} aria-hidden="true">
              15:30
            </span>
            <Text type="headline-sm">Courier Prime</Text>
            <Text type="body">
              A typewriter face that echoes the logo’s slab wordmark. It sets anything a clock or a projector would
              print: runtimes, schedule times, timecodes, and the words on a film title card. It never sets body text
              or labels.
            </Text>
            <span {...stylex.props(styles.glyphsType)} aria-hidden="true">
              0123456789 :/. Reel 3 Runs 6:40
            </span>
            <Text type="supporting" color="secondary">
              Roles: timecode, title cards, code samples. Weights: 400 and 700.
            </Text>
          </figure>
        </Grid>
      </DocSection>

      <DocSection
        id="scale"
        title="Editorial scale"
        intro="Astryx's base scale runs from 17 px with a 1.25 step. On top of it, the BIHZ theme adds the newspaper roles below as Text types. Use the type, never a raw size.">
        <Table
          data={SCALE}
          density="spacious"
          verticalAlign="top"
          columns={[
            {
              key: 'sample',
              header: 'Sample',
              renderCell: r => (
                <Text type={r.type as 'body'} display="block">
                  {r.sample}
                </Text>
              ),
            },
            {key: 'type', header: 'Type', renderCell: r => <Text type="code" size="sm">{`type="${r.type}"`}</Text>},
            {key: 'use', header: 'Use for'},
            {key: 'spec', header: 'Spec', renderCell: r => <Text type="supporting" color="secondary">{r.spec}</Text>},
          ]}
        />
      </DocSection>

      <DocSection id="reading" title="Reading rules">
        <Facts
          rows={[
            ['Measure', '45 to 75 characters a line; story text sits near 68 (the --bihz-measure token).'],
            ['Leading', '1.6 for story text, 1.45 for decks, about 1.1 for headlines.'],
            ['Paragraphs', 'Space between paragraphs, no first-line indent. One device, not both.'],
            ['Headlines', 'Sentence case, balanced across lines, no full stop. Never all caps.'],
            ['Alignment', 'Flush left, ragged right. Center only the nameplate and title cards.'],
            ['Drop cap', 'Only on the first paragraph of a lead story or feature.'],
            ['Minimums', '17 px body on the web, 13 px for captions, 28 px for anything on the TV.'],
          ]}
        />
        <DoDontPair>
          <DoDont kind="do" note="Separate a byline from the date with space.">
            <VStack gap={1}>
              <Text type="byline">By the News Desk</Text>
              <Text type="dateline">Dec. 14, 2026</Text>
            </VStack>
          </DoDont>
          <DoDont kind="dont" note="Set labels in tracked capitals, or join meta with dots.">
            <Text type="supporting">NEWS · DEC 14 · 5 MIN</Text>
          </DoDont>
        </DoDontPair>
      </DocSection>

      <DocSection id="details" title="Details">
        <Facts
          rows={[
            ['Film titles', 'Italic in running text: “a screening of The Long Hallway” is set with The Long Hallway in italic.'],
            ['Quotes', 'Curly quotes and apostrophes (“ ” ’), never straight ones.'],
            ['Dashes', 'An em dash without spaces for a break in thought; an en dash for ranges, 2026–27.'],
            ['Numbers', 'Tabular figures in schedules and tables, so columns line up.'],
            ['Small caps', 'For bylines only. Real small caps, not shrunken capitals.'],
          ]}
        />
      </DocSection>

      <DocSection id="use" title="Using it in code">
        <Prose>
          <Text as="p" type="body" color="secondary">
            Headings keep their place in the outline with the as prop; the type sets the look.
          </Text>
        </Prose>
        <CodeBlock
          width="100%"
          language="tsx"
          code={`<Text as="h1" type="headline-xl">Film club fills the library</Text>
<Text as="p" type="deck">Forty chairs, one borrowed projector.</Text>
<Byline credit="By the News Desk" date="Dec. 14, 2026" dateTime="2026-12-14" />
<Text as="p" type="article">The projector was borrowed…</Text>
<Text type="timecode">6:40</Text>`}
        />
      </DocSection>
    </DocPage>
  );
}
