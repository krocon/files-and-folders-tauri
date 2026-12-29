import type { MOLE_EN } from '../../features/mole/mole-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

/**
 * Texts of the Mole dialog (design 082). What Mole itself prints (areas, notes, sizes)
 * stays as Mole wrote it – English.
 */
export const mole: PartialTranslation<typeof MOLE_EN> = {
  title: 'Taka til á Mac (Mole)',
  checking: 'Leita að Mole…',
  unsupported: 'Mole er aðeins fáanlegt á macOS.',
  missing: 'Mole er ekki uppsett.',
  installInfo:
    'Mole er ókeypis tiltektarforrit fyrir Mac (GPL-3.0, eftir tw93). Files and Folders getur sett það upp með Homebrew úr homebrew-core. Það dreifir ekki Mole og uppfærir það ekki – Homebrew sér áfram um uppfærslur.',
  noBrew:
    'Homebrew fannst ekki og því er ekki hægt að setja Mole upp héðan. Settu Homebrew upp fyrst eða keyrðu þetta í útstöð:',
  install: 'Setja upp með Homebrew',
  homepage: 'Opna síðu verkefnisins',
  copyCommand: 'Afrita skipun',
  installing: 'Set upp Mole með Homebrew…',
  tooOld: (version: string | null) =>
    version
      ? `Mole ${version} er of gamalt – Files and Folders krefst útgáfu 1.53.0 eða nýrri. Uppfærðu það í útstöð:`
      : 'Þetta Mole gefur ekki upp útgáfu sína – Files and Folders krefst útgáfu 1.53.0 eða nýrri. Uppfærðu það í útstöð:',
  scanning: 'Skref 1 af 2 – forskoðun. Mole kannar hvað mætti hreinsa; engu er eytt enn.',
  stepsLabel: 'Svæði sem Mole hefur farið yfir',
  stepDone: 'lokið',
  stepRunning: 'í gangi',
  starting: 'Ræsi…',
  idle: 'Það er engin forskoðun enn.',
  makePreview: 'Búa til forskoðun',
  refresh: 'Uppfæra forskoðun',
  version: (version: string) => `Mole ${version}`,
  colSection: 'Svæði',
  colPath: 'Slóð',
  colSize: 'Stærð',
  tableLabel: 'Það sem Mole myndi fjarlægja',
  trashEntries: (n: number) => `(${n} atriði)`,
  notesTitle: 'Einnig, án slóðar',
  systemSkipped: 'Ekki er hreyft við skyndiminni kerfisins (til þess þarf sudo).',
  summary: (space: string, items: number) => `Mögulegt: ${space} · ${items} atriði`,
  protectedCount: (n: number) =>
    `${n} ${form(n, { one: 'mynstur verndað', other: 'mynstur vernduð' })}`,
  showWhitelist: 'Sýna hvítlista',
  notRecognised:
    'Files and Folders þekkti ekki sniðið á þessari forskoðun. Þetta er texti Mole sjálfs:',
  adminSession:
    'Mole gæti haft kerfisstjóraaðgang á þessum Mac (sudo án lykilorðs). Þá myndi það líka hreinsa skyndiminni kerfisins – Files and Folders gerir það ekki. Keyrðu þetta í útstöð í staðinn:',
  reveal: 'Sýna í spjaldi',
  protect: 'Vernda',
  protectHint:
    '„Vernda“ bætir slóðinni á hvítlista Mole. Þá gæti Mole hlíft fleiru en þessu eina atriði (möppunum fyrir ofan það).',
  clean: 'Taka til…',
  close: 'Loka',
  cancel: 'Hætta við',
  cleaning: 'Skref 2 af 2 – Mole tekur til…',
  done: 'Mole hefur lokið sér af.',
  cancelledClean: 'Hætt við. Það sem Mole var þegar búið að eyða kemur ekki aftur.',
  newPreview: 'Ný forskoðun',
  retry: 'Reyna aftur',
  failed: 'Þetta tókst ekki.',
  confirmTitle: 'Taka til núna?',
  confirmPermanent: 'Mole eyðir endanlega – ekki í ruslakörfuna.',
  confirmTrashCount: (n: number) => `Mole tæmir ruslakörfuna (${n} atriði).`,
  confirmTrashMaybe: 'Mole tæmir ruslakörfuna ef hún er ekki tóm þegar þar að kemur.',
  confirmDecides:
    'Mole ákveður þetta aftur þegar það keyrir. Það getur orðið meira eða minna en í forskoðuninni.',
  confirmTools: 'Mole keyrir líka önnur forrit til þess (til dæmis Homebrew, npm).',
  confirmSpace: (space: string) => `Forskoðunin fann um ${space}.`,
  confirmClean: 'Taka til',
};
