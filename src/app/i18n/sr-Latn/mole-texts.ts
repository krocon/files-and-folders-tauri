// Made from ../sr/mole-texts.ts by `pnpm i18n:sr-latn` – change the Cyrillic text instead.
import type { MOLE_EN } from '../../features/mole/mole-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries, form } from './words';

export const mole: PartialTranslation<typeof MOLE_EN> = {
  title: 'Čišćenje računara Mac (Mole)',
  checking: 'Traženje programa Mole…',
  unsupported: 'Mole je dostupan samo na sistemu macOS.',
  missing: 'Mole nije instaliran.',
  installInfo:
    'Mole je besplatan program za čišćenje računara Mac (GPL-3.0, autor tw93). Files and Folders može da ga instalira pomoću programa Homebrew iz homebrew-core. Ne isporučuje Mole i ne ažurira ga – za ažuriranja je zadužen Homebrew.',
  noBrew:
    'Homebrew nije pronađen, pa Mole ne može da se instalira odavde. Najpre instalirajte Homebrew ili pokrenite ovo u terminalu:',
  install: 'Instaliraj pomoću Homebrew',
  homepage: 'Otvori stranicu projekta',
  copyCommand: 'Kopiraj komandu',
  installing: 'Instaliranje programa Mole pomoću programa Homebrew…',
  tooOld: (version: string | null) =>
    version
      ? `Mole ${version} je prestar – programu Files and Folders je potrebna verzija 1.53.0 ili novija. Ažurirajte ga u terminalu:`
      : 'Ovaj Mole ne navodi svoju verziju – programu Files and Folders je potrebna verzija 1.53.0 ili novija. Ažurirajte ga u terminalu:',
  scanning: 'Korak 1 od 2 – pregled. Mole traži šta bi moglo da se počisti; još se ništa ne briše.',
  stepsLabel: 'Oblasti kroz koje je Mole prošao',
  stepDone: 'završeno',
  stepRunning: 'u toku',
  starting: 'Pokretanje…',
  idle: 'Još nema pregleda.',
  makePreview: 'Napravi pregled',
  refresh: 'Osveži pregled',
  version: (version: string) => `Mole ${version}`,
  colSection: 'Oblast',
  colPath: 'Putanja',
  colSize: 'Veličina',
  tableLabel: 'Šta bi Mole uklonio',
  trashEntries: (n: number) => `(${entries(n)})`,
  notesTitle: 'Takođe, bez putanje',
  systemSkipped: 'Sistemske keš datoteke ostaju netaknute (za njih je potreban sudo).',
  summary: (space: string, items: number) => `Moguće: ${space} · ${entries(items)}`,
  protectedCount: (n: number) =>
    `${n} ${form(n, {
      one: 'zaštićen obrazac',
      few: 'zaštićena obrasca',
      other: 'zaštićenih obrazaca',
    })}`,
  showWhitelist: 'Prikaži listu zaštićenih',
  notRecognised:
    'Files and Folders nije prepoznao format ovog pregleda. Ovo je izvorni tekst programa Mole:',
  adminSession:
    'Mole možda ima administratorski pristup na ovom računaru (sudo bez lozinke). Tada bi počistio i sistemske keš datoteke – Files and Folders to ne radi. Umesto toga pokrenite ovo u terminalu:',
  reveal: 'Prikaži u panelu',
  protect: 'Zaštiti',
  protectHint:
    '„Zaštiti“ dodaje putanju na listu zaštićenih putanja programa Mole (whitelist). Mole tada može da zadrži i više od ove jedne stavke (fascikle iznad nje).',
  clean: 'Počisti…',
  close: 'Zatvori',
  cancel: 'Otkaži',
  cleaning: 'Korak 2 od 2 – Mole čisti…',
  done: 'Mole je završio.',
  cancelledClean: 'Otkazano. Ono što je Mole do tada izbrisao ostaje izbrisano.',
  newPreview: 'Novi pregled',
  retry: 'Pokušaj ponovo',
  failed: 'To nije uspelo.',
  confirmTitle: 'Počistiti sada?',
  confirmPermanent: 'Mole briše trajno – ne u korpu za otpatke.',
  confirmTrashCount: (n: number) => `Mole prazni korpu za otpatke (${entries(n)}).`,
  confirmTrashMaybe: 'Mole prazni korpu za otpatke, ako tada ne bude prazna.',
  confirmDecides:
    'Mole ponovo odlučuje kada se pokrene. Može da bude više ili manje nego u pregledu.',
  confirmTools: 'Mole za ovo pokreće i druge programe (na primer Homebrew, npm).',
  confirmSpace: (space: string) => `Pregled je pronašao oko ${space}.`,
  confirmClean: 'Počisti',
};
