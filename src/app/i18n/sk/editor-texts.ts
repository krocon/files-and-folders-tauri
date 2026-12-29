import type { EDITOR_EN } from '../../features/editor/editor-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

/** Texts of the built-in editor's window (design 090). */
export const editor: PartialTranslation<typeof EDITOR_EN> = {
  text: 'Text súboru',
  opening: 'Otvára sa editor …',
  retry: 'Skúsiť znova',
  save: 'Uložiť',
  saving: 'Ukladá sa …',
  readOnly: 'Iba na čítanie',
  lossy: (encoding: string) =>
    `Niektoré bajty tohto súboru nemajú v kódovaní ${encoding} význam. Uložením by sa stratili, preto je súbor iba na čítanie – vyberte kódovanie, v ktorom bol zapísaný.`,
  changed: 'Tento súbor zmenil iný program.',
  gone: 'Tento súbor už neexistuje.',
  reload: 'Načítať znova',
  keepMine: 'Ponechať môj text',
  dismiss: 'Skryť správu',
  saveAsUtf8: 'Uložiť ako UTF-8',
  position: (line: number, column: number) => `R ${line}, S ${column}`,
  selected: (chars: number) =>
    form(chars, {
      one: `${chars} vybraný znak`,
      few: `${chars} vybrané znaky`,
      other: `${chars} vybraných znakov`,
    }),
  encoding: (name: string) => `Kódovanie: ${name}`,
  readAs: 'Načítať znova ako',
  saveAs: 'Uložiť ako',
  lineEnding: 'Konce riadkov',
  mixed: (kind: string) => `${kind} (zmiešané)`,
  wrap: 'Zalamovať riadky',
  closeTitle: 'Uložiť zmeny?',
  closeMessage: (name: string) => `Súbor „${name}“ obsahuje neuložené zmeny.`,
  dontSave: 'Neuložiť',
  keepEditing: 'Pokračovať v úpravách',
  conflictTitle: 'Súbor sa zmenil',
  conflictMessage: (name: string) =>
    `Iný program súbor „${name}“ po otvorení zmenil alebo odstránil. Prepísanie nahradí jeho verziu vašou; opätovné načítanie zahodí vaše zmeny.`,
  overwrite: 'Prepísať',
  reloadTitle: 'Zahodiť vaše zmeny?',
  reloadMessage: (name: string) =>
    `Opätovným načítaním súboru „${name}“ sa zahodia zmeny, ktoré ste neuložili.`,
};
