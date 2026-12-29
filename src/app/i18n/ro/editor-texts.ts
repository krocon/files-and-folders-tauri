import type { EDITOR_EN } from '../../features/editor/editor-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

export const editor: PartialTranslation<typeof EDITOR_EN> = {
  text: 'Textul fișierului',
  opening: 'Se deschide editorul …',
  retry: 'Reîncearcă',
  save: 'Salvează',
  saving: 'Se salvează …',
  readOnly: 'Doar citire',
  lossy: (encoding: string) =>
    `Unii octeți din acest fișier nu au sens în ${encoding}. La salvare s-ar pierde, așa că fișierul este doar pentru citire – alegeți codificarea în care a fost scris.`,
  changed: 'Alt program a modificat acest fișier.',
  gone: 'Acest fișier nu mai există.',
  reload: 'Reîncarcă',
  keepMine: 'Păstrează textul meu',
  dismiss: 'Ascunde mesajul',
  saveAsUtf8: 'Salvează ca UTF-8',
  position: (line: number, column: number) => `Ln ${line}, Col ${column}`,
  selected: (chars: number) => `${chars} ${form(chars, { one: 'selectat', other: 'selectate' })}`,
  encoding: (name: string) => `Codificare: ${name}`,
  readAs: 'Recitește ca',
  saveAs: 'Salvează ca',
  lineEnding: 'Sfârșituri de linie',
  mixed: (kind: string) => `${kind} (amestecat)`,
  wrap: 'Încadrează liniile',
  closeTitle: 'Salvați modificările?',
  closeMessage: (name: string) => `„${name}” are modificări nesalvate.`,
  dontSave: 'Nu salva',
  keepEditing: 'Continuă editarea',
  conflictTitle: 'Fișierul s-a modificat',
  conflictMessage: (name: string) =>
    `Alt program a modificat sau a șters „${name}” după ce l-ați deschis. Suprascrierea înlocuiește versiunea lui cu a dvs.; reîncărcarea renunță la modificările dvs.`,
  overwrite: 'Suprascrie',
  reloadTitle: 'Renunțați la modificări?',
  reloadMessage: (name: string) =>
    `Recitirea fișierului „${name}” renunță la modificările pe care nu le-ați salvat.`,
};
