import {
  afterRenderEffect,
  ChangeDetectionStrategy,
  Component,
  computed,
  ElementRef,
  inject,
  signal,
} from '@angular/core';
import { Modal } from '../../shared/dialog/modal';
import { DialogKey } from '../../shared/dialog/dialog-key';
import { META_KEYS, META_OPERATORS } from '../../core/metadata/meta-test';
import { NameMode } from '../../core/search/search.models';
import { MetadataMissing } from '../metadata/metadata-missing';
import { MetadataStore } from '../metadata/metadata.store';
import {
  DateMode,
  FindForm,
  FormField,
  hasMetaRows,
  META_ROWS,
  metaOpOf,
  Preset,
  PRESETS_BUILT_IN,
  presetGlob,
  SizeUnit,
} from './find-form';
import { FindStore } from './find.store';
import { SEARCH_TEXTS } from './search-texts';
import { SearchStore } from './search.store';
import { HOST } from '../../core/host/host';

const MODES: readonly NameMode[] = ['glob', 'regex', 'text'];
const UNITS: readonly SizeUnit[] = ['B', 'KB', 'MB', 'GB'];
const ERR = 'fnf-find-error';
const META_KEYS_ID = 'fnf-find-meta-keys';

/** Find dialog (OPEN_FIND_DLG, Alt+F7, design 009 E5). Enter = find, Esc = cancel. */
@Component({
  selector: 'app-find-dialog',
  imports: [Modal, DialogKey, MetadataMissing],
  template: `
    @if (find.request(); as req) {
      <app-modal
        [heading]="t.title"
        width="min(58rem, 94vw)"
        height="min(48rem, 90vh)"
        (closed)="find.close()"
      >
        <form class="tool" (submit)="$event.preventDefault(); find.run()">
          <!-- the fields scroll, so that the metadata section does not change the window -->
          <div class="fields">
            <fieldset class="row group">
              <legend>{{ t.searchIn }}</legend>
              <label class="check">
                <input
                  type="radio"
                  name="fnf-find-where"
                  [checked]="find.where() === 'folder'"
                  (change)="find.where.set('folder')"
                />
                <span class="path">{{
                  req.folder.length === 1 ? req.folder[0] : t.inRoots(req.folder)
                }}</span>
              </label>
              @if (req.marked.length > 0) {
                <label class="check">
                  <input
                    type="radio"
                    name="fnf-find-where"
                    [checked]="find.where() === 'marked'"
                    (change)="find.where.set('marked')"
                  />
                  {{ t.markedFolders(req.marked.length) }}
                </label>
              }
            </fieldset>

            <div class="row">
              <label class="field grow">
                <span>{{ t.name }}</span>
                <input
                  type="text"
                  data-autofocus
                  spellcheck="false"
                  autocomplete="off"
                  [placeholder]="t.namePlaceholder"
                  [value]="f().name"
                  [attr.aria-invalid]="invalid('name')"
                  [attr.aria-describedby]="invalid('name') ? errId : null"
                  (input)="set({ name: text($event) })"
                />
              </label>
              <label class="field">
                <span>{{ t.mode }}</span>
                <select (change)="setMode(text($event))">
                  @for (m of modes; track m) {
                    <option [value]="m" [selected]="m === f().nameMode">{{ t.modes[m] }}</option>
                  }
                </select>
              </label>
              <label class="field">
                <span>{{ t.template }}</span>
                <select (change)="applyTemplate($event)">
                  <option value="">{{ t.templateNone }}</option>
                  <optgroup [attr.label]="t.template">
                    @for (p of presets; track p.label; let i = $index) {
                      <option [value]="'p' + i">{{ p.label }}</option>
                    }
                  </optgroup>
                  @if (search.templates().length > 0) {
                    <optgroup [label]="t.own">
                      @for (p of search.templates(); track p.label; let i = $index) {
                        <option [value]="'t' + i">{{ p.label }}</option>
                      }
                    </optgroup>
                  }
                  @if (search.recent().length > 0) {
                    <optgroup [attr.label]="t.recent">
                      @for (r of search.recent(); track $index; let i = $index) {
                        <option [value]="'r' + i">
                          {{ r.name || '*' }}{{ r.content ? ' ∋ ' + r.content : '' }}
                        </option>
                      }
                    </optgroup>
                  }
                </select>
              </label>
            </div>
            <div class="row options">
              <label class="check">
                <input
                  type="checkbox"
                  [checked]="f().caseSensitive"
                  (change)="set({ caseSensitive: checked($event) })"
                />
                {{ t.caseSensitive }}
              </label>
              <label class="check">
                <input
                  type="checkbox"
                  [checked]="f().wholeName"
                  (change)="set({ wholeName: checked($event) })"
                />
                {{ t.wholeName }}
              </label>
            </div>

            <fieldset class="row options group" [attr.aria-invalid]="invalid('kinds')">
              <legend>{{ t.kinds }}</legend>
              <label class="check">
                <input
                  type="checkbox"
                  [checked]="f().files"
                  (change)="set({ files: checked($event) })"
                />
                {{ t.files }}
              </label>
              <label class="check">
                <input
                  type="checkbox"
                  [checked]="f().dirs"
                  (change)="set({ dirs: checked($event) })"
                />
                {{ t.folders }}
              </label>
              <label class="check">
                <input
                  type="checkbox"
                  [checked]="f().links"
                  (change)="set({ links: checked($event) })"
                />
                {{ t.links }}
              </label>
            </fieldset>

            <div class="row">
              <span class="label">{{ t.size }}</span>
              <label class="inline">
                {{ t.min }}
                <input
                  class="num"
                  type="text"
                  inputmode="decimal"
                  [value]="f().minSize"
                  [attr.aria-invalid]="invalid('minSize')"
                  (input)="set({ minSize: text($event) })"
                />
              </label>
              <select [attr.aria-label]="t.min" (change)="set({ minUnit: $any(text($event)) })">
                @for (u of units; track u) {
                  <option [value]="u" [selected]="u === f().minUnit">{{ u }}</option>
                }
              </select>
              <label class="inline">
                {{ t.max }}
                <input
                  class="num"
                  type="text"
                  inputmode="decimal"
                  [value]="f().maxSize"
                  [attr.aria-invalid]="invalid('maxSize')"
                  (input)="set({ maxSize: text($event) })"
                />
              </label>
              <select [attr.aria-label]="t.max" (change)="set({ maxUnit: $any(text($event)) })">
                @for (u of units; track u) {
                  <option [value]="u" [selected]="u === f().maxUnit">{{ u }}</option>
                }
              </select>
            </div>

            <fieldset class="row group">
              <legend>{{ t.modified }}</legend>
              <label class="check">
                <input
                  type="radio"
                  name="fnf-find-date"
                  [checked]="f().dateMode === 'any'"
                  (change)="setDate('any')"
                />
                {{ t.anyTime }}
              </label>
              <label class="check">
                <input
                  type="radio"
                  name="fnf-find-date"
                  [checked]="f().dateMode === 'days'"
                  (change)="setDate('days')"
                />
                {{ t.lastDays }}
                <input
                  class="num small"
                  type="text"
                  inputmode="numeric"
                  [attr.aria-label]="t.days"
                  [value]="f().days"
                  [disabled]="f().dateMode !== 'days'"
                  [attr.aria-invalid]="invalid('days')"
                  (input)="set({ days: text($event) })"
                />
                {{ t.days }}
              </label>
              <label class="check">
                <input
                  type="radio"
                  name="fnf-find-date"
                  [checked]="f().dateMode === 'range'"
                  (change)="setDate('range')"
                />
                {{ t.between }}
              </label>
              <input
                type="date"
                [attr.aria-label]="t.between"
                [value]="f().from"
                [disabled]="f().dateMode !== 'range'"
                [attr.aria-invalid]="invalid('from')"
                (input)="set({ from: text($event) })"
              />
              <span>{{ t.and }}</span>
              <input
                type="date"
                [attr.aria-label]="t.and"
                [value]="f().to"
                [disabled]="f().dateMode !== 'range'"
                [attr.aria-invalid]="invalid('to')"
                (input)="set({ to: text($event) })"
              />
            </fieldset>

            <div class="row">
              <label class="field grow">
                <span>{{ t.content }}</span>
                <input
                  type="text"
                  spellcheck="false"
                  autocomplete="off"
                  [placeholder]="t.contentPlaceholder"
                  [value]="f().content"
                  (input)="set({ content: text($event) })"
                />
              </label>
              <label class="check">
                <input
                  type="checkbox"
                  [checked]="f().contentCase"
                  (change)="set({ contentCase: checked($event) })"
                />
                {{ t.caseSensitive }}
              </label>
              <label class="field num">
                <span>{{ t.maxFileSize }}</span>
                <input
                  type="text"
                  inputmode="decimal"
                  [value]="f().maxFileSizeMb"
                  [attr.aria-invalid]="invalid('maxFileSizeMb')"
                  (input)="set({ maxFileSizeMb: text($event) })"
                />
              </label>
            </div>

            @if (hasMetadata) {
              <details class="meta" [open]="find.metaOpen()" (toggle)="toggleMeta($event)">
                <summary>{{ t.metaSection }}</summary>
                @for (row of metaRows; track row.nr) {
                  <div class="row">
                    <label class="field">
                      <span>{{ t.metaTag }}</span>
                      <input
                        type="text"
                        class="meta-key"
                        [attr.list]="metaKeysId"
                        [attr.aria-label]="t.metaTag + ' ' + row.nr"
                        autocorrect="off"
                        autocapitalize="off"
                        spellcheck="false"
                        autocomplete="off"
                        [value]="f()[row.key]"
                        [disabled]="find.metaOff()"
                        [attr.aria-invalid]="invalid(row.key)"
                        [attr.aria-describedby]="invalid(row.key) ? errId : null"
                        (input)="setField(row.key, text($event))"
                      />
                    </label>
                    <label class="field">
                      <span>{{ t.metaOperator }}</span>
                      <select
                        class="meta-op"
                        [disabled]="find.metaOff()"
                        (change)="setField(row.op, text($event))"
                      >
                        @for (op of metaOperators; track op) {
                          <option [value]="op" [selected]="op === f()[row.op]">
                            {{ t.metaOperators[op] }}
                          </option>
                        }
                      </select>
                    </label>
                    @if (needsValue(f()[row.op])) {
                      <label class="field grow">
                        <span>{{ t.metaValue }}</span>
                        <input
                          type="text"
                          class="meta-value"
                          autocorrect="off"
                          autocapitalize="off"
                          spellcheck="false"
                          autocomplete="off"
                          [placeholder]="isDate(f()[row.op]) ? t.metaDatePlaceholder : ''"
                          [value]="f()[row.value]"
                          [disabled]="find.metaOff()"
                          [attr.aria-invalid]="invalid(row.value)"
                          [attr.aria-describedby]="invalid(row.value) ? errId : null"
                          (input)="setField(row.value, text($event))"
                        />
                      </label>
                    }
                  </div>
                }
                <datalist [id]="metaKeysId">
                  @for (k of metaKeys; track k) {
                    <option [value]="k"></option>
                  }
                </datalist>
                <p class="help">{{ t.metaHelp }}</p>
                <p class="error meta-blocked" role="alert">{{ sectionError() }}</p>
                @if (find.metaOff() && filled()) {
                  <button
                    data-no-dialog-key
                    type="button"
                    class="btn meta-clear"
                    (click)="clearMeta($event)"
                  >
                    {{ t.metaClear }}
                  </button>
                }
                <app-metadata-missing
                  [tool]="metadata.tool()"
                  [searching]="metadata.searching()"
                  [canInstall]="metadata.canInstall()"
                  [installing]="metadata.installing()"
                  [installLines]="metadata.installLines()"
                  [installError]="metadata.installError()"
                  (rescan)="find.rescanTool()"
                  (install)="metadata.install()"
                  (homepage)="metadata.openHomepage()"
                />
              </details>
            }

            <div class="row options">
              <label class="check">
                <input
                  type="checkbox"
                  [checked]="f().includeHidden"
                  (change)="set({ includeHidden: checked($event) })"
                />
                {{ t.hidden }}
              </label>
              <label class="check">
                <input
                  type="checkbox"
                  [checked]="f().followLinks"
                  (change)="set({ followLinks: checked($event) })"
                />
                {{ t.followLinks }}
              </label>
              <label class="field num">
                <span>{{ t.depth }}</span>
                <input
                  type="text"
                  inputmode="numeric"
                  [placeholder]="t.depthPlaceholder"
                  [value]="f().maxDepth"
                  [attr.aria-invalid]="invalid('maxDepth')"
                  (input)="set({ maxDepth: text($event) })"
                />
              </label>
              <label class="field grow">
                <span>{{ t.excludes }}</span>
                <input
                  type="text"
                  spellcheck="false"
                  [value]="f().excludes"
                  (input)="set({ excludes: text($event) })"
                />
              </label>
              <label class="field num">
                <span>{{ t.maxHits }}</span>
                <input
                  type="text"
                  inputmode="numeric"
                  [value]="f().maxHits"
                  [attr.aria-invalid]="invalid('maxHits')"
                  (input)="set({ maxHits: text($event) })"
                />
              </label>
            </div>
          </div>

          <div class="foot">
            <p class="error" role="alert" [id]="errId">{{ footError() }}</p>
            <p class="help" aria-live="polite">{{ saved() }}</p>
            <label class="check">
              <input
                type="checkbox"
                [checked]="find.newTab()"
                [disabled]="!req.reuse"
                (change)="find.newTab.set(checked($event))"
              />
              {{ t.newTab }}
            </label>
            <div class="buttons">
              @if (chosenTemplate(); as name) {
                <button
                  appDialogKey="secondary:D"
                  type="button"
                  class="btn"
                  (click)="deleteTemplate(name)"
                >
                  {{ t.deleteTemplate(name) }}
                </button>
              }
              @if (naming()) {
                <input
                  type="text"
                  class="template-name"
                  [attr.aria-label]="t.templateName"
                  [placeholder]="t.templateName"
                  (keydown.enter)="$event.preventDefault(); saveTemplate(text($event))"
                  (keydown.escape)="$event.stopPropagation(); naming.set(false)"
                />
              } @else {
                <button
                  appDialogKey="secondary:S"
                  type="button"
                  class="btn"
                  (click)="startNaming()"
                >
                  {{ t.saveTemplate }}
                </button>
              }
              <button appDialogKey="cancel" type="button" class="btn" (click)="find.close()">
                {{ t.cancel }}
              </button>
              <button
                appDialogKey="primary"
                type="submit"
                class="btn primary"
                [disabled]="find.busy()"
              >
                {{ t.find }}
              </button>
            </div>
          </div>
        </form>
      </app-modal>
    }
  `,
  styleUrls: ['../../shared/dialog/tool-dialog.css', './find-dialog.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FindDialog {
  protected readonly t = SEARCH_TEXTS;
  protected readonly find = inject(FindStore);
  protected readonly search = inject(SearchStore);
  protected readonly f = this.find.form;
  protected readonly modes = MODES;
  protected readonly units = UNITS;
  protected readonly presets: readonly Preset[] = PRESETS_BUILT_IN;
  protected readonly errId = ERR;
  protected readonly metadata = inject(MetadataStore);
  protected readonly hasMetadata = inject(HOST).metadata;
  protected readonly metaRows = META_ROWS;
  protected readonly metaKeys = META_KEYS;
  protected readonly metaKeysId = META_KEYS_ID;
  protected readonly metaOperators = META_OPERATORS;
  protected readonly naming = signal(false);
  /** The own template last chosen (can be deleted, design 022 E8). */
  protected readonly chosenTemplate = signal<string | null>(null);
  /** Screen-reader confirmation of a saved template. */
  protected readonly saved = signal('');
  private readonly errorField = computed(() => this.find.error()?.field ?? null);

  protected readonly filled = computed(() => hasMetaRows(this.f()));
  /** Errors of the section as a whole stand in it, those of fields below. */
  protected readonly sectionError = computed(() => {
    const e = this.find.error();
    if (e?.field !== 'metadata') {
      return '';
    }
    // the block is over once ExifTool is found
    return e.message === this.t.metaBlocked && !this.find.metaOff() ? '' : e.message;
  });
  /** Always in sight: the reason, or where in the scrolled fields it stands. */
  protected readonly footError = computed(() => {
    const e = this.find.error();
    if (e?.field === 'metadata') {
      return this.sectionError() ? this.t.metaSeeSection : '';
    }
    return e?.message ?? '';
  });

  protected toggleMeta(evt: Event): void {
    if ((evt.target as HTMLDetailsElement).open) {
      this.find.showMeta();
    } else {
      this.find.metaOpen.set(false);
    }
  }

  protected setField(field: keyof FindForm, value: string): void {
    this.set({ [field]: value });
  }

  protected needsValue(op: string): boolean {
    const known = metaOpOf(op);
    return known !== 'exists' && known !== 'missing';
  }

  protected isDate(op: string): boolean {
    return op === 'before' || op === 'after';
  }

  /**
   * The button goes away with the conditions, and the fields stay off without ExifTool:
   * the focus goes to the section's title, so the dialog keeps its keys.
   */
  protected clearMeta(evt: Event): void {
    (evt.target as HTMLElement).closest('details')?.querySelector('summary')?.focus();
    this.find.clearMeta();
  }

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  constructor() {
    // an error of the metadata section may be far down in the scrolled fields
    afterRenderEffect(() => {
      const field = this.find.error()?.field;
      if (field?.startsWith('meta')) {
        const target = this.host.nativeElement.querySelector(
          field === 'metadata' ? '.meta-blocked' : 'details.meta [aria-invalid="true"]',
        );
        target?.scrollIntoView?.({ block: 'nearest' });
      }
    });
  }

  protected invalid(field: FormField): 'true' | null {
    return this.errorField() === field ? 'true' : null;
  }

  protected set(patch: Partial<FindForm>): void {
    this.find.update(patch);
  }

  /** Glob matches the whole name by default, regex and text a part (design 009 E3). */
  protected setMode(mode: string): void {
    this.set({ nameMode: mode as NameMode, wholeName: mode === 'glob' });
  }

  protected setDate(mode: DateMode): void {
    this.set({ dateMode: mode });
  }

  protected applyTemplate(evt: Event): void {
    const select = evt.target as HTMLSelectElement;
    const v = select.value;
    const i = Number(v.slice(1));
    this.chosenTemplate.set(null);
    if (v.startsWith('p')) {
      this.set({ name: presetGlob(this.presets[i]), nameMode: 'glob', wholeName: true });
    } else if (v.startsWith('t')) {
      const tpl = this.search.templates()[i];
      if (tpl) {
        this.find.apply(tpl.form);
        this.chosenTemplate.set(tpl.label);
      }
    } else if (v.startsWith('r')) {
      const r = this.search.recent()[i];
      if (r) {
        this.find.apply(r);
      }
    }
    select.value = '';
  }

  protected saveTemplate(label: string): void {
    if (this.find.saveTemplate(label)) {
      this.saved.set(this.t.templateSaved(label.trim()));
      this.chosenTemplate.set(label.trim());
    }
    this.naming.set(false);
  }

  /** The name field replaces the button: it gets the focus (E2E 022). */
  protected startNaming(): void {
    this.naming.set(true);
    setTimeout(() =>
      document.querySelector<HTMLInputElement>('app-find-dialog input.template-name')?.focus(),
    );
  }

  protected deleteTemplate(label: string): void {
    this.search.deleteTemplate(label);
    this.chosenTemplate.set(null);
    this.saved.set('');
  }

  protected text(evt: Event): string {
    return (evt.target as HTMLInputElement | HTMLSelectElement).value;
  }

  protected checked(evt: Event): boolean {
    return (evt.target as HTMLInputElement).checked;
  }
}
