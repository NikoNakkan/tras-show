// The studio ticker: the 100 cult moments (moments.ts) minus the ones the host removed, and
// minus any that would give away one of tonight's questions.
import { MOMENTS } from "./moments";

/** Moment lines safe to show tonight. */
export function safeHeadlines(usedKeys: ReadonlySet<string>, hidden: ReadonlySet<string> = new Set()): string[] {
  return MOMENTS.filter((x) => !hidden.has(x.id) && !x.keys.some((k) => usedKeys.has(k))).map((x) => x.text);
}

/** Questions about moments the host removed: new shows leave them out. */
export function hiddenKeys(hidden: ReadonlySet<string>): Set<string> {
  return new Set(MOMENTS.filter((x) => hidden.has(x.id)).flatMap((x) => x.keys));
}
