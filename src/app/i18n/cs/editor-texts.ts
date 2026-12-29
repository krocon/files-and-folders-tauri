import type { EDITOR_EN } from '../../features/editor/editor-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

/** Texty okna vestavěného editoru. */
export const editor: PartialTranslation<typeof EDITOR_EN> = {
  text: 'Text souboru',
  opening: 'Otevírání editoru …',
  retry: 'Zkusit znovu',
  save: 'Uložit',
  saving: 'Ukládání …',
  readOnly: 'Jen pro čtení',
  lossy: (encoding: string) =>
    `Některé bajty tohoto souboru nemají v kódování ${encoding} žádný význam. Uložením by se ztratily, proto je soubor jen pro čtení – zvolte kódování, ve kterém byl zapsán.`,
  changed: 'Tento soubor změnil jiný program.',
  gone: 'Tento soubor už neexistuje.',
  reload: 'Načíst znovu',
  keepMine: 'Ponechat můj text',
  dismiss: 'Skrýt zprávu',
  saveAsUtf8: 'Uložit jako UTF-8',
  position: (line: number, column: number) => `Ř. ${line}, sl. ${column}`,
  selected: (chars: number) =>
    `${form(chars, { one: 'vybrán', few: 'vybrány', other: 'vybráno' })} ${chars} ${form(chars, { one: 'znak', few: 'znaky', other: 'znaků' })}`,
  encoding: (name: string) => `Kódování: ${name}`,
  readAs: 'Načíst znovu jako',
  saveAs: 'Uložit jako',
  lineEnding: 'Konce řádků',
  mixed: (kind: string) => `${kind} (smíšené)`,
  wrap: 'Zalamovat řádky',
  closeTitle: 'Uložit změny?',
  closeMessage: (name: string) => `„${name}“ obsahuje neuložené změny.`,
  dontSave: 'Neukládat',
  keepEditing: 'Pokračovat v úpravách',
  conflictTitle: 'Soubor se změnil',
  conflictMessage: (name: string) =>
    `Jiný program změnil nebo smazal „${name}“ poté, co jste ho otevřeli. Přepsání nahradí jeho verzi vaší; opětovné načtení zahodí vaše změny.`,
  overwrite: 'Přepsat',
  reloadTitle: 'Zahodit vaše změny?',
  reloadMessage: (name: string) =>
    `Opětovným načtením „${name}“ se zahodí změny, které jste neuložili.`,
};
