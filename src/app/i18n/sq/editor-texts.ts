import type { EDITOR_EN } from '../../features/editor/editor-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const editor: PartialTranslation<typeof EDITOR_EN> = {
  text: 'Teksti i skedarit',
  opening: 'Po hapet redaktuesi …',
  retry: 'Provo përsëri',
  save: 'Ruaj',
  saving: 'Po ruhet …',
  readOnly: 'Vetëm për lexim',
  lossy: (encoding: string) =>
    `Disa bajte të këtij skedari nuk kanë kuptim në ${encoding}. Ruajtja do t’i humbte, prandaj skedari është vetëm për lexim – zgjidhni kodimin me të cilin është shkruar.`,
  changed: 'Një program tjetër e ndryshoi këtë skedar.',
  gone: 'Ky skedar nuk ekziston më.',
  reload: 'Ringarko',
  keepMine: 'Mbaj tekstin tim',
  dismiss: 'Fshih mesazhin',
  saveAsUtf8: 'Ruaj si UTF-8',
  position: (line: number, column: number) => `Rr. ${line}, Kol. ${column}`,
  selected: (chars: number) => (chars === 1 ? '1 i zgjedhur' : `${chars} të zgjedhura`),
  encoding: (name: string) => `Kodimi: ${name}`,
  readAs: 'Lexo përsëri si',
  saveAs: 'Ruaj si',
  lineEnding: 'Fundet e rreshtave',
  mixed: (kind: string) => `${kind} (të përziera)`,
  wrap: 'Mbështill rreshtat',
  closeTitle: 'Të ruhen ndryshimet?',
  closeMessage: (name: string) => `„${name}“ ka ndryshime të paruajtura.`,
  dontSave: 'Mos i ruaj',
  keepEditing: 'Vazhdo redaktimin',
  conflictTitle: 'Skedari ka ndryshuar',
  conflictMessage: (name: string) =>
    `Një program tjetër e ndryshoi ose e fshiu „${name}“ pasi e hapët. Mbishkrimi e zëvendëson versionin e tij me tuajin; ringarkimi i hedh poshtë ndryshimet tuaja.`,
  overwrite: 'Mbishkruaj',
  reloadTitle: 'Të hidhen poshtë ndryshimet tuaja?',
  reloadMessage: (name: string) =>
    `Rileximi i „${name}“ hedh poshtë ndryshimet që nuk i keni ruajtur.`,
};
