import type {
  Who,
  What,
  Special,
  FlagName,
  TimeName,
} from '../../features/attributes/attributes-logic';
import type { AT_EN } from '../../features/attributes/attributes-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { count, entries } from './words';

export const attributes: PartialTranslation<typeof AT_EN> = {
  title: (n: number, first: string) =>
    n === 1 ? `Muuta määritteitä – ${first}` : `Muuta määritteitä – ${entries(n)}`,
  permissions: 'Oikeudet',
  who: { owner: 'Omistaja', group: 'Ryhmä', others: 'Muut' } satisfies Record<Who, string>,
  what: { read: 'Luku', write: 'Kirjoitus', exec: 'Suoritus' } satisfies Record<What, string>,
  bitLabel: (who: string, what: string) => `${who}: ${what}`,
  special: {
    setuid: 'Käyttäjätunnuksen asetus (setuid)',
    setgid: 'Ryhmätunnuksen asetus (setgid)',
    sticky: 'Sticky-bitti',
  } satisfies Record<Special, string>,
  specialWarning:
    'Käyttäjä- tai ryhmätunnuksen asetus antaa ohjelman toimia omistajansa tai ryhmänsä oikeuksilla – ota se käyttöön vain, jos tiedät, miksi.',
  octal: 'Oktaaliluku',
  octalHint: '3 numeroa (rwx) tai 4 (setuid/setgid/sticky mukana); tyhjä, kun arvot eroavat',
  octalInvalid: 'Anna 3 tai 4 numeroa väliltä 0–7',
  attributes: 'Määritteet',
  flags: {
    readonly: 'Vain luku',
    hidden: 'Piilotettu',
    system: 'Järjestelmä',
    archive: 'Arkistoitava',
  } satisfies Record<FlagName, string>,
  times: 'Ajat',
  time: {
    modified: 'Muokattu',
    accessed: 'Käytetty',
    created: 'Luotu',
  } satisfies Record<TimeName, string>,
  change: (what: string) => `Muuta aikaa: ${what.toLowerCase()}`,
  now: 'Nyt',
  at: 'Päivämäärä ja kellonaika',
  timeInvalid: 'Anna kelvollinen päivämäärä ja kellonaika',
  recursive: 'Muuta myös valittujen kansioiden sisältö',
  applyTo: 'Käytä kohteisiin',
  applyToOptions: {
    all: 'Tiedostot ja kansiot',
    files: 'Vain tiedostot',
    dirs: 'Vain kansiot',
  },
  mixedHint: 'Viiva tarkoittaa, että valitut kohteet eroavat – arvo jää ennalleen.',
  loading: 'Luetaan nykyisiä arvoja…',
  summary: (n: number, changes: number, recursive: boolean) =>
    `${entries(n)}${recursive ? ' ja kansioiden sisältö' : ''} · ${count(changes, 'muutos', 'muutosta')}`,
  links: (n: number) => (n === 1 ? '1 linkki jää ennalleen' : `${n} linkkiä jää ennalleen`),
  nothing: 'Mitään ei ole vielä muutettu',
  cancel: 'Peruuta',
  run: 'Muuta',
  failed: (msg: string) => `Määritteiden muuttaminen epäonnistui: ${msg}`,
  withErrors: (n: number) =>
    `Määritteet muutettu – ei voitu muuttaa: ${entries(n)} (katso Tehtävät)`,
  done: (n: number, skipped: number) =>
    `Määritteet muutettu: ${entries(n)}${
      skipped === 0
        ? ''
        : skipped === 1
          ? ' (1 linkki tai toinen asema ohitettu)'
          : ` (${skipped} linkkiä tai muuta asemaa ohitettu)`
    }`,
};
