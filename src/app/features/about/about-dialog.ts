import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  OnInit,
  signal,
} from '@angular/core';
import { AboutApi } from '../../core/about/about-api';
import { ABOUT_LINKS, AboutLink, AppInfo } from '../../core/about/about.models';
import { errorText, toFsError } from '../../core/fs/fs-error';
import { HOST } from '../../core/host/host';
import { ClipboardApi } from '../../core/os/clipboard';
import { DialogService } from '../../shared/dialog/dialog.service';
import { Modal } from '../../shared/dialog/modal';
import { DialogKey } from '../../shared/dialog/dialog-key';
import { ABOUT_TEXTS } from './about-texts';
import { openUpdateCheck } from '../update/update-actions';
import { UPDATE_TEXTS } from '../update/update-texts';
import { UpdateStore } from '../update/update.store';

export interface AboutRow {
  readonly label: string;
  readonly value: string;
  /** A web page after the value. */
  readonly link?: AboutLink;
  /** Starts a new group: more space above. */
  readonly group?: true;
}

/** Rows of the About dialog (pure; tested). */
export function aboutRows(info: AppInfo): AboutRow[] {
  const t = ABOUT_TEXTS;
  const version =
    info.crateVersion === info.version
      ? info.version
      : `${info.version} (${t.crateMismatch(info.crateVersion)})`;
  return [
    { label: t.version, value: version },
    { label: t.build, value: info.debug ? t.buildDebug : t.buildRelease },
    { label: t.platform, value: `${t.os[info.os] ?? info.os} · ${info.arch}` },
    { label: t.author, value: t.authorValue, link: 'author', group: true },
    { label: t.website, value: '', link: 'website', group: true },
    { label: t.source, value: '', link: 'source' },
    { label: t.credits, value: t.creditsValue, link: 'table', group: true },
    { label: t.editor, value: t.editorValue },
  ];
}

/** Plain text for bug reports (Copy button). */
/** Value and address of a row as text. */
function plain(r: AboutRow): string {
  const url = r.link ? ABOUT_LINKS[r.link] : '';
  return r.value && url ? `${r.value} (${url})` : r.value || url;
}

export function aboutText(info: AppInfo): string {
  return [info.name, ...aboutRows(info).map((r) => `${r.label}: ${plain(r)}`)].join('\n');
}

/** About (action OPEN_ABOUT_DLG; on macOS also the native "About" item) – design 017. */
@Component({
  selector: 'app-about-dialog',
  imports: [Modal, DialogKey],
  template: `
    <app-modal [heading]="t.title" width="min(30rem, 92vw)" (closed)="close()">
      <div class="head">
        <img src="app-icon.png" alt="" width="48" height="48" data-testid="about-icon" />
        <div>
          <p class="name">{{ info()?.name ?? 'Files and Folders' }}</p>
          @if (info(); as i) {
            <p class="version" data-testid="about-version">{{ t.version }} {{ i.version }}</p>
          }
        </div>
      </div>
      @if (info(); as i) {
        <dl class="rows">
          @for (r of rows(); track r.label) {
            <dt [class.group]="r.group">{{ r.label }}</dt>
            <dd [class.group]="r.group">
              @if (r.value) {
                <span>{{ r.value }}</span>
              }
              @if (r.link; as link) {
                <a
                  [href]="links[link]"
                  target="_blank"
                  rel="noopener noreferrer"
                  (click)="openLink($event, link)"
                  >{{ links[link] }}</a
                >
              }
            </dd>
          }
        </dl>
      } @else if (failed()) {
        <p class="hint" role="status">{{ t.noBackend }}</p>
      } @else {
        <p class="hint">{{ t.loading }}</p>
      }
      <p class="sr-only" aria-live="polite">{{ status() }}</p>
      @if (error(); as e) {
        <p class="hint" role="alert">{{ e }}</p>
      }
      <div class="buttons">
        @if (info()) {
          @if (updates) {
            <button
              appDialogKey="secondary:U"
              type="button"
              class="btn"
              data-testid="about-check-updates"
              (click)="checkForUpdates()"
            >
              {{ ut.aboutCheck }}
            </button>
          }
          <button appDialogKey="secondary:O" type="button" class="btn" (click)="copy()">
            {{ t.copy }}
          </button>
        }
        <button
          appDialogKey="primary"
          type="button"
          class="btn primary"
          data-autofocus
          (click)="close()"
        >
          {{ t.close }}
        </button>
      </div>
    </app-modal>
  `,
  styles: `
    .head {
      display: flex;
      gap: var(--spacing-3);
      align-items: center;
      margin-bottom: var(--spacing-3);
    }
    .name {
      margin: 0;
      font-size: var(--font-size-md);
      font-weight: 600;
    }
    .version {
      margin: 0;
      color: var(--color-muted);
    }
    .rows {
      display: grid;
      grid-template-columns: max-content 1fr;
      gap: var(--spacing-1) var(--spacing-3);
      margin: 0;
      font-size: var(--font-size-sm);
    }
    dt {
      color: var(--color-muted);
    }
    dd {
      display: flex;
      flex-wrap: wrap;
      column-gap: var(--spacing-3);
      margin: 0;
      overflow-wrap: anywhere;
      user-select: text;
    }
    .group {
      margin-top: var(--spacing-4);
    }
    a {
      color: var(--color-accent);
    }
    .hint {
      color: var(--color-muted);
    }
    .buttons {
      display: flex;
      justify-content: flex-end;
      gap: var(--spacing-2);
      margin-top: var(--spacing-4);
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AboutDialog implements OnInit {
  protected readonly t = ABOUT_TEXTS;
  protected readonly ut = UPDATE_TEXTS;
  private readonly update = inject(UpdateStore);
  protected readonly links = ABOUT_LINKS;
  private readonly web = inject(HOST).web;
  /** On a server the image is updated, not the app (design 089 E9). */
  protected readonly updates = !inject(HOST).offActions.has('CHECK_FOR_UPDATES');
  private readonly api = inject(AboutApi);
  private readonly clipboard = inject(ClipboardApi);
  private readonly dialogs = inject(DialogService);

  protected readonly info = signal<AppInfo | null>(null);
  protected readonly failed = signal(false);
  protected readonly status = signal('');
  protected readonly error = signal('');
  protected readonly rows = computed(() => {
    const i = this.info();
    return i ? aboutRows(i) : [];
  });

  ngOnInit(): void {
    this.api.getAppInfo().then(
      (i) => this.info.set(i),
      () => this.failed.set(true),
    );
  }

  protected async copy(): Promise<void> {
    const i = this.info();
    if (!i) return;
    try {
      await this.clipboard.writeText(aboutText(i));
      this.status.set(this.t.copied);
    } catch {
      // clipboard not available – nothing to report beyond the visible text
    }
  }

  /** The webview of the desktop app opens no web pages: the backend asks the default browser. */
  protected async openLink(evt: Event, link: AboutLink): Promise<void> {
    if (this.web) {
      return;
    }
    evt.preventDefault();
    this.error.set('');
    try {
      await this.api.openLink(link);
    } catch (err) {
      this.error.set(errorText(toFsError(err)));
    }
  }

  /** Replaces About by the update dialog (one modal at a time, design 075 E11). */
  protected checkForUpdates(): void {
    openUpdateCheck(this.update, this.dialogs);
  }

  protected close(): void {
    this.dialogs.close();
  }
}
