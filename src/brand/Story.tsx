import type {ReactNode} from 'react';
import * as stylex from '@stylexjs/stylex';
import {Text} from '@astryxdesign/core/Text';
import {VStack} from '@astryxdesign/core/Stack';
import {Byline, type BylineProps} from './Byline';

/**
 * Story — one item on a front or section page.
 *
 * - "lead": the day's top story. One per page. Headline-xl, deck, byline, media.
 * - "standard": a regular story. Headline, deck, byline.
 * - "brief": a single headline with one line of text, for rails and indexes.
 *
 * The whole headline is the link. Do not add "Read more" buttons.
 */
export type StoryProps = {
  variant?: 'lead' | 'standard' | 'brief';
  headline: string;
  href?: string;
  deck?: string;
  byline?: BylineProps;
  media?: ReactNode;
  /** Caption and credit for the media, e.g. "The crew sets up in the gym. Photo: Film Desk". */
  caption?: string;
  /** Heading level in the page outline. The visual size comes from the variant. */
  level?: 2 | 3;
  onNavigate?: (href: string) => void;
};

const styles = stylex.create({
  link: {
    color: 'inherit',
    textDecoration: 'none',
    ':hover': {textDecoration: 'underline', textDecorationThickness: '1px', textUnderlineOffset: '0.14em'},
    ':focus-visible': {
      outline: 'var(--focus-outline-width) solid var(--focus-outline-color)',
      outlineOffset: 'var(--focus-outline-offset)',
    },
  },
  figure: {margin: 0, display: 'flex', flexDirection: 'column', gap: 'var(--spacing-2)'},
});

const TYPE = {lead: 'headline-xl', standard: 'headline', brief: 'headline-sm'} as const;

export function Story({
  variant = 'standard',
  headline,
  href,
  deck,
  byline,
  media,
  caption,
  level = 3,
  onNavigate,
}: StoryProps) {
  const as = level === 2 ? 'h2' : 'h3';
  const head = (
    <Text as={as} type={TYPE[variant]} display="block">
      {href ? (
        <a
          {...stylex.props(styles.link)}
          href={href}
          onClick={
            onNavigate
              ? e => {
                  e.preventDefault();
                  onNavigate(href);
                }
              : undefined
          }>
          {headline}
        </a>
      ) : (
        headline
      )}
    </Text>
  );
  return (
    <VStack as="article" gap={variant === 'brief' ? 1 : 3}>
      {variant === 'lead' && media ? (
        <figure {...stylex.props(styles.figure)}>
          {media}
          {caption ? (
            <Text type="caption" as="p">
              {caption}
            </Text>
          ) : null}
        </figure>
      ) : null}
      {head}
      {deck ? (
        <VStack maxWidth="60ch">
          <Text type={variant === 'brief' ? 'supporting' : 'deck'} as="p" color={variant === 'brief' ? 'secondary' : undefined}>
            {deck}
          </Text>
        </VStack>
      ) : null}
      {byline && variant !== 'brief' ? <Byline {...byline} /> : null}
      {variant !== 'lead' && media ? (
        <figure {...stylex.props(styles.figure)}>
          {media}
          {caption ? (
            <Text type="caption" as="p">
              {caption}
            </Text>
          ) : null}
        </figure>
      ) : null}
    </VStack>
  );
}
