import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  ElementRef,
  inject,
  signal,
} from '@angular/core';
import {
  PackageManagerKind,
  PackageScript,
} from '../../core/packagescripts/package-scripts.models';
import { DialogKey } from '../../shared/dialog/dialog-key';
import { Modal } from '../../shared/dialog/modal';
import { PackageScriptsStore } from './package-scripts.store';
import { PACKAGE_SCRIPTS_TEXTS } from './package-scripts-texts';

let listSeq = 0;

/**
 * Popup listing the scripts of a local `package.json`. Clicking a script (or
 * pressing Enter) opens the built-in terminal in the file's folder and runs it
 * with the detected package manager.
 */
@Component({
  selector: 'app-package-scripts-dialog',
  imports: [Modal, DialogKey],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (store.current(); as info) {
      <app-modal
        [heading]="t.title"
        width="min(34rem, 92vw)"
        [compact]="true"
        (closed)="store.close()"
      >
        <div class="manifest-header">
          <i class="fa fa-angle-down chevron" aria-hidden="true"></i>
          <span class="npm-badge" aria-hidden="true">
            <svg viewBox="0 0 16 16" width="14" height="14" focusable="false">
              <rect x="1" y="1" width="14" height="14" rx="1.5" fill="currentColor" />
              <path d="M3.5 3.5h9v9h-2.25v-6.75h-2.25v6.75h-4.5z" fill="var(--color-on-danger)" />
            </svg>
          </span>
          <span class="manifest-label" [attr.title]="info.manifestPath">{{ info.label }}</span>
          <span class="pm-pill">{{ info.packageManager }}</span>
        </div>

        <input
          type="text"
          class="filter"
          role="combobox"
          aria-autocomplete="list"
          aria-expanded="true"
          data-autofocus
          spellcheck="false"
          autocomplete="off"
          [attr.aria-label]="t.filterLabel"
          [attr.aria-controls]="listId"
          [attr.aria-activedescendant]="activeOptionId()"
          [placeholder]="t.filterPlaceholder"
          [value]="query()"
          (input)="onQuery($any($event.target).value)"
          (keydown)="onKeydown($event)"
        />

        @if (!store.terminalEnabled()) {
          <p class="notice" role="status">{{ t.terminalDisabled }}</p>
        }

        <div class="list" role="listbox" [id]="listId" [attr.aria-label]="t.listLabel">
          @for (script of filtered(); track script.name; let i = $index) {
            <button
              type="button"
              class="script-row"
              role="option"
              tabindex="-1"
              [id]="optionId(i)"
              [class.active]="i === activeIndex()"
              [attr.aria-selected]="i === activeIndex()"
              [disabled]="!store.terminalEnabled()"
              [attr.title]="tooltip(info.packageManager, script)"
              (pointerenter)="activeIndex.set(i)"
              (click)="run(script.name)"
            >
              <span class="bullet" aria-hidden="true">
                <i class="fa fa-circle-o bullet-idle"></i>
                <i class="fa fa-play bullet-run"></i>
              </span>
              <span class="script-name">{{ script.name }}</span>
              <span class="script-cmd">{{ script.command }}</span>
            </button>
          } @empty {
            <p class="empty" role="status">{{ t.noMatch }}</p>
          }
        </div>

        <div class="buttons">
          <button type="button" class="btn" appDialogKey="secondary:O" (click)="store.openFile()">
            {{ t.openFile }}
          </button>
          <span class="spacer"></span>
          <button type="button" class="btn" appDialogKey="cancel" (click)="store.close()">
            {{ t.close }}
          </button>
        </div>
      </app-modal>
    }
  `,
  styleUrl: './package-scripts-dialog.css',
})
export class PackageScriptsDialog {
  protected readonly t = PACKAGE_SCRIPTS_TEXTS;
  protected readonly store = inject(PackageScriptsStore);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  protected readonly listId = `fnf-pkg-scripts-${++listSeq}`;
  protected readonly query = signal('');
  protected readonly activeIndex = signal(0);

  protected readonly filtered = computed<readonly PackageScript[]>(() => {
    const scripts = this.store.current()?.scripts ?? [];
    const q = this.query().trim().toLowerCase();
    if (!q) {
      return scripts;
    }
    return scripts.filter(
      (s) => s.name.toLowerCase().includes(q) || s.command.toLowerCase().includes(q),
    );
  });

  protected readonly activeOptionId = computed(() => {
    const list = this.filtered();
    const idx = this.activeIndex();
    return idx >= 0 && idx < list.length ? this.optionId(idx) : null;
  });

  constructor() {
    effect(() => {
      const len = this.filtered().length;
      if (len === 0) {
        this.activeIndex.set(0);
      } else if (this.activeIndex() >= len) {
        this.activeIndex.set(0);
      }
    });
  }

  protected optionId(index: number): string {
    return `${this.listId}-opt-${index}`;
  }

  protected tooltip(pm: PackageManagerKind, script: PackageScript): string {
    return `${this.t.runHint(pm, script.name)}\n${script.command}`;
  }

  protected onQuery(value: string): void {
    this.query.set(value);
    this.activeIndex.set(0);
  }

  protected onKeydown(evt: KeyboardEvent): void {
    const list = this.filtered();
    if (list.length === 0) {
      return;
    }
    if (evt.key === 'ArrowDown') {
      evt.preventDefault();
      this.move((this.activeIndex() + 1) % list.length);
    } else if (evt.key === 'ArrowUp') {
      evt.preventDefault();
      this.move((this.activeIndex() - 1 + list.length) % list.length);
    } else if (evt.key === 'Home') {
      evt.preventDefault();
      this.move(0);
    } else if (evt.key === 'End') {
      evt.preventDefault();
      this.move(list.length - 1);
    } else if (evt.key === 'Enter' && !evt.repeat && !evt.isComposing) {
      evt.preventDefault();
      const chosen = list[this.activeIndex()];
      if (chosen) {
        this.run(chosen.name);
      }
    }
  }

  protected run(scriptName: string): void {
    if (!this.store.terminalEnabled()) {
      return;
    }
    this.store.runScript(scriptName);
  }

  private move(index: number): void {
    this.activeIndex.set(index);
    const el = this.host.nativeElement.querySelector<HTMLElement>(
      `#${CSS.escape(this.optionId(index))}`,
    );
    el?.scrollIntoView?.({ block: 'nearest' });
  }
}
