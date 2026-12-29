import type { EDITOR_EN } from '../../features/editor/editor-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const editor: PartialTranslation<typeof EDITOR_EN> = {
  text: 'A fájl szövege',
  opening: 'Szerkesztő megnyitása …',
  retry: 'Újrapróbálás',
  save: 'Mentés',
  saving: 'Mentés folyamatban …',
  readOnly: 'Csak olvasható',
  lossy: (encoding: string) =>
    `A fájl néhány bájtja nem értelmezhető ebben a kódolásban: ${encoding}. A mentéssel elvesznének, ezért a fájl csak olvasható – válassza ki azt a kódolást, amellyel íródott.`,
  changed: 'Egy másik program módosította ezt a fájlt.',
  gone: 'Ez a fájl már nem létezik.',
  reload: 'Újratöltés',
  keepMine: 'Saját szövegem megtartása',
  dismiss: 'Üzenet elrejtése',
  saveAsUtf8: 'Mentés UTF-8 kódolással',
  position: (line: number, column: number) => `${line}. sor, ${column}. oszlop`,
  selected: (chars: number) => `${chars} kijelölve`,
  encoding: (name: string) => `Kódolás: ${name}`,
  readAs: 'Beolvasás újra, kódolás:',
  saveAs: 'Mentés, kódolás:',
  lineEnding: 'Sorvégek',
  mixed: (kind: string) => `${kind} (vegyes)`,
  wrap: 'Sortörés',
  closeTitle: 'Menti a módosításokat?',
  closeMessage: (name: string) => `„${name}”: nem mentett módosítások vannak.`,
  dontSave: 'Ne mentse',
  keepEditing: 'Szerkesztés folytatása',
  conflictTitle: 'A fájl megváltozott',
  conflictMessage: (name: string) =>
    `Egy másik program módosította vagy törölte ezt a fájlt a megnyitás óta: „${name}”. A felülírás a másik változatot az Önére cseréli; az újratöltés elveti az Ön módosításait.`,
  overwrite: 'Felülírás',
  reloadTitle: 'Elveti a módosításait?',
  reloadMessage: (name: string) =>
    `„${name}” újbóli beolvasása elveti a még nem mentett módosításait.`,
};
