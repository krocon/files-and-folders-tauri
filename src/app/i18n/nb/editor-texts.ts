import type { EDITOR_EN } from '../../features/editor/editor-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const editor: PartialTranslation<typeof EDITOR_EN> = {
  text: 'Teksten i filen',
  opening: 'Åpner redigeringsprogrammet …',
  retry: 'Prøv igjen',
  save: 'Lagre',
  saving: 'Lagrer …',
  readOnly: 'Skrivebeskyttet',
  lossy: (encoding: string) =>
    `Noen byte i denne filen har ingen betydning i ${encoding}. De ville gå tapt ved lagring, så filen er skrivebeskyttet – velg tegnkodingen den ble skrevet i.`,
  changed: 'Et annet program har endret denne filen.',
  gone: 'Denne filen finnes ikke lenger.',
  reload: 'Last inn på nytt',
  keepMine: 'Behold min tekst',
  dismiss: 'Skjul meldingen',
  saveAsUtf8: 'Lagre som UTF-8',
  position: (line: number, column: number) => `Ln ${line}, kol ${column}`,
  selected: (chars: number) => (chars === 1 ? '1 tegn valgt' : `${chars} tegn valgt`),
  encoding: (name: string) => `Tegnkoding: ${name}`,
  readAs: 'Les på nytt som',
  saveAs: 'Lagre som',
  lineEnding: 'Linjeslutt',
  mixed: (kind: string) => `${kind} (blandet)`,
  wrap: 'Bryt linjer',
  closeTitle: 'Lagre endringene?',
  closeMessage: (name: string) => `«${name}» har endringer som ikke er lagret.`,
  dontSave: 'Ikke lagre',
  keepEditing: 'Fortsett å redigere',
  conflictTitle: 'Filen er endret',
  conflictMessage: (name: string) =>
    `Et annet program har endret eller slettet «${name}» etter at du åpnet den. Hvis du overskriver, erstattes den andre versjonen med din; hvis du laster inn på nytt, forkastes endringene dine.`,
  overwrite: 'Overskriv',
  reloadTitle: 'Forkaste endringene dine?',
  reloadMessage: (name: string) =>
    `Når «${name}» leses på nytt, forkastes endringene du ikke har lagret.`,
};
