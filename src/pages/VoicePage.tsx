import {Text} from '@astryxdesign/core/Text';
import {Table} from '@astryxdesign/core/Table';
import {DocPage, DocSection, Prose} from '../docs/DocPage';
import {DoDont, DoDontPair, Facts} from '../docs/kit';

const OUTLINE = [
  {id: 'v-voice', label: 'How we sound', level: 2 as const},
  {id: 'v-headlines', label: 'Headlines and decks', level: 2 as const},
  {id: 'v-style', label: 'House style', level: 2 as const},
  {id: 'v-film', label: 'Films and credits', level: 2 as const},
  {id: 'v-ui', label: 'Interface copy', level: 2 as const},
  {id: 'v-words', label: 'Word list', level: 2 as const},
];

export function VoicePage(_: {onNavigate: (id: string) => void}) {
  return (
    <DocPage
      title="Voice"
      deck="How BIHZ Times writes: headlines, house style, film credits and the words on buttons. A reader should not be able to tell which member wrote the copy."
      outline={OUTLINE}>
      <DocSection id="v-voice" title="How we sound" intro="A good school paper sounds like the smartest student in the room explaining something to a friend: exact, unhurried, a little dry.">
        <Facts
          rows={[
            ['Plain', 'Short words, active verbs. “The club moved the screening”, not “the screening has been relocated by the club”.'],
            ['Exact', 'Names, rooms, times and numbers, checked twice. If it can’t be checked, it doesn’t run.'],
            ['Fair', 'Every person a story criticises gets a chance to answer, and the story says if they declined.'],
            ['Dry', 'Wit lives in the choice of detail, not in puns. One pun per edition, and the editor picks it.'],
          ]}
        />
      </DocSection>

      <DocSection id="v-headlines" title="Headlines and decks" intro="The headline says what happened. The deck says why it matters, in one sentence.">
        <DoDontPair>
          <DoDont kind="do" note="Cafeteria line moves faster after students redraw the map" />
          <DoDont kind="dont" note="You Won’t Believe What Happened to the Lunch Line!" />
          <DoDont kind="do" note="Robotics team loses twice, finds the broken axle, wins the third" />
          <DoDont kind="dont" note="Robotics: A Journey of Resilience, Innovation and Teamwork" />
        </DoDontPair>
        <Prose>
          <Text as="p" type="article">
            Headlines are in sentence case, present tense for news, no full stop. Keep them under 70 characters so they fit two lines on a phone and one slide on BIHZ TV. Never ask a question the story can’t answer.
          </Text>
        </Prose>
      </DocSection>

      <DocSection id="v-style" title="House style" intro="When this list and a dictionary disagree, this list wins. When it says nothing, follow the AP Stylebook.">
        <Table
          density="compact"
          data={[
            {topic: 'Dates', rule: 'Month abbreviated with a day, in full without one', example: 'Dec. 14, 2026; December 2026'},
            {topic: 'Days', rule: 'Spell out; no “st” or “th”', example: 'Monday, Dec. 14'},
            {topic: 'Times in prose', rule: 'Twelve-hour, with a.m. and p.m.', example: '3:30 p.m.; noon; 9 a.m.'},
            {topic: 'Times in timetables', rule: 'Twenty-four-hour, typewriter face', example: '15:30'},
            {topic: 'Numbers', rule: 'Spell out one to nine; figures from 10', example: 'four speakers; 40 chairs'},
            {topic: 'Grades', rule: 'Figures, with “grade”', example: 'Grade 9; ninth-graders'},
            {topic: 'Names', rule: 'Full name first, family name after', example: 'Ana Ruiz … Ruiz said'},
            {topic: 'Titles of people', rule: 'Lowercase after the name', example: 'Ms. Chen, the art teacher'},
            {topic: 'Quotes', rule: 'Curly quotes and apostrophes, “said” not “stated”', example: '“Nobody minded standing,” she said.'},
            {topic: 'Dashes', rule: 'Closed em dash for a break, en dash for ranges', example: 'the rug—borrowed; 3–1; 15:30–16:30'},
            {topic: 'Lists', rule: 'Serial comma', example: 'news, features, and film'},
            {topic: 'Ellipsis', rule: 'One character, only to cut a quote', example: '…'},
          ]}
          columns={[
            {key: 'topic', header: 'Topic'},
            {key: 'rule', header: 'Rule'},
            {key: 'example', header: 'Example'},
          ]}
        />
      </DocSection>

      <DocSection id="v-film" title="Films and credits" intro="The film desk’s work is credited the way cinema credits it.">
        <Facts
          rows={[
            ['Titles', <>In italics in running text: <em>The Long Hallway</em>. On a title card, in the typewriter face, no italics.</>],
            ['Runtime', 'Minutes and seconds with a colon on cards (6:40); in words in prose (six minutes forty).'],
            ['Credits', 'Role first, then name: Directed by, Camera, Sound, Edited by. Every member who worked on it is named.'],
            ['Captions', 'Say what is in the frame and when, then the credit. “The reading room, an hour before the doors opened. Photo by …”'],
            ['Synopsis', 'One sentence, present tense, no spoilers: “A documentary about the four minutes between classes.”'],
          ]}
        />
      </DocSection>

      <DocSection id="v-ui" title="Interface copy" intro="The words on buttons, forms and errors are part of the paper too. They get the same care as a headline.">
        <Table
          density="compact"
          data={[
            {where: 'Buttons', rule: 'Verb and object; the result repeats it', yes: 'Send pitch; then, Pitch sent', no: 'Submit; then, Success!'},
            {where: 'Links', rule: 'Say where they go; no arrows', yes: 'See every club film', no: 'Click here →'},
            {where: 'Errors', rule: 'What went wrong, then the fix. No apology', yes: 'Enter a full school email, like ana.ruiz@school.edu.', no: 'Oops! Something went wrong.'},
            {where: 'Empty', rule: 'What will be here, and how to start', yes: 'No drafts yet. Stories you start are saved here.', no: 'Nothing to see here!'},
            {where: 'Labels', rule: 'Sentence case, never all caps', yes: 'Now showing', no: 'NOW SHOWING'},
            {where: 'Badges', rule: 'One word or two, sentence case', yes: 'Live; School; Film', no: 'BREAKING NEWS!!'},
          ]}
          columns={[
            {key: 'where', header: 'Where'},
            {key: 'rule', header: 'Rule'},
            {key: 'yes', header: 'Write'},
            {key: 'no', header: 'Not'},
          ]}
        />
      </DocSection>

      <DocSection id="v-words" title="Word list" intro="Words we settle once so nobody argues about them again.">
        <Table
          density="compact"
          data={[
            {use: 'BIHZ Times', avoid: 'Bihz Times, BIHZ TIMES, the BIHZ', note: 'The name, always. “The Times” on second reference.'},
            {use: 'BIHZ TV', avoid: 'Bihz TV, the TV channel', note: 'The hallway screen.'},
            {use: 'after-school activities (ASA)', avoid: 'extracurriculars, clubs', note: 'Spell out once, then ASA.'},
            {use: 'film desk', avoid: 'video team, media crew', note: 'The members who make films.'},
            {use: 'screening', avoid: 'watch party, viewing', note: 'Showing a film to an audience.'},
            {use: 'member', avoid: 'staffer, creator', note: 'Anyone in the club.'},
            {use: 'pitch', avoid: 'submission, content idea', note: 'A story or film proposal.'},
            {use: 'email, online, website', avoid: 'e-mail, on-line, web site', note: ''},
          ]}
          columns={[
            {key: 'use', header: 'Use'},
            {key: 'avoid', header: 'Not'},
            {key: 'note', header: 'Note'},
          ]}
        />
      </DocSection>
    </DocPage>
  );
}
