import * as stylex from '@stylexjs/stylex';
import {Table} from '@astryxdesign/core/Table';
import {CodeBlock} from '@astryxdesign/core/CodeBlock';
import {DocPage, DocSection} from '../docs/DocPage';
import {Facts} from '../docs/kit';

const s = stylex.create({code: {fontFamily: 'var(--font-family-code)', fontSize: '0.9375rem'}});

const tree = `src/
  themes/bihz/bihzTheme.ts   every brand value
  brand/                     BIHZ components
  docs/                      parts of this guide
  pages/                     one file per section
  content/samples.ts         sample copy
public/
  brand/                     logo masters
  fonts/                     self-hosted fonts`;

export function ContributePage(_: {onNavigate: (id: string) => void}) {
  return (
    <DocPage title="Contribute" deck="Any member can propose a change. The design editor decides.">
      <DocSection id="k-change" title="Steps">
        <Facts
          rows={[
            ['1', 'Open an issue with a sketch'],
            ['2', 'Agree it with the design editor'],
            ['3', 'Values in the theme, parts in src/brand'],
            ['4', 'Add an example to Components'],
            ['5', 'Pull request with Paper and Screen shots'],
          ]}
        />
      </DocSection>

      <DocSection id="k-files" title="Files">
        <CodeBlock code={tree} language="text" width="100%" />
      </DocSection>

      <DocSection id="k-commands" title="Commands">
        <Table
          density="compact"
          data={[
            {cmd: 'npm run dev', what: 'Run locally'},
            {cmd: 'npm run build', what: 'Theme, then site'},
            {cmd: 'npm run typecheck', what: 'TypeScript'},
            {cmd: 'npm run doctor', what: 'Astryx checks'},
          ]}
          columns={[
            {key: 'cmd', header: 'Command', renderCell: r => <code {...stylex.props(s.code)}>{r.cmd}</code>},
            {key: 'what', header: ''},
          ]}
        />
      </DocSection>

      <DocSection id="k-log" title="Changelog">
        <Table
          density="compact"
          data={[
            {v: '1.2', date: 'Dec. 16, 2026', what: 'Shorter guide, bigger examples.'},
            {v: '1.1', date: 'Dec. 16, 2026', what: 'One blue, one red. TV states. Posters and social.'},
            {v: '1.0', date: 'Dec. 14, 2026', what: 'First edition.'},
          ]}
          columns={[
            {key: 'v', header: 'Version', renderCell: r => <code {...stylex.props(s.code)}>{r.v}</code>},
            {key: 'date', header: 'Date'},
            {key: 'what', header: 'Change'},
          ]}
        />
      </DocSection>
    </DocPage>
  );
}
