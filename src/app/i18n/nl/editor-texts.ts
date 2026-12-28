import type { EDITOR_EN } from '../../features/editor/editor-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const editor: PartialTranslation<typeof EDITOR_EN> = {
  text: 'Tekst van het bestand',
  opening: 'Editor openen …',
  retry: 'Opnieuw proberen',
  save: 'Opslaan',
  saving: 'Opslaan …',
  readOnly: 'Alleen-lezen',
  lossy: (encoding: string) =>
    `Sommige bytes van dit bestand hebben geen betekenis in ${encoding}. Bij opslaan zouden ze verloren gaan, daarom is het alleen-lezen – kies de codering waarin het is geschreven.`,
  changed: 'Een ander programma heeft dit bestand gewijzigd.',
  gone: 'Dit bestand bestaat niet meer.',
  reload: 'Opnieuw laden',
  keepMine: 'Mijn tekst behouden',
  dismiss: 'Melding verbergen',
  saveAsUtf8: 'Opslaan als UTF-8',
  position: (line: number, column: number) => `Rg ${line}, Kol ${column}`,
  selected: (chars: number) => (chars === 1 ? '1 geselecteerd' : `${chars} geselecteerd`),
  encoding: (name: string) => `Codering: ${name}`,
  readAs: 'Opnieuw lezen als',
  saveAs: 'Opslaan als',
  lineEnding: 'Regeleinden',
  mixed: (kind: string) => `${kind} (gemengd)`,
  wrap: 'Regels afbreken',
  closeTitle: 'Wijzigingen opslaan?',
  closeMessage: (name: string) => `“${name}” bevat wijzigingen die niet zijn opgeslagen.`,
  dontSave: 'Niet opslaan',
  keepEditing: 'Verder bewerken',
  conflictTitle: 'Het bestand is gewijzigd',
  conflictMessage: (name: string) =>
    `Een ander programma heeft “${name}” gewijzigd of verwijderd nadat je het had geopend. Overschrijven vervangt die versie door de jouwe; opnieuw laden verwerpt je wijzigingen.`,
  overwrite: 'Overschrijven',
  reloadTitle: 'Je wijzigingen verwerpen?',
  reloadMessage: (name: string) =>
    `Als je “${name}” opnieuw laat lezen, gaan de wijzigingen die je niet hebt opgeslagen verloren.`,
};
