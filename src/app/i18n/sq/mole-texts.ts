import type { MOLE_EN } from '../../features/mole/mole-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const mole: PartialTranslation<typeof MOLE_EN> = {
  title: 'Pastro Mac-un (Mole)',
  checking: 'Po kërkohet Mole…',
  unsupported: 'Mole është i disponueshëm vetëm në macOS.',
  missing: 'Mole nuk është i instaluar.',
  installInfo:
    'Mole është një pastrues falas për Mac (GPL-3.0, nga tw93). Files and Folders mund ta instalojë me Homebrew nga homebrew-core. Ai nuk e përmban Mole dhe nuk e përditëson – përditësimet mbeten punë e Homebrew.',
  noBrew:
    'Homebrew nuk u gjet, prandaj Mole nuk mund të instalohet nga këtu. Më parë instaloni Homebrew, ose ekzekutoni këtë në një terminal:',
  install: 'Instalo me Homebrew',
  homepage: 'Hap faqen e projektit',
  copyCommand: 'Kopjo komandën',
  installing: 'Po instalohet Mole me Homebrew…',
  tooOld: (version: string | null) =>
    version
      ? `Mole ${version} është tepër i vjetër – Files and Folders kërkon 1.53.0 ose më të ri. Përditësojeni në një terminal:`
      : 'Ky Mole nuk e tregon versionin e vet – Files and Folders kërkon 1.53.0 ose më të ri. Përditësojeni në një terminal:',
  scanning:
    'Hapi 1 nga 2 – pamja paraprake. Mole po shikon çfarë mund të pastrohet; ende nuk është fshirë asgjë.',
  stepsLabel: 'Zonat që Mole i ka kaluar',
  stepDone: 'kryer',
  stepRunning: 'në vazhdim',
  starting: 'Po niset…',
  idle: 'Ende nuk ka pamje paraprake.',
  makePreview: 'Krijo pamjen paraprake',
  refresh: 'Rifresko pamjen paraprake',
  version: (version: string) => `Mole ${version}`,
  colSection: 'Zona',
  colPath: 'Shtegu',
  colSize: 'Madhësia',
  tableLabel: 'Çfarë do të hiqte Mole',
  trashEntries: (n: number) => (n === 1 ? '(1 element)' : `(${n} elemente)`),
  notesTitle: 'Gjithashtu, pa shteg',
  systemSkipped: 'Kujtesat e përkohshme (cache) të sistemit mbeten të paprekura (kërkojnë sudo).',
  summary: (space: string, items: number) =>
    `E mundshme: ${space} · ${items === 1 ? '1 element' : `${items} elemente`}`,
  protectedCount: (n: number) => (n === 1 ? '1 model i mbrojtur' : `${n} modele të mbrojtura`),
  showWhitelist: 'Shfaq listën e mbrojtjes',
  notRecognised:
    'Files and Folders nuk e njohu formatin e kësaj pamjeje paraprake. Ky është teksti i vetë Mole:',
  adminSession:
    'Mole mund të ketë qasje administratori në këtë Mac (sudo pa fjalëkalim). Atëherë do të pastronte edhe kujtesat e përkohshme (cache) të sistemit – Files and Folders nuk e bën këtë. Në vend të kësaj ekzekutoni këtë në një terminal:',
  reveal: 'Shfaq në panel',
  protect: 'Mbro',
  protectHint:
    '„Mbro“ e shton shtegun në listën e mbrojtjes (whitelist) të Mole. Atëherë Mole mund të ruajë më shumë se këtë element të vetëm (dosjet mbi të).',
  clean: 'Pastro…',
  close: 'Mbyll',
  cancel: 'Anulo',
  cleaning: 'Hapi 2 nga 2 – Mole po pastron…',
  done: 'Mole përfundoi.',
  cancelledClean: 'U anulua. Çfarë ka fshirë Mole deri atëherë mbetet e fshirë.',
  newPreview: 'Pamje e re paraprake',
  retry: 'Provo përsëri',
  failed: 'Kjo nuk funksionoi.',
  confirmTitle: 'Të pastrohet tani?',
  confirmPermanent: 'Mole fshin përgjithmonë – jo në kosh.',
  confirmTrashCount: (n: number) =>
    n === 1 ? 'Mole e zbraz koshin (1 element).' : `Mole e zbraz koshin (${n} elemente).`,
  confirmTrashMaybe: 'Mole e zbraz koshin, nëse deri atëherë nuk është bosh.',
  confirmDecides:
    'Mole vendos përsëri kur ekzekutohet. Mund të jetë më shumë ose më pak se në pamjen paraprake.',
  confirmTools: 'Për këtë Mole ekzekuton edhe programe të tjera (për shembull Homebrew, npm).',
  confirmSpace: (space: string) => `Pamja paraprake gjeti rreth ${space}.`,
  confirmClean: 'Pastro',
};
