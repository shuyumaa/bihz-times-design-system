import {useState, type ReactNode} from 'react';
import {Text} from '@astryxdesign/core/Text';
import {VStack, HStack} from '@astryxdesign/core/Stack';
import {Grid} from '@astryxdesign/core/Grid';
import {Button} from '@astryxdesign/core/Button';
import {Badge} from '@astryxdesign/core/Badge';
import {Link} from '@astryxdesign/core/Link';
import {Blockquote} from '@astryxdesign/core/Blockquote';
import {TextInput} from '@astryxdesign/core/TextInput';
import {TextArea} from '@astryxdesign/core/TextArea';
import {Selector} from '@astryxdesign/core/Selector';
import {CheckboxInput} from '@astryxdesign/core/CheckboxInput';
import {Switch} from '@astryxdesign/core/Switch';
import {Table} from '@astryxdesign/core/Table';
import {Banner} from '@astryxdesign/core/Banner';
import {EmptyState} from '@astryxdesign/core/EmptyState';
import {TabList, Tab} from '@astryxdesign/core/TabList';
import {Divider} from '@astryxdesign/core/Divider';
import {Icon} from '@astryxdesign/core/Icon';
import {DocumentTextIcon} from '@heroicons/react/24/outline';
import {DocPage, DocSection} from '../docs/DocPage';
import {Example, Facts} from '../docs/kit';
import {Story} from '../brand/Story';
import {Byline} from '../brand/Byline';
import {Caption} from '../brand/Caption';
import {FilmFrame} from '../brand/FilmFrame';
import {Notice} from '../brand/Notice';
import {Schedule} from '../brand/Schedule';
import {Ticker} from '../brand/Ticker';
import {SprocketRule} from '../brand/SprocketRule';
import {Columns, Column} from '../brand/Columns';
import {Logo} from '../brand/Logo';
import {ScreeningRoom} from '../brand/ScreeningRoom';
import {stories, asa, tickerItems} from '../content/samples';

const OUTLINE = [
  {id: 'c-story', label: 'Story', level: 2 as const},
  {id: 'c-byline', label: 'Byline and caption', level: 2 as const},
  {id: 'c-film', label: 'Film frame', level: 2 as const},
  {id: 'c-notice', label: 'Notice', level: 2 as const},
  {id: 'c-schedule', label: 'Schedule', level: 2 as const},
  {id: 'c-ticker', label: 'Ticker', level: 2 as const},
  {id: 'c-rules', label: 'Rules and columns', level: 2 as const},
  {id: 'c-masthead', label: 'Masthead and logo', level: 2 as const},
  {id: 'c-button', label: 'Button', level: 2 as const},
  {id: 'c-badge', label: 'Badge', level: 2 as const},
  {id: 'c-link', label: 'Link', level: 2 as const},
  {id: 'c-quote', label: 'Pull quote', level: 2 as const},
  {id: 'c-forms', label: 'Form fields', level: 2 as const},
  {id: 'c-table', label: 'Table', level: 2 as const},
  {id: 'c-banner', label: 'Status banner', level: 2 as const},
  {id: 'c-empty', label: 'Empty state', level: 2 as const},
  {id: 'c-tabs', label: 'Tabs', level: 2 as const},
];

function Spec({source, when, avoid}: {source: ReactNode; when: string; avoid: string}) {
  return (
    <Facts
      rows={[
        ['Source', source],
        ['Use it for', when],
        ['Not for', avoid],
      ]}
    />
  );
}

export function ComponentsPage(_: {onNavigate: (id: string) => void}) {
  const [name, setName] = useState('');
  const [pitch, setPitch] = useState('');
  const [desk, setDesk] = useState('news');
  const [agree, setAgree] = useState(false);
  const [notify, setNotify] = useState(true);
  const [tab, setTab] = useState('latest');

  return (
    <DocPage
      title="Components"
      deck="The BIHZ parts are built on Astryx. Brand components carry the newspaper; Astryx components wear the theme. Each has an example to copy."
      outline={OUTLINE}>
      <Text as="h2" type="headline-sm" color="secondary">
        BIHZ components, in src/brand
      </Text>

      <DocSection id="c-story" title="Story" intro="One item on a front or section page, in three sizes. The whole headline is the link.">
        <Example
          title="Story.tsx"
          code={`<Story variant="lead" level={2} headline="…" deck="…" byline={{credit: 'By the News Desk', date: 'Dec. 14, 2026'}}
  media={<FilmFrame title="The Long Hallway" runtime="6:40" />} caption="…" href="/films/long-hallway" />
<Story variant="standard" headline="…" deck="…" byline={…} href="…" />
<Story variant="brief" headline="…" deck="…" href="…" />`}>
          <Columns label="Story sizes">
            <Column span={6} isFirst>
              <Story
                variant="lead"
                level={3}
                headline={stories.lead.headline}
                deck={stories.lead.deck}
                byline={stories.lead.byline}
                href="#/components"
                media={<FilmFrame title="The Long Hallway" runtime="6:40" reel="Reel 1" />}
                caption="Title card until a still is ready."
              />
            </Column>
            <Column span={3}>
              <Story headline={stories.second.headline} deck={stories.second.deck} byline={stories.second.byline} href="#/components" />
            </Column>
            <Column span={3} isLast>
              <VStack gap={5}>
                {stories.briefs.map(b => (
                  <Story key={b.headline} variant="brief" headline={b.headline} deck={b.deck} href="#/components" />
                ))}
              </VStack>
            </Column>
          </Columns>
        </Example>
        <Spec
          source="src/brand/Story.tsx (Astryx Text, VStack)"
          when="Anything that links to an article, review or film page."
          avoid="Notices from the school (use Notice). Never wrap a story in a Card."
        />
      </DocSection>

      <DocSection id="c-byline" title="Byline and caption" intro="Every story and image names who made it. Names in small caps, dates in house style, captions in italic with the credit last.">
        <Example
          title="Byline.tsx, Caption.tsx"
          code={`<Byline credit="By Ana Ruiz" date="Dec. 14, 2026" dateTime="2026-12-14" length="5 min read" />
<figure><img … /><Caption credit="Photo: Film Desk.">The crew sets up in the gym.</Caption></figure>`}>
          <Byline credit="By Ana Ruiz" date="Dec. 14, 2026" dateTime="2026-12-14" length="5 min read" />
          <Caption credit="Photo: Film Desk.">The crew sets up in the gym before the premiere.</Caption>
        </Example>
      </DocSection>

      <DocSection id="c-film" title="Film frame" intro="A 16:9 frame from the Screening Room. Holds a title card until a real still exists, and always renders dark.">
        <Example title="FilmFrame.tsx" code={`<FilmFrame title="Night Bus" runtime="9:02" reel="Reel 3" size="lg" />`}>
          <FilmFrame title="Night Bus" runtime="9:02" reel="Reel 3" size="lg" />
        </Example>
        <Spec
          source="src/brand/FilmFrame.tsx (ScreeningRoom, SprocketRule, Text)"
          when="Film lists, film pages, the TV channel."
          avoid="Decoration on news stories. Real stills replace it as soon as they exist."
        />
      </DocSection>

      <DocSection id="c-notice" title="Notice" intro="The school speaking, in a blue frame. Use the solid tone, a blue ground with white type, for the single most urgent notice on a page or screen.">
        <Example
          title="Notice.tsx"
          code={`<Notice title="Robotics moves to Room 204 today" from="From the ASA office">…</Notice>
<Notice tone="solid" title="Early dismissal Friday at 13:00" from="From the principal's office">…</Notice>`}>
          <Grid columns={{minWidth: 260, max: 2}} gap={5}>
            <Notice title="Robotics moves to Room 204 today" from="From the ASA office">
              The workshop is closed for a safety check. Sessions resume there on Monday.
            </Notice>
            <Notice tone="solid" title="Early dismissal Friday at 13:00" from="From the principal’s office">
              Buses leave at 13:15. After-school activities are cancelled.
            </Notice>
          </Grid>
        </Example>
      </DocSection>

      <DocSection id="c-schedule" title="Schedule" intro="A timetable from the school. Times in the typewriter, the current slot on a blue row marked Now, changes on a red tag.">
        <Example title="Schedule.tsx" code={`<Schedule caption="After school today" items={[{time: '15:30', activity: 'Debate Society', place: 'Room 112', isNow: true}, …]} />`}>
          <Schedule caption="After school today" items={asa} />
        </Example>
      </DocSection>

      <DocSection id="c-ticker" title="Ticker" intro="The headline crawl for the TV channel. Pauses on hover, focus or the Pause button; stands still under reduced motion.">
        <Example title="Ticker.tsx" code={`<Ticker label="BIHZ Times" items={headlines} duration={60} />`}>
          <ScreeningRoom>
            <Ticker label="BIHZ Times" items={tickerItems} duration={45} />
          </ScreeningRoom>
        </Example>
      </DocSection>

      <DocSection id="c-rules" title="Rules and columns" intro="The sprocket rule divides a page once, under the masthead. Columns is the broadsheet grid with hairline column rules.">
        <Example
          title="SprocketRule.tsx, Columns.tsx"
          code={`<SprocketRule variant="strip" />
<SprocketRule variant="perforation" />
<Columns label="Briefs"><Column span={6} isFirst>…</Column><Column span={6} isLast>…</Column></Columns>`}>
          <SprocketRule variant="strip" />
          <SprocketRule variant="perforation" />
        </Example>
      </DocSection>

      <DocSection id="c-masthead" title="Masthead and logo" intro="The masthead at the top of this page is the component: ears, nameplate, folio line, section bar. The logo renders one of its approved files.">
        <Example
          title="Masthead.tsx, Logo.tsx"
          isCentered
          code={`<Masthead mode={mode} onModeChange={setMode} sections={sections} current="front"
  onNavigate={go} edition="Design system edition" volume="Vol. I, No. 1" motto="The news and film club of BIHZ." />
<Logo tone="ink" height={120} />`}>
          <Logo tone="ink" height={120} alt="BIHZ Times" />
        </Example>
      </DocSection>

      <Divider variant="strong" />
      <Text as="h2" type="headline-sm" color="secondary">
        Astryx components in the BIHZ theme
      </Text>

      <DocSection id="c-button" title="Button" intro="Square, typeset in the serif. One primary button per view; it is ink, not blue. Labels name the action.">
        <Example
          title="@astryxdesign/core/Button"
          code={`<Button label="Submit story" variant="primary" />
<Button label="Save draft" variant="secondary" />
<Button label="Preview" variant="ghost" />
<Button label="Delete draft" variant="destructive" />`}>
          <HStack gap={3} wrap="wrap">
            <Button label="Submit story" variant="primary" />
            <Button label="Save draft" variant="secondary" />
            <Button label="Preview" variant="ghost" />
            <Button label="Delete draft" variant="destructive" />
            <Button label="Submit story" variant="primary" isDisabled />
          </HStack>
        </Example>
      </DocSection>

      <DocSection id="c-badge" title="Badge" intro="Status and category only, in sentence case. Live in safelight, school in blue, everything else in ink outline.">
        <Example title="@astryxdesign/core/Badge" code={`<Badge label="Live" variant="live" />\n<Badge label="From BIHZ" variant="school" />\n<Badge label="Review" />`}>
          <HStack gap={2} wrap="wrap">
            <Badge label="Live" variant="live" />
            <Badge label="Breaking" variant="live" />
            <Badge label="From BIHZ" variant="school" />
            <Badge label="Review" />
            <Badge label="Opinion" />
            <Badge label="Film" />
          </HStack>
        </Example>
      </DocSection>

      <DocSection id="c-link" title="Link" intro="Ink with a quiet underline that darkens on hover. Link text says where it goes.">
        <Example title="@astryxdesign/core/Link" code={`<Link href="/films">See every club film</Link>`}>
          <Text type="article">
            Read the full <Link href="#/components">screening schedule</Link> or{' '}
            <Link href="#/components">see every club film</Link>.
          </Text>
        </Example>
      </DocSection>

      <DocSection id="c-quote" title="Pull quote" intro="A heavy rule above, a hairline below, italic serif between. Quote real people only, and name them.">
        <Example title="@astryxdesign/core/Blockquote" code={`<Blockquote cite="Sample quote, attributed in a real story">…</Blockquote>`}>
          <Blockquote cite="Sample quote. Real stories name the speaker.">
            We had forty chairs and sixty people. Nobody minded standing.
          </Blockquote>
        </Example>
      </DocSection>

      <DocSection id="c-forms" title="Form fields" intro="Labels always visible, square fields, errors in safelight that say how to fix them.">
        <Example
          title="TextInput, TextArea, Selector, CheckboxInput, Switch"
          code={`<TextInput label="Your name" value={name} onChange={setName} isRequired />
<Selector label="Desk" value={desk} onChange={v => setDesk(v ?? 'news')} options={[…]} />
<TextArea label="Your pitch" value={pitch} onChange={setPitch} description="Two or three sentences." />`}>
          <Grid columns={{minWidth: 260, max: 2}} gap={5}>
            <TextInput label="Your name" value={name} onChange={setName} isRequired placeholder="Ana Ruiz" />
            <Selector
              label="Desk"
              value={desk}
              onChange={v => setDesk(v ?? 'news')}
              options={[
                {value: 'news', label: 'News'},
                {value: 'features', label: 'Features'},
                {value: 'sports', label: 'Sports'},
                {value: 'film', label: 'Film'},
              ]}
            />
            <TextArea
              label="Your pitch"
              value={pitch}
              onChange={setPitch}
              description="Two or three sentences: what happened, and why readers should care."
            />
            <TextInput
              label="School email"
              value="ana@"
              onChange={() => {}}
              status={{type: 'error', message: 'Enter a full school email, like ana.ruiz@school.edu.'}}
            />
            <CheckboxInput label="I took or have permission for every photo" value={agree} onChange={setAgree} />
            <Switch label="Email me when an editor replies" value={notify} onChange={setNotify} />
          </Grid>
        </Example>
      </DocSection>

      <DocSection id="c-table" title="Table" intro="For real tabular data: results, rosters, schedules with many columns. Hairline rows, tabular numbers.">
        <Example title="@astryxdesign/core/Table" code={`<Table data={rows} columns={[{key: 'team', header: 'Team'}, …]} />`}>
          <Table
            data={[
              {match: 'Round 1', opponent: 'Sample school A', result: 'Won 3–1'},
              {match: 'Round 2', opponent: 'Sample school B', result: 'Lost 0–2'},
              {match: 'Round 3', opponent: 'Sample school C', result: 'Won 2–1'},
            ]}
            columns={[
              {key: 'match', header: 'Match'},
              {key: 'opponent', header: 'Opponent'},
              {key: 'result', header: 'Result', renderCell: r => <Text type="body" hasTabularNumbers>{r.result}</Text>},
            ]}
          />
        </Example>
      </DocSection>

      <DocSection id="c-banner" title="Status banner" intro="System messages about the reader's own action: saved, failed, submitted. School announcements use Notice instead.">
        <Example title="@astryxdesign/core/Banner" code={`<Banner status="success" title="Story submitted" description="An editor will reply within two school days." />`}>
          <VStack gap={3}>
            <Banner status="success" title="Story submitted" description="An editor will reply within two school days." collapsible={false} />
            <Banner status="error" title="Photo didn’t upload" description="The file is over 20 MB. Export it smaller and try again." collapsible={false} />
          </VStack>
        </Example>
      </DocSection>

      <DocSection id="c-empty" title="Empty state" intro="Say what is missing and offer the next step. No illustrations.">
        <Example title="@astryxdesign/core/EmptyState" code={`<EmptyState title="No drafts yet" description="…" actions={<Button label="Start a story" variant="primary" />} />`}>
          <EmptyState
            icon={<Icon icon={DocumentTextIcon} size="lg" />}
            title="No drafts yet"
            description="Stories you start are saved here until you submit them."
            actions={<Button label="Start a story" variant="primary" />}
          />
        </Example>
      </DocSection>

      <DocSection id="c-tabs" title="Tabs" intro="Switch views of the same list. Sections of the paper use the section bar, not tabs.">
        <Example title="@astryxdesign/core/TabList" code={`<TabList value={tab} onChange={setTab}><Tab value="latest" label="Latest" />…</TabList>`}>
          <TabList value={tab} onChange={setTab} aria-label="Story order">
            <Tab value="latest" label="Latest" />
            <Tab value="most-read" label="Most read" />
            <Tab value="films" label="Films" />
          </TabList>
        </Example>
      </DocSection>
    </DocPage>
  );
}
