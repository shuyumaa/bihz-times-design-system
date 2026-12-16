import type {ReactNode} from 'react';
import * as stylex from '@stylexjs/stylex';
import {Text} from '@astryxdesign/core/Text';
import {VStack} from '@astryxdesign/core/Stack';

/**
 * Notice: the school speaking. The one component where BIHZ blue owns a region.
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
  /**
   * "framed" for inline notices: the page's own ground inside a full blue frame. In Screen
   * mode it renders solid, because a thin blue line does not hold up on black.
   * "solid" for the one urgent notice on a page or screen: a blue ground with white type.
   */
  tone?: 'framed' | 'solid';
};

const styles = stylex.create({
  root: {
    paddingInline: 'var(--spacing-5)',
    paddingBlock: 'var(--spacing-4)',
  },
  // A full frame, like a boxed notice pasted into a column. No tinted ground.
  // On the screen the frame cannot carry the blue (under 3:1 on black), so it turns solid.
  framed: {
    backgroundColor: 'var(--bihz-notice-ground)',
    boxShadow: 'inset 0 0 0 2px var(--bihz-blue-solid)',
    color: 'var(--color-text-primary)',
  },
  solid: {
    backgroundColor: 'var(--bihz-blue-solid)',
    color: 'var(--bihz-on-blue)',
  },
  from: {color: 'var(--bihz-blue)', fontWeight: 600},
  fromSolid: {color: 'inherit', opacity: 0.86},
});

export function Notice({title, children, from, tone = 'framed'}: NoticeProps) {
  const solid = tone === 'solid';
  return (
    <aside {...stylex.props(styles.root, solid ? styles.solid : styles.framed)} aria-label={title}>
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
