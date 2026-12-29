import type { MOLE_EN } from '../../features/mole/mole-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries, form } from './words';

/**
 * Texts of the Mole dialog (design 082). What Mole itself prints (areas, notes, sizes)
 * stays as Mole wrote it – English.
 */
export const mole: PartialTranslation<typeof MOLE_EN> = {
  title: 'Očisti Mac (Mole)',
  checking: 'Traženje programa Mole…',
  unsupported: 'Mole je dostupan samo za macOS.',
  missing: 'Mole nije instaliran.',
  installInfo:
    'Mole je besplatan program za čišćenje Maca (GPL-3.0, autor tw93). Files and Folders može ga instalirati putem Homebrewa iz repozitorija homebrew-core. Ne isporučuje Mole i ne ažurira ga – ažuriranja ostaju na Homebrewu.',
  noBrew:
    'Homebrew nije pronađen, pa se Mole odavde ne može instalirati. Najprije instalirajte Homebrew ili u terminalu pokrenite:',
  install: 'Instaliraj putem Homebrewa',
  homepage: 'Otvori stranicu projekta',
  copyCommand: 'Kopiraj naredbu',
  installing: 'Instaliranje programa Mole putem Homebrewa…',
  tooOld: (version) =>
    version
      ? `Mole ${version} je prestar – Files and Folders treba 1.53.0 ili noviji. Ažurirajte ga u terminalu:`
      : 'Ovaj Mole ne navodi svoju verziju – Files and Folders treba 1.53.0 ili noviji. Ažurirajte ga u terminalu:',
  scanning:
    'Korak 1 od 2 – pretpregled. Mole provjerava što bi se moglo očistiti; još se ništa ne briše.',
  stepsLabel: 'Područja koja je Mole pregledao',
  stepDone: 'gotovo',
  stepRunning: 'u tijeku',
  starting: 'Pokretanje…',
  idle: 'Još nema pretpregleda.',
  makePreview: 'Izradi pretpregled',
  refresh: 'Osvježi pretpregled',
  version: (version) => `Mole ${version}`,
  colSection: 'Područje',
  colPath: 'Putanja',
  colSize: 'Veličina',
  tableLabel: 'Što bi Mole uklonio',
  trashEntries: (n) => `(${entries(n)})`,
  notesTitle: 'Uz to, bez putanje',
  systemSkipped: 'Predmemorije sustava ostaju netaknute (za njih je potreban sudo).',
  summary: (space, items) => `Moguće: ${space} · ${entries(items)}`,
  protectedCount: (n) =>
    `${n} ${form(n, { one: 'uzorak zaštićen', few: 'uzorka zaštićena', other: 'uzoraka zaštićeno' })}`,
  showWhitelist: 'Prikaži popis zaštićenog',
  notRecognised:
    'Files and Folders nije prepoznao format ovog pretpregleda. Ovo je izvorni tekst programa Mole:',
  adminSession:
    'Mole na ovom Macu možda ima administratorski pristup (sudo bez lozinke). Tada bi čistio i predmemorije sustava – Files and Folders to ne radi. Umjesto toga u terminalu pokrenite:',
  reveal: 'Prikaži u panelu',
  protect: 'Zaštiti',
  protectHint:
    '„Zaštiti” dodaje putanju na Moleov popis zaštićenih putanja. Mole tada može zadržati i više od te jedne stavke (mape iznad nje).',
  clean: 'Očisti…',
  close: 'Zatvori',
  cancel: 'Odustani',
  cleaning: 'Korak 2 od 2 – Mole čisti…',
  done: 'Mole je završio.',
  cancelledClean: 'Prekinuto. Što je Mole dotad izbrisao, ostaje izbrisano.',
  newPreview: 'Novi pretpregled',
  retry: 'Pokušaj ponovno',
  failed: 'To nije uspjelo.',
  confirmTitle: 'Očistiti sada?',
  confirmPermanent: 'Mole briše trajno – ne u smeće.',
  confirmTrashCount: (n) => `Mole prazni smeće (${entries(n)}).`,
  confirmTrashMaybe: 'Mole prazni smeće ako dotad ne bude prazno.',
  confirmDecides:
    'Mole pri pokretanju ponovno odlučuje. Može biti više ili manje nego u pretpregledu.',
  confirmTools: 'Mole za to pokreće i druge programe (na primjer Homebrew, npm).',
  confirmSpace: (space) => `Pretpregled je pronašao približno ${space}.`,
  confirmClean: 'Očisti',
};
