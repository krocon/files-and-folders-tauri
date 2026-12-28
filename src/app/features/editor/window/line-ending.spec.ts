import { describe, expect, it } from 'vitest';
import { lineEndingOf } from './line-ending';

describe('lineEndingOf', () => {
  it('is the most frequent one; a text without lines ends them with LF', () => {
    expect(lineEndingOf('a\nb')).toEqual({ kind: 'lf', mixed: false });
    expect(lineEndingOf('a\r\nb\r\n')).toEqual({ kind: 'crlf', mixed: false });
    expect(lineEndingOf('a\rb')).toEqual({ kind: 'cr', mixed: false });
    expect(lineEndingOf('')).toEqual({ kind: 'lf', mixed: false });
    expect(lineEndingOf('a\r\nb\r\nc\n')).toEqual({ kind: 'crlf', mixed: true });
  });
});
