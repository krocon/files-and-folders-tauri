import type {
  Who,
  What,
  Special,
  FlagName,
  TimeName,
} from '../../features/attributes/attributes-logic';
import type { AT_EN } from '../../features/attributes/attributes-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

const entries = (n: number) => (n === 1 ? 'sarrera 1' : `${n} sarrera`);

export const attributes: PartialTranslation<typeof AT_EN> = {
  title: (n: number, first: string) =>
    n === 1 ? `Aldatu atributuak – ${first}` : `Aldatu atributuak – ${entries(n)}`,
  permissions: 'Baimenak',
  who: { owner: 'Jabea', group: 'Taldea', others: 'Besteak' } satisfies Record<Who, string>,
  what: { read: 'Irakurri', write: 'Idatzi', exec: 'Exekutatu' } satisfies Record<What, string>,
  bitLabel: (who: string, what: string) => `${who}: ${what}`,
  special: {
    setuid: 'Ezarri erabiltzaile-IDa',
    setgid: 'Ezarri talde-IDa',
    sticky: 'Bit itsaskorra',
  } satisfies Record<Special, string>,
  specialWarning:
    'Erabiltzaile- edo talde-IDa ezarriz gero, programa bere jabearen edo taldearen eskubideekin exekutatzen da – ezarri bakarrik zergatik behar den badakizu.',
  octal: 'Zortzitarra',
  octalHint: '3 digitu (rwx) edo 4 (set-ID/sticky barne); hutsik, balioak desberdinak badira',
  octalInvalid: 'Idatzi 3 edo 4 digitu, 0 eta 7 artekoak',
  attributes: 'Atributuak',
  flags: {
    readonly: 'Irakurtzeko soilik',
    hidden: 'Ezkutukoa',
    system: 'Sistemakoa',
    archive: 'Artxiboa',
  } satisfies Record<FlagName, string>,
  times: 'Datak',
  time: {
    modified: 'Aldatze-data',
    accessed: 'Atzitze-data',
    created: 'Sortze-data',
  } satisfies Record<TimeName, string>,
  change: (what: string) => `Aldatu hau: ${what.toLowerCase()}`,
  now: 'Orain',
  at: 'Data eta ordua',
  timeInvalid: 'Idatzi baliozko data eta ordua',
  recursive: 'Aldatu hautatutako karpeten edukia ere',
  applyTo: 'Aplikatu hauei',
  applyToOptions: {
    all: 'Fitxategiak eta karpetak',
    files: 'Fitxategiak bakarrik',
    dirs: 'Karpetak bakarrik',
  },
  mixedHint:
    'Marratxoak esan nahi du hautatutako sarrerek balio desberdinak dituztela – dagoen bezala geratzen da.',
  loading: 'Uneko balioak irakurtzen…',
  summary: (n: number, changes: number, recursive: boolean) =>
    `${entries(n)}${recursive ? ', karpeten edukia barne' : ''} · ${
      changes === 1 ? 'aldaketa 1' : `${changes} aldaketa`
    }`,
  links: (n: number) =>
    n === 1 ? 'esteka 1 aldatu gabe geratuko da' : `${n} esteka aldatu gabe geratuko dira`,
  nothing: 'Oraindik ez da ezer aldatu',
  cancel: 'Utzi',
  run: 'Aldatu',
  failed: (msg: string) => `Atributuak aldatzeak huts egin du: ${msg}`,
  withErrors: (n: number) =>
    `Atributuak aldatu dira – ${entries(n)} ezin izan ${n === 1 ? 'da' : 'dira'} aldatu (ikus Atazak)`,
  done: (n: number, skipped: number) =>
    `Atributuak aldatu dira: ${entries(n)}${
      skipped === 0
        ? ''
        : skipped === 1
          ? ' (esteka edo beste unitate 1 saltatu da)'
          : ` (${skipped} esteka edo beste unitate saltatu dira)`
    }`,
};
