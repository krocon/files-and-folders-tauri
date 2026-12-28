import type {
  Who,
  What,
  Special,
  FlagName,
  TimeName,
} from '../../features/attributes/attributes-logic';
import type { AT_EN } from '../../features/attributes/attributes-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { changes as changesOf, entries, links } from './words';

export const attributes: PartialTranslation<typeof AT_EN> = {
  title: (n: number, first: string) =>
    n === 1 ? `Biddel l-attributi – ${first}` : `Biddel l-attributi – ${entries(n)}`,
  permissions: 'Permessi',
  who: { owner: 'Sid', group: 'Grupp', others: 'Oħrajn' } satisfies Record<Who, string>,
  what: { read: 'Qari', write: 'Kitba', exec: 'Eżekuzzjoni' } satisfies Record<What, string>,
  bitLabel: (who: string, what: string) => `${who}: ${what}`,
  special: {
    setuid: 'Set-user-ID',
    setgid: 'Set-group-ID',
    sticky: 'Sticky bit',
  } satisfies Record<Special, string>,
  specialWarning:
    'Set-user-ID u Set-group-ID iħallu programm jaħdem bid-drittijiet tas-sid jew tal-grupp tiegħu – ixgħelhom biss jekk taf għaliex.',
  octal: 'Ottali',
  octalHint: '3 ċifri (rwx) jew 4 (b’set-ID/sticky); vojt sakemm il-valuri huma differenti',
  octalInvalid: 'Daħħal 3 jew 4 ċifri minn 0 sa 7',
  attributes: 'Attributi',
  flags: {
    readonly: 'Għall-qari biss',
    hidden: 'Moħbi',
    system: 'Sistema',
    archive: 'Arkivju',
  } satisfies Record<FlagName, string>,
  times: 'Ħinijiet',
  time: {
    modified: 'Immodifikat',
    accessed: 'Aċċessat',
    created: 'Maħluq',
  } satisfies Record<TimeName, string>,
  change: (what: string) => `Biddel il-ħin: ${what.toLowerCase()}`,
  now: 'Issa',
  at: 'Data u ħin',
  timeInvalid: 'Daħħal data u ħin validi',
  recursive: 'Biddel ukoll il-kontenut tal-folders magħżula',
  applyTo: 'Applika għal',
  applyToOptions: {
    all: 'Fajls u folders',
    files: 'Fajls biss',
    dirs: 'Folders biss',
  },
  mixedHint: 'Sing tfisser: l-elementi magħżula huma differenti – dan jibqa’ kif inhu.',
  loading: 'Qed jinqraw il-valuri attwali…',
  summary: (n: number, changes: number, recursive: boolean) =>
    `${entries(n)}${recursive ? ' bil-kontenut tal-folders' : ''} · ${changesOf(changes)}`,
  links: (n: number) => (n === 1 ? '1 link jibqa’ kif inhu' : `${links(n)} jibqgħu kif inhuma`),
  nothing: 'Għadu ma nbidel xejn',
  cancel: 'Ikkanċella',
  run: 'Biddel',
  failed: (msg: string) => `Il-bdil tal-attributi falla: ${msg}`,
  withErrors: (n: number) =>
    `L-attributi nbidlu – ${n === 1 ? '1 element ma setax jinbidel' : `${entries(n)} ma setgħux jinbidlu`} (ara Kompiti)`,
  done: (n: number, skipped: number) =>
    `L-attributi ta’ ${entries(n)} inbidlu${
      skipped === 0
        ? ''
        : skipped === 1
          ? ' (inqabeż 1 link jew drive ieħor)'
          : ` (inqabżu ${links(skipped)} jew drives oħra)`
    }`,
};
