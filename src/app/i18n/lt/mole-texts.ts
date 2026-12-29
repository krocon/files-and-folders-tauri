import type { MOLE_EN } from '../../features/mole/mole-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries, form } from './words';

export const mole: PartialTranslation<typeof MOLE_EN> = {
  title: 'Išvalyti „Mac“ (Mole)',
  checking: 'Ieškoma Mole…',
  unsupported: 'Mole veikia tik macOS.',
  missing: 'Mole neįdiegta.',
  installInfo:
    'Mole – nemokama „Mac“ valymo programa (GPL-3.0, autorius tw93). „Files and Folders“ gali ją įdiegti su Homebrew iš homebrew-core. Mole nėra „Files and Folders“ dalis ir ši programa jos nenaujina – naujinimus tvarko Homebrew.',
  noBrew:
    'Homebrew nerasta, todėl iš čia įdiegti Mole negalima. Pirma įdiekite Homebrew arba terminale įvykdykite:',
  install: 'Įdiegti su Homebrew',
  homepage: 'Atidaryti projekto puslapį',
  copyCommand: 'Kopijuoti komandą',
  installing: 'Mole diegiama su Homebrew…',
  tooOld: (version: string | null) =>
    version
      ? `Mole ${version} per sena – „Files and Folders“ reikia 1.53.0 arba naujesnės. Atnaujinkite terminale:`
      : 'Ši Mole nenurodo savo versijos – „Files and Folders“ reikia 1.53.0 arba naujesnės. Atnaujinkite terminale:',
  scanning:
    '1 žingsnis iš 2 – peržiūra. Mole ieško, ką būtų galima išvalyti; kol kas niekas neištrinama.',
  stepsLabel: 'Sritys, kurias Mole jau patikrino',
  stepDone: 'baigta',
  stepRunning: 'vykdoma',
  starting: 'Paleidžiama…',
  idle: 'Peržiūros dar nėra.',
  makePreview: 'Sukurti peržiūrą',
  refresh: 'Atnaujinti peržiūrą',
  version: (version: string) => `Mole ${version}`,
  colSection: 'Sritis',
  colPath: 'Kelias',
  colSize: 'Dydis',
  tableLabel: 'Ką Mole ištrintų',
  trashEntries: (n: number) => `(${entries(n)})`,
  notesTitle: 'Taip pat, be kelio',
  systemSkipped: 'Sistemos podėliai neliečiami (jiems reikia sudo).',
  summary: (space: string, items: number) => `Galima atlaisvinti: ${space} · ${entries(items)}`,
  protectedCount: (n: number) =>
    `${n} ${form(n, {
      one: 'apsaugotas šablonas',
      few: 'apsaugoti šablonai',
      other: 'apsaugotų šablonų',
    })}`,
  showWhitelist: 'Rodyti apsaugos sąrašą',
  notRecognised: '„Files and Folders“ neatpažino šios peržiūros formato. Tai pačios Mole tekstas:',
  adminSession:
    'Mole šiame „Mac“ gali turėti administratoriaus teises (sudo be slaptažodžio). Tada ji valytų ir sistemos podėlius – „Files and Folders“ to nedaro. Vietoj to terminale įvykdykite:',
  reveal: 'Rodyti skydelyje',
  protect: 'Apsaugoti',
  protectHint:
    '„Apsaugoti“ įtraukia kelią į Mole apsaugos sąrašą (whitelist). Tada Mole gali palikti daugiau nei šį vieną elementą (ir aukščiau esančius aplankus).',
  clean: 'Išvalyti…',
  close: 'Uždaryti',
  cancel: 'Atšaukti',
  cleaning: '2 žingsnis iš 2 – Mole valo…',
  done: 'Mole baigė.',
  cancelledClean: 'Atšaukta. Tai, ką Mole iki tol ištrynė, lieka ištrinta.',
  newPreview: 'Nauja peržiūra',
  retry: 'Bandyti dar kartą',
  failed: 'Nepavyko.',
  confirmTitle: 'Išvalyti dabar?',
  confirmPermanent: 'Mole ištrina visam laikui – ne į šiukšlinę.',
  confirmTrashCount: (n: number) => `Mole ištuštins šiukšlinę (${entries(n)}).`,
  confirmTrashMaybe: 'Mole ištuštins šiukšlinę, jei ji tuo metu nebus tuščia.',
  confirmDecides:
    'Vykdoma Mole sprendžia iš naujo. Ištrinta gali būti daugiau arba mažiau nei peržiūroje.',
  confirmTools: 'Tam Mole paleidžia ir kitas programas (pavyzdžiui, Homebrew, npm).',
  confirmSpace: (space: string) => `Peržiūroje rasta maždaug ${space}.`,
  confirmClean: 'Išvalyti',
};
