import type { EDITOR_EN } from '../../features/editor/editor-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const editor: PartialTranslation<typeof EDITOR_EN> = {
  text: 'Fitxategiaren testua',
  opening: 'Editorea irekitzen …',
  retry: 'Saiatu berriro',
  save: 'Gorde',
  saving: 'Gordetzen …',
  readOnly: 'Irakurtzeko soilik',
  lossy: (encoding: string) =>
    `Fitxategi honetako byte batzuek ez dute esanahirik kodeketa honetan: ${encoding}. Gordez gero galdu egingo lirateke, eta horregatik irakurtzeko soilik dago – aukeratu idazteko erabili zen kodeketa.`,
  changed: 'Beste programa batek fitxategi hau aldatu du.',
  gone: 'Fitxategi hau ez da jada existitzen.',
  reload: 'Birkargatu',
  keepMine: 'Mantendu nire testua',
  dismiss: 'Ezkutatu mezua',
  saveAsUtf8: 'Gorde UTF-8 gisa',
  position: (line: number, column: number) => `Ler. ${line}, Zut. ${column}`,
  selected: (chars: number) => (chars === 1 ? '1 hautatuta' : `${chars} hautatuta`),
  encoding: (name: string) => `Kodeketa: ${name}`,
  readAs: 'Irakurri berriro honela',
  saveAs: 'Gorde honela',
  lineEnding: 'Lerro-amaierak',
  mixed: (kind: string) => `${kind} (nahasita)`,
  wrap: 'Itzulbiratu lerroak',
  closeTitle: 'Aldaketak gorde?',
  closeMessage: (name: string) => `“${name}” fitxategiak gorde gabeko aldaketak ditu.`,
  dontSave: 'Ez gorde',
  keepEditing: 'Jarraitu editatzen',
  conflictTitle: 'Fitxategia aldatu egin da',
  conflictMessage: (name: string) =>
    `Beste programa batek “${name}” fitxategia aldatu edo ezabatu du zuk ireki ondoren. Gainidatziz gero, haren bertsioa zurearekin ordezten da; birkargatuz gero, zure aldaketak galtzen dira.`,
  overwrite: 'Gainidatzi',
  reloadTitle: 'Zure aldaketak baztertu?',
  reloadMessage: (name: string) =>
    `“${name}” fitxategia berriro irakurriz gero, gorde ez dituzun aldaketak galtzen dira.`,
};
