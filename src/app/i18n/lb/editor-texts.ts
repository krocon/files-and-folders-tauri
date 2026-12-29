import type { EDITOR_EN } from '../../features/editor/editor-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texts of the built-in editor's window (design 090). */
export const editor: PartialTranslation<typeof EDITOR_EN> = {
  text: 'Text vum Fichier',
  opening: 'Den Editor gëtt opgemaach …',
  retry: 'Nach eng Kéier probéieren',
  save: 'Späicheren',
  saving: 'Gëtt gespäichert …',
  readOnly: 'Schreifgeschützt',
  lossy: (encoding: string) =>
    `E puer Bytes vun dësem Fichier hunn an ${encoding} keng Bedeitung. Beim Späichere géife se verluer goen, dofir ass e schreifgeschützt – wielt déi Kodéierung, an där e geschriwwe gouf.`,
  changed: 'En anere Programm huet dëse Fichier geännert.',
  gone: 'Dëse Fichier existéiert net méi.',
  reload: 'Nei lueden',
  keepMine: 'Mäin Text behalen',
  dismiss: 'Message verstoppen',
  saveAsUtf8: 'Als UTF-8 späicheren',
  position: (line: number, column: number) => `Zeil ${line}, Kol. ${column}`,
  selected: (chars: number) => (chars === 1 ? '1 ausgewielt' : `${chars} ausgewielt`),
  encoding: (name: string) => `Kodéierung: ${name}`,
  readAs: 'Nei liesen als',
  saveAs: 'Späicheren als',
  lineEnding: 'Zeilenëmbréch',
  mixed: (kind: string) => `${kind} (gemëscht)`,
  wrap: 'Zeilen ëmbriechen',
  closeTitle: 'Ännerunge späicheren?',
  closeMessage: (name: string) => `„${name}“ huet Ännerungen, déi net gespäichert sinn.`,
  dontSave: 'Net späicheren',
  keepEditing: 'Weider beaarbechten',
  conflictTitle: 'De Fichier gouf geännert',
  conflictMessage: (name: string) =>
    `En anere Programm huet „${name}“ geännert oder geläscht, nodeems Dir en opgemaach hutt. „Iwwerschreiwen“ ersetzt deem seng Versioun duerch Är; „Nei lueden“ verwerft Är Ännerungen.`,
  overwrite: 'Iwwerschreiwen',
  reloadTitle: 'Är Ännerunge verwerfen?',
  reloadMessage: (name: string) =>
    `Wann „${name}“ nei gelies gëtt, ginn déi Ännerunge verluer, déi Dir net gespäichert hutt.`,
};
