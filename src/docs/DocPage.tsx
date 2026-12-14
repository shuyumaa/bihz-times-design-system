import type {ReactNode} from 'react';
import * as stylex from '@stylexjs/stylex';
import {Text} from '@astryxdesign/core/Text';
import {VStack} from '@astryxdesign/core/Stack';
import {Outline, type OutlineItem} from '@astryxdesign/core/Outline';
import {Divider} from '@astryxdesign/core/Divider';

/**
 * DocPage — a section front for one part of the system.
 * A headline and deck open the page; an outline rail keeps the reader oriented on wide screens.
 */
export type DocPageProps = {
  title: string;
  deck: string;
  outline?: OutlineItem[];
  children?: ReactNode;
};

const MQ_WIDE = '@media (min-width: 1100px)';

const styles = stylex.create({
  root: {
    maxWidth: 1440,
    width: '100%',
    marginInline: 'auto',
    paddingInline: {default: 'var(--spacing-4)', '@media (min-width: 761px)': 'var(--spacing-8)'},
    paddingBlock: 'var(--spacing-8)',
  },
  opener: {
    display: 'flex',
    flexDirection: 'column',
    gap: 'var(--spacing-3)',
    maxWidth: '44rem',
    paddingBlockEnd: 'var(--spacing-6)',
  },
  body: {
    display: 'grid',
    gridTemplateColumns: {default: 'minmax(0, 1fr)', [MQ_WIDE]: 'minmax(0, 1fr) 14rem'},
    gap: 'var(--spacing-10)',
    paddingBlockStart: 'var(--spacing-6)',
  },
  main: {minWidth: 0},
  rail: {
    display: {default: 'none', [MQ_WIDE]: 'block'},
    position: 'sticky',
    top: 'var(--spacing-6)',
    alignSelf: 'start',
    paddingInlineStart: 'var(--spacing-4)',
    borderInlineStartWidth: '1px',
    borderInlineStartStyle: 'solid',
    borderInlineStartColor: 'var(--color-border)',
  },
});

/** Keeps running text at a reading measure (about 68 characters). */
export function Prose({children}: {children: ReactNode}) {
  return (
    <VStack gap={4} maxWidth="var(--bihz-measure)">
      {children}
    </VStack>
  );
}

export function DocPage({title, deck, outline, children}: DocPageProps) {
  return (
    <article {...stylex.props(styles.root)}>
      <header {...stylex.props(styles.opener)}>
        <Text as="h1" type="headline-xl" display="block">
          {title}
        </Text>
        <Text as="p" type="deck">
          {deck}
        </Text>
      </header>
      <Divider variant="strong" />
      <VStack xstyle={styles.body}>
        <VStack gap={10} xstyle={styles.main}>{children}</VStack>
        {outline ? (
          <aside {...stylex.props(styles.rail)} aria-label="On this page">
            <Outline items={outline} label="On this page" density="compact" />
          </aside>
        ) : null}
      </VStack>
    </article>
  );
}

/** One titled block of a DocPage. The id feeds the outline rail. */
export function DocSection({id, title, intro, children}: {id: string; title: string; intro?: ReactNode; children?: ReactNode}) {
  return (
    <VStack as="section" gap={5} aria-labelledby={id}>
      <VStack gap={2}>
        <Text as="h2" type="headline" display="block" id={id}>
          {title}
        </Text>
        {intro ? (
          <Prose>
            <Text as="p" type="article" color="secondary">
              {intro}
            </Text>
          </Prose>
        ) : null}
      </VStack>
      {children}
    </VStack>
  );
}
