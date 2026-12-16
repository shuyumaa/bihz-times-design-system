import * as stylex from '@stylexjs/stylex';
import {Text} from '@astryxdesign/core/Text';
import {VStack} from '@astryxdesign/core/Stack';
import {Grid} from '@astryxdesign/core/Grid';
import {Table} from '@astryxdesign/core/Table';
import {DocPage, DocSection} from '../docs/DocPage';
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

type Row = {type: string; spec: string; sample: string};

const SCALE: Row[] = [
  {type: 'headline-xl', spec: 'Serif 700, 36–60 px', sample: 'Film club fills the library'},
  {type: 'headline', spec: 'Serif 700, 24–34 px', sample: 'Cafeteria line moves faster'},
  {type: 'headline-sm', spec: 'Serif 700, 20 px', sample: 'Concert tickets on sale Monday'},
  {type: 'deck', spec: 'Serif 400, 19 px', sample: 'A math class timed every queue for a week.'},
  {type: 'article', spec: 'Serif 400, 19 px, 1.6', sample: 'The projector was borrowed; the screen was a bedsheet.'},
  {type: 'body', spec: 'Serif 400, 17 px', sample: 'Choose a section to submit to.'},
  {type: 'byline', spec: 'Serif 600 small caps, 14 px', sample: 'By the News Desk'},
  {type: 'dateline', spec: 'Serif 400, 14 px', sample: 'Dec. 14, 2026'},
  {type: 'caption', spec: 'Serif italic, 13 px', sample: 'The crew sets up in the gym.'},
  {type: 'timecode', spec: 'Typewriter 700, 14 px', sample: '15:30  6:40'},
];

export function TypePage(_: {onNavigate: (id: string) => void}) {
  return (
    <DocPage title="Type">
      <Grid columns={{minWidth: 300, max: 2}} gap={8}>
        <figure {...stylex.props(styles.specimen)}>
          <span {...stylex.props(styles.serifGiant)} aria-hidden="true">
            Aa Rg
          </span>
          <Text type="headline-sm">New York</Text>
          <Text type="body" color="secondary">
            Headlines and reading. Source Serif 4 where New York is missing.
          </Text>
          <span {...stylex.props(styles.glyphs)} aria-hidden="true">
            ABCDEFGHIJKLMNOPQRSTUVWXYZ abcdefghijklmnopqrstuvwxyz 0123456789
          </span>
          <span {...stylex.props(styles.glyphs, styles.italic)} aria-hidden="true">
            Italic for film titles
          </span>
        </figure>
        <figure {...stylex.props(styles.specimen)}>
          <span {...stylex.props(styles.typeGiant)} aria-hidden="true">
            15:30
          </span>
          <Text type="headline-sm">Courier Prime</Text>
          <Text type="body" color="secondary">
            Times, runtimes and title cards. Never body text.
          </Text>
          <span {...stylex.props(styles.glyphsType)} aria-hidden="true">
            0123456789 Reel 3 6:40
          </span>
        </figure>
      </Grid>

      <DocSection id="scale" title="Scale">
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
            {key: 'type', header: 'Type', renderCell: r => <Text type="code" size="sm">{r.type}</Text>},
            {key: 'spec', header: 'Spec', renderCell: r => <Text type="supporting" color="secondary">{r.spec}</Text>},
          ]}
        />
      </DocSection>

      <DocSection id="rules" title="Rules">
        <Facts
          rows={[
            ['Measure', '45–75 characters'],
            ['Headlines', 'Sentence case, no full stop'],
            ['Alignment', 'Flush left'],
            ['Film titles', 'Italic in text'],
          ]}
        />
        <DoDontPair>
          <DoDont kind="do" note="Space between">
            <VStack gap={1}>
              <Text type="byline">By the News Desk</Text>
              <Text type="dateline">Dec. 14, 2026</Text>
            </VStack>
          </DoDont>
          <DoDont kind="dont" note="Caps and dots">
            <Text type="supporting">NEWS · DEC 14 · 5 MIN</Text>
          </DoDont>
        </DoDontPair>
      </DocSection>
    </DocPage>
  );
}
