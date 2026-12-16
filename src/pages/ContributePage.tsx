import * as stylex from '@stylexjs/stylex';
import {Text} from '@astryxdesign/core/Text';
import {Table} from '@astryxdesign/core/Table';
import {CodeBlock} from '@astryxdesign/core/CodeBlock';
import {DocPage, DocSection, Prose} from '../docs/DocPage';
import {Facts} from '../docs/kit';

const OUTLINE = [
  {id: 'k-change', label: 'Proposing a change', level: 2 as const},
  {id: 'k-files', label: 'Where things live', level: 2 as const},
  {id: 'k-commands', label: 'Commands', level: 2 as const},
  {id: 'k-preflight', label: 'Before you open a pull request', level: 2 as const},
  {id: 'k-log', label: 'Changelog', level: 2 as const},
];

const s = stylex.create({code: {fontFamily: 'var(--font-family-code)', fontSize: '0.9375rem'}});

const tree = `src/
  themes/bihz/bihzTheme.ts   every brand value: colour, type, radius, motion
  brand/                     BIHZ components: Masthead, Story, FilmFrame, Notice,
                             Schedule, Ticker, TvChannel, SprocketRule, Columns
  docs/                      the parts of this guide: DocPage, Example, Facts
  pages/                     one file per section of this guide
  content/samples.ts         sample copy; replace, never publish as news
  styles/global.css          fonts, print styles, selection colour
public/
  brand/                     logo masters (ink, paper, original)
  fonts/                     Source Serif 4 and Courier Prime, self-hosted`;

export function ContributePage(_: {onNavigate: (id: string) => void}) {
  return (
    <DocPage
      title="Contribute"
      deck="The system belongs to the club. Any member can propose a change; the design editor decides, and every change is written down."
      outline={OUTLINE}>
      <DocSection id="k-change" title="Proposing a change" intro="Most problems are solved by a component that already exists. Check the Components and Pages sections first.">
        <Facts
          rows={[
            ['1. Describe the need', 'Open an issue: what you are making, what the system doesn’t cover, and a screenshot or sketch.'],
            ['2. Talk to the design editor', 'They decide whether it is a new component, a new variant, or a page-level choice that stays out of the system.'],
            ['3. Build it in the theme or in brand/', 'Values go in the theme. New parts go in src/brand, built from Astryx components and tokens.'],
            ['4. Document it here', 'Every component gets a section on the Components page: what it is for, what it is not for, and an example.'],
            ['5. Open a pull request', 'With before and after screenshots in Paper and Screen.'],
          ]}
        />
      </DocSection>

      <DocSection id="k-files" title="Where things live" intro="Brand decisions are made in one file. If you find yourself writing a colour in a page, it belongs in the theme instead.">
        <CodeBlock code={tree} language="text" width="100%" title="Project layout" />
      </DocSection>

      <DocSection id="k-commands" title="Commands" intro="Run from the project folder. Node 20 or later.">
        <Table
          density="compact"
          data={[
            {cmd: 'npm install', what: 'Install everything once.'},
            {cmd: 'npm run dev', what: 'Run this guide locally with live reload.'},
            {cmd: 'npm run build', what: 'Rebuild the theme, then the site, into dist/.'},
            {cmd: 'npm run typecheck', what: 'Check every file with TypeScript.'},
            {cmd: 'npm run doctor', what: 'Ask Astryx to check the built site for setup mistakes.'},
            {cmd: 'npx astryx component <Name>', what: 'Read an Astryx component’s props before using it.'},
          ]}
          columns={[
            {key: 'cmd', header: 'Command', renderCell: r => <code {...stylex.props(s.code)}>{r.cmd}</code>},
            {key: 'what', header: 'What it does'},
          ]}
        />
      </DocSection>

      <DocSection id="k-preflight" title="Before you open a pull request" intro="The reviewer will check the same list.">
        <Table
          density="compact"
          data={[
            {check: 'No raw hex values or pixel sizes in page code; tokens and props only'},
            {check: 'No plain divs; Astryx Stack, Grid and the BIHZ parts handle layout'},
            {check: 'Borders written as longhands (width, style, colour), never shorthand'},
            {check: 'Blue only where the school speaks; red only for live, changes and errors'},
            {check: 'Sentence case everywhere; no all-caps labels, no arrows on links'},
            {check: 'Checked in Paper and Screen, at 390 px and 1440 px'},
            {check: 'The accessibility checklist passes'},
            {check: 'npm run typecheck, npm run build and npm run doctor pass'},
          ]}
          columns={[{key: 'check', header: 'Check'}]}
        />
      </DocSection>

      <DocSection id="k-log" title="Changelog" intro="Newest first. Every change to the theme or a brand component gets a line.">
        <Prose>
          <Text as="h3" type="headline-sm" display="block">
            1.1, Dec. 16, 2026
          </Text>
          <Text as="p" type="article">
            One blue and one red. The pale blue wash, the light blue for dark mode and the stock status greens and ambers are gone. On the screen, color is only a ground with white type: the Now row is solid blue, schedule changes sit on a red tag, and framed notices turn solid in Screen mode. Safelight darkened to #AD111D so white type on it clears 7:1. Code samples are set in ink and blue.
          </Text>
          <Text as="p" type="article">
            BIHZ TV gains a breaking state, a standby state and an empty-schedule rail, with a gallery of stills and a broadcast-day table. New ScaledCanvas and Posters components draw the A3 screening poster, the A4 notice poster, the social post and the social story at their real sizes. Copy across the guide rewritten to state facts.
          </Text>
          <Text as="h3" type="headline-sm" display="block">
            1.0, Dec. 14, 2026
          </Text>
          <Text as="p" type="article">
            First edition. The BIHZ theme on Astryx: black-and-white Times, BIHZ blue for the school, safelight for live and errors. Brand components for stories, films, notices, schedules, the ticker and the BIHZ TV channel. Guidance for voice, accessibility, print and the hallway screen.
          </Text>
          <Text as="p" type="body" color="secondary">
            Open questions: the official school blue (#1E4BA6 is a stand-in until the school confirms it), and a vector master of the logo.
          </Text>
        </Prose>
      </DocSection>
    </DocPage>
  );
}
