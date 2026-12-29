import type { DISK_ACCESS_EN } from '../../features/diskaccess/disk-access-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texty k plnému přístupu k disku v macOS. */
export const diskAccess: PartialTranslation<typeof DISK_ACCESS_EN> = {
  title: 'Plný přístup k disku',
  checking: 'Kontrola…',
  granted: 'Plný přístup k disku je zapnutý. macOS se už na jednotlivé složky neptá.',
  denied:
    'macOS se ptá zvlášť na každé chráněné místo – Dokumenty, Plocha, Stahování, externí a síťové disky. Tyto dotazy nelze spojit do jednoho. S plným přístupem k disku přestanou.',
  unknown: 'Nepodařilo se zjistit, zda je plný přístup k disku zapnutý.',
  notNeeded: 'Toto oprávnění existuje jen v macOS. V tomto systému není třeba nic dělat.',
  howTo: 'Jak ho zapnout',
  step1: 'Otevřete Nastavení systému → Soukromí a zabezpečení → Plný přístup k disku.',
  step2:
    'Zapněte „Files and Folders“. Pokud v seznamu není, přidejte aplikaci tlačítkem „+“ ze složky Aplikace (nebo ze složky, odkud jste ji spustili).',
  step3: 'Restartujte Files and Folders – macOS nabídne „Ukončit a znovu spustit“.',
  unsigned:
    'macOS váže oprávnění na podpis aplikace. Pokud se přepínač po aktualizaci vypne (například po starší nepodepsané verzi), odeberte starou položku tlačítkem „−“, přidejte současnou aplikaci znovu tlačítkem „+“ a ujistěte se, že ve složce Aplikace nezůstala zastaralá kopie.',
  openFailed: 'Nastavení systému se neotevřelo.',
  openSettings: 'Otevřít Nastavení systému',
  recheck: 'Zkontrolovat znovu',
  close: 'Zavřít',
  hint: 'macOS se ptá na každou složku zvlášť. Plný přístup k disku tyto dotazy ukončí.',
  details: 'Podrobnosti…',
  dismiss: 'Příště nezobrazovat',
};
