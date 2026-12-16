import {useState} from 'react';
import * as stylex from '@stylexjs/stylex';
import {Text} from '@astryxdesign/core/Text';
import {VStack, HStack} from '@astryxdesign/core/Stack';
import {Grid} from '@astryxdesign/core/Grid';
import {Button} from '@astryxdesign/core/Button';
import {Badge} from '@astryxdesign/core/Badge';
import {Link} from '@astryxdesign/core/Link';
import {Blockquote} from '@astryxdesign/core/Blockquote';
import {TextInput} from '@astryxdesign/core/TextInput';
import {TextArea} from '@astryxdesign/core/TextArea';
import {Selector} from '@astryxdesign/core/Selector';
import {CheckboxInput} from '@astryxdesign/core/CheckboxInput';
import {Banner} from '@astryxdesign/core/Banner';
import {EmptyState} from '@astryxdesign/core/EmptyState';
import {Divider} from '@astryxdesign/core/Divider';
import {Table} from '@astryxdesign/core/Table';
import {Icon} from '@astryxdesign/core/Icon';
import {FilmIcon, MagnifyingGlassIcon} from '@heroicons/react/24/outline';
import {DocPage, DocSection, Prose} from '../docs/DocPage';
import {Example, Facts, DoDont, DoDontPair} from '../docs/kit';
import {Story} from '../brand/Story';
import {Byline} from '../brand/Byline';
import {Caption} from '../brand/Caption';
import {FilmFrame} from '../brand/FilmFrame';
import {Notice} from '../brand/Notice';
import {Schedule} from '../brand/Schedule';
import {Columns, Column} from '../brand/Columns';
import {ScreeningPoster, NoticePoster, SocialPost, SocialStory} from '../brand/Posters';
import {stories, films, asa, SAMPLE_NOTE} from '../content/samples';

const OUTLINE = [
  {id: 'p-article', label: 'Article', level: 2 as const},
  {id: 'p-film', label: 'Film page', level: 2 as const},
  {id: 'p-section', label: 'Section front', level: 2 as const},
  {id: 'p-submit', label: 'Submit a story', level: 2 as const},
  {id: 'p-corrections', label: 'Corrections', level: 2 as const},
  {id: 'p-states', label: 'Empty and error states', level: 2 as const},
  {id: 'p-formats', label: 'Print and social', level: 2 as const},
];

const styles = stylex.create({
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
  photo: {
    aspectRatio: '3 / 2',
    width: '100%',
    backgroundColor: 'var(--color-background-muted)',
    boxShadow: 'inset 0 0 0 1px var(--color-border)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  figure: {margin: 0, display: 'flex', flexDirection: 'column', gap: 'var(--spacing-2)'},
  correction: {
    paddingBlockStart: 'var(--spacing-3)',
    borderBlockStartWidth: '1px',
    borderBlockStartStyle: 'solid',
    borderBlockStartColor: 'var(--color-border)',
  },
});

function PhotoSlot({label}: {label: string}) {
  return (
    <figure {...stylex.props(styles.figure)}>
      <VStack xstyle={styles.photo} aria-hidden="true">
        <Text type="caption">Photo: 3:2, at least 1600 px wide</Text>
      </VStack>
      <Caption credit="Photo by a club member">{label}</Caption>
    </figure>
  );
}

export function PatternsPage(_: {onNavigate: (id: string) => void}) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [desk, setDesk] = useState('news');
  const [pitch, setPitch] = useState('');
  const [hasRights, setRights] = useState(false);
  const [sent, setSent] = useState<null | 'ok' | 'invalid'>(null);

  const emailError = sent === 'invalid' && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email);
  const pitchError = sent === 'invalid' && pitch.trim().length < 20;
  const nameError = sent === 'invalid' && name.trim() === '';

  function submit() {
    const ok = name.trim() !== '' && /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) && pitch.trim().length >= 20 && hasRights;
    setSent(ok ? 'ok' : 'invalid');
  }

  return (
    <DocPage
      title="Pages"
      deck="Whole pages, assembled from the components. Start every new page from one of these and change the content, not the frame."
      outline={OUTLINE}>
      <DocSection
        id="p-article"
        title="Article"
        intro="The page most readers see. One column at reading measure, the headline doing the work, nothing beside the text that competes with it.">
        <Example title="Article template">
          <VStack as="article" gap={5} maxWidth="var(--bihz-measure)">
            <VStack gap={3}>
              <HStack gap={2}>
                <Badge label="Film" variant="neutral" />
              </HStack>
              <Text as="h1" type="headline-xl" display="block">
                {stories.lead.headline}
              </Text>
              <Text as="p" type="deck">
                {stories.lead.deck}
              </Text>
              <Byline {...stories.lead.byline} />
            </VStack>
            <PhotoSlot label="The library’s reading room, set for forty, an hour before the doors opened." />
            <Text as="p" type="article" xstyle={styles.dropcap}>
              The projector came from the science department and the screen was a bedsheet, ironed twice. By 3:45 p.m. every chair in the reading room was taken, and the club’s first premiere had a standing crowd before the lights went down.
            </Text>
            <Text as="p" type="article">
              Members spent two weeks on the problem nobody in the audience would notice if it went right: sound. A library is built to swallow noise. The fix was four borrowed speakers and a rug from the drama store.
            </Text>
            <Blockquote cite="Sample quote. Real stories name the speaker.">
              We had forty chairs and sixty people. Nobody minded standing.
            </Blockquote>
            <Text as="p" type="article">
              The next screening is planned for the spring. The club says it will ask for a bigger room, and keep the rug.
            </Text>
            <VStack gap={1} xstyle={styles.correction}>
              <Text type="supporting">
                <em>{SAMPLE_NOTE}</em>
              </Text>
            </VStack>
          </VStack>
        </Example>
        <Facts
          rows={[
            ['Order', 'Section badge, headline, deck, byline, lead photo, body. Never move the byline below the photo.'],
            ['Measure', '68 characters. The body never runs wider, even on a desktop.'],
            ['Drop cap', 'First paragraph of features and the lead story only. News briefs start plain.'],
            ['Pull quote', 'At most one per 600 words, from someone named in the story.'],
            ['End of story', 'Corrections, then the desk credit. No “related stories” carousel, no share-button row.'],
          ]}
        />
      </DocSection>

      <DocSection
        id="p-film"
        title="Film page"
        intro="Every club film gets one. The title card leads, because the film is the work; credits read like the end of a film, not a team page.">
        <Example title="Film page template">
          <Columns label="Film page sample">
            <Column span={7} isFirst>
              <VStack gap={4}>
                <FilmFrame title={films[0].title} runtime={films[0].runtime} reel={films[0].reel} size="lg" />
                <Text as="h1" type="headline" display="block">
                  <em>{films[0].title}</em>
                </Text>
                <Text as="p" type="deck">
                  {films[0].logline}
                </Text>
                <HStack gap={3} wrap="wrap">
                  <Button label="Watch the film" variant="primary" />
                  <Button label="Read the making-of" variant="secondary" />
                </HStack>
              </VStack>
            </Column>
            <Column span={5} isLast>
              <VStack gap={5}>
                <VStack gap={2}>
                  <Text as="h2" type="headline-sm" display="block">
                    Credits
                  </Text>
                  <Facts
                    rows={[
                      ['Directed by', 'A club member'],
                      ['Camera', 'Two club members'],
                      ['Sound', 'A club member'],
                      ['Edited by', 'The film desk'],
                      ['Runtime', '6 min 40 s'],
                    ]}
                  />
                </VStack>
                <Schedule
                  caption="Screenings"
                  items={[
                    {time: 'Fri 15:30', activity: 'Premiere', place: 'Library reading room'},
                    {time: 'Mon 12:40', activity: 'Lunch screening', place: 'Media Lab'},
                  ]}
                />
              </VStack>
            </Column>
          </Columns>
        </Example>
        <DoDontPair>
          <DoDont kind="do" note="Set film titles in italics in running text and on the film page headline." />
          <DoDont kind="dont" note="Use a still from the film as a background with text laid over it. The title card is the poster." />
        </DoDontPair>
      </DocSection>

      <DocSection
        id="p-section"
        title="Section front"
        intro="News, Features, Sports, Film. A lead, two seconds, then briefs, with column rules between them. The newest is not always the lead; the editor decides.">
        <Example title="Section front template">
          <VStack gap={4}>
            <Text as="h1" type="headline-xl" display="block">
              News
            </Text>
            <Divider variant="strong" />
            <Columns label="News section sample">
              <Column span={6} isFirst>
                <Story variant="lead" headline={stories.lead.headline} deck={stories.lead.deck} byline={stories.lead.byline} href="#/patterns" level={2} />
              </Column>
              <Column span={3}>
                <VStack gap={5}>
                  <Story headline={stories.second.headline} deck={stories.second.deck} byline={stories.second.byline} href="#/patterns" level={3} />
                  <Story headline={stories.third.headline} deck={stories.third.deck} byline={stories.third.byline} href="#/patterns" level={3} />
                </VStack>
              </Column>
              <Column span={3} isLast>
                <VStack gap={4}>
                  <Notice title="Exam week hours" from="From the school office">
                    The library stays open until 6 p.m., Monday to Thursday.
                  </Notice>
                  {stories.briefs.map(b => (
                    <Story key={b.headline} variant="brief" headline={b.headline} deck={b.deck} href="#/patterns" level={3} />
                  ))}
                </VStack>
              </Column>
            </Columns>
          </VStack>
        </Example>
      </DocSection>

      <DocSection
        id="p-submit"
        title="Submit a story"
        intro="Any student can pitch. The form asks for what an editor needs to say yes, and every error says how to fix it. Try sending it empty.">
        <Example title="Pitch form">
          <VStack as="form" gap={5} maxWidth="40rem" onSubmit={e => (e.preventDefault(), submit())}>
            {sent === 'ok' ? (
              <Banner status="success" title="Pitch sent" description="An editor from the desk you chose will reply within two school days." collapsible={false} />
            ) : null}
            {sent === 'invalid' ? (
              <Banner status="error" title="Your pitch wasn’t sent" description="Fix the fields marked below, then send it again." collapsible={false} />
            ) : null}
            <TextInput
              label="Your name"
              value={name}
              onChange={setName}
              isRequired
              status={nameError ? {type: 'error', message: 'Enter your name so the editor can reply to you.'} : undefined}
            />
            <TextInput
              label="School email"
              value={email}
              onChange={setEmail}
              isRequired
              status={emailError ? {type: 'error', message: 'Enter a full school email, like ana.ruiz@school.edu.'} : undefined}
            />
            <Selector
              label="Desk"
              value={desk}
              onChange={v => setDesk(v ?? 'news')}
              options={[
                {value: 'news', label: 'News'},
                {value: 'features', label: 'Features'},
                {value: 'sports', label: 'Sports'},
                {value: 'film', label: 'Film'},
              ]}
            />
            <TextArea
              label="Your pitch"
              value={pitch}
              onChange={setPitch}
              isRequired
              description="Two or three sentences: what happened, and why readers should care."
              status={pitchError ? {type: 'error', message: 'Write at least one full sentence, 20 characters or more.'} : undefined}
            />
            <CheckboxInput label="I took, or have permission to use, every photo I send" value={hasRights} onChange={setRights} />
            <HStack gap={3}>
              <Button label="Send pitch" variant="primary" type="submit" />
            </HStack>
          </VStack>
        </Example>
        <Facts
          rows={[
            ['Button', 'Names the action: Send pitch. The confirmation repeats it: Pitch sent.'],
            ['Errors', 'Shown after the first send, beside the field, with the fix. A summary banner sits at the top so a screen reader hears it first.'],
            ['Required', 'Marked on the label. Optional fields say “optional”; required is the default.'],
          ]}
        />
      </DocSection>

      <DocSection
        id="p-corrections"
        title="Corrections"
        intro="Corrections go at the end of the story, dated, and say what was wrong.">
        <Example title="Correction note">
          <VStack gap={2} maxWidth="var(--bihz-measure)" xstyle={styles.correction}>
            <Text type="body">
              <strong>Correction, Dec. 15, 2026:</strong> An earlier version of this story gave the wrong room for the robotics build session. It is in Room 204, not Room 112.
            </Text>
          </VStack>
        </Example>
        <DoDontPair>
          <DoDont kind="do" note="Fix the text, then add a dated note that says what changed." />
          <DoDont kind="dont" note="Edit quietly, or write “updated” without saying what was wrong." />
        </DoDontPair>
      </DocSection>

      <DocSection
        id="p-states"
        title="Empty and error states"
        intro="Say what happened and what to do next, in the paper’s voice. No apologies, no illustrations, no jokes.">
        <Grid columns={{minWidth: 280, max: 2}} gap={5}>
          <Example title="No search results">
            <EmptyState
              icon={<Icon icon={MagnifyingGlassIcon} size="lg" />}
              title="No stories match “robtics”"
              description="Check the spelling, or search for a desk: News, Features, Sports, Film."
              actions={<Button label="Clear search" variant="secondary" />}
            />
          </Example>
          <Example title="No films yet">
            <EmptyState
              icon={<Icon icon={FilmIcon} size="lg" />}
              title="No films this term"
              description="Films appear here after their premiere. Pitch one to the film desk."
              actions={<Button label="Pitch a film" variant="primary" />}
            />
          </Example>
          <Example title="Page not found">
            <VStack gap={3}>
              <Text as="h2" type="headline" display="block">
                This page isn’t in the paper
              </Text>
              <Text as="p" type="body">
                The link may be old, or the story was moved. Try the front page or search the archive.
              </Text>
              <HStack gap={3} wrap="wrap">
                <Button label="Go to the front page" variant="primary" />
                <Button label="Search the archive" variant="ghost" />
              </HStack>
            </VStack>
          </Example>
          <Example title="Film won’t play">
            <Banner
              status="error"
              title="The film didn’t load"
              description="The school network may be blocking video. Try again, or watch it in the Media Lab."
              collapsible={false}
            />
          </Example>
        </Grid>
      </DocSection>

      <DocSection
        id="p-formats"
        title="Print and social"
        intro="The same system, off the screen. Each piece below is drawn at its real size and scaled to fit; the components are in src/brand/Posters.tsx.">
        <Grid columns={{minWidth: 220, max: 4}} gap={6}>
          <VStack as="figure" gap={2} xstyle={styles.figure}>
            <ScreeningPoster
              title={films[0].title}
              runtime={films[0].runtime}
              reel={films[0].reel}
              when={'Friday, Dec.\u00a018, 3:30\u00a0p.m.'}
              where="Library reading room"
              line={films[0].logline}
              entry="Free. Forty seats, first come."
            />
            <Caption>Screening poster, A3. Black and white: the film is the club’s work.</Caption>
          </VStack>
          <VStack as="figure" gap={2} xstyle={styles.figure}>
            <NoticePoster
              title="Robotics moves to Room 204"
              body="The workshop is closed for a safety check. Build sessions meet in Room 204 until it reopens."
              facts={[
                ['When', 'Mon–Thu, 15:40'],
                ['Where', 'Room 204'],
                ['Until', 'Further notice'],
              ]}
              from="From the ASA office"
              posted="Dec. 14, 2026"
            />
            <Caption>Notice poster, A4. Solid BIHZ blue: the school speaking, so no club logo.</Caption>
          </VStack>
          <VStack as="figure" gap={2} xstyle={styles.figure}>
            <SocialPost headline={stories.second.headline} deck={stories.second.deck} credit="By the Features Desk" />
            <Caption>Social post, 1080 × 1350. The nameplate and its double rule, then one story.</Caption>
          </VStack>
          <VStack as="figure" gap={2} xstyle={styles.figure}>
            <SocialStory
              title={films[0].title}
              runtime={films[0].runtime}
              reel={films[0].reel}
              when="Friday, 3:30 p.m."
              where="Library reading room"
              line={films[0].logline}
            />
            <Caption>Social story, 1080 × 1920. The keyline marks where the link sticker goes.</Caption>
          </VStack>
        </Grid>
        <Table
          density="compact"
          data={[
            {format: 'Screening poster', size: 'A3 portrait', rules: 'Sprocket strip top and bottom, the title card, “A BIHZ Times film,” then day, time and room in large serif. Logo bottom right.'},
            {format: 'Notice poster', size: 'A4 portrait', rules: 'Solid BIHZ blue, white serif. Headline, one sentence, then When and Where in the typewriter. Credit last.'},
            {format: 'Social post', size: '1080 × 1350', rules: 'White. Logo and double rule at the top, headline, deck, desk credit. No stickers, no gradient, no photo filters.'},
            {format: 'Social story', size: '1080 × 1920', rules: 'The Screening Room. Logo, title card, day and room. Keep the bottom 300 px clear for the link sticker.'},
            {format: 'Print edition', size: 'A4, two columns', rules: 'Masthead from the site, 10.5 pt serif body, column rule between.'},
          ]}
          columns={[
            {key: 'format', header: 'Format'},
            {key: 'size', header: 'Size'},
            {key: 'rules', header: 'Rules'},
          ]}
        />
        <Prose>
          <Text as="p" type="article">
            When in doubt, print the page from this site. The print styles drop the section bar and the mode switch, keep the masthead, and set the article at 10.5 point. For the screen on the wall, see{' '}
            <Link href="#/tv">BIHZ TV</Link>.
          </Text>
        </Prose>
      </DocSection>
    </DocPage>
  );
}
