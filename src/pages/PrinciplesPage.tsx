import {Text} from '@astryxdesign/core/Text';
import {VStack} from '@astryxdesign/core/Stack';
import {Grid} from '@astryxdesign/core/Grid';
import {Table} from '@astryxdesign/core/Table';
import {DocPage, DocSection} from '../docs/DocPage';

const PRINCIPLES = [
  {title: 'One masthead, two crafts', line: 'News and film share the same type, rules and grid.'},
  {title: 'Ink before color', line: 'Size and weight make hierarchy. Color is for the school and for alerts.'},
  {title: 'Easy to get right', line: 'Use the components. Change the theme, never one page.'},
  {title: 'Readable at a distance', line: '17 px on the web, 28 px on the TV.'},
  {title: 'True', line: 'Real photos, real credits. Samples say they are samples.'},
];

const NEVER = [
  {never: 'Gradient text, glass, glows', instead: 'Ink and a hairline rule'},
  {never: 'Every story in a card', instead: 'Column rules and space'},
  {never: 'ALL-CAPS labels over headings', instead: 'The headline alone'},
  {never: 'Meta · joined · with dots', instead: 'Space between'},
  {never: 'Arrows on links', instead: 'A verb: “Read the principles”'},
  {never: 'Emoji icons', instead: 'Heroicons outline, with a word'},
  {never: 'Stock photos', instead: 'Our photos, or a title card'},
  {never: 'Fade-in on scroll', instead: 'Still pages'},
];

export function PrinciplesPage(_: {onNavigate: (id: string) => void}) {
  return (
    <DocPage title="Principles">
      <Grid columns={{minWidth: 260, max: 3}} gap={8}>
        {PRINCIPLES.map(p => (
          <VStack key={p.title} gap={2}>
            <Text as="h2" type="headline" display="block">
              {p.title}
            </Text>
            <Text as="p" type="body" color="secondary">
              {p.line}
            </Text>
          </VStack>
        ))}
      </Grid>
      <DocSection id="never" title="Never">
        <Table
          data={NEVER}
          density="balanced"
          columns={[
            {key: 'never', header: 'Never'},
            {key: 'instead', header: 'Instead'},
          ]}
        />
      </DocSection>
    </DocPage>
  );
}
