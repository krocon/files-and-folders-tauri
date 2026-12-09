import { DestroyRef, Directive, DOCUMENT, ElementRef, inject } from '@angular/core';

/** An element inside an `[appTips]` host carries its tooltip text here. */
export const TIP_ATTR = 'data-tip';
/** How long the pointer rests on an element before its tooltip shows. */
export const TIP_DELAY_MS = 500;

/** Distance to the window edge. */
const MARGIN = 8;
/** Below the pointer: clear of the cursor. */
const POINTER_GAP = 18;
/** Below a focused element. */
const ANCHOR_GAP = 6;

let seq = 0;

/**
 * Floating tooltips for everything inside the host that carries `data-tip` (the tooltip of
 * Dev Commander's ui-kit, `dcTooltip`, as one listener per container instead of one
 * directive per element): cells built by a table renderer get a tooltip too, and a repaint
 * that replaces the element under the pointer does not close it.
 *
 * - Several lines: the first is the heading, the rest the body (`.fnf-tip-head`/`-body`).
 * - Text only (`textContent`): paths are user data.
 * - Nothing shows where the tip only repeats what the element shows in full.
 * - Pointer: after `TIP_DELAY_MS`, below the pointer; keyboard focus: at once, below the
 *   element, announced with `aria-describedby`.
 * - Gone on press, Escape, scrolling, when the window loses the focus.
 *
 * Listeners are plain DOM listeners: a pointer move must not run change detection.
 * Styles: `src/styles/tooltip.css` (the element lives in `<body>`, above dialogs and menus).
 */
@Directive({ selector: '[appTips]' })
export class Tips {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly doc = inject(DOCUMENT);
  private readonly id = `fnf-tip-${++seq}`;

  /** The element the tooltip (shown or waiting) belongs to. */
  private anchor: HTMLElement | null = null;
  /** Its text. */
  private text = '';
  private tipEl: HTMLElement | null = null;
  private timer: ReturnType<typeof setTimeout> | undefined;
  /** Shown for the keyboard focus, not for the pointer. */
  private byFocus = false;
  /** Where the pointer was last seen. */
  private x = 0;
  private y = 0;
  /** After a press: this text stays away until the pointer has been somewhere else. */
  private muted: string | null = null;
  /** Runs while a tooltip waits or shows: the host repainted or changed a text. */
  private readonly observer =
    typeof MutationObserver === 'undefined' ? null : new MutationObserver(() => this.refresh());

  constructor() {
    const el = this.host;
    const win = this.doc.defaultView;
    const onMove = (evt: MouseEvent): void => {
      this.x = evt.clientX;
      this.y = evt.clientY;
      const target = this.tipTarget(evt.target);
      if (target !== null && target === this.anchor && !this.byFocus) {
        return; // resting on the same element: the tooltip stays where it is
      }
      this.byFocus = false;
      this.track(target);
    };
    const onDown = (evt: Event): void => {
      const target = this.tipTarget(evt.target);
      this.muted = target ? this.textOf(target) || null : null;
      this.hide();
    };
    const onFocusIn = (evt: FocusEvent): void => {
      const target = this.tipTarget(evt.target);
      // only for the keyboard: a click focuses too, and the pointer has its own tooltip
      if (!target || !focusVisible(evt.target)) {
        return;
      }
      this.byFocus = true;
      this.muted = null;
      this.track(target);
    };
    const onFocusOut = (): void => {
      if (this.byFocus) {
        this.hide();
      }
    };
    const onKey = (evt: KeyboardEvent): void => {
      if (evt.key === 'Escape') {
        this.hide(); // the key itself goes on (a dialog still closes)
      }
    };
    const hide = (): void => this.hide();

    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', hide);
    el.addEventListener('pointerdown', onDown, true);
    el.addEventListener('focusin', onFocusIn);
    el.addEventListener('focusout', onFocusOut);
    el.addEventListener('keydown', onKey);
    win?.addEventListener('scroll', hide, true);
    win?.addEventListener('blur', hide);

    inject(DestroyRef).onDestroy(() => {
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', hide);
      el.removeEventListener('pointerdown', onDown, true);
      el.removeEventListener('focusin', onFocusIn);
      el.removeEventListener('focusout', onFocusOut);
      el.removeEventListener('keydown', onKey);
      win?.removeEventListener('scroll', hide, true);
      win?.removeEventListener('blur', hide);
      this.hide();
    });
  }

  /** The element with a tooltip that `target` is (in), inside the host. */
  private tipTarget(target: EventTarget | null): HTMLElement | null {
    if (typeof Element === 'undefined' || !(target instanceof Element)) {
      return null;
    }
    const el = target.closest<HTMLElement>(`[${TIP_ATTR}]`);
    return el && this.host.contains(el) ? el : null;
  }

  /** The tooltip text of an element – empty if it would only repeat what is fully visible. */
  private textOf(el: HTMLElement): string {
    const text = (el.getAttribute(TIP_ATTR) ?? '').trim();
    const shown = (el.textContent ?? '').trim();
    return text === shown && el.scrollWidth <= el.clientWidth ? '' : text;
  }

  /** The pointer (or the focus) is on `el` now. */
  private track(el: HTMLElement | null): void {
    const text = el ? this.textOf(el) : '';
    if (!el || !text) {
      this.muted = null;
      this.hide();
      return;
    }
    if (text === this.muted) {
      this.hide();
      return;
    }
    this.muted = null;
    const sameText = text === this.text;
    const sameAnchor = el === this.anchor;
    this.setAnchor(el);
    this.text = text;
    if (this.tipEl) {
      // already open: follow at once (another row, or the same one after a repaint)
      if (!sameText) {
        this.fill();
      }
      if (!sameText || !sameAnchor) {
        this.place();
      }
      return;
    }
    if (this.byFocus) {
      this.show();
      return;
    }
    if (sameText && this.timer !== undefined) {
      return; // still waiting for the same text
    }
    clearTimeout(this.timer);
    this.timer = setTimeout(() => this.show(), TIP_DELAY_MS);
    this.watch();
  }

  /** The host changed below the tooltip: look again at what is under the pointer. */
  private refresh(): void {
    if (this.byFocus) {
      this.track(this.tipTarget(this.doc.activeElement));
      return;
    }
    const under =
      typeof this.doc.elementFromPoint === 'function'
        ? this.doc.elementFromPoint(this.x, this.y)
        : this.anchor?.isConnected
          ? this.anchor
          : null;
    this.track(this.tipTarget(under));
  }

  private watch(): void {
    this.observer?.observe(this.host, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: [TIP_ATTR],
    });
  }

  private setAnchor(el: HTMLElement): void {
    if (el === this.anchor) {
      return;
    }
    this.undescribe();
    this.anchor = el;
    if (this.tipEl) {
      this.describe();
    }
  }

  private describe(): void {
    if (this.anchor && !this.anchor.hasAttribute('aria-describedby')) {
      this.anchor.setAttribute('aria-describedby', this.id);
    }
  }

  private undescribe(): void {
    if (this.anchor?.getAttribute('aria-describedby') === this.id) {
      this.anchor.removeAttribute('aria-describedby');
    }
  }

  private show(): void {
    this.timer = undefined;
    if (!this.anchor || !this.text || !this.doc.body) {
      return;
    }
    const tip = this.doc.createElement('div');
    tip.id = this.id;
    tip.setAttribute('role', 'tooltip');
    tip.className = 'fnf-tip';
    this.doc.body.appendChild(tip);
    this.tipEl = tip;
    this.fill();
    this.place();
    this.describe();
    this.watch();
  }

  /** The text into the tooltip: one line as it is, more lines as heading + body. */
  private fill(): void {
    const tip = this.tipEl;
    if (!tip) {
      return;
    }
    const [head, ...rest] = this.text.split('\n');
    if (rest.length === 0) {
      tip.replaceChildren(this.doc.createTextNode(head));
      return;
    }
    const part = (clazz: string, text: string): HTMLElement => {
      const div = this.doc.createElement('div');
      div.className = clazz;
      div.textContent = text;
      return div;
    };
    tip.replaceChildren(part('fnf-tip-head', head), part('fnf-tip-body', rest.join('\n')));
  }

  /** Below the pointer (or the focused element); above it where the window ends. */
  private place(): void {
    const tip = this.tipEl;
    const anchor = this.anchor;
    if (!tip || !anchor) {
      return;
    }
    // measured at the origin: near the right edge the width would shrink to what is left
    tip.style.left = '0px';
    tip.style.top = '0px';
    const size = tip.getBoundingClientRect();
    const win = this.doc.defaultView;
    const vw = win?.innerWidth ?? 1280;
    const vh = win?.innerHeight ?? 800;
    const rect = anchor.getBoundingClientRect();
    let left = this.byFocus ? rect.left : this.x;
    let top = this.byFocus ? rect.bottom + ANCHOR_GAP : this.y + POINTER_GAP;
    if (top + size.height > vh - MARGIN) {
      top = (this.byFocus ? rect.top - ANCHOR_GAP : this.y - MARGIN) - size.height;
    }
    left = Math.max(MARGIN, Math.min(left, vw - size.width - MARGIN));
    top = Math.max(MARGIN, top);
    tip.style.left = `${Math.round(left)}px`;
    tip.style.top = `${Math.round(top)}px`;
  }

  private hide(): void {
    clearTimeout(this.timer);
    this.timer = undefined;
    this.observer?.disconnect();
    this.undescribe();
    this.tipEl?.remove();
    this.tipEl = null;
    this.anchor = null;
    this.text = '';
  }
}

/** Focus by keyboard? (`:focus-visible`; an engine without it counts as keyboard.) */
function focusVisible(target: EventTarget | null): boolean {
  if (!(target instanceof Element)) {
    return false;
  }
  try {
    return target.matches(':focus-visible');
  } catch {
    return true;
  }
}
