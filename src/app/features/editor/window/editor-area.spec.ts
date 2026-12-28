import { ComponentFixture, TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { FakeEditlicious } from '../../../../testing/fake-editlicious';
import { EDITLICIOUS, EditorArea, START_TIMEOUT_MS } from './editor-area';

let fixture: ComponentFixture<EditorArea>;
const loaded = vi.fn();

beforeEach(() => {
  FakeEditlicious.mode = 'works';
  FakeEditlicious.created = [];
  loaded.mockReset().mockImplementation(async () => FakeEditlicious.define());
  TestBed.configureTestingModule({ providers: [{ provide: EDITLICIOUS, useValue: loaded }] });
  fixture = TestBed.createComponent(EditorArea);
  document.body.append(fixture.nativeElement);
});
afterEach(() => vi.useRealTimers());

const element = () => FakeEditlicious.created.at(-1)!;

describe('EditorArea', () => {
  it('starts the component once and gives it text and file name', async () => {
    await fixture.componentInstance.load('a: 1\n', 'a.yml');
    expect(element().isConnected).toBe(true);
    expect(element().getAttribute('scheme')).toBe('none');
    // it lays itself out as a flex box: another `display` and the text has no height
    expect(element().style.display).toBe('');
    expect(element().style.height).toBe('100%');
    expect([element().content, element().language]).toEqual(['a: 1\n', 'a.yml']);
    await fixture.componentInstance.load('b', 'a.yml');
    expect(loaded).toHaveBeenCalledOnce();
    expect(FakeEditlicious.created).toHaveLength(1);
    expect(await fixture.componentInstance.text()).toBe('b');
  });

  it('says so when the component never starts, and tries a new one the next time', async () => {
    vi.useFakeTimers();
    FakeEditlicious.mode = 'never-starts';
    const load = fixture.componentInstance.load('a', 'a.txt');
    const failed = expect(load).rejects.toThrow();
    await vi.advanceTimersByTimeAsync(START_TIMEOUT_MS + 1);
    await failed;
    vi.useRealTimers();
    expect(fixture.nativeElement.children).toHaveLength(0);
    FakeEditlicious.mode = 'works';
    await fixture.componentInstance.load('a', 'a.txt');
    expect(await fixture.componentInstance.text()).toBe('a');
  });

  it('does not wait when the component tells that its engine cannot run', async () => {
    FakeEditlicious.mode = 'fails';
    await expect(fixture.componentInstance.load('a', 'a.txt')).rejects.toThrow('no WebAssembly');
    expect(fixture.nativeElement.children).toHaveLength(0);
  });

  it('says so when the files of the component cannot be loaded', async () => {
    loaded.mockRejectedValueOnce(new Error('offline'));
    await expect(fixture.componentInstance.load('a', 'a.txt')).rejects.toThrow('offline');
    await fixture.componentInstance.load('a', 'a.txt');
    expect(await fixture.componentInstance.text()).toBe('a');
  });

  it('never accepts a component that shows another text than the file has', async () => {
    FakeEditlicious.mode = 'loses-text';
    await expect(fixture.componentInstance.load('a', 'a.txt')).rejects.toThrow();
  });

  it('gives no text before one was loaded', async () => {
    await expect(fixture.componentInstance.text()).rejects.toThrow();
  });

  it('hands on edits and the caret, and takes the line endings', async () => {
    const changes: unknown[] = [];
    const carets: unknown[] = [];
    fixture.componentInstance.changed.subscribe((c) => changes.push(c));
    fixture.componentInstance.caret.subscribe((c) => carets.push(c));
    await fixture.componentInstance.load('a\nb', 'a.txt');
    await fixture.componentInstance.setLineEnding('crlf');
    expect(changes.at(-1)).toMatchObject({ dirty: true });
    expect(await fixture.componentInstance.text()).toBe('a\r\nb');
    element().caret(2, 1, 3);
    expect(carets.at(-1)).toMatchObject({ line: 2, ch: 1, selChars: 3 });
  });

  it('tells of the last edit before anybody goes on', async () => {
    await fixture.componentInstance.settled(); // nothing loaded: nothing to wait for
    const changes: unknown[] = [];
    fixture.componentInstance.changed.subscribe((c) => changes.push(c));
    await fixture.componentInstance.load('a', 'a.txt');
    element().type('b');
    expect(changes.at(-1)).toMatchObject({ dirty: false });
    await fixture.componentInstance.settled();
    expect(changes.at(-1)).toMatchObject({ dirty: true });
  });

  it('stays at the line when the file is read again', async () => {
    await fixture.componentInstance.load('a\nb\nc', 'a.txt');
    expect(element().jumps).toEqual([]);
    element().caret(3, 2);
    await fixture.componentInstance.load('a\nb\nd', 'a.txt');
    expect(element().jumps).toEqual([[3, 2]]);
  });

  it('follows its inputs, also those set before it runs', async () => {
    fixture.componentRef.setInput('look', { '--ed-bg': '#010203', '--shadow-popup': 'none' });
    fixture.componentRef.setInput('dark', true);
    fixture.componentRef.setInput('readOnly', true);
    fixture.componentRef.setInput('language', 'de');
    fixture.componentRef.setInput('label', 'Dateiinhalt');
    await fixture.componentInstance.load('a', 'a.txt');
    await fixture.whenStable();
    expect(element().style.getPropertyValue('--ed-bg')).toBe('#010203');
    expect(element()).toMatchObject({ colorScheme: 'dark', readOnly: true, uiLanguage: 'de' });
    // a name needs a role, else nobody hears it
    expect(element().getAttribute('role')).toBe('group');
    expect(element().getAttribute('aria-label')).toBe('Dateiinhalt');
    fixture.componentRef.setInput('look', { '--ed-bg': '#ffffff' });
    fixture.componentRef.setInput('wordWrap', true);
    fixture.componentRef.setInput('language', 'pl');
    await fixture.whenStable();
    expect(element().style.getPropertyValue('--ed-bg')).toBe('#ffffff');
    expect(element().style.getPropertyValue('--shadow-popup')).toBe('');
    expect(element()).toMatchObject({ wordWrap: true, uiLanguage: 'pl' });
  });
});
