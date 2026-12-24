import { GROWTHEPIE_CREDIT } from "./types";

/** What the footer spends on its frame and the open hint, so the info that fits can be chosen up front. */
export const FOOTER_INFO_CHROME = 10;
/** What the footer keeps free beside the credit: the warning mark and ` · stale`. */
const FOOTER_STATUS_ROOM = 13;
/** From this width the body's lines keep a cell of air on each side, as the table's do. */
const INSET_MIN_WIDTH = 20;

export interface CreditPlacement {
  /** The footer has room for the whole credit. */
  inFooter: boolean;
  /** The credit's lines above the footer when it has not; empty otherwise. */
  lines: string[];
  /** Blank cells on each side of those lines. */
  inset: number;
}

function pieces(text: string, width: number): string[] {
  const out: string[] = [];
  for (let at = 0; at < text.length; at += width) out.push(text.slice(at, at + width));
  return out;
}

/** An address wider than a line breaks after `www.` where its name then fits, else where the line ends. */
function addressLines(address: string, width: number): string[] {
  const name = address.indexOf("www.") + "www.".length;
  return address.length > width && address.length - name <= width
    ? [address.slice(0, name), address.slice(name)]
    : pieces(address, width);
}

/**
 * The credit in lines of at most `width` cells, never cut: broken between
 * words, inside the address only where it is wider than a line, and anywhere
 * when that is what fits it in `maxRows`.
 */
export function creditLines(width: number, maxRows = Number.POSITIVE_INFINITY): string[] {
  const room = Math.max(1, Math.floor(width));
  const lines: string[] = [];
  for (const word of GROWTHEPIE_CREDIT.split(" ")) {
    const last = lines.at(-1);
    if (last !== undefined && last.length + 1 + word.length <= room) lines[lines.length - 1] = `${last} ${word}`;
    else lines.push(...(word.startsWith("https:") ? addressLines(word, room) : pieces(word, room)));
  }
  return lines.length <= maxRows ? lines : pieces(GROWTHEPIE_CREDIT, room);
}

/** Where a pane body of this size shows the credit whole: in the footer, or on lines of its own above it. */
export function placeCredit(width: number, height: number): CreditPlacement {
  if (width - FOOTER_INFO_CHROME - FOOTER_STATUS_ROOM >= GROWTHEPIE_CREDIT.length) return { inFooter: true, lines: [], inset: 0 };
  const inset = width >= INSET_MIN_WIDTH ? 1 : 0;
  return { inFooter: false, lines: creditLines(width - 2 * inset, height), inset };
}
