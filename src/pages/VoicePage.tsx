import {Text} from '@astryxdesign/core/Text';
import {Table} from '@astryxdesign/core/Table';
import {DocPage, DocSection} from '../docs/DocPage';
import {DoDont, DoDontPair} from '../docs/kit';

export function VoicePage(_: {onNavigate: (id: string) => void}) {
  return (
    <DocPage title="Voice" deck="Plain, exact, fair, a little dry.">
      <DocSection id="v-headlines" title="Headlines" intro="Sentence case, under 70 characters, no full stop.">
        <DoDontPair>
          <DoDont kind="do" note="Cafeteria line moves faster after students redraw the map" />
          <DoDont kind="dont" note="You Won’t Believe What Happened to the Lunch Line!" />
          <DoDont kind="do" note="Robotics team loses twice, finds the broken axle, wins the third" />
          <DoDont kind="dont" note="Robotics: A Journey of Resilience, Innovation and Teamwork" />
        </DoDontPair>
      </DocSection>

      <DocSection id="v-ui" title="Interface">
        <Table
          density="compact"
          data={[
            {where: 'Button', yes: 'Send pitch', no: 'Submit'},
            {where: 'Result', yes: 'Pitch sent', no: 'Success!'},
            {where: 'Link', yes: 'See every club film', no: 'Click here →'},
            {where: 'Error', yes: 'Enter a full school email.', no: 'Oops! Something went wrong.'},
            {where: 'Empty', yes: 'No drafts yet.', no: 'Nothing to see here!'},
            {where: 'Label', yes: 'Now showing', no: 'NOW SHOWING'},
          ]}
          columns={[
            {key: 'where', header: ''},
            {key: 'yes', header: 'Write'},
            {key: 'no', header: 'Not', renderCell: r => <Text type="body" color="secondary"><s>{r.no}</s></Text>},
          ]}
        />
      </DocSection>

      <DocSection id="v-style" title="House style" intro="Otherwise, AP style.">
        <Table
          density="compact"
          data={[
            {topic: 'Dates', example: 'Dec. 14, 2026'},
            {topic: 'Times in text', example: '3:30 p.m.'},
            {topic: 'Times in tables', example: '15:30'},
            {topic: 'Numbers', example: 'four speakers; 40 chairs'},
            {topic: 'Titles of people', example: 'Ms. Chen, the art teacher'},
            {topic: 'Quotes', example: '“Nobody minded standing,” she said.'},
            {topic: 'Ranges', example: '15:30–16:30'},
            {topic: 'Lists', example: 'news, features, and film'},
            {topic: 'Film titles', example: <em>The Long Hallway</em>},
            {topic: 'Runtime', example: '6:40'},
            {topic: 'Credits', example: 'Directed by Ana Ruiz'},
          ]}
          columns={[
            {key: 'topic', header: ''},
            {key: 'example', header: 'Write'},
          ]}
        />
      </DocSection>

      <DocSection id="v-words" title="Words">
        <Table
          density="compact"
          data={[
            {use: 'BIHZ Times', avoid: 'Bihz Times, BIHZ TIMES'},
            {use: 'BIHZ TV', avoid: 'the TV channel'},
            {use: 'after-school activities (ASA)', avoid: 'extracurriculars'},
            {use: 'film desk', avoid: 'video team'},
            {use: 'screening', avoid: 'watch party'},
            {use: 'member', avoid: 'staffer, creator'},
            {use: 'pitch', avoid: 'submission'},
          ]}
          columns={[
            {key: 'use', header: 'Use'},
            {key: 'avoid', header: 'Not', renderCell: r => <Text type="body" color="secondary"><s>{r.avoid}</s></Text>},
          ]}
        />
      </DocSection>
    </DocPage>
  );
}
