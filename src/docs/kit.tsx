import type {ReactNode} from 'react';
import * as stylex from '@stylexjs/stylex';
import {Text} from '@astryxdesign/core/Text';
import {VStack, HStack} from '@astryxdesign/core/Stack';
import {Grid} from '@astryxdesign/core/Grid';
import {CodeBlock} from '@astryxdesign/core/CodeBlock';

/* ---------------------------------------------------------------- Swatch */

export type SwatchProps = {
  name: string;
  /** The hex value. */
  value: string;
  /** Optional token name, set small under the value. */
  token?: string;
  /** "lg" for the three voice colors; "md" for greys. */
  size?: 'md' | 'lg';
  /** Type color on the chip for "lg": the label sits inside the color. */
  on?: string;
};

const swatch = stylex.create({
  chip: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-end',
    gap: 'var(--spacing-1)',
    padding: 'var(--spacing-5)',
    boxShadow: 'inset 0 0 0 1px var(--color-border)',
  },
  md: {height: 120},
  lg: {height: 280},
  bigName: {fontFamily: 'var(--font-family-heading)', fontWeight: 700, fontSize: '1.75rem', lineHeight: 1.1},
  bigValue: {fontFamily: 'var(--font-family-code)', fontWeight: 700, fontSize: '1rem'},
});

export function Swatch({name, value, token, size = 'md', on}: SwatchProps) {
  if (size === 'lg') {
    return (
      <figure {...stylex.props(swatch.chip, swatch.lg)} style={{backgroundColor: value, color: on, margin: 0}}>
        <span {...stylex.props(swatch.bigName)}>{name}</span>
        <span {...stylex.props(swatch.bigValue)}>{value}</span>
      </figure>
    );
  }
  return (
    <VStack as="figure" gap={2}>
      <span {...stylex.props(swatch.chip, swatch.md)} style={{backgroundColor: value}} aria-hidden="true" />
      <VStack as="figcaption" gap={0.5}>
        <Text type="headline-sm">{name}</Text>
        <Text type="timecode" color="secondary">
          {value}
        </Text>
        {token ? (
          <Text type="code" size="sm" color="secondary">
            {token}
          </Text>
        ) : null}
      </VStack>
    </VStack>
  );
}

/* ---------------------------------------------------------------- Do / Don't */

const dd = stylex.create({
  panel: {
    display: 'flex',
    flexDirection: 'column',
    gap: 'var(--spacing-3)',
    paddingBlockStart: 'var(--spacing-3)',
    borderBlockStartWidth: '3px',
    borderBlockStartStyle: 'solid',
    borderBlockStartColor: 'var(--color-text-primary)',
  },
  dont: {borderBlockStartColor: 'var(--bihz-safelight)'},
  stage: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 180,
    padding: 'var(--spacing-5)',
    backgroundColor: 'var(--color-background-muted)',
  },
  verdict: {fontFamily: 'var(--font-family-heading)', fontWeight: 700},
  verdictDont: {color: 'var(--bihz-safelight)'},
});

export function DoDont({kind, children, note}: {kind: 'do' | 'dont'; children?: ReactNode; note: string}) {
  const isDont = kind === 'dont';
  return (
    <figure {...stylex.props(dd.panel, isDont && dd.dont)}>
      {children ? <span {...stylex.props(dd.stage)}>{children}</span> : null}
      <figcaption>
        <span {...stylex.props(dd.verdict, isDont && dd.verdictDont)}>{isDont ? 'Don’t. ' : 'Do. '}</span>
        <Text type="body">{note}</Text>
      </figcaption>
    </figure>
  );
}

export function DoDontPair({children}: {children: ReactNode}) {
  return (
    <Grid columns={{minWidth: 280, max: 2}} gap={6}>
      {children}
    </Grid>
  );
}

/* ---------------------------------------------------------------- Example */

const ex = stylex.create({
  stage: {
    display: 'flex',
    flexDirection: 'column',
    gap: 'var(--spacing-4)',
    padding: {default: 'var(--spacing-6)', '@media (max-width: 760px)': 'var(--spacing-4)'},
    boxShadow: 'inset 0 0 0 1px var(--color-border)',
    backgroundColor: 'var(--color-background-surface)',
  },
  center: {alignItems: 'center', justifyContent: 'center', minHeight: 200},
});

/** A live rendering of a component, with the code that makes it. */
export function Example({
  children,
  code,
  title,
  isCentered = false,
}: {
  children: ReactNode;
  code?: string;
  title?: string;
  isCentered?: boolean;
}) {
  return (
    <VStack gap={0}>
      <figure {...stylex.props(ex.stage, isCentered && ex.center)} aria-label={title}>
        {children}
      </figure>
      {code ? <CodeBlock code={code} language="tsx" width="100%" title={title} container="section" size="sm" isCollapsible collapsibleThreshold={3} /> : null}
    </VStack>
  );
}

/* ---------------------------------------------------------------- Facts */

/** A short definition list for anatomy and specs. */
export function Facts({rows}: {rows: [string, ReactNode][]}) {
  return (
    <VStack as="dl" gap={0}>
      {rows.map(([k, v]) => (
        <HStack key={k} gap={4} wrap="wrap" paddingBlock={2} xstyle={facts.row}>
          <dt {...stylex.props(facts.term)}>{k}</dt>
          <dd {...stylex.props(facts.def)}>
            <Text type="body">{v}</Text>
          </dd>
        </HStack>
      ))}
    </VStack>
  );
}

const facts = stylex.create({
  row: {rowGap: 'var(--spacing-1)', borderBlockEndWidth: '1px', borderBlockEndStyle: 'solid', borderBlockEndColor: 'var(--color-border)'},
  term: {flex: '0 0 11rem', fontWeight: 600, fontFamily: 'var(--font-family-heading)'},
  def: {margin: 0, flex: '1 1 20rem', maxWidth: 'var(--bihz-measure)', textWrap: 'pretty'},
});
