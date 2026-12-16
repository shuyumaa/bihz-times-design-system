import * as stylex from '@stylexjs/stylex';
import {Text} from '@astryxdesign/core/Text';
import {VStack} from '@astryxdesign/core/Stack';
import {Grid} from '@astryxdesign/core/Grid';
import {Table} from '@astryxdesign/core/Table';
import {Link} from '@astryxdesign/core/Link';
import {DocPage, DocSection, Prose} from '../docs/DocPage';
import {DoDont, DoDontPair, Facts} from '../docs/kit';
import {Logo} from '../brand/Logo';
import {Caption} from '../brand/Caption';

const styles = stylex.create({
  plate: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 260,
    padding: 'var(--spacing-6)',
    boxShadow: 'inset 0 0 0 1px var(--color-border)',
  },
  paper: {backgroundColor: '#FFFFFF'},
  screen: {backgroundColor: '#000000'},
  blue: {backgroundColor: 'var(--bihz-blue-solid)'},
  clear: {
    position: 'relative',
    padding: 22,
    outline: '1px dashed var(--bihz-safelight)',
    outlineOffset: 0,
  },
  stretch: {transform: 'scaleX(1.45)'},
  tilt: {transform: 'rotate(-12deg)'},
  busy: {
    backgroundImage:
      'repeating-linear-gradient(45deg, var(--color-background-muted) 0 10px, var(--color-border) 10px 20px)',
  },
  shadowed: {filter: 'drop-shadow(6px 6px 4px rgba(0,0,0,.5))'},
});

const VOICES = [
  {
    voice: 'Times',
    who: 'The club: news, features, reviews, films',
    color: 'Black and white only',
    where: 'Stories, bylines, film pages, the masthead, posters for club work',
  },
  {
    voice: 'BIHZ',
    who: 'The school speaking through our pages',
    color: 'BIHZ blue',
    where: 'Notices, ASA timetables, deadlines, the TV channel frame',
  },
];

export function BrandPage(_: {onNavigate: (id: string) => void}) {
  return (
    <DocPage
      title="Brand"
      deck="How to use the logo, which grounds it may sit on, and how to write the name. The art never changes shape or color; only its ground does."
      outline={[
        {id: 'mark', label: 'The mark', level: 2},
        {id: 'voices', label: 'Two voices', level: 2},
        {id: 'clear-space', label: 'Clear space and size', level: 2},
        {id: 'misuse', label: 'Misuse', level: 2},
        {id: 'name', label: 'Writing the name', level: 2},
        {id: 'files', label: 'Files', level: 2},
      ]}>
      <DocSection
        id="mark"
        title="The mark"
        intro="A typewriter wordmark for the newsroom, a film strip for the screening room, and the unicorn at the center. Use one of four approved renderings. Each one is the same drawing.">
        <Grid columns={{minWidth: 220, max: 4}} gap={4}>
          <VStack as="figure" gap={2}>
            <span {...stylex.props(styles.plate, styles.paper)}>
              <Logo tone="ink" height={180} alt="Ink logo on paper" />
            </span>
            <Caption>
              Ink on paper. The default for print and light pages.
            </Caption>
          </VStack>
          <VStack as="figure" gap={2}>
            <span {...stylex.props(styles.plate, styles.screen)}>
              <Logo tone="paper" height={180} alt="White logo on black" />
            </span>
            <Caption>
              White on screen. For the Screening Room, video and the TV.
            </Caption>
          </VStack>
          <VStack as="figure" gap={2}>
            <span {...stylex.props(styles.plate, styles.screen)}>
              <Logo tone="original" height={180} alt="The original master file" />
            </span>
            <Caption>
              The master file, white on its black square. For avatars and stickers.
            </Caption>
          </VStack>
          <VStack as="figure" gap={2}>
            <span {...stylex.props(styles.plate, styles.blue)}>
              <Logo tone="paper" height={180} alt="White logo on BIHZ blue" />
            </span>
            <Caption>
              White on BIHZ blue. Only where the school and the club appear together.
            </Caption>
          </VStack>
        </Grid>
      </DocSection>

      <DocSection
        id="voices"
        title="Two voices, one paper"
        intro="BIHZ is the school; its color is blue. Times is the club's journalism; it is black and white, like the logo. Readers can tell from the color alone whether the club or the school is speaking.">
        <Table
          data={VOICES}
          density="spacious"
          columns={[
            {key: 'voice', header: 'Voice', renderCell: r => <Text type="headline-sm">{r.voice}</Text>},
            {key: 'who', header: 'Who is speaking'},
            {key: 'color', header: 'Color'},
            {key: 'where', header: 'Where it appears'},
          ]}
        />
        <DoDontPair>
          <DoDont kind="do" note="Set a schedule change from the school in a blue notice, beside black-and-white club stories." />
          <DoDont kind="dont" note="Set a club headline, byline or film title in blue. Blue means the school said it." />
        </DoDontPair>
      </DocSection>

      <DocSection
        id="clear-space"
        title="Clear space and size"
        intro="Keep a margin around the logo at least the height of the T in Times on every side. Nothing enters it: no text, no edges, no rules.">
        <Grid columns={{minWidth: 260, max: 2}} gap={6}>
          <span {...stylex.props(styles.plate)}>
            <span {...stylex.props(styles.clear)}>
              <Logo tone="ink" height={150} alt="Logo with its clear-space boundary" />
            </span>
          </span>
          <Facts
            rows={[
              ['Clear space', 'The height of the T in Times, on all four sides (about 1/7 of the logo height).'],
              ['Smallest on screen', '48 px tall. Below that, the film strip fills in.'],
              ['Smallest in print', '18 mm tall.'],
              ['Nameplate size', '164 px tall on the web masthead; one-sixth of the page height on posters.'],
              ['Alignment', 'Centered in a nameplate. Flush left elsewhere, aligned to the column edge.'],
            ]}
          />
        </Grid>
      </DocSection>

      <DocSection id="misuse" title="Misuse" intro="Each of these breaks the drawing or the two-voice rule. Use the files as supplied.">
        <Grid columns={{minWidth: 220, max: 4}} gap={6}>
          <DoDont kind="dont" note="Stretch, squash or crop the mark.">
            <span {...stylex.props(styles.stretch)}>
              <Logo tone="ink" height={90} alt="" />
            </span>
          </DoDont>
          <DoDont kind="dont" note="Rotate it or set it on an angle.">
            <span {...stylex.props(styles.tilt)}>
              <Logo tone="ink" height={90} alt="" />
            </span>
          </DoDont>
          <DoDont kind="dont" note="Place it on a busy photo or pattern. Use a plain paper, black or blue ground.">
            <span {...stylex.props(styles.plate, styles.busy)}>
              <Logo tone="ink" height={90} alt="" />
            </span>
          </DoDont>
          <DoDont kind="dont" note="Add shadows, glows, outlines or gradients.">
            <span {...stylex.props(styles.shadowed)}>
              <Logo tone="ink" height={90} alt="" />
            </span>
          </DoDont>
        </Grid>
        <Prose>
          <Text as="p" type="body" color="secondary">
            Also never: recolor the art, redraw the wordmark in a font, separate the unicorn from the film strip, or
            animate the mark.
          </Text>
        </Prose>
      </DocSection>

      <DocSection id="name" title="Writing the name">
        <Facts
          rows={[
            ['Correct', 'BIHZ Times'],
            ['In a sentence', '“Write for BIHZ Times.” Use “the” only before a desk: “the BIHZ Times film desk.”'],
            ['Never', 'Bihz Times, BIHZ times, BIHZTimes, B.I.H.Z. Times'],
            ['Short form', 'BIHZ Times on first use, “the Times” after it, never “BT.”'],
            ['The school', 'Write BIHZ alone. This guide does not expand the letters; use the school’s own style.'],
          ]}
        />
      </DocSection>

      <DocSection id="files" title="Files">
        <VStack gap={2}>
          <Link href="/brand/bihz-logo-ink.png" download="bihz-times-logo-ink.png" isStandalone>
            Ink logo, transparent PNG, 806 × 835
          </Link>
          <Link href="/brand/bihz-logo-paper.png" download="bihz-times-logo-white.png" isStandalone>
            White logo, transparent PNG, 806 × 835
          </Link>
          <Link href="/brand/bihz-logo-original.jpg" download="bihz-times-logo-master.jpg" isStandalone>
            Master file, JPEG, 1079 × 1101
          </Link>
          <Text type="supporting" color="secondary">
            A vector (SVG) master is still needed for large print. Trace it from the master file and check it against
            this page before use.
          </Text>
        </VStack>
      </DocSection>
    </DocPage>
  );
}
