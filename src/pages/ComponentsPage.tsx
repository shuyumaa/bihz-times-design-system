import {useState} from 'react';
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
import {Example} from '../docs/kit';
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

export function ComponentsPage(_: {onNavigate: (id: string) => void}) {
  const [name, setName] = useState('');
  const [pitch, setPitch] = useState('');
  const [desk, setDesk] = useState('news');
  const [agree, setAgree] = useState(false);
  const [notify, setNotify] = useState(true);
  const [tab, setTab] = useState('latest');

  return (
    <DocPage title="Components" deck="Brand parts first, then Astryx in the BIHZ theme.">

      <DocSection id="c-story" title="Story" intro="Lead, standard, brief.">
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
      </DocSection>

      <DocSection id="c-byline" title="Byline and caption">
        <Example
          title="Byline.tsx, Caption.tsx"
          code={`<Byline credit="By Ana Ruiz" date="Dec. 14, 2026" dateTime="2026-12-14" length="5 min read" />
<figure><img … /><Caption credit="Photo: Film Desk.">The crew sets up in the gym.</Caption></figure>`}>
          <Byline credit="By Ana Ruiz" date="Dec. 14, 2026" dateTime="2026-12-14" length="5 min read" />
          <Caption credit="Photo: Film Desk.">The crew sets up in the gym.</Caption>
        </Example>
      </DocSection>

      <DocSection id="c-film" title="Film frame" intro="Dark, 16:9.">
        <Example title="FilmFrame.tsx" code={`<FilmFrame title="Night Bus" runtime="9:02" reel="Reel 3" size="lg" />`}>
          <FilmFrame title="Night Bus" runtime="9:02" reel="Reel 3" size="lg" />
        </Example>
      </DocSection>

      <DocSection id="c-notice" title="Notice" intro="The school speaking. Solid for the most urgent.">
        <Example
          title="Notice.tsx"
          code={`<Notice title="Robotics moves to Room 204 today" from="From the ASA office">…</Notice>
<Notice tone="solid" title="Early dismissal Friday at 13:00" from="From the principal's office">…</Notice>`}>
          <Grid columns={{minWidth: 260, max: 2}} gap={5}>
            <Notice title="Robotics moves to Room 204 today" from="From the ASA office">
              The workshop is closed for a safety check.
            </Notice>
            <Notice tone="solid" title="Early dismissal Friday at 13:00" from="From the principal’s office">
              Buses leave at 13:15.
            </Notice>
          </Grid>
        </Example>
      </DocSection>

      <DocSection id="c-schedule" title="Schedule">
        <Example title="Schedule.tsx" code={`<Schedule caption="After school today" items={[{time: '15:30', activity: 'Debate Society', place: 'Room 112', isNow: true}, …]} />`}>
          <Schedule caption="After school today" items={asa} />
        </Example>
      </DocSection>

      <DocSection id="c-ticker" title="Ticker">
        <Example title="Ticker.tsx" code={`<Ticker label="BIHZ Times" items={headlines} duration={60} />`}>
          <ScreeningRoom>
            <Ticker label="BIHZ Times" items={tickerItems} duration={45} />
          </ScreeningRoom>
        </Example>
      </DocSection>

      <DocSection id="c-rules" title="Rules">
        <Example
          title="SprocketRule.tsx, Columns.tsx"
          code={`<SprocketRule variant="strip" />
<SprocketRule variant="perforation" />
<Columns label="Briefs"><Column span={6} isFirst>…</Column><Column span={6} isLast>…</Column></Columns>`}>
          <SprocketRule variant="strip" />
          <SprocketRule variant="perforation" />
        </Example>
      </DocSection>

      <DocSection id="c-masthead" title="Logo">
        <Example
          title="Masthead.tsx, Logo.tsx"
          isCentered
          code={`<Logo tone="ink" height={200} />`}>
          <Logo tone="ink" height={200} alt="BIHZ Times" />
        </Example>
      </DocSection>

      <Divider variant="strong" />

      <DocSection id="c-button" title="Button" intro="One primary per view.">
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

      <DocSection id="c-badge" title="Badge" intro="Status and category only.">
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

      <DocSection id="c-link" title="Link">
        <Example title="@astryxdesign/core/Link" code={`<Link href="/films">See every club film</Link>`}>
          <Text type="article">
            Read the full <Link href="#/components">screening schedule</Link> or{' '}
            <Link href="#/components">see every club film</Link>.
          </Text>
        </Example>
      </DocSection>

      <DocSection id="c-quote" title="Pull quote" intro="Real people only, named.">
        <Example title="@astryxdesign/core/Blockquote" code={`<Blockquote cite="Sample quote, attributed in a real story">…</Blockquote>`}>
          <Blockquote cite="Sample quote">
            We had forty chairs and sixty people. Nobody minded standing.
          </Blockquote>
        </Example>
      </DocSection>

      <DocSection id="c-forms" title="Form fields">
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
              description="Two or three sentences."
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

      <DocSection id="c-table" title="Table">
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

      <DocSection id="c-banner" title="Banner" intro="About the reader’s own action.">
        <Example title="@astryxdesign/core/Banner" code={`<Banner status="success" title="Story submitted" description="An editor will reply within two school days." />`}>
          <VStack gap={3}>
            <Banner status="success" title="Story submitted" description="An editor replies within two school days." collapsible={false} />
            <Banner status="error" title="Photo didn’t upload" description="Over 20 MB. Export it smaller and try again." collapsible={false} />
          </VStack>
        </Example>
      </DocSection>

      <DocSection id="c-empty" title="Empty state">
        <Example title="@astryxdesign/core/EmptyState" code={`<EmptyState title="No drafts yet" description="…" actions={<Button label="Start a story" variant="primary" />} />`}>
          <EmptyState
            icon={<Icon icon={DocumentTextIcon} size="lg" />}
            title="No drafts yet"
            description="Stories you start are saved here."
            actions={<Button label="Start a story" variant="primary" />}
          />
        </Example>
      </DocSection>

      <DocSection id="c-tabs" title="Tabs">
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
