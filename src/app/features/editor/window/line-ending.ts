export type LineEnding = 'lf' | 'crlf' | 'cr';
export const LINE_ENDINGS: readonly LineEnding[] = ['lf', 'crlf', 'cr'];

/** How the lines of a text end: the most frequent way (none at all: LF). */
export function lineEndingOf(text: string): { kind: LineEnding; mixed: boolean } {
  const count = { lf: 0, crlf: 0, cr: 0 };
  for (let i = 0; i < text.length; i++) {
    const c = text.charCodeAt(i);
    if (c === 10) {
      count.lf++;
    } else if (c === 13) {
      if (text.charCodeAt(i + 1) === 10) {
        count.crlf++;
        i++;
      } else {
        count.cr++;
      }
    }
  }
  const kind = LINE_ENDINGS.reduce((best, k) => (count[k] > count[best] ? k : best), 'lf');
  return { kind, mixed: LINE_ENDINGS.some((k) => k !== kind && count[k] > 0) };
}
