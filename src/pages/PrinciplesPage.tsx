import {Text} from '@astryxdesign/core/Text';
import {List, ListItem} from '@astryxdesign/core/List';
import {Table} from '@astryxdesign/core/Table';
import {Divider} from '@astryxdesign/core/Divider';
import {DocPage, DocSection, Prose} from '../docs/DocPage';

const PRINCIPLES = [
  {
    id: 'one-masthead',
    title: 'One masthead, two crafts',
    body: 'News and film share every token. A review of a club film and the page the film plays on use the same type, rules and grid.',
    practice: [
      'Film pages use the same headline, deck and byline as news stories.',
      'Video plays in the Screening Room; everything around it stays on paper.',
      'Never invent a separate “film brand.”',
    ],
  },
  {
    id: 'ink-first',
    title: 'Ink before ornament',
    body: 'The logo is black and white, so hierarchy comes from type size, weight and rules. Color has to earn its place.',
    practice: [
      'Reach for a bigger or bolder headline before reaching for a color.',
      'BIHZ blue appears only when the school speaks. Safelight red appears only for live, breaking or broken.',
      'The sprocket rule divides a page once, under the masthead.',
    ],
  },
  {
    id: 'members-first',
    title: 'Easy to get right',
    body: 'A new member should make an on-brand page on their first try. The theme carries the decisions so pages do not have to.',
    practice: [
      'Use Astryx components and the editorial text types; never set raw sizes or colors.',
      'If a page needs a new look, change the theme or propose a component. Do not patch one page.',
      'Every component here ships with an example to copy.',
    ],
  },
  {
    id: 'every-distance',
    title: 'Readable at every distance',
    body: 'The same story is read on a phone in a hallway, on a laptop at home, and on a wall screen from across the hall.',
    practice: [
      'Body text is at least 17 px on the web and 28 px on the TV.',
      'Lines stay between 45 and 75 characters.',
      'Anything that moves can be paused, and stops for reduced motion.',
    ],
  },
  {
    id: 'truth-in-print',
    title: 'Truth in print',
    body: 'Pages show only what is true: real photos, real credits, real numbers. Anything made up for a mock-up says so.',
    practice: [
      'Every photo and still has a caption and a credit.',
      'Sample content is labeled as sample. Placeholder stills are title cards, never fake photos.',
      'No invented numbers, quotes or “trending” badges.',
    ],
  },
];

const REFUSALS = [
  {pattern: 'Gradient text, glass panels, glowing edges', instead: 'Solid ink and a hairline rule.'},
  {pattern: 'Rounded cards for every story', instead: 'Stories separated by column rules and space. Cards only for separate, movable items.'},
  {pattern: 'Tracked all-caps labels above headings', instead: 'The headline alone. Section names live in the section bar.'},
  {pattern: 'Meta strings joined with dots or bars', instead: 'Byline, date and length set apart by space.'},
  {pattern: 'Arrows tacked onto links and buttons', instead: 'A verb that names the action: “Read the principles.”'},
  {pattern: 'Emoji or clip-art as icons', instead: 'Heroicons outline, with a text label, only when the icon helps.'},
  {pattern: 'Big stat with a tiny label (“3x faster!”)', instead: 'A sentence that states the fact and its source.'},
  {pattern: 'Stock photos of “students”', instead: 'Our own photos with permission, or a title card.'},
  {pattern: 'Fade-up animation on every section', instead: 'Still pages. On the web, motion only answers a click or a key. The TV moves its ticker and changes slides.'},
  {pattern: 'A brand-blue accent on everything', instead: 'Blue reserved for the school’s own voice.'},
];

export function PrinciplesPage(_: {onNavigate: (id: string) => void}) {
  return (
    <DocPage
      title="Principles"
      deck="Five rules decide every question this guide does not answer. When two rules disagree, the earlier one wins."
      outline={[
        ...PRINCIPLES.map(p => ({id: p.id, label: p.title, level: 2 as const})),
        {id: 'refuse', label: 'What we refuse', level: 2},
      ]}>
      {PRINCIPLES.map(p => (
        <DocSection key={p.id} id={p.id} title={p.title}>
          <Prose>
            <Text as="p" type="article">
              {p.body}
            </Text>
            <List listStyle="disc" density="compact" edge="flush">
              {p.practice.map(line => (
                <ListItem key={line} label={<Text type="body">{line}</Text>} />
              ))}
            </List>
          </Prose>
          <Divider />
        </DocSection>
      ))}
      <DocSection
        id="refuse"
        title="What we refuse"
        intro="These patterns show up on pages made in a hurry, by templates or by AI tools. They make a paper look like every other website. Each has a BIHZ Times replacement.">
        <Table
          data={REFUSALS}
          density="balanced"
          columns={[
            {key: 'pattern', header: 'Instead of'},
            {key: 'instead', header: 'BIHZ Times does'},
          ]}
        />
      </DocSection>
    </DocPage>
  );
}
