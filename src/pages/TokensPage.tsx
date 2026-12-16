import type {ReactNode} from 'react';
import * as stylex from '@stylexjs/stylex';
import {Text} from '@astryxdesign/core/Text';
import {Table} from '@astryxdesign/core/Table';
import {DocPage, DocSection, Prose} from '../docs/DocPage';
import {Example} from '../docs/kit';
import {ink} from '../themes/bihz/bihzTheme';

const OUTLINE = [
  {id: 't-use', label: 'Using tokens', level: 2 as const},
  {id: 't-color', label: 'Color', level: 2 as const},
  {id: 't-brand', label: 'BIHZ tokens', level: 2 as const},
  {id: 't-type', label: 'Type', level: 2 as const},
  {id: 't-space', label: 'Spacing', level: 2 as const},
  {id: 't-shape', label: 'Shape and motion', level: 2 as const},
];

const s = stylex.create({
  chip: {
    display: 'inline-block',
    width: 28,
    height: 18,
    verticalAlign: 'middle',
    boxShadow: 'inset 0 0 0 1px var(--color-border-emphasized)',
  },
  bar: {display: 'block', height: 12, backgroundColor: 'var(--color-text-primary)'},
  code: {fontFamily: 'var(--font-family-code)', fontSize: '0.9375rem', whiteSpace: 'nowrap'},
});

function Chip({value}: {value: string}) {
  return <span {...stylex.props(s.chip)} style={{background: value}} aria-hidden="true" />;
}

function Code({children}: {children: ReactNode}) {
  return <code {...stylex.props(s.code)}>{children}</code>;
}

type ColorRow = {token: string; paper: string; screen: string; use: string};

const color: ColorRow[] = [
  {token: '--color-background-body', paper: ink.paper, screen: ink.screen, use: 'The page.'},
  {token: '--color-background-card', paper: ink.paper, screen: ink.screenRaised, use: 'Raised panels on the screen; same as the page on paper.'},
  {token: '--color-background-muted', paper: ink.wash, screen: '#FFFFFF14', use: 'Photo slots, code, quiet fills.'},
  {token: '--color-background-inverted', paper: ink.black, screen: ink.projector, use: 'The ticker strip and reversed type.'},
  {token: '--color-text-primary', paper: ink.black, screen: ink.projector, use: 'Headlines and body.'},
  {token: '--color-text-secondary', paper: ink.graphite, screen: ink.silver, use: 'Decks in lists, captions, places.'},
  {token: '--color-text-disabled', paper: ink.pencil, screen: '#737373', use: 'Disabled controls only.'},
  {token: '--color-accent', paper: ink.black, screen: ink.projector, use: 'Primary buttons, selection, focus. Ink is the accent.'},
  {token: '--color-border', paper: ink.hairline, screen: ink.screenRule, use: 'Hairlines and column rules.'},
  {token: '--color-border-emphasized', paper: ink.pencil, screen: '#737373', use: 'Stronger rules and table heads.'},
  {token: '--color-border-control', paper: '#757575', screen: '#8C8C8C', use: 'Input edges, 3:1 or better.'},
  {token: '--color-info', paper: ink.bihzBlue, screen: ink.bihzBlue, use: 'BIHZ blue as a ground. Type on it is white.'},
  {token: '--color-text-info', paper: ink.bihzBlue, screen: ink.projector, use: 'School type: blue on paper, white on screen.'},
  {token: '--color-info-muted', paper: ink.paper, screen: ink.screen, use: 'No pale blue: the page ground in both modes.'},
  {token: '--color-error', paper: ink.safelight, screen: ink.safelightType, use: 'Form error text and field ring.'},
  {token: '--color-error-muted', paper: ink.paper, screen: ink.screen, use: 'No pink wash: the page ground in both modes.'},
  {token: '--color-success, --color-warning', paper: ink.black, screen: ink.projector, use: 'Ink. The words carry the state.'},
];

const brand = [
  {token: '--bihz-blue', value: 'light-dark(#1E4BA6, #FFFFFF)', use: 'School type: schedule times, notice frames and credits.'},
  {token: '--bihz-blue-solid', value: '#1E4BA6', use: 'Blue grounds: solid notices, the Now row, the TV band, the ticker label.'},
  {token: '--bihz-on-blue', value: '#FFFFFF', use: 'Type on a blue ground.'},
  {token: '--bihz-safelight', value: '#AD111D', use: 'Red grounds: Live badge, change tags, the breaking screen.'},
  {token: '--bihz-on-safelight', value: '#FFFFFF', use: 'Type on a red ground.'},
  {token: '--bihz-notice-ground', value: 'light-dark(transparent, #1E4BA6)', use: 'A framed notice: paper on paper, solid blue on screen.'},
  {token: '--bihz-rule-heavy', value: '3px', use: 'The rule above a pull quote or section name.'},
  {token: '--bihz-rule-double', value: '5px double', use: 'Under the nameplate. Once per page.'},
  {token: '--bihz-measure', value: '68ch', use: 'The widest a column of reading text may run.'},
];

const type = [
  {type: 'nameplate', face: 'Typewriter 700', size: 'Fluid, 2.75–5.25 rem', use: 'The paper’s name when set in type, not the logo.'},
  {type: 'headline-xl', face: 'Serif 700', size: 'Fluid, 2.25–3.75 rem', use: 'Page titles and the lead story.'},
  {type: 'headline', face: 'Serif 700', size: 'Fluid, 1.5–2.125 rem', use: 'Section heads, second stories.'},
  {type: 'headline-sm', face: 'Serif 700', size: '1.25 rem', use: 'Story lists and briefs.'},
  {type: 'deck', face: 'Serif 400, graphite', size: '1.1875 rem, leading 1.45', use: 'The one-sentence summary under a headline.'},
  {type: 'article', face: 'Serif 400', size: '1.1875 rem, leading 1.6', use: 'Body copy of stories.'},
  {type: 'byline', face: 'Serif 600, small caps', size: '0.875 rem', use: 'Credits.'},
  {type: 'dateline', face: 'Serif 400, graphite', size: '0.875 rem', use: 'Dates and places.'},
  {type: 'caption', face: 'Serif italic, graphite', size: '0.8125 rem', use: 'Under photos and frames.'},
  {type: 'timecode', face: 'Typewriter 700, tabular', size: '0.875 rem', use: 'Runtimes, reels, 24-hour times.'},
  {type: 'section', face: 'Serif 700', size: '0.9375 rem', use: 'Section labels in lists and the section bar.'},
];

const spacing = [1, 2, 3, 4, 5, 6, 8, 10, 12];

export function TokensPage(_: {onNavigate: (id: string) => void}) {
  return (
    <DocPage
      title="Tokens"
      deck="Every value in the system, by name. Pages use these names; the theme file decides what they are. Change a value there and every page follows."
      outline={OUTLINE}>
      <DocSection id="t-use" title="Using tokens" intro="Reach for a component prop first, then a token. A raw hex or pixel value in page code is a bug.">
        <Example
          title="In a StyleX style"
          code={`const styles = stylex.create({
  rule: {
    borderBlockStartWidth: 'var(--bihz-rule-heavy)',
    borderBlockStartStyle: 'solid',
    borderBlockStartColor: 'var(--color-text-primary)',
    paddingBlockStart: 'var(--spacing-3)',
  },
});`}>
          <Prose>
            <Text as="p" type="body">
              Tokens are CSS custom properties written by the theme build into <Code>src/themes/bihz/bihz.css</Code>. Each colour has a Paper value and a Screen value; the browser picks one from the mode. Write borders as longhands: StyleX drops the shorthand.
            </Text>
          </Prose>
        </Example>
      </DocSection>

      <DocSection id="t-color" title="Color" intro="Semantic names from Astryx, with BIHZ values. Paper is light mode; Screen is dark mode.">
        <Table
          density="compact"
          data={color}
          columns={[
            {key: 'token', header: 'Token', renderCell: r => <Code>{r.token}</Code>},
            {key: 'paper', header: 'Paper', renderCell: r => <><Chip value={r.paper} /> <Code>{r.paper}</Code></>},
            {key: 'screen', header: 'Screen', renderCell: r => <><Chip value={r.screen} /> <Code>{r.screen}</Code></>},
            {key: 'use', header: 'Use'},
          ]}
        />
      </DocSection>

      <DocSection id="t-brand" title="BIHZ tokens" intro="Local to this theme. They exist because Astryx has no name for a column measure or a double rule.">
        <Table
          density="compact"
          data={brand}
          columns={[
            {key: 'token', header: 'Token', renderCell: r => <Code>{r.token}</Code>},
            {key: 'value', header: 'Value', renderCell: r => <Code>{r.value}</Code>},
            {key: 'use', header: 'Use'},
          ]}
        />
      </DocSection>

      <DocSection id="t-type" title="Type" intro={<>Text types set on <Code>{'<Text type="…">'}</Code>. Families: <Code>--font-family-heading</Code> and <Code>--font-family-body</Code> (New York, then Source Serif 4) and <Code>--font-family-code</Code> (Courier Prime).</>}>
        <Table
          density="compact"
          data={type}
          columns={[
            {key: 'type', header: 'Type', renderCell: r => <Code>{r.type}</Code>},
            {key: 'face', header: 'Face'},
            {key: 'size', header: 'Size'},
            {key: 'use', header: 'Use'},
          ]}
        />
      </DocSection>

      <DocSection id="t-space" title="Spacing" intro="Astryx’s spacing scale, unchanged. Stack and Grid take the step number as gap and padding props.">
        <Table
          density="compact"
          data={spacing.map(n => ({step: n}))}
          columns={[
            {key: 'step', header: 'Token', renderCell: r => <Code>--spacing-{r.step}</Code>},
            {key: 'bar', header: 'Size', renderCell: r => <span {...stylex.props(s.bar)} style={{width: `var(--spacing-${r.step})`}} />},
            {
              key: 'use',
              header: 'Typical use',
              renderCell: r =>
                ({1: 'Byline to date', 2: 'Headline to deck', 3: 'Inside a notice', 4: 'Between stories in a list', 5: 'Section head to content', 6: 'Example padding', 8: 'Page padding', 10: 'Between sections', 12: 'Above the footer'})[r.step] ?? '',
            },
          ]}
        />
      </DocSection>

      <DocSection id="t-shape" title="Shape and motion" intro="Set once in the theme, not per component.">
        <Table
          density="compact"
          data={[
            {name: 'Radius', value: '0 everywhere', why: 'Newsprint has no rounded corners. Pills and soft cards read as an app, not a paper.'},
            {name: 'Shadow', value: 'Popovers only', why: 'Pages are flat. Rules separate things, not shadows.'},
            {name: 'Focus ring', value: '2 px ink, 3 px offset', why: 'Visible on every ground, like a registration mark.'},
            {name: 'Motion tempo', value: '0.9, crisp', why: 'Quick and mechanical, like a projector gate. No bounce.'},
            {name: 'Reduced motion', value: 'Respected', why: 'The ticker stops and wraps; smooth scrolling turns off.'},
          ]}
          columns={[
            {key: 'name', header: 'Property'},
            {key: 'value', header: 'Value'},
            {key: 'why', header: 'Why'},
          ]}
        />
      </DocSection>
    </DocPage>
  );
}
