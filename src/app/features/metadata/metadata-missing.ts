import {
  afterRenderEffect,
  ChangeDetectionStrategy,
  Component,
  computed,
  ElementRef,
  inject,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { ActionService } from '../../core/actions/action.service';
import { MetaTool } from '../../core/metadata/metadata.models';
import { METADATA_TEXTS } from './metadata-texts';

/** Commands and names to type – the same in every language; shown, never run from here. */
const HELP = {
  brewInstall: 'brew install exiftool',
  brewUpgrade: 'brew upgrade exiftool',
  apt: 'sudo apt install libimage-exiftool-perl',
  dnf: 'sudo dnf install perl-Image-ExifTool',
  windowsDownload: 'exiftool(-k).exe',
  windowsProgram: 'exiftool.exe',
} as const;

/**
 * The hint where metadata is wanted but ExifTool cannot be used (design 083 E-a). Shows
 * nothing when it can. `canInstall`/`install`: installing over Homebrew, the host's job.
 * The buttons have no dialog key – the component sits in several dialogs. The host keeps
 * it in the dialog also when `tool` is `ok`, so the focus stays inside after a search.
 */
@Component({
  selector: 'app-metadata-missing',
  template: `
    <!-- always there: a screen reader hears the change, and the focus has a place to go -->
    <p #statusLine class="title" role="status" tabindex="-1">{{ status() }}</p>
    @let found = tool();
    @if (found && found.tool.state !== 'ok') {
      <section class="missing" [attr.aria-label]="title()">
        @if (found.tool.state === 'failed') {
          @if (found.tool.path) {
            <p>
              <code>{{ found.tool.path }}</code>
            </p>
          }
        } @else if (found.tool.state === 'tooOld' && platform() === 'macos') {
          <p>
            <code>{{ help.brewUpgrade }}</code>
          </p>
        } @else {
          @switch (platform()) {
            @case ('macos') {
              <p>
                <code>{{ help.brewInstall }}</code>
              </p>
              <p>{{ t.macPackage }}</p>
            }
            @case ('windows') {
              <p>{{ t.windowsPackage }}</p>
              <p class="help">{{ t.windowsRename }}</p>
              <p>
                <code>{{ help.windowsDownload }}</code> →
                <code>{{ help.windowsProgram }}</code>
              </p>
            }
            @default {
              <p>
                <code>{{ help.apt }}</code>
              </p>
              <p>
                <code>{{ help.dnf }}</code>
              </p>
            }
          }
        }
        <p class="help">{{ t.setting }}</p>
        <div class="buttons">
          <button
            data-no-dialog-key
            type="button"
            class="btn rescan"
            [attr.aria-disabled]="searching() ? 'true' : null"
            (click)="searchAgain()"
          >
            {{ t.rescan }}
          </button>
          @if (canInstall() && found.tool.state === 'missing') {
            <button
              data-no-dialog-key
              type="button"
              class="btn install"
              [attr.aria-disabled]="searching() ? 'true' : null"
              (click)="startInstall()"
            >
              {{ t.install }}
            </button>
          }
        </div>
      </section>
    }
  `,
  styles: `
    :host,
    .missing {
      display: flex;
      flex-direction: column;
      gap: var(--spacing-2);
    }

    .title {
      margin: 0;
      font-size: var(--font-size-md, 1rem);
      font-weight: bold;
    }

    p {
      margin: 0;
    }

    code {
      user-select: text;
      overflow-wrap: anywhere;
    }

    .help {
      color: var(--color-muted);
    }

    .buttons {
      display: flex;
      justify-content: flex-end;
      gap: var(--spacing-2);
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MetadataMissing {
  readonly tool = input.required<MetaTool | null>();
  readonly canInstall = input(false);
  /** A search is on its way; `tool` still holds the last answer. */
  readonly searching = input(false);
  readonly rescan = output<void>();
  readonly install = output<void>();

  protected readonly t = METADATA_TEXTS;
  protected readonly help = HELP;
  protected readonly platform = inject(ActionService).platform;

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly statusLine = viewChild.required<ElementRef<HTMLElement>>('statusLine');
  /** "Search again" was pressed here: a success is then said, not just shown as nothing. */
  private readonly asked = signal(false);

  protected readonly title = computed(() => {
    const tool = this.tool()?.tool;
    switch (tool?.state) {
      case 'tooOld':
        return this.t.tooOld(tool.version ?? '?');
      case 'failed':
        return this.t.failed;
      default:
        return this.t.missing;
    }
  });

  protected readonly status = computed(() => {
    const tool = this.tool();
    if (!tool) {
      return this.t.searching;
    }
    const ok = tool.tool.state === 'ok';
    if (ok && !this.asked()) {
      return '';
    }
    if (this.searching()) {
      return this.t.searching;
    }
    return ok ? this.t.found : this.title();
  });

  constructor() {
    // The answer can take away the button that has the focus (found: the whole hint).
    // On <body> the dialog around would hear no keys any more.
    afterRenderEffect(() => {
      this.tool();
      if (this.searching() || !this.asked()) {
        return;
      }
      const doc = this.host.nativeElement.ownerDocument;
      if (doc.activeElement === null || doc.activeElement === doc.body) {
        this.statusLine().nativeElement.focus();
      }
    });
  }

  protected searchAgain(): void {
    if (!this.searching()) {
      this.asked.set(true);
      this.rescan.emit();
    }
  }

  protected startInstall(): void {
    if (!this.searching()) {
      this.install.emit();
    }
  }
}
