import type { EDITOR_EN } from '../../features/editor/editor-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const editor: PartialTranslation<typeof EDITOR_EN> = {
  text: 'Faili tekst',
  opening: 'Redaktori avamine …',
  retry: 'Proovi uuesti',
  save: 'Salvesta',
  saving: 'Salvestamine …',
  readOnly: 'Ainult lugemiseks',
  lossy: (encoding: string) =>
    `Mõnel selle faili baidil pole kodeeringus ${encoding} tähendust. Salvestamisel läheksid need kaduma, seega on fail ainult lugemiseks – valige kodeering, milles see kirjutati.`,
  changed: 'Teine programm muutis seda faili.',
  gone: 'Seda faili pole enam olemas.',
  reload: 'Laadi uuesti',
  keepMine: 'Säilita minu tekst',
  dismiss: 'Peida teade',
  saveAsUtf8: 'Salvesta UTF-8-na',
  position: (line: number, column: number) => `Rida ${line}, veerg ${column}`,
  selected: (chars: number) => `valitud: ${chars}`,
  encoding: (name: string) => `Kodeering: ${name}`,
  readAs: 'Loe uuesti kodeeringus',
  saveAs: 'Salvesta kodeeringus',
  lineEnding: 'Reavahetused',
  mixed: (kind: string) => `${kind} (segatud)`,
  wrap: 'Murra read',
  closeTitle: 'Kas salvestada muudatused?',
  closeMessage: (name: string) => `Failis „${name}” on salvestamata muudatusi.`,
  dontSave: 'Ära salvesta',
  keepEditing: 'Jätka redigeerimist',
  conflictTitle: 'Fail on muutunud',
  conflictMessage: (name: string) =>
    `Teine programm muutis faili „${name}” või kustutas selle pärast seda, kui te selle avasite. Ülekirjutamine asendab selle versiooni teie omaga; uuesti laadimine hülgab teie muudatused.`,
  overwrite: 'Kirjuta üle',
  reloadTitle: 'Kas hüljata teie muudatused?',
  reloadMessage: (name: string) =>
    `Faili „${name}” uuesti lugemine hülgab muudatused, mida te pole salvestanud.`,
};
