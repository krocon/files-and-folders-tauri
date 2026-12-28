import type { EDITOR_EN } from '../../features/editor/editor-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const editor: PartialTranslation<typeof EDITOR_EN> = {
  text: 'Testun y ffeil',
  opening: 'Yn agor y golygydd …',
  retry: 'Rhoi cynnig arall arni',
  save: 'Cadw',
  saving: 'Yn cadw …',
  readOnly: 'Darllen yn unig',
  lossy: (encoding: string) =>
    `Nid oes ystyr i rai o feitiau’r ffeil hon yn ${encoding}. Byddai cadw yn eu colli, felly mae’r ffeil yn ddarllen yn unig – dewiswch yr amgodiad y cafodd ei hysgrifennu ynddo.`,
  changed: 'Newidiodd rhaglen arall y ffeil hon.',
  gone: 'Nid yw’r ffeil hon yn bodoli mwyach.',
  reload: 'Ail-lwytho',
  keepMine: 'Dal ati gyda fy nhestun i',
  dismiss: 'Cuddio’r neges',
  saveAsUtf8: 'Cadw fel UTF-8',
  position: (line: number, column: number) => `Llin. ${line}, Col. ${column}`,
  selected: (chars: number) => `${chars} wedi’${chars === 1 ? 'i' : 'u'} dewis`,
  encoding: (name: string) => `Amgodiad: ${name}`,
  readAs: 'Darllen eto fel',
  saveAs: 'Cadw fel',
  lineEnding: 'Diweddiadau llinell',
  mixed: (kind: string) => `${kind} (cymysg)`,
  wrap: 'Amlapio llinellau',
  closeTitle: 'Cadw’r newidiadau?',
  closeMessage: (name: string) => `Mae gan “${name}” newidiadau nad ydynt wedi’u cadw.`,
  dontSave: 'Peidio â chadw',
  keepEditing: 'Parhau i olygu',
  conflictTitle: 'Mae’r ffeil wedi newid',
  conflictMessage: (name: string) =>
    `Newidiodd neu dileodd rhaglen arall “${name}” ar ôl i chi ei hagor. Mae trosysgrifo’n rhoi eich fersiwn chi yn lle ei fersiwn hi; mae ail-lwytho’n colli eich newidiadau.`,
  overwrite: 'Trosysgrifo',
  reloadTitle: 'Colli eich newidiadau?',
  reloadMessage: (name: string) =>
    `Mae darllen “${name}” eto yn colli’r newidiadau nad ydych wedi’u cadw.`,
};
