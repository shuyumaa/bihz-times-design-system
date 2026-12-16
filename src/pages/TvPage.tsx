import {useCallback, useState} from 'react';
import {Text} from '@astryxdesign/core/Text';
import {VStack} from '@astryxdesign/core/Stack';
import {Button} from '@astryxdesign/core/Button';
import {Table} from '@astryxdesign/core/Table';
import {Grid} from '@astryxdesign/core/Grid';
import {Caption} from '../brand/Caption';
import {DocPage, DocSection, Prose} from '../docs/DocPage';
import {DoDont, DoDontPair, Example, Facts} from '../docs/kit';
import {TvChannel, type TvSlide, type TvState} from '../brand/TvChannel';
import {asa, films, stories, tickerItems, SAMPLE_NOTE} from '../content/samples';

const slides: TvSlide[] = [
  {kind: 'film', title: films[0].title, runtime: films[0].runtime, reel: films[0].reel, line: films[0].logline},
  {kind: 'story', headline: stories.lead.headline, deck: 'Forty chairs, a borrowed projector and a bedsheet screen.', credit: 'By the News Desk'},
  {
    kind: 'notice',
    title: 'Exam week: library open until 6 p.m.',
    body: 'Monday to Thursday. Quiet floor upstairs; group rooms book at the front desk.',
    from: 'From the school office',
  },
  {kind: 'film', title: films[2].title, runtime: films[2].runtime, reel: films[2].reel, line: films[2].logline},
];

// Fixed times for the still frames, so the gallery shows the hour each state belongs to.
const at = (h: number, m: number) => new Date(2026, 11, 16, h, m);

const breaking: TvState = {
  kind: 'breaking',
  title: 'Winter concert moves to the gym',
  body: 'The auditorium heating has failed. Tonight’s concert starts at the same time in the gym. Enter by the north doors.',
  from: 'From the principal’s office',
  until: '19:30',
};

const standby: TvState = {
  kind: 'standby',
  backAt: '07:30',
  firstUp: (
    <>
      First up tomorrow: the morning notices, then <i>The Long Hallway</i> at 07:45.
    </>
  ),
};

const LOOP = [
  {n: '1', slide: 'The Long Hallway', kind: 'Film', why: 'A screening today, so the film leads.'},
  {n: '2', slide: 'Film club turns the library into a screening room', kind: 'Story', why: 'The lead story from the front page.'},
  {n: '3', slide: 'Exam week: library open until 6 p.m.', kind: 'Notice', why: 'The school speaking. Never two notices in a row.'},
  {n: '4', slide: 'Night Bus', kind: 'Film', why: 'This week’s other screening.'},
];

const DAY = [
  {time: '07:00–07:30', state: 'Standby', what: 'Logo, clock and “Back at 07:30.” Nothing moves.'},
  {time: '07:30–08:10', state: 'Programme', what: 'Morning notices lead the loop; the rail shows today’s activities.'},
  {time: '08:10–15:20', state: 'Programme', what: 'The normal loop. The ticker carries the day’s headlines.'},
  {time: '15:20–17:00', state: 'Programme', what: 'After-school hours. The current activity sits on the blue Now row.'},
  {time: 'Any time', state: 'Breaking', what: 'Only for school news that changes where people go in the next hour.'},
  {time: '17:00–07:00', state: 'Standby', what: 'Overnight. Switch the display off if the school allows it.'},
];

const outline = [
  {id: 'channel', label: 'The channel'},
  {id: 'states', label: 'Screen states'},
  {id: 'day', label: 'The broadcast day'},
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

      <DocSection
        id="states"
        title="Screen states"
        intro="The channel shows one of three states. Each frame below is a still of the real component at the hour it belongs to.">
        <Grid columns={{minWidth: 340, max: 2}} gap={6}>
          <VStack as="figure" gap={2}>
            <TvChannel slides={slides} schedule={asa} headlines={tickerItems} isStill at={at(15, 42)} startAt={2} />
            <Caption>Programme, 15:42. A school notice on the stage, on a blue ground. Debate Society is on now; Robotics has moved rooms.</Caption>
          </VStack>
          <VStack as="figure" gap={2}>
            <TvChannel slides={slides} schedule={asa} headlines={tickerItems} state={breaking} isStill at={at(16, 5)} />
            <Caption>Breaking, 16:05. Safelight takes the stage and the rail until the time shown; the ticker label reads Live.</Caption>
          </VStack>
          <VStack as="figure" gap={2}>
            <TvChannel slides={slides} schedule={[]} headlines={tickerItems} isStill at={at(9, 10)} startAt={1} />
            <Caption>Programme with no activities, 09:10. The rail says so plainly and points to the week’s timetable.</Caption>
          </VStack>
          <VStack as="figure" gap={2}>
            <TvChannel slides={slides} schedule={asa} headlines={tickerItems} state={standby} isStill at={at(6, 48)} />
            <Caption>Standby, 06:48. Logo, clock and when the channel returns. No band, no ticker, nothing moving.</Caption>
          </VStack>
        </Grid>
        <Facts
          rows={[
            ['Programme', 'The loop of slides, the schedule rail and the ticker. The channel spends most of the day here.'],
            ['Breaking', 'Red ground, white type, one message: what changed, who says so, and until when. The duty editor starts it and ends it; it never runs for more than one event.'],
            ['Standby', 'Outside school hours. Black, with the logo and a clock that turns over each minute, so the screen still says it is working.'],
          ]}
        />
      </DocSection>

      <DocSection
        id="day"
        title="The broadcast day"
        intro="When each state runs, and what one loop of the programme contains.">
        <Table
          density="compact"
          data={DAY}
          columns={[
            {key: 'time', header: 'Time', renderCell: r => <Text type="timecode">{r.time}</Text>},
            {key: 'state', header: 'State'},
            {key: 'what', header: 'What shows'},
          ]}
        />
        <Table
          density="compact"
          data={LOOP}
          columns={[
            {key: 'n', header: 'Slide', renderCell: r => <Text type="timecode">{r.n}</Text>},
            {key: 'slide', header: 'Content'},
            {key: 'kind', header: 'Kind'},
            {key: 'why', header: 'Why it sits there'},
          ]}
        />
        <Text type="supporting" color="secondary">
          Four slides at 12 seconds each make a 48-second loop. {SAMPLE_NOTE}
        </Text>
      </DocSection>

      <DocSection id="anatomy" title="Anatomy" intro="Four regions, fixed. Members change what is in them, never where they sit.">
        <Facts
          rows={[
            ['Top band', 'BIHZ blue, 120 px. Logo in paper tone, the channel name, the date in words and the time in 24-hour figures. Nothing else lives here.'],
            ['Stage', 'Left, about two thirds. One slide at a time: a film title card, a story, or a school notice. The page counter sits beneath it so a passer-by knows more is coming.'],
            ['Schedule rail', 'Right, 600 px. After-school activities for today, in time order. The current one sits on a solid blue row marked Now; a room change sits on a red tag.'],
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
            {rule: 'Smallest type', value: '28 px at 1080p', why: 'Set for a screen read from the far side of a corridor. Test it from there before a slide goes up.'},
            {rule: 'Headlines', value: '56–76 px, bold serif', why: 'Two lines at most. Balance the break.'},
            {rule: 'Safe margin', value: '96 px each side, 5%', why: 'Some panels crop their edges. Nothing important goes outside it.'},
            {rule: 'Words per slide', value: '30 at most', why: 'People read the screen while walking past. Fewer words let them finish a slide.'},
            {rule: 'Contrast', value: '7:1 or better', why: 'Hallway light and glare reduce contrast on a wall screen. Every pair on the channel is 7:1 or better.'},
            {rule: 'Motion', value: 'Ticker only', why: 'Slides cut; they do not slide, fade in or zoom. Standby does not move at all.'},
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
            Breaking school news, such as a closure or a room change for an event that is about to start, replaces the stage and the rail until it is over, and the ticker label turns to Live. It is the only time red covers a large area of the screen.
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
  state={{kind: 'programme'}} // or breaking, or standby
  isFullscreen
/>`}>
          <Text type="body">
            Open the page and press Open full screen; the channel fills the display and Esc leaves it. Set the computer never to sleep. Update the schedule by noon each day; the club’s duty editor owns it.
          </Text>
        </Example>
      </DocSection>
    </DocPage>
  );
}
