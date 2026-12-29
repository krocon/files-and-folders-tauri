import type {
  FileActionTrigger,
  FileActionModifier,
  FileActionProblemCode,
} from '../../core/fileactions/file-actions.models';
import type { FILE_ACTIONS_EN } from '../../features/fileactions/file-actions-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const fileActions: PartialTranslation<typeof FILE_ACTIONS_EN> = {
  title: 'Akcije dvostrukog klika',
  intro:
    'Šta dvostruki klik na odgovarajuću datoteku radi umjesto njenog otvaranja – sa ili bez pritisnutih tipki (Shift, ⌘/Ctrl, Alt). Važi prvo pravilo odozgo s istim tipkama i odgovarajućim uzorkom. Ništa se ne izvršava kroz shell – svaka riječ naredbe je jedan argument. Naredba radi u pozadini, osim ako izaberete prozor terminala. Odgovarajuća pravila nalaze se i u kontekstnom meniju datoteke (desni klik).',
  rules: 'Pravila',
  noRules: 'Još nema pravila – dodajte ga dugmetom ispod.',
  listHelp: 'Alt+↑/↓ premješta, Delete uklanja.',
  add: 'Dodaj',
  remove: 'Ukloni',
  moveUp: 'Gore',
  moveDown: 'Dolje',
  newPattern: '(bez uzorka)',
  noSelection: 'Izaberite pravilo lijevo ili dodajte novo.',
  trigger: 'Okidač',
  triggers: { doubleClick: 'Dvostruki klik' } as Readonly<Record<FileActionTrigger, string>>,
  keysHeld: 'Pritisnute tipke (ništa označeno = bez tipke)',
  modifierNames: {
    macos: { mod: 'Command', alt: 'Option', shift: 'Shift' },
    other: { mod: '', alt: '', shift: '' },
  } as Readonly<Record<'macos' | 'other', Readonly<Record<FileActionModifier, string>>>>,
  ruleHeading: (keys: string, kind: string, pattern: string) =>
    `${keys ? `${keys} ` : ''}${kind} na ${pattern || '(bez uzorka)'}`,
  shadowed: 'Nikada se ne izvršava: isto pravilo je iznad njega.',
  shadowedHint:
    'Pravilo iznad ima isti okidač, iste tipke i isti uzorak, pa se ovo nikada ne izvršava. Promijenite tipke ili uzorak ili ga uklonite.',
  pattern: 'Uzorak datoteke',
  patternHelp:
    'Naprimjer *.js – više uzoraka odvojite znakom ; ili razmacima, velika i mala slova se ne razlikuju.',
  confirm: 'Pitaj prije pokretanja',
  terminal: 'Pokreni u prozoru terminala',
  command: 'Naredba',
  commandHelp:
    'Naprimjer node %N – pokreće se u fascikli datoteke. %N ili %name ime datoteke · %P%N puna putanja · %O ime bez ekstenzije · %E ekstenzija · %T fascikla drugog panela · %% znak procenta. Navodnici grupiraju riječi.',
  problems: {
    trigger:
      'Ova verzija ne poznaje ovaj okidač ili jednu od njegovih tipki – ponovo izaberite okidač i tipke.',
    pattern: 'Uzorak datoteke je prazan.',
    program: 'Naredba mora početi imenom programa ili apsolutnom putanjom, bez zamjenskih oznaka.',
    params_quote: 'Navodnik u naredbi nije zatvoren.',
    params_files: '%S mora biti zasebna riječ.',
    too_long: 'Naredba ima previše riječi.',
  } as Readonly<Record<FileActionProblemCode, string>>,
  fixProblems: 'Prvo ispravite označena pravila.',
  help: 'Pomoć',
  cancel: 'Otkaži',
  save: 'Sačuvaj',
  saveFailed: (reason: string) => `Čuvanje nije uspjelo: ${reason}`,
  loadFailed: (reason: string) => `Akcije dvostrukog klika nije moguće učitati: ${reason}`,
  confirmTitle: 'Pokrenuti naredbu?',
  confirmRun: 'Pokreni',
  started: (command: string, name: string) => `Pokrenuto: ${command} za ${name}`,
  /** Entry of a rule in the context menu of a matching file and in the command palette. */
  menuRun: (command: string) => `Pokreni: ${command}`,
  helpContent: {
    title: 'Pomoć: akcije dvostrukog klika',
    close: 'Zatvori',
    howHeading: 'Kako radi',
    how: 'Dvostruki klik na datoteku prolazi kroz pravila odozgo. Prvo pravilo s istim pritisnutim tipkama i odgovarajućim uzorkom pokreće svoju naredbu umjesto otvaranja datoteke. Ako nijedno ne odgovara, datoteka se otvara kao i obično – i kad je tipka pritisnuta. Na fascikle, arhive, fascikle na serveru i prikaz duplikata ovo nikada ne utiče, a Enter datoteku uvijek otvara uobičajeno.',
    fieldsHeading: 'Polja',
    fields: [
      {
        term: 'Okidač',
        text: 'Šta aktivira pravilo. Zasad je to dvostruki klik.',
      },
      {
        term: 'Pritisnute tipke',
        text: 'Tipke koje moraju biti pritisnute tokom dvostrukog klika – tačno te: pravilo za Shift+dvostruki klik ne pokreće se na običan dvostruki klik, a pravilo bez tipki ne pokreće se na Shift+dvostruki klik. ⌘ na macOS-u je Ctrl na Windowsu i Linuxu. Ctrl na macOS-u otvara kontekstni meni i zato nije ponuđen. Neka Linux okruženja uz Alt+prevlačenje pomjeraju prozor; tamo Alt+dvostruki klik možda neće stići do aplikacije.',
      },
      {
        term: 'Uzorak datoteke',
        text: 'Poredi se s imenom datoteke: * zamjenjuje bilo koji tekst, ? jedan znak. Više uzoraka: *.js;*.mjs. Velika i mala slova se ne razlikuju.',
      },
      {
        term: 'Pitaj prije pokretanja',
        text: 'Prvo prikazuje naredbu i datoteku. Enter tu znači Otkaži: naredba se pokreće samo crvenim dugmetom.',
      },
      {
        term: 'Pokreni u prozoru terminala',
        text: 'Otvara Terminal (macOS), cmd (Windows) ili vaš terminalski program (Linux; $TERMINAL ima prednost). Vidite izlaz i možete odgovarati na pitanja; nakon toga prozor ostaje otvoren, spreman za unos u fascikli datoteke. Bez ove opcije program radi nevidljivo i javlja se samo neuspjelo pokretanje.',
      },
      {
        term: 'Naredba',
        text: 'Prvo program, zatim njegovi argumenti. Program je ime koje se nalazi u PATH-u ili puna putanja; ~ je vaša lična fascikla. Pokreće se u fascikli datoteke.',
      },
    ],
    placeholdersHeading: 'Zamjenske oznake',
    placeholdersIntro: 'Za datoteku /home/marc/docs/report final.js, uz /backup u drugom panelu:',
    placeholders: [
      'Ime datoteke',
      'Puna putanja',
      'Ime bez ekstenzije',
      'Ekstenzija bez tačke',
      'Fascikla datoteke',
      'Fascikla drugog panela',
      'Znak procenta',
    ],
    placeholdersNote: 'Ime s razmacima ostaje jedan argument, pa mu navodnici ne trebaju.',
    examplesHeading: 'Primjeri',
    examples: [
      'Pokreće skriptu; u prozoru terminala vidite šta ispisuje.',
      'Stalni argument iza datoteke.',
      'Kreira report final.mp3 pored datoteke.',
      'Kopira datoteku u drugi panel.',
    ],
    limitsHeading: 'Ograničenja',
    keysHeading: 'Pritisnute tipke',
    keysExample:
      'Primjer: dva pravila za *.js – Shift+dvostruki klik pokreće node %N u prozoru terminala, ⌘/Ctrl+dvostruki klik pokreće code %N. Dvostruki klik bez tipke nema pravilo i otvara datoteku kao i obično.',
    keysNote:
      'Klik uz ⌘/Ctrl ili Shift označava datoteke. Kad pravilo preuzme dvostruki klik, oznake se vraćaju na stanje prije prvog klika – mogu se nakratko pojaviti.',
    limits:
      'Naredbe se ne izvršavaju kroz shell, pa se |, && i > prosljeđuju kao običan tekst. Za njih napišite malu skriptu i pokrenite nju. Dvostruki navodnici spajaju više riječi u jedan argument. Na Windowsu se dvostruki navodnik ne može proslijediti u prozor terminala.',
  },
};
