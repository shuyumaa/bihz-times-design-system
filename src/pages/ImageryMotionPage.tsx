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
import {Caption} from '../brand/Caption';

const MOTION = [
  {token: '--duration-fast', use: 'Hover and press feedback on controls'},
  {token: '--duration-medium', use: 'Menus, popovers and dialogs opening'},
  {token: '60 s linear loop', use: 'The TV ticker. Pauses on hover, focus and the Pause button'},
  {token: 'Cut', use: 'TV slide changes. One slide replaces the next, with no fade or slide-in'},
  {token: 'none', use: 'Page loads, section entrances, scrolling. Pages arrive still.'},
];

export function ImageryMotionPage(_: {onNavigate: (id: string) => void}) {
  return (
    <DocPage
      title="Imagery & Motion"
      deck="Photos the club took, stills from the club's films, a small set of line icons, and very little movement."
      outline={[
        {id: 'photos', label: 'Photography', level: 2},
        {id: 'stills', label: 'Film stills and title cards', level: 2},
        {id: 'icons', label: 'Icons', level: 2},
        {id: 'motion', label: 'Motion', level: 2},
      ]}>
      <DocSection
        id="photos"
        title="Photography"
        intro="Real people at BIHZ, photographed by members, with permission. Use a photo when it shows something the words do not.">
        <Facts
          rows={[
            ['Subjects', 'Students and staff doing the thing the story is about. Ask before photographing anyone, and follow the school’s photo consent list.'],
            ['Color', 'Full color for news photos; don’t add filters. Black-and-white only when the whole story is set that way.'],
            ['Ratios', '3:2 for news photos, 16:9 for film stills, 1:1 for portraits.'],
            ['Captions', 'Every photo. What is shown, then the credit: “The crew sets up in the gym. Photo: Ana Ruiz.”'],
            ['Never', 'Stock photos, AI-generated images presented as real, or photos of minors without consent.'],
          ]}
        />
      </DocSection>

      <DocSection
        id="stills"
        title="Film stills and title cards"
        intro="Every film gets a 16:9 still taken from the film itself. Until one exists, use a title card: the frame, the title and the runtime.">
        <Grid columns={{minWidth: 260, max: 2}} gap={6}>
          <VStack as="figure" gap={2}>
            <FilmFrame title="The Long Hallway" runtime="6:40" reel="Reel 1" />
            <Caption credit="Title card.">A placeholder until the film desk exports a still.</Caption>
          </VStack>
          <DoDontPair>
            <DoDont kind="do" note="Pull a still from the film at a moment that shows its subject." />
            <DoDont kind="dont" note="Use a generic movie-reel or clapperboard image. Our logo already does that job." />
          </DoDontPair>
        </Grid>
      </DocSection>

      <DocSection
        id="icons"
        title="Icons"
        intro="Heroicons, outline style, 1.5 stroke, at 20 or 24 px. An icon always sits beside a word, except in a few universal controls (play, search, close) that also carry an accessible name.">
        <HStack gap={6} wrap="wrap" vAlign="center">
          {[
            {icon: FilmIcon, label: 'Films'},
            {icon: CalendarDaysIcon, label: 'Schedule'},
            {icon: MegaphoneIcon, label: 'Notices'},
            {icon: PencilSquareIcon, label: 'Submit a story'},
          ].map(item => (
            <HStack key={item.label} gap={2} vAlign="center">
              <Icon icon={item.icon} size="md" />
              <Text type="body">{item.label}</Text>
            </HStack>
          ))}
        </HStack>
        <HStack gap={3} wrap="wrap">
          <Button label="Play film" variant="primary" icon={<Icon icon={PlayIcon} />} />
          <Button label="Search stories" variant="secondary" icon={<Icon icon={MagnifyingGlassIcon} />} />
        </HStack>
        <DoDontPair>
          <DoDont kind="do" note="Use one icon family, outline style, in the text color." />
          <DoDont kind="dont" note="Use emoji, filled icons, colored icon tiles, or an icon above every heading." />
        </DoDontPair>
      </DocSection>

      <DocSection
        id="motion"
        title="Motion"
        intro="On the web, motion only answers something a person did. On the TV, two things move: the ticker and the slide change. Under reduced motion, everything holds still.">
        <Table
          data={MOTION}
          columns={[
            {key: 'token', header: 'Token or timing', renderCell: r => <Text type="code" size="sm">{r.token}</Text>},
            {key: 'use', header: 'Used for'},
          ]}
        />
        <Facts
          rows={[
            ['Easing', 'Crisp: quick out, no bounce, no overshoot. The theme sets character "crisp".'],
            ['Never', 'Fade-up on scroll, parallax, animated gradients, or a moving logo.'],
            ['Reduced motion', 'The ticker stops and wraps as a static list; transitions drop to zero.'],
          ]}
        />
      </DocSection>
    </DocPage>
  );
}
