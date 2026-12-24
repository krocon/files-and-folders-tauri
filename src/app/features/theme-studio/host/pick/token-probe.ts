import { parseColor, pickedColor, Rgba, toHex } from '../../../../core/theme/color';
import { PickItem, PickRole } from '../../../../core/themestudio/theme-studio.models';

/**
 * Which colour of the scheme paints a spot of the app (design 084 E9)? Nothing in the DOM
 * says it: tokens go through other variables, are renamed for the active panel, mixed.
 * So every colour token gets a unique marker colour for a moment – all within one
 * script step, nothing is painted – and the computed colour of the spot gives its token
 * away. Pure; the browser is behind {@link ProbeDom}.
 */
export interface ProbeDom {
  elementsFromPoint(x: number, y: number): readonly Element[];
  parent(el: Element): Element | null;
  /** Computed value of a property (or custom property). */
  style(el: Element, prop: string, pseudo?: string): string;
  rect(el: Element): { left: number; top: number; right: number; bottom: number };
  /** Text of the element itself lies under the point. */
  hasTextAt(el: Element, x: number, y: number): boolean;
  /** The element itself has text (somewhere). */
  hasText(el: Element): boolean;
  attr(el: Element, name: string): string | null;
  /** Changes whenever the element may take its colours from other tokens (its classes). */
  signature(el: Element): string;
  isSvg(el: Element): boolean;
  /** The point is on a scroll bar of the element. */
  inScrollbar(el: Element, x: number, y: number): boolean;
  /** Runs `read` while every token has its marker. */
  withMarkers<T>(read: () => T): T;
  /** Runs `read` while only these tokens have their marker. */
  withSubset<T>(tokens: readonly string[], read: () => T): T;
}

export interface PickResult {
  readonly target: Element;
  readonly items: readonly PickItem[];
  /** The colour the user most likely means: the first one of the scheme. */
  readonly selected: number;
}

/** What was found out about an element, so that moving over it again costs nothing. */
export type ProbeCache = WeakMap<
  Element,
  Map<string, { readonly sig: string; readonly before: string; readonly found: readonly Found[] }>
>;
interface Found {
  readonly token: string | null;
  readonly mixed: boolean;
}

export const SCROLLBAR_TOKENS: readonly string[] = [
  '--color-scrollbar-thumb',
  '--color-scrollbar-track',
  '--color-scrollbar-thumb-border',
  '--color-scrollbar-thumb-active',
];

/** Areas whose colours are set by scripts name their tokens in this attribute. */
export const DECLARED_ATTR = 'data-theme-tokens';

/** A line is offered this close to its edge … */
export const EDGE_PX = 6;
/** … and is meant when the pointer is right on it. */
const ON_EDGE_PX = 2;
const MAX_LAYERS = 4;
const MAX_ITEMS = 16;

// ---- markers ----

const PER_ROW = 200;

/**
 * Red and green count, blue is a check digit – not linear, so that a mix of two markers
 * is no third one.
 */
const check = (r: number, g: number) => 90 + ((r * r + 31 * g) % 157);

export function markerOf(index: number): string {
  const r = 1 + (index % PER_ROW);
  const g = 1 + Math.floor(index / PER_ROW);
  return `rgb(${r} ${g} ${check(r, g)})`;
}

/** The token of a (possibly translucent) marker; `null` = no marker. */
export function tokenOfMarker(
  css: string,
  tokens: readonly string[],
): { token: string; derived: boolean } | null {
  const c = readColour(css);
  if (!c || c.r < 1 || c.r > PER_ROW || c.g < 1 || c.b !== check(c.r, c.g)) {
    return null;
  }
  const token = tokens[c.r - 1 + (c.g - 1) * PER_ROW];
  return token === undefined ? null : { token, derived: c.a < 1 };
}

/**
 * The style sheet behind {@link ProbeDom.withMarkers}: markers while `html` has
 * `fnf-probing`. `fnf-still` stays as long as the pointer is on: with transitions, every
 * look would start one from the marker colour back to the real one.
 */
export function markerCss(tokens: readonly string[]): string {
  const all = tokens.map((t, i) => `${t}:${markerOf(i)}!important`).join(';');
  const any = ['', ' *', ' *::before', ' *::after'].map((el) => `html.fnf-still${el}`).join(',');
  return `html.fnf-probing{${all};}${any}{transition:none!important}`;
}

const SRGB = /^color\(srgb\s+([\d.e+-]+)\s+([\d.e+-]+)\s+([\d.e+-]+)(?:\s*\/\s*([\d.e+-]+))?\)$/i;

/** A computed colour, also as `color(srgb …)` (what `color-mix()` computes to). */
export function readColour(css: string): Rgba | null {
  const m = SRGB.exec(css.trim());
  if (!m) {
    return parseColor(css);
  }
  const ch = (v: string) => Math.min(255, Math.max(0, Math.round(Number(v) * 255)));
  const c = { r: ch(m[1]), g: ch(m[2]), b: ch(m[3]), a: m[4] === undefined ? 1 : Number(m[4]) };
  return Object.values(c).some(Number.isNaN) ? null : c;
}

/** The colours in a value like `box-shadow` or a gradient, in their order. */
export function coloursIn(css: string): readonly string[] {
  return css.match(/rgba?\([^)]*\)|color\([^)]*\)/g) ?? [];
}

// ---- probe ----

interface Read {
  readonly role: PickRole;
  readonly el: Element;
  readonly prop: string;
  readonly pseudo?: string;
  /** One of several colours in the value (shadow, gradient); offered only if it is a token. */
  readonly nth?: number;
}

const SIDES = ['top', 'right', 'bottom', 'left'] as const;

export function probeAt(
  dom: ProbeDom,
  x: number,
  y: number,
  tokens: readonly string[],
  ignore: (el: Element) => boolean,
  cache: ProbeCache = new WeakMap(),
  /** For the eyedropper: also what a script painted there, before the names of its tokens. */
  measured = false,
): PickResult | null {
  const target = dom.elementsFromPoint(x, y).find((el) => !ignore(el));
  if (!target) {
    return null;
  }
  const visible = (el: Element, prop: string, pseudo?: string) =>
    (readColour(dom.style(el, prop, pseudo))?.a ?? 0) > 0;

  // the element and its parents down to the first opaque background
  const layers: Element[] = [];
  const backgrounds: Read[] = [];
  for (let el: Element | null = target; el; el = dom.parent(el)) {
    if (dom.inScrollbar(el, x, y)) {
      return result(target, declared(dom, el, SCROLLBAR_TOKENS, tokens));
    }
    layers.push(el);
    const c = readColour(dom.style(el, 'background-color'));
    if (c && c.a > 0 && !dom.isSvg(el)) {
      if (backgrounds.length < MAX_LAYERS) {
        backgrounds.push({ role: 'background', el, prop: 'background-color' });
      }
      if (c.a === 1) {
        break;
      }
    }
  }

  const front: Read[] = [];
  const shapes: Read[] = [];
  if (dom.isSvg(target)) {
    for (const prop of ['fill', 'stroke'] as const) {
      if (visible(target, prop)) {
        shapes.push({ role: prop, el: target, prop });
      }
    }
  } else {
    if (dom.hasText(target)) {
      front.push({ role: 'text', el: target, prop: 'color' });
    }
    for (const pseudo of ['::before', '::after']) {
      const content = dom.style(target, 'content', pseudo);
      if (content === 'none' || content === 'normal' || content === '') {
        continue;
      }
      if (content !== '""') {
        front.push({ role: 'icon', el: target, prop: 'color', pseudo });
      }
      if (visible(target, 'background-color', pseudo)) {
        front.push({ role: 'background', el: target, prop: 'background-color', pseudo });
      }
    }
  }

  const { onEdge, near } = lines(dom, target, layers, x, y);
  const outline: Read[] =
    dom.style(target, 'outline-style') !== '' &&
    dom.style(target, 'outline-style') !== 'none' &&
    parseFloat(dom.style(target, 'outline-width')) > 0 &&
    visible(target, 'outline-color')
      ? [{ role: 'outline', el: target, prop: 'outline-color' }]
      : [];

  // an icon element is hit anywhere; a keycap or arrow next to a text is not
  // lines and bars painted with shadows and gradients, the colour of a check mark
  const painted = (prop: string, role: PickRole): Read[] =>
    layers.flatMap((el) =>
      coloursIn(dom.style(el, prop)).map((_, nth): Read => ({ role, el, prop, nth })),
    );
  const accent = coloursIn(dom.style(target, 'accent-color')).map((_, nth): Read => ({
    role: 'fill',
    el: target,
    prop: 'accent-color',
    nth,
  }));

  const hit =
    dom.hasTextAt(target, x, y) || (!dom.hasText(target) && front.some((r) => r.role === 'icon'));
  const reads = [
    ...onEdge,
    ...shapes,
    ...(hit ? [...front, ...backgrounds] : [...backgrounds, ...front]),
    ...accent,
    ...painted('background-image', 'background'),
    ...near,
    ...painted('box-shadow', 'border'),
    ...outline,
  ];

  const value = (r: Read) => {
    const css = dom.style(r.el, r.prop, r.pseudo);
    return r.nth === undefined ? css : (coloursIn(css)[r.nth] ?? '');
  };
  const keyOf = (r: Read) => `${r.prop}${r.pseudo ?? ''}${r.nth ?? ''}`;
  const before = reads.map(value);
  const known = reads.map((r, i) => {
    const entry = cache.get(r.el)?.get(keyOf(r));
    return entry && entry.before === before[i] && entry.sig === dom.signature(r.el)
      ? entry.found
      : null;
  });
  const after = known.includes(null) ? dom.withMarkers(() => reads.map(value)) : before;
  let items = reads.flatMap((r, i) => {
    const found = known[i] ?? find(dom, r, before[i], after[i], tokens, value);
    const entries = cache.get(r.el) ?? new Map();
    entries.set(keyOf(r), {
      sig: dom.signature(r.el),
      before: before[i],
      found,
    });
    cache.set(r.el, entries);
    const c = readColour(before[i]);
    const shown = r.nth === undefined ? found : found.filter((f) => f.token !== null);
    return c ? shown.map((f) => ({ role: r.role, value: pickedColor(toHex(c), c), ...f })) : [];
  });

  let owner: Element | null = target;
  while (owner && dom.attr(owner, DECLARED_ATTR) === null) {
    owner = dom.parent(owner);
  }
  if (owner) {
    // what a script painted there is no colour "outside of the scheme"
    const own = measured ? items : items.filter((i) => i.token !== null);
    const named = declared(dom, owner, dom.attr(owner, DECLARED_ATTR)!.split(/\s+/), tokens);
    items = owner === target && !measured ? [...named, ...own] : [...own, ...named];
  }
  return result(target, items);
}

/** Visible border sides: right under the pointer, near it, or the element's own one. */
function lines(
  dom: ProbeDom,
  target: Element,
  layers: readonly Element[],
  x: number,
  y: number,
): { onEdge: Read[]; near: Read[] } {
  const onEdge: Read[] = [];
  const near: Read[] = [];
  const own: Read[] = [];
  for (const el of layers) {
    const r = dom.rect(el);
    const distance = {
      top: Math.abs(y - r.top),
      right: Math.abs(x - r.right),
      bottom: Math.abs(y - r.bottom),
      left: Math.abs(x - r.left),
    };
    for (const side of SIDES) {
      const width = parseFloat(dom.style(el, `border-${side}-width`));
      const style = dom.style(el, `border-${side}-style`);
      const prop = `border-${side}-color`;
      if (
        !(width > 0) ||
        style === 'none' ||
        style === 'hidden' ||
        !((readColour(dom.style(el, prop))?.a ?? 0) > 0)
      ) {
        continue;
      }
      const read: Read = { role: 'border', el, prop };
      if (distance[side] <= Math.max(width, ON_EDGE_PX)) {
        onEdge.push(read);
      } else if (distance[side] <= EDGE_PX + width) {
        near.push(read);
      } else if (el === target) {
        own.push(read);
      }
    }
  }
  return { onEdge, near: [...near, ...own] };
}

/** What a read colour says: one token, several (mixed), or none of the scheme. */
function find(
  dom: ProbeDom,
  read: Read,
  before: string,
  after: string,
  tokens: readonly string[],
  value: (r: Read) => string,
): readonly Found[] {
  const none: readonly Found[] = [{ token: null, mixed: false }];
  if (after === before) {
    return none;
  }
  const marker = tokenOfMarker(after, tokens);
  if (marker) {
    return [{ token: marker.token, mixed: marker.derived }];
  }
  // mixed: halve the tokens until the ones that change this colour are left
  const search = (some: readonly string[]): string[] => {
    if (dom.withSubset(some, () => value(read)) === before) {
      return [];
    }
    if (some.length === 1) {
      return [some[0]];
    }
    const half = Math.ceil(some.length / 2);
    return [...search(some.slice(0, half)), ...search(some.slice(half))];
  };
  const found = search(tokens);
  return found.length > 0 ? found.map((token) => ({ token, mixed: true })) : none;
}

function declared(
  dom: ProbeDom,
  el: Element,
  names: readonly string[],
  tokens: readonly string[],
): PickItem[] {
  return names.flatMap((token) => {
    const c = tokens.includes(token) ? readColour(dom.style(el, token)) : null;
    return c ? [{ role: 'declared', token, value: pickedColor(toHex(c), c), mixed: false }] : [];
  });
}

/** Each token once, in the order found; colours outside of the scheme once per value. */
function result(target: Element, found: readonly PickItem[]): PickResult {
  const seen = new Set<string>();
  const items = found
    .filter((i) => {
      const key = i.token ?? `${i.role} ${i.value}`;
      return !seen.has(key) && seen.add(key);
    })
    .slice(0, MAX_ITEMS);
  return {
    target,
    items,
    selected: Math.max(
      0,
      items.findIndex((i) => i.token !== null),
    ),
  };
}
