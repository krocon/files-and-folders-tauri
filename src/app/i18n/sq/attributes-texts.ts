import type {
  Who,
  What,
  Special,
  FlagName,
  TimeName,
} from '../../features/attributes/attributes-logic';
import type { AT_EN } from '../../features/attributes/attributes-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

const entries = (n: number) => (n === 1 ? '1 element' : `${n} elemente`);

export const attributes: PartialTranslation<typeof AT_EN> = {
  title: (n: number, first: string) =>
    n === 1 ? `Ndrysho atributet – ${first}` : `Ndrysho atributet – ${entries(n)}`,
  permissions: 'Lejet',
  who: { owner: 'Pronari', group: 'Grupi', others: 'Të tjerët' } satisfies Record<Who, string>,
  what: { read: 'Lexim', write: 'Shkrim', exec: 'Ekzekutim' } satisfies Record<What, string>,
  bitLabel: (who: string, what: string) => `${who}: ${what}`,
  special: {
    setuid: 'Vendos ID-në e përdoruesit',
    setgid: 'Vendos ID-në e grupit',
    sticky: 'Biti sticky',
  } satisfies Record<Special, string>,
  specialWarning:
    'Vendosja e ID-së së përdoruesit/grupit lejon që një program të ekzekutohet me të drejtat e pronarit ose të grupit të tij – vendoseni vetëm nëse e dini pse.',
  octal: 'Oktale',
  octalHint: '3 shifra (rwx) ose 4 (me set-ID/sticky); bosh kur vlerat ndryshojnë mes tyre',
  octalInvalid: 'Shkruani 3 ose 4 shifra nga 0 deri në 7',
  attributes: 'Atributet',
  flags: {
    readonly: 'Vetëm për lexim',
    hidden: 'I fshehur',
    system: 'Sistemi',
    archive: 'Arkivi',
  } satisfies Record<FlagName, string>,
  times: 'Kohët',
  time: {
    modified: 'Ndryshimi',
    accessed: 'Qasja e fundit',
    created: 'Krijimi',
  } satisfies Record<TimeName, string>,
  change: (what: string) => `Ndrysho kohën: ${what.toLowerCase()}`,
  now: 'Tani',
  at: 'Data dhe ora',
  timeInvalid: 'Shkruani një datë dhe orë të vlefshme',
  recursive: 'Ndrysho edhe përmbajtjen e dosjeve të zgjedhura',
  applyTo: 'Zbato për',
  applyToOptions: {
    all: 'Skedarë dhe dosje',
    files: 'Vetëm skedarë',
    dirs: 'Vetëm dosje',
  },
  mixedHint: 'Viza do të thotë: elementet e zgjedhura ndryshojnë mes tyre – kjo mbetet siç është.',
  loading: 'Po lexohen vlerat aktuale…',
  summary: (n: number, changes: number, recursive: boolean) =>
    `${entries(n)}${recursive ? ' me përmbajtjen e dosjeve' : ''} · ${
      changes === 1 ? '1 ndryshim' : `${changes} ndryshime`
    }`,
  links: (n: number) =>
    n === 1 ? '1 lidhje mbetet e pandryshuar' : `${n} lidhje mbeten të pandryshuara`,
  nothing: 'Ende nuk ka ndryshime',
  cancel: 'Anulo',
  run: 'Ndrysho',
  failed: (msg: string) => `Ndryshimi i atributeve dështoi: ${msg}`,
  withErrors: (n: number) =>
    `Atributet u ndryshuan – ${
      n === 1 ? '1 element nuk u ndryshua dot' : `${n} elemente nuk u ndryshuan dot`
    } (shihni Detyrat)`,
  done: (n: number, skipped: number) =>
    `U ndryshuan atributet për ${entries(n)}${
      skipped === 0
        ? ''
        : skipped === 1
          ? ' (1 lidhje ose disk tjetër u kapërcye)'
          : ` (${skipped} lidhje ose disqe të tjera u kapërcyen)`
    }`,
};
