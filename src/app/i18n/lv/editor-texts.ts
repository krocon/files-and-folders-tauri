import type { EDITOR_EN } from '../../features/editor/editor-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const editor: PartialTranslation<typeof EDITOR_EN> = {
  text: 'Faila teksts',
  opening: 'Atver redaktoru …',
  retry: 'Mēģināt vēlreiz',
  save: 'Saglabāt',
  saving: 'Saglabā …',
  readOnly: 'Tikai lasāms',
  lossy: (encoding: string) =>
    `Daži šī faila baiti kodējumā ${encoding} neko nenozīmē. Saglabājot tie tiktu zaudēti, tāpēc fails ir tikai lasāms – izvēlieties kodējumu, kādā tas tika rakstīts.`,
  changed: 'Šo failu mainīja cita programma.',
  gone: 'Šis fails vairs nepastāv.',
  reload: 'Pārlādēt',
  keepMine: 'Paturēt manu tekstu',
  dismiss: 'Paslēpt ziņojumu',
  saveAsUtf8: 'Saglabāt kā UTF-8',
  position: (line: number, column: number) => `${line}. rinda, ${column}. kol.`,
  selected: (chars: number) => `atlasīts: ${chars}`,
  encoding: (name: string) => `Kodējums: ${name}`,
  readAs: 'Nolasīt vēlreiz kā',
  saveAs: 'Saglabāt kā',
  lineEnding: 'Rindu beigas',
  mixed: (kind: string) => `${kind} (jaukts)`,
  wrap: 'Aplauzt rindas',
  closeTitle: 'Vai saglabāt izmaiņas?',
  closeMessage: (name: string) => `Failā „${name}” ir nesaglabātas izmaiņas.`,
  dontSave: 'Nesaglabāt',
  keepEditing: 'Turpināt rediģēt',
  conflictTitle: 'Fails ir mainīts',
  conflictMessage: (name: string) =>
    `Pēc tam, kad atvērāt „${name}”, cita programma šo failu mainīja vai izdzēsa. Pārrakstot tā versija tiks aizstāta ar jūsējo; pārlādējot jūsu izmaiņas tiks zaudētas.`,
  overwrite: 'Pārrakstīt',
  reloadTitle: 'Vai atmest jūsu izmaiņas?',
  reloadMessage: (name: string) =>
    `Nolasot „${name}” vēlreiz, nesaglabātās izmaiņas tiks zaudētas.`,
};
