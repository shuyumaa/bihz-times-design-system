import type {ReactNode} from 'react';
import * as stylex from '@stylexjs/stylex';
import {Text} from '@astryxdesign/core/Text';
import {VStack, HStack} from '@astryxdesign/core/Stack';
import {Grid} from '@astryxdesign/core/Grid';
import {CodeBlock} from '@astryxdesign/core/CodeBlock';

/* ---------------------------------------------------------------- Swatch */

export type SwatchProps = {
  name: string;
  token: string;
  /** Light and dark values, as published. */
  light: string;
  dark?: string;
  role: string;
  /** Measured contrast against paper (light) and screen (dark), e.g. "21:1". */
  contrast?: string;
};

const swatch = stylex.create({
  chip: {
    height: 88,
    boxShadow: 'inset 0 0 0 1px var(--color-border)',
  },
  split: {display: 'grid', gridTemplateColumns: '1fr 1fr', height: 88, boxShadow: 'inset 0 0 0 1px var(--color-border)'},
  half: {height: '100%'},
});

export function Swatch({name, token, light, dark, role, contrast}: SwatchProps) {
  return (
    <VStack as="figure" gap={2}>
      {dark && dark !== light ? (
        <span {...stylex.props(swatch.split)} aria-hidden="true">
          <span {...stylex.props(swatch.half)} style={{backgroundColor: light}} />
          <span {...stylex.props(swatch.half)} style={{backgroundColor: dark}} />
        </span>
      ) : (
        <span {...stylex.props(swatch.chip)} style={{backgroundColor: light}} aria-hidden="true" />
      )}
      <VStack as="figcaption" gap={0.5}>
        <Text type="headline-sm">{name}</Text>
        <Text type="code" size="sm">
          {token}
        </Text>
        <Text type="supporting" color="secondary">
          {dark && dark !== light ? `${light} on paper, ${dark} on screen` : light}
        </Text>
        <Text type="supporting">{role}</Text>
        {contrast ? (
          <Text type="supporting" color="secondary">
            Contrast {contrast}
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
      {code ? <CodeBlock code={code} language="tsx" width="100%" title={title} container="section" /> : null}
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
