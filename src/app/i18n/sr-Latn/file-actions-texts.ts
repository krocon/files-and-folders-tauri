// Made from ../sr/file-actions-texts.ts by `pnpm i18n:sr-latn` – change the Cyrillic text instead.
import type {
  FileActionTrigger,
  FileActionModifier,
  FileActionProblemCode,
} from '../../core/fileactions/file-actions.models';
import type { FILE_ACTIONS_EN } from '../../features/fileactions/file-actions-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const fileActions: PartialTranslation<typeof FILE_ACTIONS_EN> = {
  title: 'Radnje za dvoklik',
  intro:
    'Šta dvoklik na odgovarajuću datoteku radi umesto da je otvori – sa pritisnutim tasterima ili bez njih (Shift, ⌘/Ctrl, Alt). Važi prvo pravilo odozgo sa istim tasterima i odgovarajućim obrascem. Ništa se ne pokreće kroz ljusku – svaka reč komande je jedan argument. Komanda radi u pozadini, osim ako izaberete prozor terminala. Odgovarajuća pravila su i u kontekstualnom meniju datoteke (desni klik).',
  rules: 'Pravila',
  noRules: 'Još nema pravila – dodajte ga dugmetom ispod.',
  listHelp: 'Alt+↑/↓ pomera, Delete uklanja.',
  add: 'Dodaj',
  remove: 'Ukloni',
  moveUp: 'Nagore',
  moveDown: 'Nadole',
  newPattern: '(nema obrasca)',
  noSelection: 'Izaberite pravilo levo ili dodajte novo.',
  trigger: 'Okidač',
  triggers: { doubleClick: 'Dvoklik' } as Readonly<Record<FileActionTrigger, string>>,
  keysHeld: 'Pritisnuti tasteri (nijedan izabran = bez tastera)',
  modifierNames: {
    macos: { mod: 'Command', alt: 'Option', shift: 'Shift' },
    other: { mod: '', alt: '', shift: '' },
  } as Readonly<Record<'macos' | 'other', Readonly<Record<FileActionModifier, string>>>>,
  ruleHeading: (keys: string, kind: string, pattern: string) =>
    `${keys ? `${keys} ` : ''}${kind} na ${pattern || '(nema obrasca)'}`,
  shadowed: 'Nikada se ne pokreće: isto pravilo stoji iznad njega.',
  shadowedHint:
    'Pravilo iznad ima isti okidač, tastere i obrazac, pa se ovo nikada ne pokreće. Promenite tastere ili obrazac, ili ga uklonite.',
  pattern: 'Obrazac datoteke',
  patternHelp:
    'Na primer *.js – više obrazaca razdvojite znakom ; ili razmacima; velika i mala slova se ne razlikuju.',
  confirm: 'Pitaj pre pokretanja',
  terminal: 'Pokreni u prozoru terminala',
  command: 'Komanda',
  commandHelp:
    'Na primer node %N – pokreće se u fascikli datoteke. %N ili %name ime datoteke · %P%N puna putanja · %O ime bez ekstenzije · %E ekstenzija · %T fascikla drugog panela · %% znak procenta. Navodnici spajaju reči.',
  problems: {
    trigger:
      'Ovaj okidač ili neki od njegovih tastera nepoznat je ovoj verziji – ponovo izaberite okidač i tastere.',
    pattern: 'Obrazac datoteke je prazan.',
    program: 'Komanda mora da počinje imenom programa ili apsolutnom putanjom, bez čuvara mesta.',
    params_quote: 'Navodnik u komandi nije zatvoren.',
    params_files: '%S mora da bude posebna reč.',
    too_long: 'Komanda ima previše reči.',
  } as Readonly<Record<FileActionProblemCode, string>>,
  fixProblems: 'Najpre ispravite označena pravila.',
  help: 'Pomoć',
  cancel: 'Otkaži',
  save: 'Sačuvaj',
  saveFailed: (reason: string) => `Čuvanje nije uspelo: ${reason}`,
  loadFailed: (reason: string) => `Učitavanje radnji za dvoklik nije uspelo: ${reason}`,
  confirmTitle: 'Pokrenuti komandu?',
  confirmRun: 'Pokreni',
  started: (command: string, name: string) => `Pokrenuto: ${command}, za ${name}`,
  menuRun: (command: string) => `Pokreni: ${command}`,
  helpContent: {
    title: 'Pomoć: radnje za dvoklik',
    close: 'Zatvori',
    howHeading: 'Kako radi',
    how: 'Dvoklik na datoteku prolazi kroz pravila odozgo. Prvo sa istim pritisnutim tasterima i odgovarajućim obrascem pokreće svoju komandu umesto da otvori datoteku. Ako nijedno ne odgovara, datoteka se otvara kao i obično – i sa pritisnutim tasterom. To nikada ne važi za fascikle, arhive, fascikle na serveru i prikaz duplikata, a Enter datoteku uvek otvara na uobičajen način.',
    fieldsHeading: 'Polja',
    fields: [
      {
        term: 'Okidač',
        text: 'Ono što pokreće pravilo. Za sada je to dvoklik.',
      },
      {
        term: 'Pritisnuti tasteri',
        text: 'Tasteri koji moraju da budu pritisnuti tokom dvoklika – tačno ti: pravilo za Shift+dvoklik ne radi na običan dvoklik, a pravilo bez tastera ne radi na Shift+dvoklik. ⌘ na sistemu macOS odgovara tasteru Ctrl na sistemima Windows i Linux. Ctrl na sistemu macOS otvara kontekstualni meni, pa zato nije ponuđen. Neka Linux okruženja pomoću Alt+prevlačenje pomeraju prozor; tamo Alt+dvoklik možda neće stići do aplikacije.',
      },
      {
        term: 'Obrazac datoteke',
        text: 'Upoređuje se sa imenom datoteke: * zamenjuje bilo koji tekst, ? jedan znak. Više obrazaca: *.js;*.mjs. Velika i mala slova se ne razlikuju.',
      },
      {
        term: 'Pitaj pre pokretanja',
        text: 'Najpre prikazuje komandu i datoteku. Enter tu znači „Otkaži“: komanda se pokreće samo crvenim dugmetom.',
      },
      {
        term: 'Pokreni u prozoru terminala',
        text: 'Otvara Terminal (macOS), cmd (Windows) ili vaš program za terminal (Linux; $TERMINAL ima prednost). Vidite izlaz i možete da odgovarate na pitanja; posle toga prozor ostaje otvoren sa odzivom u fascikli datoteke. Bez ove opcije program radi nevidljivo, a javlja se samo neuspelo pokretanje.',
      },
      {
        term: 'Komanda',
        text: 'Najpre program, zatim njegovi argumenti. Program je ime koje se nalazi u promenljivoj PATH ili puna putanja; ~ je vaša lična fascikla. Pokreće se u fascikli datoteke.',
      },
    ],
    placeholdersHeading: 'Čuvari mesta',
    placeholdersIntro: 'Za datoteku /home/marc/docs/report final.js i /backup u drugom panelu:',
    placeholders: [
      'Ime datoteke',
      'Puna putanja',
      'Ime bez ekstenzije',
      'Ekstenzija bez tačke',
      'Fascikla datoteke',
      'Fascikla drugog panela',
      'Znak procenta',
    ],
    placeholdersNote: 'Ime sa razmacima ostaje jedan argument, pa mu navodnici nisu potrebni.',
    examplesHeading: 'Primeri',
    examples: [
      'Pokreće skriptu; u prozoru terminala vidite šta ispisuje.',
      'Stalan argument posle datoteke.',
      'Pravi report final.mp3 pored datoteke.',
      'Kopira datoteku u drugi panel.',
    ],
    limitsHeading: 'Ograničenja',
    keysHeading: 'Pritisnuti tasteri',
    keysExample:
      'Primer: dva pravila za *.js – Shift+dvoklik pokreće node %N u prozoru terminala, ⌘/Ctrl+dvoklik pokreće code %N. Dvoklik bez tastera nema pravilo i otvara datoteku kao i obično.',
    keysNote:
      'Klik uz ⌘/Ctrl ili Shift označava datoteke. Kada pravilo preuzme dvoklik, oznake se vraćaju kako su bile pre prvog klika – mogu da se vide na trenutak.',
    limits:
      'Komande se ne pokreću kroz ljusku, pa se |, && i > prosleđuju kao običan tekst. Za to napišite malu skriptu i pokrenite nju. Dvostruki navodnici spajaju više reči u jedan argument. Na sistemu Windows dvostruki navodnik ne može da se prosledi u prozoru terminala.',
  },
};
