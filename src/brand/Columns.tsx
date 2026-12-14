import type {ReactNode} from 'react';
import * as stylex from '@stylexjs/stylex';

/**
 * Columns and Column — the broadsheet grid.
 *
 * A 12-column grid with hairline column rules between stories, as in a printed paper.
 * Give each Column a span (out of 12). Every Column after the first gets a rule on its
 * leading edge. Below 900px the columns stack and each rule becomes a top rule.
 */
const MQ_STACK = '@media (max-width: 900px)';

const styles = stylex.create({
  grid: {
    display: 'grid',
    gridTemplateColumns: {default: 'repeat(12, minmax(0, 1fr))', [MQ_STACK]: '1fr'},
    columnGap: 0,
    rowGap: 'var(--spacing-6)',
  },
  col: {
    minWidth: 0,
    gridColumn: {default: 'span var(--bihz-span)', [MQ_STACK]: 'auto'},
    paddingInline: {default: 'var(--spacing-5)', [MQ_STACK]: 0},
  },
  first: {paddingInlineStart: 0},
  last: {paddingInlineEnd: 0},
  rule: {
    borderColor: 'var(--color-border)',
    borderStyle: 'solid',
    borderWidth: 0,
    borderInlineStartWidth: {default: '1px', [MQ_STACK]: 0},
    borderBlockStartWidth: {default: 0, [MQ_STACK]: '1px'},
    paddingBlockStart: {default: 0, [MQ_STACK]: 'var(--spacing-6)'},
  },
});

export function Columns({children, label}: {children: ReactNode; label?: string}) {
  return (
    <section {...stylex.props(styles.grid)} aria-label={label}>
      {children}
    </section>
  );
}

export function Column({
  span,
  children,
  isFirst = false,
  isLast = false,
}: {
  span: number;
  children: ReactNode;
  isFirst?: boolean;
  isLast?: boolean;
}) {
  return (
    <section
      {...stylex.props(styles.col, isFirst ? styles.first : styles.rule, isLast && styles.last)}
      style={{['--bihz-span' as string]: span}}>
      {children}
    </section>
  );
}
