/**
 * Compares the texts of a language with the English ones (design 091 E4): keys, signatures and
 * what must not get lost – names, numbers and paths a text mentions, the "…" of actions that
 * open a dialog, function keys. The words themselves nobody can check here.
 */

export interface Comparison {
  /** Not translated: English is shown. */
  readonly missing: string[];
  /** English has no such key (any more). */
  readonly obsolete: string[];
  readonly problems: string[];
  /** Says the same as English, by key: a text that was forgotten, or a word both languages have. */
  readonly same: Record<string, string>;
}

type Fn = (...args: unknown[]) => unknown;
type Texts = Readonly<Record<string, unknown>>;

const NUMBERS = [7, 8, 9, 6];
const NAMES = ['Zqxa', 'Zqxb', 'Zqxc', 'Zqxd'];
const kinds: readonly ((i: number) => unknown)[] = [
  (i) => NUMBERS[i],
  (i) => NAMES[i],
  (i) => [NAMES[i], `${NAMES[i]}2`],
  (i) => ({ name: NAMES[i], path: NAMES[i] }),
  () => new Date(2026, 2, 14, 15, 9),
  () => true,
  () => null,
];

const isTexts = (v: unknown): v is Texts =>
  typeof v === 'object' && v !== null && !Array.isArray(v);
const broken = (text: string) => /undefined|NaN|\[object|Invalid Date/.test(text);

function call(fn: Fn, args: readonly unknown[]): string | null {
  try {
    const out = fn(...args);
    return typeof out === 'string' && !broken(out) ? out : null;
  } catch {
    return null;
  }
}

/** The numbers and sample names of `args` that `text` mentions (words of a branch are not said). */
function mentioned(text: string, args: readonly unknown[]): string[] {
  return args
    .flatMap((a) => (isTexts(a) ? Object.values(a) : a))
    .filter((v) => typeof v === 'number' || (typeof v === 'string' && v.startsWith('Zqx')))
    .map(String)
    .filter((v, i, all) => all.indexOf(v) === i && text.includes(v));
}

const argsOf = new WeakMap<Fn, readonly unknown[] | null>();

/** Arguments that fit an English text function: those of which its text mentions the most. */
export function sampleArgs(fn: Fn): readonly unknown[] | null {
  const known = argsOf.get(fn);
  if (known !== undefined) {
    return known;
  }
  let best: readonly unknown[] | null = null;
  let score = -1;
  // a parameter with a default is not counted in `length`
  const count = Math.min(NUMBERS.length, /=>|\{/.test(String(fn)) ? parameters(fn) : fn.length);
  const visit = (args: unknown[]): void => {
    if (args.length < count) {
      kinds.forEach((kind) => visit([...args, kind(args.length)]));
      return;
    }
    const text = call(fn, args);
    // counted by argument: a list must not win because it has two names
    const found =
      text === null ? -1 : args.filter((a) => mentioned(text, [a].flat()).length > 0).length;
    if (found > score) {
      score = found;
      best = args;
    }
  };
  visit([]);
  argsOf.set(fn, best);
  return best;
}

/** Number of parameters, those with a default included (read from the source of the function). */
function parameters(fn: Fn): number {
  const src = String(fn);
  const head = src.startsWith('(') ? src.slice(1, closing(src)) : src.split('=>')[0];
  let depth = 0;
  let commas = 0;
  for (const ch of head) {
    depth += '([{'.includes(ch) ? 1 : ')]}'.includes(ch) ? -1 : 0;
    commas += ch === ',' && depth === 0 ? 1 : 0;
  }
  return head.trim() === '' ? 0 : commas + (head.trimEnd().endsWith(',') ? 0 : 1);
}

function closing(src: string): number {
  let depth = 0;
  for (let i = 0; i < src.length; i++) {
    depth += src[i] === '(' ? 1 : src[i] === ')' ? -1 : 0;
    if (depth === 0) {
      return i;
    }
  }
  return src.length;
}

/** The English texts, flat: a function as what it says for its sample arguments. */
export function flatten(en: unknown, path: string, out: Record<string, string> = {}) {
  if (typeof en === 'string') {
    out[path] = en;
  } else if (typeof en === 'function') {
    out[path] = variants(en as Fn)
      .map((a) => call(en as Fn, a))
      .join('\n');
  } else if (Array.isArray(en)) {
    out[path] = JSON.stringify(en);
  } else if (isTexts(en)) {
    for (const [key, value] of Object.entries(en)) {
      flatten(value, `${path}.${key}`, out);
    }
  }
  return out;
}

const variantsOf = new WeakMap<Fn, readonly unknown[][]>();

/**
 * The sample, the same with other numbers (every plural form is said once), and with each
 * argument as "no" and as every word the function asks for (`kind === 'copy'`): the branches.
 */
function variants(fn: Fn): readonly unknown[][] {
  const known = variantsOf.get(fn);
  if (known) {
    return known;
  }
  const args = sampleArgs(fn);
  const all: unknown[][] = [];
  const said = new Set<string>();
  const add = (next: unknown[]) => {
    const text = call(fn, next);
    if (text !== null && !said.has(text)) {
      said.add(text);
      all.push(next);
    }
  };
  if (args !== null) {
    add([...args]);
    for (const n of args.some((x) => typeof x === 'number') ? [0, 1, 2, 3, 5, 11, 21, 101] : []) {
      add(args.map((x) => (typeof x === 'number' ? n : x)));
    }
    const words = [...String(fn).matchAll(/[!=]==?\s*["'](\w+)["']/g)].map((m) => m[1]);
    args.forEach((_, i) =>
      [false, '', ...words].forEach((v) => add(args.map((x, k) => (k === i ? v : x)))),
    );
  }
  variantsOf.set(fn, all);
  return all;
}

const KEEP = /\{\w+\}|\bF\d{1,2}\b|https?:\/\/\S+/g;

function textProblems(en: string, tr: string): string[] {
  const out: string[] = [];
  if (tr.trim() === '' && en.trim() !== '') {
    out.push('empty');
  }
  for (const word of new Set(en.match(KEEP) ?? [])) {
    if (!tr.includes(word)) {
      out.push(`without "${word}"`);
    }
  }
  if (en.trimEnd().endsWith('…') !== tr.trimEnd().endsWith('…')) {
    out.push('the "…" at the end');
  }
  if (/^\s/.test(en) !== /^\s/.test(tr) || /\s$/.test(en) !== /\s$/.test(tr)) {
    out.push('the space at its start or end');
  }
  return out;
}

export function compareTexts(en: unknown, tr: unknown, path: string): Comparison {
  const result: Comparison = { missing: [], obsolete: [], problems: [], same: {} };
  const { missing, obsolete, problems, same } = result;
  const walk = (a: unknown, b: unknown, at: string): void => {
    if (b === undefined) {
      missing.push(...Object.keys(flatten(a, at)));
    } else if (typeof a === 'string') {
      const bad = typeof b === 'string' ? textProblems(a, b) : ['not a text'];
      problems.push(...bad.map((p) => `${at}: ${p} – ${JSON.stringify(b)}`));
      if (a === b) {
        same[at] = a;
      }
    } else if (typeof a === 'function') {
      if (typeof b !== 'function') {
        problems.push(`${at}: not a function`);
        return;
      }
      const samples = variants(a as Fn);
      const first = samples.length > 0 ? call(a as Fn, samples[0]) : null;
      if (first !== null && samples.every((v) => call(a as Fn, v) === call(b as Fn, v))) {
        same[at] = first;
      }
      for (const v of samples) {
        const said = call(a as Fn, v) ?? '';
        const own = call(b as Fn, v);
        const lost = own === null ? [] : mentioned(said, v).filter((x) => !own.includes(x));
        // "one file" and "a file" are fine for 1, "no files" for 0
        const real = lost.filter((x) => x !== '0' && x !== '1');
        if (own === null || (own === '') !== (said === '') || real.length > 0) {
          problems.push(`${at}(${JSON.stringify(v)}): ${JSON.stringify(own)} for "${said}"`);
          break;
        }
      }
    } else if (Array.isArray(a)) {
      if (!Array.isArray(b) || b.length !== a.length) {
        problems.push(`${at}: ${a.length} entries expected`);
      }
    } else if (isTexts(a)) {
      if (!isTexts(b)) {
        problems.push(`${at}: not an object`);
        return;
      }
      Object.keys(a).forEach((k) =>
        walk(a[k], Object.hasOwn(b, k) ? b[k] : undefined, `${at}.${k}`),
      );
      for (const key of Object.keys(b)) {
        if (!Object.hasOwn(a, key)) {
          obsolete.push(`${at}.${key}`);
        }
      }
    }
  };
  walk(en, tr, path);
  return result;
}
