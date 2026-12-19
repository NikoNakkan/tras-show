// Full sentences for the host to read before a «Πολλαπλή επιλογή» or «Βάλε στη σειρά» question,
// built from the question's info card. Finish lines have hand-written ones (bank/say-finish.ts).
import type { Info, OrderItem } from "../show/types";

const ON: Record<string, string> = {
  ANT1: "στον ANT1", MEGA: "στο MEGA", Star: "στο Star", "ΣΚΑΪ": "στον ΣΚΑΪ", Alpha: "στον Alpha",
  "New Channel": "στο New Channel", "Open": "στο Open", "ΕΡΤ": "στην ΕΡΤ", "ΕΤ1": "στην ΕΤ1",
};

/** "2005" → "το 2005", "1997–99" → "από το 1997 ως το 1999", "~2008" → "γύρω στο 2008". */
export function when(year: string): string {
  const y = year.trim();
  if (/^~/.test(y)) return `γύρω στο ${y.slice(1)}`;
  if (/^(19|20)\d0s$/.test(y)) return y.startsWith("19") ? `τη δεκαετία του '${y.slice(2, 4)}` : "τη δεκαετία του 2000";
  if (/^\d0s$/.test(y)) return `τη δεκαετία του '${y.slice(0, 2)}`;
  const range = /^((?:19|20)\d\d)\s*[–-]\s*(\d{2,4})?$/.exec(y);
  if (range) {
    if (!range[2]) return `από το ${range[1]}`;
    const to = range[2].length === 2 ? range[1].slice(0, 2) + range[2] : range[2];
    return `από το ${range[1]} ως το ${to}`;
  }
  return /^(19|20)\d\d$/.test(y) ? `το ${y}` : y;
}

export function choiceSay(info: Info | undefined): string {
  if (!info?.show || info.show.startsWith("Τηλεοπτικ")) return "Η επόμενη ερώτηση:";
  const where = [info.channel ? (ON[info.channel] ?? `στο ${info.channel}`) : "", info.year ? when(info.year) : ""].filter(Boolean).join(" ");
  return `Η επόμενη ερώτηση αφορά: «${info.show.replace(/[«»]/g, "")}»${where ? `, που έπαιζε ${where}` : ""}. Ακούστε:`;
}

/** Lists the entries in the order they are on screen (`shown`), never oldest-first. */
export function orderSay(item: OrderItem, shown: readonly number[] = [3, 1, 0, 2]): string {
  const list = shown.map((i) => `«${item.entries[i].label}»`);
  return `Βάλτε στη σειρά, από το παλαιότερο στο πιο πρόσφατο, αυτά τα τέσσερα: ${list.slice(0, 3).join(", ")} και ${list[3]}.`;
}
