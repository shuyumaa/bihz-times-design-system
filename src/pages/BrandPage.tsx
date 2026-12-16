import * as stylex from '@stylexjs/stylex';
import {Text} from '@astryxdesign/core/Text';
import {VStack} from '@astryxdesign/core/Stack';
import {Grid} from '@astryxdesign/core/Grid';
import {Link} from '@astryxdesign/core/Link';
import {DocPage, DocSection} from '../docs/DocPage';
import {DoDont, Facts} from '../docs/kit';
import {Logo} from '../brand/Logo';
import {Caption} from '../brand/Caption';
import {Notice} from '../brand/Notice';
import {Byline} from '../brand/Byline';

const styles = stylex.create({
  plate: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 420,
    padding: 'var(--spacing-8)',
    boxShadow: 'inset 0 0 0 1px var(--color-border)',
  },
  paper: {backgroundColor: '#FFFFFF'},
  screen: {backgroundColor: '#000000'},
  blue: {backgroundColor: 'var(--bihz-blue-solid)'},
  voice: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    gap: 'var(--spacing-3)',
    minHeight: 240,
    padding: 'var(--spacing-8)',
    boxShadow: 'inset 0 0 0 1px var(--color-border)',
  },
  clear: {
    padding: 30,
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

export function BrandPage(_: {onNavigate: (id: string) => void}) {
  return (
    <DocPage title="Brand">
      <DocSection id="mark" title="The mark" intro="Four approved grounds. The drawing never changes.">
        <Grid columns={{minWidth: 300, max: 2}} gap={5}>
          <VStack as="figure" gap={2}>
            <span {...stylex.props(styles.plate, styles.paper)}>
              <Logo tone="ink" height={300} alt="Ink logo on paper" />
            </span>
            <Caption>Ink on paper</Caption>
          </VStack>
          <VStack as="figure" gap={2}>
            <span {...stylex.props(styles.plate, styles.screen)}>
              <Logo tone="paper" height={300} alt="White logo on black" />
            </span>
            <Caption>White on black</Caption>
          </VStack>
          <VStack as="figure" gap={2}>
            <span {...stylex.props(styles.plate, styles.screen)}>
              <Logo tone="original" height={300} alt="The master file" />
            </span>
            <Caption>Master file, for avatars</Caption>
          </VStack>
          <VStack as="figure" gap={2}>
            <span {...stylex.props(styles.plate, styles.blue)}>
              <Logo tone="paper" height={300} alt="White logo on BIHZ blue" />
            </span>
            <Caption>White on BIHZ blue, school and club together</Caption>
          </VStack>
        </Grid>
      </DocSection>

      <DocSection id="voices" title="Two voices">
        <Grid columns={{minWidth: 300, max: 2}} gap={5}>
          <VStack as="figure" gap={2}>
            <span {...stylex.props(styles.voice)}>
              <Text type="headline">Film club fills the library</Text>
              <Byline credit="By the News Desk" date="Dec. 14, 2026" />
            </span>
            <Caption>Times, the club: black and white</Caption>
          </VStack>
          <VStack as="figure" gap={2}>
            <Notice tone="solid" title="Early dismissal Friday at 13:00" from="From the principal’s office">
              Buses leave at 13:15.
            </Notice>
            <Caption>BIHZ, the school: blue</Caption>
          </VStack>
        </Grid>
      </DocSection>

      <DocSection id="clear-space" title="Clear space and size">
        <Grid columns={{minWidth: 300, max: 2}} gap={6}>
          <span {...stylex.props(styles.plate)}>
            <span {...stylex.props(styles.clear)}>
              <Logo tone="ink" height={240} alt="Logo with its clear-space boundary" />
            </span>
          </span>
          <Facts
            rows={[
              ['Clear space', 'Height of the T in Times, all sides'],
              ['Smallest', '48 px on screen, 18 mm in print'],
              ['Placement', 'Centered in a nameplate, flush left elsewhere'],
            ]}
          />
        </Grid>
      </DocSection>

      <DocSection id="misuse" title="Misuse">
        <Grid columns={{minWidth: 220, max: 4}} gap={6}>
          <DoDont kind="dont" note="Stretch it">
            <span {...stylex.props(styles.stretch)}>
              <Logo tone="ink" height={110} alt="" />
            </span>
          </DoDont>
          <DoDont kind="dont" note="Rotate it">
            <span {...stylex.props(styles.tilt)}>
              <Logo tone="ink" height={110} alt="" />
            </span>
          </DoDont>
          <DoDont kind="dont" note="Put it on a pattern">
            <span {...stylex.props(styles.plate, styles.busy)}>
              <Logo tone="ink" height={110} alt="" />
            </span>
          </DoDont>
          <DoDont kind="dont" note="Add effects">
            <span {...stylex.props(styles.shadowed)}>
              <Logo tone="ink" height={110} alt="" />
            </span>
          </DoDont>
        </Grid>
      </DocSection>

      <DocSection id="name" title="The name">
        <Facts
          rows={[
            ['Write', 'BIHZ Times, then “the Times”'],
            ['Never', 'Bihz Times, BIHZ times, BIHZTimes, BT'],
          ]}
        />
      </DocSection>

      <DocSection id="files" title="Files">
        <VStack gap={2}>
          <Link href="/brand/bihz-logo-ink.png" download="bihz-times-logo-ink.png" isStandalone>
            Ink logo, PNG
          </Link>
          <Link href="/brand/bihz-logo-paper.png" download="bihz-times-logo-white.png" isStandalone>
            White logo, PNG
          </Link>
          <Link href="/brand/bihz-logo-original.jpg" download="bihz-times-logo-master.jpg" isStandalone>
            Master file, JPEG
          </Link>
        </VStack>
      </DocSection>
    </DocPage>
  );
}
