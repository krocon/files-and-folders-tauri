import type { MOLE_EN } from '../../features/mole/mole-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries, form } from './words';

/** Texty dialogu Mole; co vypisuje samotný Mole, zůstává anglicky. */
export const mole: PartialTranslation<typeof MOLE_EN> = {
  title: 'Vyčistit Mac (Mole)',
  checking: 'Hledání Mole…',
  unsupported: 'Mole je k dispozici pouze v macOS.',
  missing: 'Mole není nainstalován.',
  installInfo:
    'Mole je bezplatný čisticí program pro Mac (GPL-3.0, autor tw93). Files and Folders ho může nainstalovat přes Homebrew z homebrew-core. Mole nedodává ani neaktualizuje – o aktualizace se stará Homebrew.',
  noBrew:
    'Homebrew nebyl nalezen, proto odsud nelze Mole nainstalovat. Nejprve nainstalujte Homebrew, nebo v terminálu spusťte:',
  install: 'Instalovat pomocí Homebrew',
  homepage: 'Otevřít stránku projektu',
  copyCommand: 'Kopírovat příkaz',
  installing: 'Instalace Mole pomocí Homebrew…',
  tooOld: (version: string | null) =>
    version
      ? `Mole ${version} je příliš starý – Files and Folders potřebuje 1.53.0 nebo novější. Aktualizujte ho v terminálu:`
      : 'Tento Mole neuvádí svou verzi – Files and Folders potřebuje 1.53.0 nebo novější. Aktualizujte ho v terminálu:',
  scanning: 'Krok 1 ze 2 – náhled. Mole zjišťuje, co by se dalo vyčistit; zatím se nic nemaže.',
  stepsLabel: 'Oblasti, které Mole prošel',
  stepDone: 'hotovo',
  stepRunning: 'probíhá',
  starting: 'Spouštění…',
  idle: 'Zatím není žádný náhled.',
  makePreview: 'Vytvořit náhled',
  refresh: 'Obnovit náhled',
  version: (version: string) => `Mole ${version}`,
  colSection: 'Oblast',
  colPath: 'Cesta',
  colSize: 'Velikost',
  tableLabel: 'Co by Mole odstranil',
  trashEntries: (n: number) => `(${entries(n)})`,
  notesTitle: 'Dále, bez cesty',
  systemSkipped: 'Systémové mezipaměti zůstanou nedotčené (vyžadují sudo).',
  summary: (space: string, items: number) => `Možné: ${space} · ${entries(items)}`,
  protectedCount: (n: number) =>
    `${form(n, { one: 'chráněn', few: 'chráněny', other: 'chráněno' })} ${n} ${form(n, { one: 'vzor', few: 'vzory', other: 'vzorů' })}`,
  showWhitelist: 'Zobrazit seznam výjimek',
  notRecognised:
    'Files and Folders nerozpoznal formát tohoto náhledu. Toto je původní text programu Mole:',
  adminSession:
    'Mole může mít na tomto Macu přístup správce (sudo bez hesla). Pak by čistil i systémové mezipaměti – to Files and Folders nedělá. Spusťte místo toho v terminálu:',
  reveal: 'Zobrazit v panelu',
  protect: 'Chránit',
  protectHint:
    '„Chránit“ přidá cestu do seznamu výjimek (whitelist) programu Mole. Mole pak může ponechat víc než jen tuto položku (i složky nad ní).',
  clean: 'Vyčistit…',
  close: 'Zavřít',
  cancel: 'Zrušit',
  cleaning: 'Krok 2 ze 2 – Mole čistí…',
  done: 'Mole skončil.',
  cancelledClean: 'Zrušeno. Co Mole do té doby smazal, zůstane smazané.',
  newPreview: 'Nový náhled',
  retry: 'Zkusit znovu',
  failed: 'To se nezdařilo.',
  confirmTitle: 'Vyčistit nyní?',
  confirmPermanent: 'Mole maže trvale – ne do koše.',
  confirmTrashCount: (n: number) => `Mole vysype koš (${entries(n)}).`,
  confirmTrashMaybe: 'Mole vysype koš, pokud v té době nebude prázdný.',
  confirmDecides:
    'Mole se při spuštění rozhoduje znovu. Může toho být víc nebo méně než v náhledu.',
  confirmTools: 'Mole k tomu spouští i jiné programy (například Homebrew, npm).',
  confirmSpace: (space: string) => `Náhled našel přibližně ${space}.`,
  confirmClean: 'Vyčistit',
};
