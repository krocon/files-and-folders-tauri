import type { MOLE_EN } from '../../features/mole/mole-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries, form } from './words';

/** What Mole itself prints (areas, notes, sizes) stays as Mole wrote it – English. */
export const mole: PartialTranslation<typeof MOLE_EN> = {
  title: 'Čišćenje Maca (Mole)',
  checking: 'Traženje programa Mole…',
  unsupported: 'Mole je dostupan samo na macOS-u.',
  missing: 'Mole nije instaliran.',
  installInfo:
    'Mole je besplatan program za čišćenje Maca (GPL-3.0, autor tw93). Files and Folders ga može instalirati pomoću Homebrewa iz homebrew-core. Ne isporučuje ga i ne ažurira – za ažuriranja je zadužen Homebrew.',
  noBrew:
    'Homebrew nije pronađen, pa se Mole odavde ne može instalirati. Prvo instalirajte Homebrew ili pokrenite ovo u terminalu:',
  install: 'Instaliraj pomoću Homebrewa',
  homepage: 'Otvori stranicu projekta',
  copyCommand: 'Kopiraj naredbu',
  installing: 'Instaliranje programa Mole pomoću Homebrewa…',
  tooOld: (version: string | null) =>
    version
      ? `Mole ${version} je prestar – Files and Folders treba 1.53.0 ili noviji. Ažurirajte ga u terminalu:`
      : 'Ovaj Mole ne navodi svoju verziju – Files and Folders treba 1.53.0 ili noviji. Ažurirajte ga u terminalu:',
  scanning:
    'Korak 1 od 2 – pregled. Mole provjerava šta bi se moglo očistiti; još se ništa ne briše.',
  stepsLabel: 'Područja koja je Mole prošao',
  stepDone: 'završeno',
  stepRunning: 'u toku',
  starting: 'Pokretanje…',
  idle: 'Još nema pregleda.',
  makePreview: 'Kreiraj pregled',
  refresh: 'Osvježi pregled',
  version: (version: string) => `Mole ${version}`,
  colSection: 'Područje',
  colPath: 'Putanja',
  colSize: 'Veličina',
  tableLabel: 'Šta bi Mole uklonio',
  trashEntries: (n: number) => `(${entries(n)})`,
  notesTitle: 'Također, bez putanje',
  systemSkipped: 'Sistemske keš memorije ostaju netaknute (za njih je potreban sudo).',
  summary: (space: string, items: number) => `Moguće: ${space} · ${entries(items)}`,
  protectedCount: (n: number) =>
    `${n} ${form(n, {
      one: 'uzorak zaštićen',
      few: 'uzorka zaštićena',
      other: 'uzoraka zaštićeno',
    })}`,
  showWhitelist: 'Prikaži listu zaštićenih stavki',
  notRecognised:
    'Files and Folders nije prepoznao format ovog pregleda. Ovo je izvorni tekst programa Mole:',
  adminSession:
    'Mole na ovom Macu možda ima administratorski pristup (sudo bez lozinke). Tada bi čistio i sistemske keš memorije – Files and Folders to ne radi. Umjesto toga pokrenite ovo u terminalu:',
  reveal: 'Prikaži u panelu',
  protect: 'Zaštiti',
  protectHint:
    '„Zaštiti” dodaje putanju na Moleovu listu zaštićenih stavki. Mole tada može zadržati i više od ove jedne stavke (fascikle iznad nje).',
  clean: 'Očisti…',
  close: 'Zatvori',
  cancel: 'Otkaži',
  cleaning: 'Korak 2 od 2 – Mole čisti…',
  done: 'Mole je završio.',
  cancelledClean: 'Otkazano. Ono što je Mole do tada izbrisao ostaje izbrisano.',
  newPreview: 'Novi pregled',
  retry: 'Pokušaj ponovo',
  failed: 'To nije uspjelo.',
  confirmTitle: 'Očistiti sada?',
  confirmPermanent: 'Mole briše trajno – ne premješta u smeće.',
  confirmTrashCount: (n: number) => `Mole prazni smeće (${entries(n)}).`,
  confirmTrashMaybe: 'Mole prazni smeće, ako do tada ne bude prazno.',
  confirmDecides:
    'Mole pri pokretanju ponovo odlučuje. Može biti izbrisano više ili manje nego u pregledu.',
  confirmTools: 'Mole za to pokreće i druge programe (naprimjer Homebrew, npm).',
  confirmSpace: (space: string) => `Pregled je pronašao oko ${space}.`,
  confirmClean: 'Očisti',
};
