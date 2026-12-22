import { ChangeDetectionStrategy, Component, computed, inject, input, output } from '@angular/core';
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
 * The buttons have no dialog key – the component sits in several dialogs.
 */
@Component({
  selector: 'app-metadata-missing',
  template: `
    @let found = tool();
    @if (!found) {
      <p class="help" role="status">{{ t.searching }}</p>
    } @else if (found.tool.state !== 'ok') {
      <section class="missing" [attr.aria-label]="title()">
        <h3 class="title">{{ title() }}</h3>
        @if (found.tool.state === 'failed') {
          @if (found.tool.configured && found.tool.path) {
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
          <button data-no-dialog-key type="button" class="btn rescan" (click)="rescan.emit()">
            {{ t.rescan }}
          </button>
          @if (canInstall() && found.tool.state === 'missing') {
            <button data-no-dialog-key type="button" class="btn install" (click)="install.emit()">
              {{ t.install }}
            </button>
          }
        </div>
      </section>
    }
  `,
  styles: `
    .missing {
      display: flex;
      flex-direction: column;
      gap: var(--spacing-2);
    }

    .title {
      margin: 0;
      font-size: var(--font-size-md, 1rem);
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
  readonly rescan = output<void>();
  readonly install = output<void>();

  protected readonly t = METADATA_TEXTS;
  protected readonly help = HELP;
  protected readonly platform = inject(ActionService).platform;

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
}
