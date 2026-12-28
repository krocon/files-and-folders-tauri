import type { DISK_ACCESS_EN } from '../../features/diskaccess/disk-access-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texts for Full Disk Access on macOS. */
export const diskAccess: PartialTranslation<typeof DISK_ACCESS_EN> = {
  title: 'Plný prístup k disku',
  checking: 'Kontroluje sa…',
  granted: 'Plný prístup k disku je zapnutý. macOS sa už nepýta na jednotlivé priečinky.',
  denied:
    'macOS sa pýta osobitne na každé chránené miesto – Dokumenty, Plocha, Stiahnuté, externé a sieťové disky. Tieto otázky sa nedajú spojiť do jednej. S plným prístupom k disku prestanú.',
  unknown: 'Nepodarilo sa zistiť, či je plný prístup k disku zapnutý.',
  notNeeded: 'Toto oprávnenie má iba macOS. V tomto systéme nie je potrebné nič robiť.',
  howTo: 'Ako ho zapnúť',
  step1: 'Otvorte Systémové nastavenia → Súkromie a bezpečnosť → Plný prístup k disku.',
  step2:
    'Zapnite „Files and Folders“. Ak v zozname nie je, pridajte ju tlačidlom „+“ z priečinka Aplikácie (alebo z priečinka, z ktorého ste ju spustili).',
  step3: 'Reštartujte Files and Folders – macOS ponúkne „Ukončiť a znova otvoriť“.',
  unsigned:
    'macOS viaže oprávnenie na podpis aplikácie. Ak sa prepínač po aktualizácii vypne (napríklad po staršej nepodpísanej verzii), odoberte starú položku tlačidlom „−“, pridajte aktuálnu aplikáciu znova tlačidlom „+“ a uistite sa, že v priečinku Aplikácie nezostala zastaraná kópia.',
  openFailed: 'Systémové nastavenia sa neotvorili.',
  openSettings: 'Otvoriť Systémové nastavenia',
  recheck: 'Skontrolovať znova',
  close: 'Zavrieť',
  hint: 'macOS sa pýta na každý priečinok osobitne. Plný prístup k disku tieto otázky ukončí.',
  details: 'Podrobnosti…',
  dismiss: 'Už nezobrazovať',
};
