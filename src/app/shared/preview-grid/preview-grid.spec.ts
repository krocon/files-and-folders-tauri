import { TipCellRenderer } from './preview-grid';

/** The parts of the core's DomService the renderer uses, on real elements. */
const dom = {
  addClass: (el: Element, c: string) => el.classList.add(c),
  createElement: (tag: string) => document.createElement(tag),
  createText: (text: string) => document.createTextNode(text),
  appendChild: (parent: Node, child: Node) => parent.appendChild(child),
  setAttribute: (el: Element, name: string, value: string) => el.setAttribute(name, value),
};

describe('preview grid: tooltip cells (design 083 E-m)', () => {
  it('writes the value as text and carries it in full as data-tip', () => {
    const cell = document.createElement('div');
    const value = '<img src=x onerror="alert(1)">';
    new TipCellRenderer().render(cell, 0, 2, 'body', null as never, value, dom as never);
    const span = cell.querySelector('span')!;
    expect(span.textContent).toBe(value);
    expect(span.getAttribute('data-tip')).toBe(value);
    expect(cell.querySelector('img')).toBeNull();
  });
});
