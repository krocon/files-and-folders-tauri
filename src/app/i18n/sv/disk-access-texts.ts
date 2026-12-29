import type { DISK_ACCESS_EN } from '../../features/diskaccess/disk-access-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texts for Full Disk Access on macOS. */
export const diskAccess: PartialTranslation<typeof DISK_ACCESS_EN> = {
  title: 'Full skivtillgång',
  checking: 'Kontrollerar…',
  granted: 'Full skivtillgång är på. macOS frågar inte längre om enskilda mappar.',
  denied:
    'macOS frågar separat för varje skyddad plats – Dokument, Skrivbord, Hämtade filer, externa enheter och nätverksenheter. Frågorna kan inte slås ihop till en. Med full skivtillgång upphör de.',
  unknown: 'Det gick inte att avgöra om full skivtillgång är på.',
  notNeeded:
    'Den här behörigheten finns bara i macOS. Du behöver inte göra något på det här systemet.',
  howTo: 'Så här slår du på det',
  step1: 'Öppna Systeminställningar → Integritet och säkerhet → Full skivtillgång.',
  step2:
    'Slå på ”Files and Folders”. Om appen inte finns i listan lägger du till den med ”+” från Appar (eller från mappen där du startade den).',
  step3: 'Starta om Files and Folders – macOS erbjuder ”Avsluta och öppna igen”.',
  unsigned:
    'macOS knyter behörigheten till appens signatur. Om reglaget återställs efter en uppdatering (till exempel från en äldre osignerad version) tar du bort den gamla posten med ”−”, lägger till den nuvarande appen igen med ”+” och ser till att det inte finns någon gammal kopia kvar i Appar.',
  openFailed: 'Systeminställningar öppnades inte.',
  openSettings: 'Öppna Systeminställningar',
  recheck: 'Kontrollera igen',
  close: 'Stäng',
  hint: 'macOS frågar separat för varje mapp. Med full skivtillgång upphör frågorna.',
  details: 'Detaljer…',
  dismiss: 'Visa inte igen',
};
