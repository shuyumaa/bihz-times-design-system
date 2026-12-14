import {Text} from '@astryxdesign/core/Text';
import {Table} from '@astryxdesign/core/Table';
import {Badge} from '@astryxdesign/core/Badge';
import {DocPage, DocSection, Prose} from '../docs/DocPage';
import {DoDont, DoDontPair, Facts} from '../docs/kit';
import {ink} from '../themes/bihz/bihzTheme';
import {grade, ratio} from '../docs/contrast';

const OUTLINE = [
  {id: 'a-standard', label: 'The standard', level: 2 as const},
  {id: 'a-contrast', label: 'Contrast', level: 2 as const},
  {id: 'a-keyboard', label: 'Keyboard and focus', level: 2 as const},
  {id: 'a-motion', label: 'Motion', level: 2 as const},
  {id: 'a-media', label: 'Photos and films', level: 2 as const},
  {id: 'a-tv', label: 'BIHZ TV', level: 2 as const},
  {id: 'a-checklist', label: 'Before you publish', level: 2 as const},
];

const pairs: [string, string, string, string][] = [
  ['Body on paper', ink.black, ink.paper, 'Paper'],
  ['Secondary on paper', ink.graphite, ink.paper, 'Paper'],
  ['Blue type on paper', ink.bihzBlue, ink.paper, 'Paper'],
  ['White on BIHZ blue', ink.paper, ink.bihzBlue, 'Paper and Screen'],
  ['Blue type on blue wash', ink.bihzBlue, ink.bihzWash, 'Paper'],
  ['Safelight on paper', ink.safelight, ink.paper, 'Paper'],
  ['Control edge on paper', '#757575', ink.paper, 'Paper'],
  ['Body on screen', ink.projector, ink.screen, 'Screen'],
  ['Secondary on screen', ink.silver, ink.screen, 'Screen'],
  ['Blue type on screen', ink.bihzBlueOnDark, ink.screen, 'Screen'],
  ['Blue type on dark wash', ink.bihzBlueOnDark, ink.bihzWashOnDark, 'Screen'],
  ['Safelight on screen', ink.safelightOnDark, ink.screen, 'Screen'],
];

export function AccessibilityPage(_: {onNavigate: (id: string) => void}) {
  return (
    <DocPage
      title="Accessibility"
      deck="A school paper is for the whole school. Every reader gets the story: on a phone, with a screen reader, with the motion turned off, or from across a corridor."
      outline={OUTLINE}>
      <DocSection id="a-standard" title="The standard" intro="WCAG 2.2, level AA, for every page and every component. The Astryx parts meet it out of the box; the BIHZ parts are checked against the same list.">
        <Facts
          rows={[
            ['Type', 'Body never smaller than 17 px on the web or 28 px on BIHZ TV. Text can be zoomed to 200% without anything breaking.'],
            ['Structure', 'One h1 per page. Headings in order. Lists are lists, tables are tables, the section bar is a nav.'],
            ['Language', 'Plain words. Spell out an abbreviation the first time it appears.'],
            ['Colour', 'Never the only signal. Live has a word; Now has a word; an error has a message.'],
          ]}
        />
      </DocSection>

      <DocSection id="a-contrast" title="Contrast" intro="Measured, not guessed. Every pair the system uses, computed from the theme’s own values.">
        <Table
          density="compact"
          data={pairs.map(([pair, fg, bg, mode]) => ({pair, fg, bg, mode}))}
          columns={[
            {key: 'pair', header: 'Pair'},
            {key: 'mode', header: 'Mode'},
            {key: 'ratio', header: 'Ratio', renderCell: r => <Text type="body" hasTabularNumbers>{ratio(r.fg, r.bg)}</Text>},
            {
              key: 'grade',
              header: 'Grade',
              renderCell: r => {
                const g = grade(r.fg, r.bg);
                return <Badge label={g} variant={g === 'Fail' ? 'live' : 'neutral'} />;
              },
            },
          ]}
        />
        <Prose>
          <Text as="p" type="body" color="secondary">
            The control edge only has to reach 3:1, the bar for non-text parts. Hairline rules between columns are decoration and carry no meaning, so they are exempt.
          </Text>
        </Prose>
      </DocSection>

      <DocSection id="a-keyboard" title="Keyboard and focus" intro="Everything a mouse can do, a keyboard can do, in the order a reader would expect.">
        <Facts
          rows={[
            ['Focus ring', '2 px solid ink, 3 px from the edge. White on the screen. Never removed, never replaced with a colour change.'],
            ['Order', 'Masthead, section bar, page, outline rail, footer. Nothing jumps.'],
            ['Story links', 'The headline is the link. One tab stop per story, not three.'],
            ['Ticker', 'The Pause button is reachable and labelled; the crawl also stops on hover.'],
            ['Forms', 'Labels are always visible and tied to their fields. Errors are announced.'],
          ]}
        />
      </DocSection>

      <DocSection id="a-motion" title="Motion" intro="The system barely moves, and when a reader asks for less, it stops.">
        <DoDontPair>
          <DoDont kind="do" note="Let prefers-reduced-motion stop the ticker and show the headlines as a static line." />
          <DoDont kind="dont" note="Autoplay video with sound, or animate anything that flashes more than three times a second." />
        </DoDontPair>
      </DocSection>

      <DocSection id="a-media" title="Photos and films" intro="Pictures and films carry the story for many readers. Describe them for the rest.">
        <Facts
          rows={[
            ['Alt text', 'What the photo shows that the caption doesn’t: “Students stand along the back wall of the full reading room.” Decorative images get an empty alt.'],
            ['Captions', 'Every photo has one, written as a sentence, with the credit.'],
            ['Subtitles', 'Every club film ships with subtitles, burned in for BIHZ TV and as a caption file online. Speaker names in brackets when it isn’t obvious.'],
            ['Transcripts', 'Interviews and documentaries get a text transcript under the player.'],
            ['Title cards', 'The FilmFrame is labelled “Title card: …” so a screen reader hears the film’s name, not a picture of one.'],
          ]}
        />
      </DocSection>

      <DocSection id="a-tv" title="BIHZ TV" intro="A wall screen has no keyboard and no screen reader, so it has its own rules.">
        <Facts
          rows={[
            ['Distance', 'Nothing smaller than 28 px at 1080p. Contrast 7:1 or better, because hallway light washes screens out.'],
            ['Time', 'A slide holds 12 seconds, long enough to read 30 words twice.'],
            ['Sound', 'The channel is silent. Films that need sound play in the Media Lab, not the corridor.'],
            ['Duplication', 'Everything on the channel is also on the website, where it can be read at any pace.'],
          ]}
        />
      </DocSection>

      <DocSection id="a-checklist" title="Before you publish" intro="Run through this for every story and every new page. It takes two minutes.">
        <Table
          density="compact"
          data={[
            {check: 'Every image has alt text or is marked decorative'},
            {check: 'Every film has subtitles'},
            {check: 'Headings run in order, one h1'},
            {check: 'Links say where they go, out of context'},
            {check: 'The page works with a keyboard alone, focus always visible'},
            {check: 'Nothing is shown by colour alone'},
            {check: 'The page reads at 200% zoom and at 320 px wide'},
            {check: 'Screen mode has been checked, not only Paper'},
          ]}
          columns={[{key: 'check', header: 'Check'}]}
        />
      </DocSection>
    </DocPage>
  );
}
