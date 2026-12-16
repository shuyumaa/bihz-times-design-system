import * as stylex from '@stylexjs/stylex';
import {Text} from '@astryxdesign/core/Text';

/**
 * Schedule: a timetable of after-school activities (ASA) or screenings.
 *
 * Times are set in the typewriter with tabular figures so columns align.
 * The current slot is marked with a word ("Now") as well as a solid blue ground,
 * so it never depends on color alone. Changes sit on a safelight tag.
 * Schedules come from the school, so the time column takes BIHZ blue on paper
 * and white on the screen.
 */
export type ScheduleItem = {
  /** 24-hour or 12-hour time, as the school publishes it, e.g. "15:40". */
  time: string;
  activity: string;
  place?: string;
  isNow?: boolean;
  /** e.g. "Moved to Room 204". Shown on a safelight tag when present. */
  change?: string;
};

export type ScheduleProps = {
  caption: string;
  items: ScheduleItem[];
  /** "page" for the web, "tv" for a wall screen read from across a hallway. */
  size?: 'page' | 'tv';
};

const styles = stylex.create({
  table: {width: '100%', borderCollapse: 'collapse'},
  caption: {textAlign: 'start', paddingBlockEnd: 'var(--spacing-2)'},
  row: {borderBlockEndWidth: '1px', borderBlockEndStyle: 'solid', borderBlockEndColor: 'var(--color-border)'},
  // Every row keeps a small inset so the Now ground never crops its type.
  cell: {
    paddingBlock: 'var(--spacing-2)',
    paddingInline: 'var(--spacing-2)',
    verticalAlign: 'baseline',
    textAlign: 'start',
  },
  tvCell: {paddingBlock: 'var(--spacing-3)'},
  timeCell: {
    width: '1%',
    whiteSpace: 'nowrap',
    paddingInlineEnd: 'var(--spacing-4)',
    color: 'var(--bihz-blue)',
    fontFamily: 'var(--font-family-code)',
    fontWeight: 700,
    fontVariantNumeric: 'tabular-nums',
  },
  // The current row: the one blue as a ground, white type, in both modes.
  now: {backgroundColor: 'var(--bihz-blue-solid)', color: 'var(--bihz-on-blue)'},
  nowInk: {color: 'var(--bihz-on-blue)'},
  nowMark: {
    marginInlineStart: 'var(--spacing-2)',
    fontFamily: 'var(--font-family-code)',
    fontWeight: 700,
    color: 'var(--bihz-blue)',
  },
  change: {
    display: 'inline-block',
    marginBlockStart: 'var(--spacing-1)',
    paddingInline: 'var(--spacing-2)',
    backgroundColor: 'var(--bihz-safelight)',
    color: 'var(--bihz-on-safelight)',
    fontWeight: 600,
  },
  tvChange: {fontSize: '1.5rem', paddingInline: 'var(--spacing-3)'},
  tvTime: {fontSize: '1.75rem'},
  tvActivity: {fontSize: '1.75rem', fontWeight: 700, lineHeight: 1.15},
  tvPlace: {fontSize: '1.75rem'},
  tvNow: {fontSize: '1.75rem'},
  pageActivity: {fontWeight: 600},
});

export function Schedule({caption, items, size = 'page'}: ScheduleProps) {
  const tv = size === 'tv';
  return (
    <table {...stylex.props(styles.table)}>
      <caption {...stylex.props(styles.caption)}>
        <Text type={tv ? 'headline' : 'headline-sm'}>{caption}</Text>
      </caption>
      <thead>
        <tr>
          <th scope="col" hidden>
            Time
          </th>
          <th scope="col" hidden>
            Activity
          </th>
        </tr>
      </thead>
      <tbody>
        {items.map(item => (
          <tr key={item.time + item.activity} {...stylex.props(styles.row, item.isNow && styles.now)}>
            <td
              {...stylex.props(
                styles.cell,
                tv && styles.tvCell,
                styles.timeCell,
                tv && styles.tvTime,
                item.isNow && styles.nowInk,
              )}>
              {item.time}
            </td>
            <td {...stylex.props(styles.cell, tv && styles.tvCell)}>
              <span {...stylex.props(tv ? styles.tvActivity : styles.pageActivity)}>{item.activity}</span>
              {item.isNow ? (
                <span {...stylex.props(styles.nowMark, tv && styles.tvNow, styles.nowInk)}>Now</span>
              ) : null}
              {item.place || item.change ? <br /> : null}
              {item.place ? (
                <span {...stylex.props(tv && styles.tvPlace)}>
                  <Text type={tv ? 'inherit' : 'supporting'} color={item.isNow ? 'inherit' : 'secondary'}>
                    {item.place}
                  </Text>
                </span>
              ) : null}
              {item.change ? (
                <>
                  {item.place ? <br /> : null}
                  <span {...stylex.props(styles.change, tv && styles.tvChange)}>{item.change}</span>
                </>
              ) : null}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
