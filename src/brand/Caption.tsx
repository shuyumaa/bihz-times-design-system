import type {ReactNode} from 'react';
import {Text} from '@astryxdesign/core/Text';

/**
 * Caption — the line under a photo, still or figure.
 * Say what is shown, then the credit: "The crew sets up in the gym. Photo: Ana Ruiz."
 */
export function Caption({children, credit}: {children: ReactNode; credit?: string}) {
  return (
    <figcaption>
      <Text type="caption">
        {children}
        {credit ? ` ${credit}` : null}
      </Text>
    </figcaption>
  );
}
