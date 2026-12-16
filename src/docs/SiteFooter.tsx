import * as stylex from '@stylexjs/stylex';
import {Text} from '@astryxdesign/core/Text';
import {VStack} from '@astryxdesign/core/Stack';
import type {Section} from '../brand/Masthead';

const styles = stylex.create({
  root: {
    maxWidth: 1440,
    width: '100%',
    marginInline: 'auto',
    paddingInline: {default: 'var(--spacing-8)', '@media (max-width: 760px)': 'var(--spacing-4)'},
    paddingBlock: 'var(--spacing-8)',
  },
  rule: {
    borderBlockStartWidth: '5px',
    borderBlockStartStyle: 'double',
    borderBlockStartColor: 'var(--color-text-primary)',
    marginBlockEnd: 'var(--spacing-6)',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: {default: '2fr 3fr', '@media (max-width: 760px)': '1fr'},
    gap: 'var(--spacing-8)',
    paddingBlockStart: 'var(--spacing-6)',
  },
  list: {
    margin: 0,
    padding: 0,
    listStyle: 'none',
    columns: '3 10rem',
    columnGap: 'var(--spacing-6)',
  },
  link: {
    display: 'inline-block',
    paddingBlock: 'var(--spacing-1)',
    color: 'var(--color-text-primary)',
    textUnderlineOffset: '0.2em',
    textDecorationColor: 'var(--color-border-emphasized)',
  },
});

export function SiteFooter({sections, onNavigate}: {sections: Section[]; onNavigate: (id: string) => void}) {
  return (
    <footer {...stylex.props(styles.root)}>
      <VStack xstyle={styles.rule} aria-hidden="true" />
      <VStack xstyle={styles.grid}>
        <VStack gap={2}>
          <Text type="headline-sm">BIHZ Times Design System</Text>
          <Text type="supporting" color="secondary">
            Built on Astryx 0.7. Version 1.0, 2026–27 school year. Maintained by the club’s design desk; changes go
            through the Contribute process.
          </Text>
        </VStack>
        <nav aria-label="All sections">
          <ul {...stylex.props(styles.list)}>
            {sections.map(s => (
              <li key={s.id}>
                <a
                  {...stylex.props(styles.link)}
                  href={`#/${s.id}`}
                  onClick={e => {
                    e.preventDefault();
                    onNavigate(s.id);
                  }}>
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </VStack>
    </footer>
  );
}
