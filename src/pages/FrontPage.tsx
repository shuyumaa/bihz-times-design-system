import * as stylex from '@stylexjs/stylex';
import {Text} from '@astryxdesign/core/Text';
import {VStack} from '@astryxdesign/core/Stack';
import {Grid} from '@astryxdesign/core/Grid';
import {Divider} from '@astryxdesign/core/Divider';
import {Columns, Column} from '../brand/Columns';
import {FilmFrame} from '../brand/FilmFrame';
import {Notice} from '../brand/Notice';
import {Schedule} from '../brand/Schedule';
import {Logo} from '../brand/Logo';
import {TvChannel, type TvSlide} from '../brand/TvChannel';
import {asa, films, tickerItems, SAMPLE_NOTE} from '../content/samples';

const styles = stylex.create({
  page: {
    maxWidth: 1440,
    width: '100%',
    marginInline: 'auto',
    paddingInline: {default: 'var(--spacing-8)', '@media (max-width: 760px)': 'var(--spacing-4)'},
    paddingBlock: 'var(--spacing-8)',
    display: 'flex',
    flexDirection: 'column',
    gap: 'var(--spacing-10)',
  },
  hero: {
    display: 'grid',
    gridTemplateColumns: {default: 'auto minmax(0, 1fr)', '@media (max-width: 900px)': '1fr'},
    gap: 'var(--spacing-10)',
    alignItems: 'center',
  },
  index: {
    margin: 0,
    padding: 0,
    listStyle: 'none',
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(10rem, 1fr))',
    columnGap: 'var(--spacing-6)',
  },
  indexItem: {
    borderBlockEndWidth: '1px',
    borderBlockEndStyle: 'solid',
    borderBlockEndColor: 'var(--color-border)',
  },
  indexLink: {
    display: 'block',
    paddingBlock: 'var(--spacing-3)',
    color: 'inherit',
    textDecoration: 'none',
    ':hover': {textDecoration: 'underline', textUnderlineOffset: '0.14em'},
    ':focus-visible': {outline: '2px solid var(--focus-outline-color)', outlineOffset: 3},
  },
});

const INDEX = [
  {id: 'brand', title: 'Brand'},
  {id: 'principles', title: 'Principles'},
  {id: 'color', title: 'Color'},
  {id: 'type', title: 'Type'},
  {id: 'layout', title: 'Layout'},
  {id: 'components', title: 'Components'},
  {id: 'patterns', title: 'Pages'},
  {id: 'tv', title: 'BIHZ TV'},
  {id: 'voice', title: 'Voice'},
];

const slides: TvSlide[] = [{kind: 'film', title: films[0].title, runtime: films[0].runtime, reel: films[0].reel, line: films[0].logline}];

export function FrontPage({onNavigate}: {onNavigate: (id: string) => void}) {
  return (
    <VStack xstyle={styles.page}>
      <section {...stylex.props(styles.hero)} aria-labelledby="front-title">
        <Logo tone="original" height={340} alt="The BIHZ Times logo" />
        <VStack gap={5}>
          <Text as="h1" type="headline-xl" display="block" id="front-title">
            BIHZ Times design system
          </Text>
          <Text as="p" type="deck">
            For the paper, the films and the hallway TV.
          </Text>
          <nav aria-label="Sections">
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
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </VStack>
      </section>

      <Divider variant="strong" />

      <TvChannel slides={slides} schedule={asa} headlines={tickerItems} isStill at={new Date(2026, 11, 16, 15, 42)} />

      <Divider variant="strong" />

      <Columns label="Parts">
        <Column span={5} isFirst>
          <VStack gap={5}>
            <Notice title="Robotics moves to Room 204 today" from="From the ASA office">
              The workshop is closed for a safety check.
            </Notice>
            <Schedule caption="After school today" items={asa.slice(0, 4)} />
          </VStack>
        </Column>
        <Column span={7} isLast>
          <Grid columns={{minWidth: 260, max: 2}} gap={5}>
            {films.slice(0, 2).map(f => (
              <FilmFrame key={f.title} title={f.title} runtime={f.runtime} reel={f.reel} size="lg" />
            ))}
          </Grid>
        </Column>
      </Columns>
      <Text type="caption">{SAMPLE_NOTE}</Text>
    </VStack>
  );
}
