import {useCallback, useState} from 'react';
import {Text} from '@astryxdesign/core/Text';
import {VStack} from '@astryxdesign/core/Stack';
import {Button} from '@astryxdesign/core/Button';
import {Table} from '@astryxdesign/core/Table';
import {Grid} from '@astryxdesign/core/Grid';
import {Caption} from '../brand/Caption';
import {DocPage, DocSection} from '../docs/DocPage';
import {Facts} from '../docs/kit';
import {TvChannel, type TvSlide, type TvState} from '../brand/TvChannel';
import {asa, films, stories, tickerItems} from '../content/samples';

const slides: TvSlide[] = [
  {kind: 'film', title: films[0].title, runtime: films[0].runtime, reel: films[0].reel, line: films[0].logline},
  {kind: 'story', headline: stories.lead.headline, deck: 'Forty chairs, a borrowed projector and a bedsheet screen.', credit: 'By the News Desk'},
  {
    kind: 'notice',
    title: 'Exam week: library open until 6 p.m.',
    body: 'Monday to Thursday.',
    from: 'From the school office',
  },
  {kind: 'film', title: films[2].title, runtime: films[2].runtime, reel: films[2].reel, line: films[2].logline},
];

// Fixed times for the still frames, so the gallery shows the hour each state belongs to.
const at = (h: number, m: number) => new Date(2026, 11, 16, h, m);

const breaking: TvState = {
  kind: 'breaking',
  title: 'Winter concert moves to the gym',
  body: 'Same time. Enter by the north doors.',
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

const DAY = [
  {time: '07:00', state: 'Standby'},
  {time: '07:30', state: 'Programme'},
  {time: 'Any time', state: 'Breaking'},
  {time: '17:00', state: 'Standby'},
];

const STATES = [
  {caption: 'Programme, 15:42', node: <TvChannel slides={slides} schedule={asa} headlines={tickerItems} isStill at={at(15, 42)} startAt={2} />},
  {caption: 'Breaking, 16:05', node: <TvChannel slides={slides} schedule={asa} headlines={tickerItems} state={breaking} isStill at={at(16, 5)} />},
  {caption: 'No activities, 09:10', node: <TvChannel slides={slides} schedule={[]} headlines={tickerItems} isStill at={at(9, 10)} startAt={1} />},
  {caption: 'Standby, 06:48', node: <TvChannel slides={slides} schedule={asa} headlines={tickerItems} state={standby} isStill at={at(6, 48)} />},
];

export function TvPage(_: {onNavigate: (id: string) => void}) {
  const [isFull, setFull] = useState(false);
  const exit = useCallback(() => setFull(false), []);
  return (
    <DocPage title="BIHZ TV" deck="The hallway screen. Slides left, after-school schedule right, headlines below.">
      <VStack gap={3} hAlign="start">
        <TvChannel slides={slides} schedule={asa} headlines={tickerItems} isFullscreen={isFull} onExit={exit} />
        <Button label="Open full screen" variant="secondary" onClick={() => setFull(true)} />
      </VStack>

      <DocSection id="states" title="States">
        <Grid columns={{minWidth: 440, max: 2}} gap={8}>
          {STATES.map(st => (
            <VStack key={st.caption} as="figure" gap={2}>
              {st.node}
              <Caption>{st.caption}</Caption>
            </VStack>
          ))}
        </Grid>
      </DocSection>

      <DocSection id="wall" title="On the wall">
        <Facts
          rows={[
            ['Smallest type', '28 px'],
            ['Words per slide', '30 at most'],
            ['Each slide', '12 s, then cut'],
            ['Contrast', '7:1 or better'],
            ['Motion', 'Ticker only'],
          ]}
        />
      </DocSection>

      <DocSection id="day" title="The day">
        <Table
          density="compact"
          data={DAY}
          columns={[
            {key: 'time', header: 'From', renderCell: r => <Text type="timecode">{r.time}</Text>},
            {key: 'state', header: 'State'},
          ]}
        />
      </DocSection>
    </DocPage>
  );
}
