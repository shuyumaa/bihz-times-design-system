import {Text} from '@astryxdesign/core/Text';
import {VStack, HStack} from '@astryxdesign/core/Stack';
import {Grid} from '@astryxdesign/core/Grid';
import {Table} from '@astryxdesign/core/Table';
import {Button} from '@astryxdesign/core/Button';
import {Icon} from '@astryxdesign/core/Icon';
import {
  FilmIcon,
  CalendarDaysIcon,
  MegaphoneIcon,
  PencilSquareIcon,
  PlayIcon,
  MagnifyingGlassIcon,
} from '@heroicons/react/24/outline';
import {DocPage, DocSection} from '../docs/DocPage';
import {DoDont, DoDontPair, Facts} from '../docs/kit';
import {FilmFrame} from '../brand/FilmFrame';

const MOTION = [
  {what: 'Hover, press', timing: '--duration-fast'},
  {what: 'Menus, dialogs', timing: '--duration-medium'},
  {what: 'TV ticker', timing: '60 s loop'},
  {what: 'TV slides', timing: 'Cut'},
  {what: 'Page load, scroll', timing: 'None'},
];

export function ImageryMotionPage(_: {onNavigate: (id: string) => void}) {
  return (
    <DocPage title="Imagery & Motion">
      <DocSection id="stills" title="Film stills" intro="16:9, from the film itself. Until then, a title card.">
        <Grid columns={{minWidth: 300, max: 2}} gap={6}>
          <FilmFrame title="The Long Hallway" runtime="6:40" reel="Reel 1" size="lg" />
          <FilmFrame title="Ink & Rain" runtime="11:05" reel="Reel 2" size="lg" />
        </Grid>
      </DocSection>

      <DocSection id="photos" title="Photos">
        <Facts
          rows={[
            ['Who', 'Real students and staff, with consent'],
            ['Ratios', '3:2 news, 16:9 film, 1:1 portrait'],
            ['Caption', 'Every photo, with credit'],
            ['Never', 'Stock, filters, AI images'],
          ]}
        />
      </DocSection>

      <DocSection id="icons" title="Icons" intro="Heroicons outline, beside a word.">
        <HStack gap={8} wrap="wrap" vAlign="center">
          {[
            {icon: FilmIcon, label: 'Films'},
            {icon: CalendarDaysIcon, label: 'Schedule'},
            {icon: MegaphoneIcon, label: 'Notices'},
            {icon: PencilSquareIcon, label: 'Submit'},
          ].map(item => (
            <HStack key={item.label} gap={2} vAlign="center">
              <Icon icon={item.icon} size="lg" />
              <Text type="headline-sm">{item.label}</Text>
            </HStack>
          ))}
        </HStack>
        <HStack gap={3} wrap="wrap">
          <Button label="Play film" variant="primary" icon={<Icon icon={PlayIcon} />} />
          <Button label="Search" variant="secondary" icon={<Icon icon={MagnifyingGlassIcon} />} />
        </HStack>
        <DoDontPair>
          <DoDont kind="do" note="Outline, text color" />
          <DoDont kind="dont" note="Emoji, filled, colored tiles" />
        </DoDontPair>
      </DocSection>

      <DocSection id="motion" title="Motion" intro="Only in answer to a person. Reduced motion stops everything.">
        <Table
          data={MOTION}
          columns={[
            {key: 'what', header: 'What'},
            {key: 'timing', header: 'Timing', renderCell: r => <Text type="code" size="sm">{r.timing}</Text>},
          ]}
        />
      </DocSection>
    </DocPage>
  );
}
