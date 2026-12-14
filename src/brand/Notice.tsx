import type {ReactNode} from 'react';
import * as stylex from '@stylexjs/stylex';
import {Text} from '@astryxdesign/core/Text';
import {VStack} from '@astryxdesign/core/Stack';

/**
 * Notice — the school speaking. The one component where BIHZ blue owns a region.
 *
 * Use for announcements from BIHZ itself: schedule changes, deadlines, closures,
 * ASA sign-ups. Never use it for the club's own reporting; that stays black and white.
 * The issuer is credited after the body, like a byline, never as a label above the title.
 */
export type NoticeProps = {
  title: string;
  children: ReactNode;
  /** Who issued it, e.g. "From the ASA office". */
  from?: string;
  /** "wash" for inline notices, "solid" for the one urgent notice on a page or screen. */
  tone?: 'wash' | 'solid';
};

const styles = stylex.create({
  root: {
    paddingInline: 'var(--spacing-5)',
    paddingBlock: 'var(--spacing-4)',
    borderBlockStartWidth: '4px',
    borderBlockStartStyle: 'solid',
    borderBlockStartColor: 'var(--bihz-blue)',
  },
  wash: {
    backgroundColor: 'var(--bihz-blue-wash)',
    color: 'var(--color-text-primary)',
  },
  solid: {
    backgroundColor: 'var(--bihz-blue-solid)',
    borderBlockStartColor: 'var(--bihz-blue-solid)',
    color: '#FFFFFF',
  },
  from: {color: 'var(--bihz-blue)', fontWeight: 600},
  fromSolid: {color: 'inherit', opacity: 0.86},
});

export function Notice({title, children, from, tone = 'wash'}: NoticeProps) {
  const solid = tone === 'solid';
  return (
    <aside {...stylex.props(styles.root, solid ? styles.solid : styles.wash)} aria-label={title}>
      <VStack gap={2}>
        <Text as="h3" type="headline-sm" color="inherit" display="block">
          {title}
        </Text>
        <Text as="div" type="body" color="inherit">
          {children}
        </Text>
        {from ? (
          <span {...stylex.props(styles.from, solid && styles.fromSolid)}>
            <Text type="byline" color="inherit">
              {from}
            </Text>
          </span>
        ) : null}
      </VStack>
    </aside>
  );
}
