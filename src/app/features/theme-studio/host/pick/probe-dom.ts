import { markerCss, markerOf, ProbeDom } from './token-probe';

const STYLE_ID = 'fnf-probe';
const STILL = 'fnf-still';
const PROBING = 'fnf-probing';

/** The browser behind the probe. Leaves nothing behind after each read. */
export function realProbeDom(doc: Document, tokens: readonly string[]): ProbeDom {
  const root = doc.documentElement;
  const view = doc.defaultView!;

  const sheet = () => {
    if (!doc.getElementById(STYLE_ID)) {
      const style = doc.createElement('style');
      style.id = STYLE_ID;
      style.textContent = markerCss(tokens);
      doc.head.append(style);
      root.classList.add(STILL);
      // without transitions from here on, before the first marker is set
      void root.offsetWidth;
    }
  };
  /** Boxes of the element's own text. */
  const textBoxes = (el: Element): DOMRect[] =>
    [...el.childNodes]
      .filter((n) => n.nodeType === Node.TEXT_NODE && n.textContent?.trim())
      .flatMap((n) => {
        const range = doc.createRange();
        range.selectNodeContents(n);
        return typeof range.getClientRects === 'function' ? [...range.getClientRects()] : [];
      });

  return {
    elementsFromPoint: (x, y) => doc.elementsFromPoint(x, y),
    parent: (el) => el.parentElement,
    style: (el, prop, pseudo) => view.getComputedStyle(el, pseudo ?? null).getPropertyValue(prop),
    rect: (el) => el.getBoundingClientRect(),
    hasTextAt: (el, x, y) =>
      isField(el)
        ? fieldText(el) !== ''
        : textBoxes(el).some((r) => x >= r.left && x <= r.right && y >= r.top && y <= r.bottom),
    hasText: (el) =>
      isField(el)
        ? fieldText(el) !== ''
        : [...el.childNodes].some((n) => n.nodeType === Node.TEXT_NODE && !!n.textContent?.trim()),
    attr: (el, name) => el.getAttribute(name),
    signature: (el) =>
      `${el.getAttribute('class') ?? ''}|${el.parentElement?.getAttribute('class') ?? ''}`,
    isSvg: (el) => el instanceof SVGElement && !(el instanceof SVGSVGElement),
    inScrollbar: (el, x, y) => {
      const r = el.getBoundingClientRect();
      const right = r.left + el.clientLeft + el.clientWidth;
      const bottom = r.top + el.clientTop + el.clientHeight;
      const over = x >= r.left && x <= r.right && y >= r.top && y <= r.bottom;
      const scrolls = (axis: 'x' | 'y') =>
        ['auto', 'scroll'].includes(view.getComputedStyle(el).getPropertyValue(`overflow-${axis}`));
      const borderRight = r.width - el.clientWidth - el.clientLeft;
      const borderBottom = r.height - el.clientHeight - el.clientTop;
      return (
        over &&
        // wider than a border: there is a bar
        ((x > right && borderRight > 6 && scrolls('y')) ||
          (y > bottom && borderBottom > 6 && scrolls('x')))
      );
    },
    withMarkers: (read) => {
      sheet();
      root.classList.add(PROBING);
      try {
        return read();
      } finally {
        root.classList.remove(PROBING);
      }
    },
    withSubset: (some, read) => {
      sheet();
      const old = some.map((t) => [t, root.style.getPropertyValue(t)] as const);
      some.forEach((t) => root.style.setProperty(t, markerOf(tokens.indexOf(t)), 'important'));
      try {
        return read();
      } finally {
        for (const [t, value] of old) {
          if (value) {
            root.style.setProperty(t, value);
          } else {
            root.style.removeProperty(t);
          }
        }
      }
    },
  };
}

/** Removes the style sheet of the markers and the classes on `<html>`. */
export function removeProbe(doc: Document): void {
  doc.getElementById(STYLE_ID)?.remove();
  const root = doc.documentElement;
  root.classList.remove(STILL, PROBING);
  if (root.classList.length === 0) {
    root.removeAttribute('class');
  }
}

function isField(el: Element): el is HTMLInputElement | HTMLTextAreaElement {
  return (
    el instanceof HTMLTextAreaElement ||
    (el instanceof HTMLInputElement && !['checkbox', 'radio', 'range', 'color'].includes(el.type))
  );
}

function fieldText(el: HTMLInputElement | HTMLTextAreaElement): string {
  return el.value || el.placeholder;
}
