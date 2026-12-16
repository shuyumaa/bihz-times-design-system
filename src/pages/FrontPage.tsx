import * as stylex from '@stylexjs/stylex';
import {Text} from '@astryxdesign/core/Text';
import {VStack, HStack} from '@astryxdesign/core/Stack';
import {Grid} from '@astryxdesign/core/Grid';
import {Divider} from '@astryxdesign/core/Divider';
import {CodeBlock} from '@astryxdesign/core/CodeBlock';
import {Link} from '@astryxdesign/core/Link';
import {Columns, Column} from '../brand/Columns';
import {Story} from '../brand/Story';
import {Byline} from '../brand/Byline';
import {FilmFrame} from '../brand/FilmFrame';
import {Notice} from '../brand/Notice';
import {Schedule} from '../brand/Schedule';
import {Prose} from '../docs/DocPage';
import {Logo} from '../brand/Logo';
import {Caption} from '../brand/Caption';
import {asa, films, SAMPLE_NOTE} from '../content/samples';

const styles = stylex.create({
  page: {
    maxWidth: 1440,
    width: '100%',
    marginInline: 'auto',
    paddingInline: {default: 'var(--spacing-8)', '@media (max-width: 760px)': 'var(--spacing-4)'},
    paddingBlock: 'var(--spacing-6)',
    display: 'flex',
    flexDirection: 'column',
    gap: 'var(--spacing-8)',
  },
  dropcap: {
    '::first-letter': {
      float: 'left',
      fontSize: '4.1em',
      lineHeight: 0.82,
      fontWeight: 700,
      paddingInlineEnd: '0.08em',
      paddingBlockStart: '0.06em',
    },
  },
  leadBody: {
    display: 'grid',
    gridTemplateColumns: {default: 'minmax(0, 1fr) 16rem', '@media (max-width: 1100px)': '1fr'},
    gap: 'var(--spacing-8)',
    alignItems: 'start',
  },
  leadFigure: {margin: 0},
  index: {margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column'},
  indexItem: {borderBlockEndWidth: '1px',borderBlockEndStyle: 'solid',borderBlockEndColor: 'var(--color-border)', paddingBlock: 'var(--spacing-3)'},
  indexLink: {
    display: 'flex',
    flexDirection: 'column',
    gap: 'var(--spacing-1)',
    color: 'inherit',
    textDecoration: 'none',
    ':hover': {textDecoration: 'underline', textUnderlineOffset: '0.14em'},
    ':focus-visible': {outline: '2px solid var(--focus-outline-color)', outlineOffset: 3},
  },
});

const INDEX: {id: string; title: string; line: string}[] = [
  {id: 'brand', title: 'Brand', line: 'The logo, the grounds it may sit on, and the two voices.'},
  {id: 'principles', title: 'Principles', line: 'Five rules every page and poster follows.'},
  {id: 'color', title: 'Color', line: 'Ink, paper, BIHZ blue and the safelight.'},
  {id: 'type', title: 'Type', line: 'New York for reading, a typewriter for the clock.'},
  {id: 'layout', title: 'Layout', line: 'The 12-column broadsheet, spacing and rules.'},
  {id: 'components', title: 'Components', line: 'Masthead, stories, notices, schedules, controls.'},
  {id: 'patterns', title: 'Pages', line: 'Article, film page, section front, forms, empty states.'},
  {id: 'tv', title: 'BIHZ TV', line: 'The hallway channel, ticker and all.'},
  {id: 'voice', title: 'Voice', line: 'How BIHZ Times writes headlines, dates and buttons.'},
];

export function FrontPage({onNavigate}: {onNavigate: (id: string) => void}) {
  return (
    <VStack xstyle={styles.page}>
      <Columns label="Lead">
        <Column span={8} isFirst>
          <VStack gap={4}>
            <Text as="h1" type="headline-xl" display="block">
              One paper for the newsroom and the screening room
            </Text>
            <Prose>
              <Text as="p" type="deck">
                The BIHZ Times design system gives every member the same type, ink, rules and parts, so a story, a film
                page, a poster and the hallway TV all read as one publication.
              </Text>
            </Prose>
            <Byline credit="By the BIHZ Times Design Desk" date="Vol. I, first edition" />
            <Divider />
            <VStack xstyle={styles.leadBody}>
              <VStack gap={4}>
            <Prose>
                  <Text as="p" type="article" xstyle={styles.dropcap}>
                      BIHZ Times is two crafts under one masthead. The newsroom reports; the film desk shoots. The logo
                      already says so: a typewriter wordmark wrapped in a strip of film. This system turns that mark into
                      rules a new member can follow on their first day.
                  </Text>
                  <Text as="p" type="article">
                    It is built on Astryx. Every page here is made from Astryx components wearing the BIHZ theme, so the
                    rules travel: change the theme and every story, schedule and screen follows. Start with the
                    principles, then take what you need.
                  </Text>
                  <Text as="p" type="article">
                    <em>
                      Continued in{' '}
                      <Link href="#/principles" onClick={e => (e.preventDefault(), onNavigate('principles'))}>
                        Principles
                      </Link>
                      .
                    </em>
                  </Text>
                </Prose>
              </VStack>
              <VStack as="figure" gap={2} xstyle={styles.leadFigure}>
                <Logo tone="original" height={260} alt="The BIHZ Times logo master file: white art on black" />
                <Caption>
                  The master file. Every rendering of the logo, on paper or on screen, starts here.
                </Caption>
              </VStack>
            </VStack>
          </VStack>
        </Column>
        <Column span={4} isLast>
          <VStack gap={2}>
            <Text as="h2" type="section">
              In this edition
            </Text>
            <ul {...stylex.props(styles.index)}>
              {INDEX.map(item => (
                <li key={item.id} {...stylex.props(styles.indexItem)}>
                  <a
                    {...stylex.props(styles.indexLink)}
                    href={`#/${item.id}`}
                    onClick={e => {
                      e.preventDefault();
                      onNavigate(item.id);
                    }}>
                    <Text type="headline-sm">{item.title}</Text>
                    <Text type="supporting" color="secondary">
                      {item.line}
                    </Text>
                  </a>
                </li>
              ))}
            </ul>
          </VStack>
        </Column>
      </Columns>

      <Divider variant="strong" />

      <Columns label="Two voices">
        <Column span={4} isFirst>
          <Story
            headline="Times is black and white. BIHZ is blue."
            deck="The club's journalism is printed in ink. When the school itself speaks, in notices, ASA times and the channel frame, it uses BIHZ blue. Readers can see whether a piece comes from the club or from the school."
            href="#/color"
            onNavigate={() => onNavigate('color')}
          />
        </Column>
        <Column span={4}>
          <Story
            headline="New York for reading, a typewriter for the clock"
            deck="Every headline and paragraph is set in New York, Apple's serif, with Source Serif 4 on other devices. The typewriter from the wordmark keeps time: runtimes, schedules, timecodes."
            href="#/type"
            onNavigate={() => onNavigate('type')}
          />
        </Column>
        <Column span={4} isLast>
          <Story
            headline="The film strip is the only ornament"
            deck="Hairlines separate stories, a double rule closes the masthead, and the sprocket rule from the logo divides the page once, under the masthead. Film frames carry their own perforations. Nothing else decorates the page."
            href="#/layout"
            onNavigate={() => onNavigate('layout')}
          />
        </Column>
      </Columns>

      <Divider variant="strong" />

      <Columns label="From the school and the screen">
        <Column span={5} isFirst>
          <VStack gap={5}>
            <Notice title="Robotics moves to Room 204 today" from="From the ASA office">
              The workshop is closed for a safety check. Sessions resume there on Monday.
            </Notice>
            <Schedule caption="After school today" items={asa.slice(0, 4)} />
            <Text type="caption">{SAMPLE_NOTE}</Text>
          </VStack>
        </Column>
        <Column span={7} isLast>
          <VStack gap={4}>
            <Text as="h2" type="headline">
              Now showing
            </Text>
            <Grid columns={{minWidth: 200, max: 3}} gap={4}>
              {films.map(f => (
                <VStack key={f.title} gap={2}>
                  <FilmFrame title={f.title} runtime={f.runtime} reel={f.reel} size="sm" />
                  <Text type="supporting" color="secondary">
                    {f.logline}
                  </Text>
                </VStack>
              ))}
            </Grid>
            <Text type="caption">Title cards stand in until real stills exist. {SAMPLE_NOTE}</Text>
          </VStack>
        </Column>
      </Columns>

      <Divider variant="strong" />

      <Columns label="Start">
        <Column span={6} isFirst>
          <VStack gap={3}>
            <Text as="h2" type="headline">
              Start a page
            </Text>
            <Prose>
              <Text as="p" type="article" color="secondary">
                Install Astryx, run npx astryx theme add bihz, import the styles once, and wrap the app in the BIHZ theme. From then on,
                build with Astryx components and the editorial text types.
              </Text>
            </Prose>
          </VStack>
        </Column>
        <Column span={6} isLast>
          <CodeBlock
            width="100%"
            language="tsx"
            title="main.tsx"
            code={`import '@astryxdesign/core/reset.css';
import '@astryxdesign/core/astryx.css';
import {Theme} from '@astryxdesign/core/theme';
import {Text} from '@astryxdesign/core/Text';
import {themes} from './astryx-themes';

<Theme theme={themes.bihz} mode="light">
  <Text as="h1" type="headline-xl">Your headline</Text>
</Theme>`}
          />
        </Column>
      </Columns>
    </VStack>
  );
}
