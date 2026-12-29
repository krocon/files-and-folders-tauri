import type { EDITOR_EN } from '../../features/editor/editor-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const editor: PartialTranslation<typeof EDITOR_EN> = {
  text: 'Test tal-fajl',
  opening: 'Qed jinfetaħ l-editur …',
  retry: 'Erġa’ pprova',
  save: 'Issejvja',
  saving: 'Qed jissejvja …',
  readOnly: 'Għall-qari biss',
  lossy: (encoding: string) =>
    `Xi bytes ta’ dan il-fajl ma jfissru xejn f’${encoding}. Jekk jiġi ssejvjat jintilfu, għalhekk huwa għall-qari biss – agħżel il-kodifikazzjoni li biha nkiteb.`,
  changed: 'Programm ieħor biddel dan il-fajl.',
  gone: 'Dan il-fajl m’għadux jeżisti.',
  reload: 'Erġa’ għabbi',
  keepMine: 'Żomm it-test tiegħi',
  dismiss: 'Aħbi l-messaġġ',
  saveAsUtf8: 'Issejvja bħala UTF-8',
  position: (line: number, column: number) => `Lin. ${line}, kol. ${column}`,
  selected: (chars: number) => (chars === 1 ? '1 magħżul' : `${chars} magħżula`),
  encoding: (name: string) => `Kodifikazzjoni: ${name}`,
  readAs: 'Erġa’ aqra bħala',
  saveAs: 'Issejvja bħala',
  lineEnding: 'Tmiem tal-linji',
  mixed: (kind: string) => `${kind} (imħallat)`,
  wrap: 'Kisser il-linji t-twal',
  closeTitle: 'Tissejvja l-bidliet?',
  closeMessage: (name: string) => `“${name}” fih bidliet li mhumiex issejvjati.`,
  dontSave: 'Tissejvjax',
  keepEditing: 'Kompli editja',
  conflictTitle: 'Il-fajl inbidel',
  conflictMessage: (name: string) =>
    `Programm ieħor biddel jew ħassar “${name}” wara li ftaħtu. Jekk tikteb fuqu, il-verżjoni tiegħu tiġi sostitwita b’tiegħek; jekk terġa’ tgħabbi, jintilfu l-bidliet tiegħek.`,
  overwrite: 'Ikteb fuqu',
  reloadTitle: 'Tarmi l-bidliet tiegħek?',
  reloadMessage: (name: string) =>
    `Jekk terġa’ taqra “${name}”, jintilfu l-bidliet li ma ssejvjajtx.`,
};
