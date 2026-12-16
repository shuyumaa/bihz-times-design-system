import type {ReactNode} from 'react';
import * as stylex from '@stylexjs/stylex';
import {Table} from '@astryxdesign/core/Table';
import {DocPage, DocSection} from '../docs/DocPage';
import {ink} from '../themes/bihz/bihzTheme';

const s = stylex.create({
  chip: {
    display: 'inline-block',
    width: 48,
    height: 28,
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
  {token: '--color-background-body', paper: ink.paper, screen: ink.screen, use: 'Page'},
  {token: '--color-background-card', paper: ink.paper, screen: ink.screenRaised, use: 'Raised panels'},
  {token: '--color-background-muted', paper: ink.wash, screen: '#FFFFFF14', use: 'Quiet fills'},
  {token: '--color-background-inverted', paper: ink.black, screen: ink.projector, use: 'Reversed'},
  {token: '--color-text-primary', paper: ink.black, screen: ink.projector, use: 'Text'},
  {token: '--color-text-secondary', paper: ink.graphite, screen: ink.silver, use: 'Captions, decks'},
  {token: '--color-text-disabled', paper: ink.pencil, screen: '#737373', use: 'Disabled'},
  {token: '--color-accent', paper: ink.black, screen: ink.projector, use: 'Primary, focus'},
  {token: '--color-border', paper: ink.hairline, screen: ink.screenRule, use: 'Hairlines'},
  {token: '--color-border-emphasized', paper: ink.pencil, screen: '#737373', use: 'Stronger rules'},
  {token: '--color-border-control', paper: '#757575', screen: '#8C8C8C', use: 'Inputs'},
  {token: '--color-info', paper: ink.bihzBlue, screen: ink.bihzBlue, use: 'School ground'},
  {token: '--color-text-info', paper: ink.bihzBlue, screen: ink.projector, use: 'School type'},
  {token: '--color-info-muted', paper: ink.paper, screen: ink.screen, use: 'No pale blue'},
  {token: '--color-error', paper: ink.safelight, screen: ink.safelightType, use: 'Errors'},
  {token: '--color-error-muted', paper: ink.paper, screen: ink.screen, use: 'No pink wash'},
  {token: '--color-success, --color-warning', paper: ink.black, screen: ink.projector, use: 'Ink'},
];

const brand = [
  {token: '--bihz-blue', value: 'light-dark(#1E4BA6, #FFFFFF)', use: 'School type'},
  {token: '--bihz-blue-solid', value: '#1E4BA6', use: 'Blue grounds'},
  {token: '--bihz-on-blue', value: '#FFFFFF', use: 'On blue'},
  {token: '--bihz-safelight', value: '#AD111D', use: 'Red grounds'},
  {token: '--bihz-on-safelight', value: '#FFFFFF', use: 'On red'},
  {token: '--bihz-notice-ground', value: 'light-dark(transparent, #1E4BA6)', use: 'Notice ground'},
  {token: '--bihz-rule-heavy', value: '3px', use: 'Heavy rule'},
  {token: '--bihz-rule-double', value: '5px double', use: 'Nameplate rule'},
  {token: '--bihz-measure', value: '68ch', use: 'Reading width'},
];


const spacing = [1, 2, 3, 4, 5, 6, 8, 10, 12];

export function TokensPage(_: {onNavigate: (id: string) => void}) {
  return (
    <DocPage title="Tokens" deck="Props first, then tokens. Never a raw hex or pixel.">
      <DocSection id="t-color" title="Color">
        <Table
          density="compact"
          data={color}
          columns={[
            {key: 'paper', header: 'Paper', renderCell: r => <Chip value={r.paper} />},
            {key: 'screen', header: 'Screen', renderCell: r => <Chip value={r.screen} />},
            {key: 'token', header: 'Token', renderCell: r => <Code>{r.token}</Code>},
            {key: 'use', header: 'Use'},
          ]}
        />
      </DocSection>

      <DocSection id="t-brand" title="BIHZ tokens">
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

      <DocSection id="t-space" title="Spacing">
        <Table
          density="compact"
          data={spacing.map(n => ({step: n}))}
          columns={[
            {key: 'step', header: 'Token', renderCell: r => <Code>--spacing-{r.step}</Code>},
            {key: 'bar', header: 'Size', renderCell: r => <span {...stylex.props(s.bar)} style={{width: `calc(var(--spacing-${r.step}) * 4)`}} />},
          ]}
        />
      </DocSection>

      <DocSection id="t-shape" title="Shape and motion">
        <Table
          density="compact"
          data={[
            {name: 'Radius', value: '0'},
            {name: 'Shadow', value: 'Popovers only'},
            {name: 'Focus ring', value: '2 px ink, 3 px offset'},
            {name: 'Motion', value: 'Crisp, no bounce'},
            {name: 'Reduced motion', value: 'Respected'},
          ]}
          columns={[
            {key: 'name', header: 'Property'},
            {key: 'value', header: 'Value'},
          ]}
        />
      </DocSection>
    </DocPage>
  );
}
