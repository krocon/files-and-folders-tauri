import type {
  Who,
  What,
  Special,
  FlagName,
  TimeName,
} from '../../features/attributes/attributes-logic';
import type { AT_EN } from '../../features/attributes/attributes-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

const entries = (n: number) => (n === 1 ? '1 element' : `${n} elements`);

export const attributes: PartialTranslation<typeof AT_EN> = {
  title: (n: number, first: string) =>
    n === 1 ? `Canvia els atributs – ${first}` : `Canvia els atributs – ${entries(n)}`,
  permissions: 'Permisos',
  who: { owner: 'Propietari', group: 'Grup', others: 'Altres' } satisfies Record<Who, string>,
  what: { read: 'Lectura', write: 'Escriptura', exec: 'Execució' } satisfies Record<What, string>,
  bitLabel: (who: string, what: string) => `${who}: ${what}`,
  special: {
    setuid: 'Defineix l’ID d’usuari',
    setgid: 'Defineix l’ID de grup',
    sticky: 'Bit enganxós (sticky)',
  } satisfies Record<Special, string>,
  specialWarning:
    'Definir l’ID d’usuari o de grup permet que un programa s’executi amb els drets del seu propietari o grup: activeu-ho només si sabeu per què.',
  octal: 'Octal',
  octalHint: '3 dígits (rwx) o 4 (amb set-ID/sticky); buit si els valors són diferents',
  octalInvalid: 'Introduïu 3 o 4 dígits del 0 al 7',
  attributes: 'Atributs',
  flags: {
    readonly: 'Només lectura',
    hidden: 'Ocult',
    system: 'Sistema',
    archive: 'Arxiu',
  } satisfies Record<FlagName, string>,
  times: 'Dates',
  time: {
    modified: 'Modificació',
    accessed: 'Accés',
    created: 'Creació',
  } satisfies Record<TimeName, string>,
  change: (what: string) => `Canvia la data (${what.toLowerCase()})`,
  now: 'Ara',
  at: 'Data i hora',
  timeInvalid: 'Introduïu una data i una hora vàlides',
  recursive: 'Canvia també el contingut de les carpetes seleccionades',
  applyTo: 'Aplica a',
  applyToOptions: {
    all: 'Fitxers i carpetes',
    files: 'Només fitxers',
    dirs: 'Només carpetes',
  },
  mixedHint: 'Un guió vol dir que els elements seleccionats són diferents: això es queda com està.',
  loading: 'S’estan llegint els valors actuals…',
  summary: (n: number, changes: number, recursive: boolean) =>
    `${entries(n)}${recursive ? ' amb el contingut de les carpetes' : ''} · ${
      changes === 1 ? '1 canvi' : `${changes} canvis`
    }`,
  links: (n: number) =>
    n === 1 ? '1 enllaç es queda sense canvis' : `${n} enllaços es queden sense canvis`,
  nothing: 'Encara no s’ha canviat res',
  cancel: 'Cancel·la',
  run: 'Canvia',
  failed: (msg: string) => `No s’han pogut canviar els atributs: ${msg}`,
  withErrors: (n: number) =>
    `S’han canviat els atributs – ${
      n === 1 ? 'no s’ha pogut canviar 1 element' : `no s’han pogut canviar ${n} elements`
    } (vegeu Tasques)`,
  done: (n: number, skipped: number) =>
    `S’han canviat els atributs de ${entries(n)}${
      skipped === 0
        ? ''
        : skipped === 1
          ? ' (s’ha omès 1 enllaç o una altra unitat)'
          : ` (s’han omès ${skipped} enllaços o altres unitats)`
    }`,
};
