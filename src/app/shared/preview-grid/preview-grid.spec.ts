import { fixedWidth, TipCellRenderer } from './preview-grid';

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

describe('preview grid: widths of the fixed columns (design 091)', () => {
  const measure = (text: string) => text.length * 8;

  it('keeps the width while label and words fit', () => {
    const column = { property: 'what', label: 'What', width: 64, words: ['goes', 'stays'] };
    expect(fixedWidth(column, measure)).toBe(64);
  });

  it('is as wide as the longest word or label of another language', () => {
    const column = { property: 'what', label: 'Какво', width: 64, words: ['изтрива се', 'остава'] };
    expect(fixedWidth(column, measure)).toBe(10 * 8 + 22);
    expect(fixedWidth({ property: 'e', label: 'Epizódszám', width: 70 }, measure)).toBe(102);
  });

  it('a column without label (check boxes) keeps its width', () => {
    expect(fixedWidth({ property: 'check', label: '', width: 34 }, measure)).toBe(34);
  });
});
