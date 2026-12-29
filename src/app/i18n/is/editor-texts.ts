import type { EDITOR_EN } from '../../features/editor/editor-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

/** Texts of the built-in editor's window (design 090). */
export const editor: PartialTranslation<typeof EDITOR_EN> = {
  text: 'Texti skrárinnar',
  opening: 'Opna ritilinn …',
  retry: 'Reyna aftur',
  save: 'Vista',
  saving: 'Vista …',
  readOnly: 'Skrifvarið',
  lossy: (encoding: string) =>
    `Sum bæti í þessari skrá hafa enga merkingu í ${encoding}. Þau myndu tapast við vistun og því er skráin skrifvarin – veldu stafakóðunina sem hún var skrifuð með.`,
  changed: 'Annað forrit breytti þessari skrá.',
  gone: 'Þessi skrá er ekki lengur til.',
  reload: 'Endurlesa',
  keepMine: 'Halda mínum texta',
  dismiss: 'Fela skilaboð',
  saveAsUtf8: 'Vista sem UTF-8',
  position: (line: number, column: number) => `Lína ${line}, dálkur ${column}`,
  selected: (chars: number) => `${chars} ${form(chars, { one: 'valinn', other: 'valdir' })}`,
  encoding: (name: string) => `Stafakóðun: ${name}`,
  readAs: 'Lesa aftur sem',
  saveAs: 'Vista sem',
  lineEnding: 'Línuendingar',
  mixed: (kind: string) => `${kind} (blandað)`,
  wrap: 'Skipta línum',
  closeTitle: 'Vista breytingar?',
  closeMessage: (name: string) => `Í „${name}“ eru breytingar sem hafa ekki verið vistaðar.`,
  dontSave: 'Ekki vista',
  keepEditing: 'Halda áfram að breyta',
  conflictTitle: 'Skráin hefur breyst',
  conflictMessage: (name: string) =>
    `Annað forrit breytti eða eyddi „${name}“ eftir að þú opnaðir skrána. Ef þú skrifar yfir kemur þín útgáfa í stað hinnar; ef þú endurlest glatast breytingarnar þínar.`,
  overwrite: 'Skrifa yfir',
  reloadTitle: 'Henda breytingunum þínum?',
  reloadMessage: (name: string) =>
    `Ef „${name}“ er lesin aftur glatast breytingarnar sem þú hefur ekki vistað.`,
};
