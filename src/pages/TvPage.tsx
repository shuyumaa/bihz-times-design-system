import {useCallback, useState} from 'react';
import {Text} from '@astryxdesign/core/Text';
import {VStack} from '@astryxdesign/core/Stack';
import {Button} from '@astryxdesign/core/Button';
import {Table} from '@astryxdesign/core/Table';
import {DocPage, DocSection, Prose} from '../docs/DocPage';
import {DoDont, DoDontPair, Example, Facts} from '../docs/kit';
import {TvChannel, type TvSlide} from '../brand/TvChannel';
import {asa, films, stories, tickerItems, SAMPLE_NOTE} from '../content/samples';

const slides: TvSlide[] = [
  {kind: 'film', title: films[0].title, runtime: films[0].runtime, reel: films[0].reel, line: films[0].logline},
  {kind: 'story', headline: stories.lead.headline, deck: stories.second.deck, credit: 'By the News Desk'},
  {
    kind: 'notice',
    title: 'Exam week: library open until 6 p.m.',
    body: 'Monday to Thursday. Quiet floor upstairs; group rooms book at the front desk.',
    from: 'From the school office',
  },
  {kind: 'film', title: films[2].title, runtime: films[2].runtime, reel: films[2].reel, line: films[2].logline},
];

const outline = [
  {id: 'channel', label: 'The channel'},
  {id: 'anatomy', label: 'Anatomy'},
  {id: 'distance', label: 'Reading at a distance'},
  {id: 'rotation', label: 'Rotation'},
  {id: 'slides', label: 'Slide kinds'},
  {id: 'running', label: 'Running it'},
].map(i => ({...i, level: 2 as const}));

export function TvPage(_: {onNavigate: (id: string) => void}) {
  const [isFull, setFull] = useState(false);
  const exit = useCallback(() => setFull(false), []);
  return (
    <DocPage
      title="BIHZ TV"
      deck="The hallway channel. One screen that runs all day: what's showing, what's on after school, and the headlines, readable from across the corridor."
      outline={outline}>
      <DocSection
        id="channel"
        title="The channel"
        intro="Drawn at 1920 by 1080 and scaled to fit, so this preview is the wall screen. The frame is BIHZ blue because the screen belongs to the school; what plays inside it is the Times, in black and white.">
        <TvChannel slides={slides} schedule={asa} headlines={tickerItems} isFullscreen={isFull} onExit={exit} />
        <VStack gap={2} hAlign="start">
          <Button label="Open full screen" variant="secondary" onClick={() => setFull(true)} />
          <Text type="caption">Esc leaves full screen. {SAMPLE_NOTE}</Text>
        </VStack>
      </DocSection>

      <DocSection id="anatomy" title="Anatomy" intro="Four regions, fixed. Members change what is in them, never where they sit.">
        <Facts
          rows={[
            ['Top band', 'BIHZ blue, 120 px. Logo in paper tone, the channel name, the date in words and the time in 24-hour figures. Nothing else lives here.'],
            ['Stage', 'Left, about two thirds. One slide at a time: a film title card, a story, or a school notice. The page counter sits beneath it so a passer-by knows more is coming.'],
            ['Schedule rail', 'Right, 600 px. After-school activities for today, in time order. The current one is washed blue and marked Now; a room change reads in safelight red.'],
            ['Ticker', 'Bottom, 96 px. Headlines crawl right to left behind a blue label. The crawl is the only thing on the screen that moves on its own.'],
            ['Controls', 'On the web, one Pause control below the picture stops both the slides and the ticker. On the wall there are no controls; Esc or the hidden exit button leaves full screen.'],
          ]}
        />
      </DocSection>

      <DocSection
        id="distance"
        title="Reading at a distance"
        intro="A hallway screen is read from three to six metres away, in passing, often over a shoulder. Every rule here comes from that.">
        <Table
          density="compact"
          data={[
            {rule: 'Smallest type', value: '28 px at 1080p', why: 'About the size of body text held at arm’s length, seen from four metres.'},
            {rule: 'Headlines', value: '56–76 px, bold serif', why: 'Two lines at most. Balance the break.'},
            {rule: 'Safe margin', value: '96 px each side, 5%', why: 'Some panels crop their edges. Nothing important goes outside it.'},
            {rule: 'Words per slide', value: '30 at most', why: 'Someone walking past reads for about eight seconds.'},
            {rule: 'Contrast', value: '7:1 or better', why: 'Hallway glare halves effective contrast. Pure black on white clears it.'},
            {rule: 'Motion', value: 'Ticker only', why: 'Slides cut; they do not slide, fade in or zoom.'},
          ]}
          columns={[
            {key: 'rule', header: 'Rule'},
            {key: 'value', header: 'Value'},
            {key: 'why', header: 'Why'},
          ]}
        />
      </DocSection>

      <DocSection id="rotation" title="Rotation" intro="Slides hold for 12 seconds and cut. A full loop should stay under two minutes, so anyone waiting by the screen sees all of it.">
        <Prose>
          <Text as="p" type="article">
            Order the loop the way a front page is ordered: the film first if there is a screening today, then the lead story, then notices. Never run two notices back to back; the stage would read as a bulletin board. The ticker carries everything that did not earn a slide.
          </Text>
          <Text as="p" type="article">
            Breaking school news, such as a closure or a room change for an event that is about to start, replaces the stage until it is over, and the ticker label turns to Live with a safelight dot. It is the only time red appears on the screen in a large area.
          </Text>
        </Prose>
      </DocSection>

      <DocSection id="slides" title="Slide kinds" intro="Three kinds cover everything the club runs. A fourth kind needs a proposal; see Contribute.">
        <Facts
          rows={[
            ['Film', 'A title card in typewriter on film, the runtime and reel number, and one line about the film. Use for screenings today or this week.'],
            ['Story', 'Headline, one sentence of deck, the desk credit. Written for the screen: shorter than the article’s own headline if it has to be.'],
            ['Notice', 'The school speaking, so it sits in solid BIHZ blue. Says who it is from, what happens, and when.'],
          ]}
        />
        <DoDontPair>
          <DoDont kind="do" note="One idea per slide, cut to the words someone can read while walking." />
          <DoDont kind="dont" note="Paste an article’s first paragraph onto a slide, or put two notices side by side." />
          <DoDont kind="do" note="Give times in 24-hour figures in the rail and in words in sentences: 15:30 on the schedule, 3:30 p.m. in a notice." />
          <DoDont kind="dont" note="Add a countdown, a progress bar or an animated transition. The ticker is the only motion." />
        </DoDontPair>
      </DocSection>

      <DocSection id="running" title="Running it" intro="The channel is a page in this site, so any computer with a browser and an HDMI cable can drive the screen.">
        <Example
          title="Mount the channel"
          code={`import {TvChannel} from './brand/TvChannel';

<TvChannel
  slides={slides}        // film, story and notice slides
  schedule={todayAsa}    // the after-school timetable
  headlines={headlines}  // ticker copy
  hold={12}              // seconds per slide
  isFullscreen
/>`}>
          <Text type="body">
            Open the page, press Open full screen, then the browser’s own full-screen key. Set the computer never to sleep. Update the schedule by noon each day; the club’s duty editor owns it.
          </Text>
        </Example>
      </DocSection>
    </DocPage>
  );
}
