import type { EDITOR_EN } from '../../features/editor/editor-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const editor: PartialTranslation<typeof EDITOR_EN> = {
  text: 'Filens tekst',
  opening: 'Åbner editoren …',
  retry: 'Prøv igen',
  save: 'Gem',
  saving: 'Gemmer …',
  readOnly: 'Skrivebeskyttet',
  lossy: (encoding: string) =>
    `Nogle af filens byte har ingen betydning i ${encoding}. De ville gå tabt, hvis filen blev gemt, så den er skrivebeskyttet – vælg den kodning, den blev skrevet i.`,
  changed: 'Et andet program har ændret denne fil.',
  gone: 'Denne fil findes ikke længere.',
  reload: 'Genindlæs',
  keepMine: 'Behold min tekst',
  dismiss: 'Skjul meddelelse',
  saveAsUtf8: 'Gem som UTF-8',
  position: (line: number, column: number) => `Ln ${line}, kol ${column}`,
  selected: (chars: number) => (chars === 1 ? '1 valgt' : `${chars} valgt`),
  encoding: (name: string) => `Kodning: ${name}`,
  readAs: 'Læs igen som',
  saveAs: 'Gem som',
  lineEnding: 'Linjeskift',
  mixed: (kind: string) => `${kind} (blandet)`,
  wrap: 'Ombryd linjer',
  closeTitle: 'Gem ændringer?',
  closeMessage: (name: string) => `”${name}” har ændringer, der ikke er gemt.`,
  dontSave: 'Gem ikke',
  keepEditing: 'Fortsæt redigering',
  conflictTitle: 'Filen er ændret',
  conflictMessage: (name: string) =>
    `Et andet program har ændret eller slettet ”${name}”, efter at du åbnede den. Hvis du overskriver, erstattes dets version med din; hvis du genindlæser, kasseres dine ændringer.`,
  overwrite: 'Overskriv',
  reloadTitle: 'Kassér dine ændringer?',
  reloadMessage: (name: string) =>
    `Hvis ”${name}” læses igen, kasseres de ændringer, du ikke har gemt.`,
};
