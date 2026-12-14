import {Text} from '@astryxdesign/core/Text';
import {HStack} from '@astryxdesign/core/Stack';

/**
 * Byline — who wrote or shot it, and when it was filed.
 * Names go in small caps. Dates follow the house style: "Dec. 14, 2026".
 * Separate the parts with space, not with dots or bars.
 */
export type BylineProps = {
  /** "By Ana Ruiz" or "Film by the BIHZ Times Film Desk". Include the "By". */
  credit: string;
  /** Machine date, YYYY-MM-DD. */
  dateTime?: string;
  /** House-style date, e.g. "Dec. 14, 2026". */
  date?: string;
  /** Optional reading or running time, e.g. "4 min read" or "Runs 6:40". */
  length?: string;
};

export function Byline({credit, dateTime, date, length}: BylineProps) {
  return (
    <HStack gap={4} wrap="wrap" vAlign="center">
      <Text type="byline">{credit}</Text>
      {date ? (
        <Text type="dateline">
          <time dateTime={dateTime}>{date}</time>
        </Text>
      ) : null}
      {length ? <Text type="dateline">{length}</Text> : null}
    </HStack>
  );
}
