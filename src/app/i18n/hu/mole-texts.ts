import type { MOLE_EN } from '../../features/mole/mole-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const mole: PartialTranslation<typeof MOLE_EN> = {
  title: 'Mac takarítása (Mole)',
  checking: 'A Mole keresése…',
  unsupported: 'A Mole csak macOS rendszeren érhető el.',
  missing: 'A Mole nincs telepítve.',
  installInfo:
    'A Mole ingyenes takarítóprogram Mac gépekhez (GPL-3.0, szerző: tw93). A Files and Folders a Homebrew segítségével, a homebrew-core tárolóból tudja telepíteni. A Mole nem része a programnak, és a program nem is frissíti – a frissítés a Homebrew dolga marad.',
  noBrew:
    'A Homebrew nem található, ezért a Mole innen nem telepíthető. Előbb telepítse a Homebrew programot, vagy futtassa ezt egy terminálban:',
  install: 'Telepítés Homebrew segítségével',
  homepage: 'Projektoldal megnyitása',
  copyCommand: 'Parancs másolása',
  installing: 'A Mole telepítése Homebrew segítségével…',
  tooOld: (version: string | null) =>
    version
      ? `A Mole túl régi (${version}) – a Files and Folders programnak 1.53.0 vagy újabb kell. Frissítse egy terminálban:`
      : 'Ez a Mole nem adja meg a verzióját – a Files and Folders programnak 1.53.0 vagy újabb kell. Frissítse egy terminálban:',
  scanning:
    '1. lépés a 2-ből – előnézet. A Mole azt keresi, mit lehetne eltakarítani; még semmi sem törlődik.',
  stepsLabel: 'A Mole által átnézett területek',
  stepDone: 'kész',
  stepRunning: 'folyamatban',
  starting: 'Indítás…',
  idle: 'Még nincs előnézet.',
  makePreview: 'Előnézet készítése',
  refresh: 'Előnézet frissítése',
  version: (version: string) => `Mole ${version}`,
  colSection: 'Terület',
  colPath: 'Útvonal',
  colSize: 'Méret',
  tableLabel: 'Amit a Mole eltávolítana',
  trashEntries: (n: number) => `(${n} elem)`,
  notesTitle: 'Továbbá, útvonal nélkül',
  systemSkipped: 'A rendszer gyorsítótárai érintetlenek maradnak (sudo kellene hozzájuk).',
  summary: (space: string, items: number) => `Lehetséges: ${space} · ${items} elem`,
  protectedCount: (n: number) => `${n} védett minta`,
  showWhitelist: 'Védelmi lista megjelenítése',
  notRecognised:
    'A Files and Folders nem ismerte fel ennek az előnézetnek a formátumát. Ez a Mole eredeti szövege:',
  adminSession:
    'Lehet, hogy a Mole rendszergazdai hozzáféréssel rendelkezik ezen a Macen (sudo jelszó nélkül). Ekkor a rendszer gyorsítótárait is törölné – a Files and Folders ezt nem teszi. Futtassa inkább ezt egy terminálban:',
  reveal: 'Megjelenítés a panelen',
  protect: 'Védelem',
  protectHint:
    'A „Védelem” felveszi az útvonalat a Mole védelmi listájára. A Mole ezután esetleg többet is megtart ennél az egy elemnél (a felette lévő mappákat).',
  clean: 'Takarítás…',
  close: 'Bezárás',
  cancel: 'Mégse',
  cleaning: '2. lépés a 2-ből – a Mole takarít…',
  done: 'A Mole végzett.',
  cancelledClean: 'Megszakítva. Amit a Mole addig törölt, az törölve marad.',
  newPreview: 'Új előnézet',
  retry: 'Újrapróbálás',
  failed: 'Ez nem sikerült.',
  confirmTitle: 'Indulhat a takarítás?',
  confirmPermanent: 'A Mole véglegesen töröl – nem a Kukába.',
  confirmTrashCount: (n: number) => `A Mole kiüríti a Kukát (${n} elem).`,
  confirmTrashMaybe: 'A Mole kiüríti a Kukát, ha akkor nem üres.',
  confirmDecides:
    'A Mole futáskor újra dönt. Az eredmény több vagy kevesebb is lehet, mint az előnézetben.',
  confirmTools: 'A Mole ehhez más programokat is futtat (például Homebrew, npm).',
  confirmSpace: (space: string) =>
    `Az előnézet szerint nagyjából ennyi szabadítható fel: ${space}.`,
  confirmClean: 'Takarítás',
};
