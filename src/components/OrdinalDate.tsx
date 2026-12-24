import { Fragment } from "react";

/**
 * Renders a date such as "14th Feb 2027" with the ordinal suffix set as a
 * small raised gold letterform, the way printed invitations do.
 */
export function OrdinalDate({ text }: { text: string }) {
  const parts = text.split(/(\d+)(st|nd|rd|th)\b/);
  const nodes = [];
  for (let index = 0; index < parts.length; index += 3) {
    nodes.push(<Fragment key={index}>{parts[index]}</Fragment>);
    if (parts[index + 1] !== undefined) {
      nodes.push(
        <Fragment key={`${index}n`}>
          {parts[index + 1]}
          <sup className="ord">{parts[index + 2]}</sup>
        </Fragment>,
      );
    }
  }
  return <>{nodes}</>;
}
