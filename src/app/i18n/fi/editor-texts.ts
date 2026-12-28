import type { EDITOR_EN } from '../../features/editor/editor-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const editor: PartialTranslation<typeof EDITOR_EN> = {
  text: 'Tiedoston teksti',
  opening: 'Avataan editoria …',
  retry: 'Yritä uudelleen',
  save: 'Tallenna',
  saving: 'Tallennetaan …',
  readOnly: 'Vain luku',
  lossy: (encoding: string) =>
    `Osa tämän tiedoston tavuista ei vastaa mitään merkkiä koodauksessa ${encoding}. Tallennus hävittäisi ne, joten tiedosto on vain luettavissa – valitse koodaus, jolla se on kirjoitettu.`,
  changed: 'Toinen ohjelma muutti tätä tiedostoa.',
  gone: 'Tätä tiedostoa ei ole enää olemassa.',
  reload: 'Lataa uudelleen',
  keepMine: 'Säilytä oma tekstini',
  dismiss: 'Piilota viesti',
  saveAsUtf8: 'Tallenna UTF-8-muodossa',
  position: (line: number, column: number) => `Rivi ${line}, sar. ${column}`,
  selected: (chars: number) => `${chars} valittu`,
  encoding: (name: string) => `Koodaus: ${name}`,
  readAs: 'Lue uudelleen koodauksella',
  saveAs: 'Tallenna koodauksella',
  lineEnding: 'Rivinvaihdot',
  mixed: (kind: string) => `${kind} (sekalaiset)`,
  wrap: 'Rivitä pitkät rivit',
  closeTitle: 'Tallennetaanko muutokset?',
  closeMessage: (name: string) => `Tiedostossa ”${name}” on muutoksia, joita ei ole tallennettu.`,
  dontSave: 'Älä tallenna',
  keepEditing: 'Jatka muokkausta',
  conflictTitle: 'Tiedosto on muuttunut',
  conflictMessage: (name: string) =>
    `Toinen ohjelma muutti tiedostoa ”${name}” tai poisti sen sen jälkeen, kun avasit sen. Korvaaminen vaihtaa sen version sinun versioosi; uudelleenlataus hylkää sinun muutoksesi.`,
  overwrite: 'Korvaa',
  reloadTitle: 'Hylätäänkö muutoksesi?',
  reloadMessage: (name: string) =>
    `Tiedoston ”${name}” lukeminen uudelleen hylkää muutokset, joita et ole tallentanut.`,
};
