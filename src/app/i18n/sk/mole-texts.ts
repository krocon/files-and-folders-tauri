import type { MOLE_EN } from '../../features/mole/mole-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries, form } from './words';

/**
 * Texts of the Mole dialog (design 082). What Mole itself prints (areas, notes, sizes)
 * stays as Mole wrote it – English.
 */
export const mole: PartialTranslation<typeof MOLE_EN> = {
  title: 'Upratať Mac (Mole)',
  checking: 'Hľadá sa Mole…',
  unsupported: 'Mole je dostupný iba v macOS.',
  missing: 'Mole nie je nainštalovaný.',
  installInfo:
    'Mole je bezplatný čistiaci program pre Mac (GPL-3.0, autor tw93). Files and Folders ho môže nainštalovať cez Homebrew z homebrew-core. Mole nedodáva ani neaktualizuje – o aktualizácie sa stará Homebrew.',
  noBrew:
    'Homebrew sa nenašiel, preto Mole odtiaľto nemožno nainštalovať. Najprv nainštalujte Homebrew alebo spustite v termináli toto:',
  install: 'Inštalovať cez Homebrew',
  homepage: 'Otvoriť stránku projektu',
  copyCommand: 'Kopírovať príkaz',
  installing: 'Mole sa inštaluje cez Homebrew…',
  tooOld: (version: string | null) =>
    version
      ? `Mole ${version} je príliš starý – Files and Folders potrebuje verziu 1.53.0 alebo novšiu. Aktualizujte ho v termináli:`
      : 'Tento Mole neuvádza svoju verziu – Files and Folders potrebuje verziu 1.53.0 alebo novšiu. Aktualizujte ho v termináli:',
  scanning: 'Krok 1 z 2 – náhľad. Mole zisťuje, čo by sa dalo upratať; zatiaľ sa nič neodstraňuje.',
  stepsLabel: 'Oblasti, ktoré Mole prešiel',
  stepDone: 'hotovo',
  stepRunning: 'prebieha',
  starting: 'Spúšťa sa…',
  idle: 'Zatiaľ nie je žiadny náhľad.',
  makePreview: 'Vytvoriť náhľad',
  refresh: 'Obnoviť náhľad',
  version: (version: string) => `Mole ${version}`,
  colSection: 'Oblasť',
  colPath: 'Cesta',
  colSize: 'Veľkosť',
  tableLabel: 'Čo by Mole odstránil',
  trashEntries: (n: number) => `(${entries(n)})`,
  notesTitle: 'Okrem toho, bez cesty',
  systemSkipped: 'Systémové vyrovnávacie pamäte zostanú nedotknuté (vyžadujú sudo).',
  summary: (space: string, items: number) => `Možné uvoľniť: ${space} · ${entries(items)}`,
  protectedCount: (n: number) =>
    `${n} ${form(n, {
      one: 'chránený vzor',
      few: 'chránené vzory',
      other: 'chránených vzorov',
    })}`,
  showWhitelist: 'Zobraziť zoznam výnimiek',
  notRecognised:
    'Files and Folders nerozpoznal formát tohto náhľadu. Toto je pôvodný text programu Mole:',
  adminSession:
    'Mole môže mať na tomto Macu prístup správcu (sudo bez hesla). Potom by vyčistil aj systémové vyrovnávacie pamäte – to Files and Folders nerobí. Namiesto toho spustite v termináli:',
  reveal: 'Zobraziť v paneli',
  protect: 'Chrániť',
  protectHint:
    '„Chrániť“ pridá cestu do zoznamu výnimiek programu Mole. Mole potom môže ponechať viac než túto jednu položku (priečinky nad ňou).',
  clean: 'Upratať…',
  close: 'Zavrieť',
  cancel: 'Zrušiť',
  cleaning: 'Krok 2 z 2 – Mole upratuje…',
  done: 'Mole skončil.',
  cancelledClean: 'Zrušené. Čo Mole dovtedy odstránil, zostane odstránené.',
  newPreview: 'Nový náhľad',
  retry: 'Skúsiť znova',
  failed: 'Nepodarilo sa to.',
  confirmTitle: 'Upratať teraz?',
  confirmPermanent: 'Mole odstraňuje natrvalo – nie do koša.',
  confirmTrashCount: (n: number) => `Mole vyprázdni kôš (${entries(n)}).`,
  confirmTrashMaybe: 'Mole vyprázdni kôš, ak dovtedy nebude prázdny.',
  confirmDecides:
    'Mole sa pri spustení rozhoduje znova. Môže toho byť viac alebo menej ako v náhľade.',
  confirmTools: 'Mole na to spúšťa aj iné programy (napríklad Homebrew, npm).',
  confirmSpace: (space: string) => `Náhľad našiel približne ${space}.`,
  confirmClean: 'Upratať',
};
