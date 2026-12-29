import type {
  FileActionTrigger,
  FileActionModifier,
  FileActionProblemCode,
} from '../../core/fileactions/file-actions.models';
import type { FILE_ACTIONS_EN } from '../../features/fileactions/file-actions-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texts of the double-click actions (design 072). */
export const fileActions: PartialTranslation<typeof FILE_ACTIONS_EN> = {
  title: 'Radnje dvostrukog klika',
  intro:
    'Što dvostruki klik čini s odgovarajućom datotekom umjesto da je otvori – uz pritisnute tipke (Shift, ⌘/Ctrl, Alt) ili bez njih. Vrijedi prvo pravilo odozgo s istim tipkama i odgovarajućim uzorkom. Ništa ne prolazi kroz ljusku – svaka riječ naredbe jedan je argument. Naredba se izvodi u pozadini, osim ako odaberete prozor terminala. Odgovarajuća pravila nalaze se i u kontekstnom izborniku datoteke (desni klik).',
  rules: 'Pravila',
  noRules: 'Još nema pravila – dodajte neko gumbom u nastavku.',
  listHelp: 'Alt+↑/↓ pomiče, Delete uklanja.',
  add: 'Dodaj',
  remove: 'Ukloni',
  moveUp: 'Gore',
  moveDown: 'Dolje',
  newPattern: '(bez uzorka)',
  noSelection: 'Odaberite pravilo lijevo ili dodajte novo.',
  trigger: 'Okidač',
  triggers: { doubleClick: 'Dvostruki klik' } as Readonly<Record<FileActionTrigger, string>>,
  keysHeld: 'Pritisnute tipke (nijedna odabrana = bez tipke)',
  modifierNames: {
    macos: { mod: 'Command', alt: 'Option', shift: 'Shift' },
    other: { mod: '', alt: '', shift: '' },
  } as Readonly<Record<'macos' | 'other', Readonly<Record<FileActionModifier, string>>>>,
  ruleHeading: (keys, kind, pattern) =>
    `${keys ? `${keys} ` : ''}${kind} na ${pattern || '(bez uzorka)'}`,
  shadowed: 'Nikad se ne izvodi: isto pravilo nalazi se iznad njega.',
  shadowedHint:
    'Pravilo iznad ima isti okidač, iste tipke i isti uzorak, pa se ovo nikad ne izvodi. Promijenite tipke ili uzorak ili uklonite pravilo.',
  pattern: 'Uzorak datoteka',
  patternHelp:
    'Na primjer *.js – više uzoraka odvojite znakom ; ili razmacima, velika i mala slova nisu važna.',
  confirm: 'Pitaj prije pokretanja',
  terminal: 'Pokreni u prozoru terminala',
  command: 'Naredba',
  commandHelp:
    'Na primjer node %N – izvodi se u mapi datoteke. %N ili %name naziv datoteke · %P%N puna putanja · %O naziv bez nastavka · %E nastavak · %T mapa drugog panela · %% znak postotka. Navodnici povezuju riječi.',
  problems: {
    trigger:
      'Ova verzija ne poznaje taj okidač ili neku od njegovih tipki – ponovno odaberite okidač i tipke.',
    pattern: 'Uzorak datoteka je prazan.',
    program:
      'Naredba mora početi nazivom programa ili apsolutnom putanjom, bez rezerviranih mjesta.',
    params_quote: 'Navodnik u naredbi nije zatvoren.',
    params_files: '%S mora biti zasebna riječ.',
    too_long: 'Naredba ima previše riječi.',
  } as Readonly<Record<FileActionProblemCode, string>>,
  fixProblems: 'Najprije ispravite označena pravila.',
  help: 'Pomoć',
  cancel: 'Odustani',
  save: 'Spremi',
  saveFailed: (reason) => `Spremanje nije uspjelo: ${reason}`,
  loadFailed: (reason) => `Radnje dvostrukog klika nisu se mogle učitati: ${reason}`,
  confirmTitle: 'Pokrenuti naredbu?',
  confirmRun: 'Pokreni',
  started: (command, name) => `Pokrenuto: ${command} za ${name}`,
  /** Entry of a rule in the context menu of a matching file and in the command palette. */
  menuRun: (command) => `Pokreni: ${command}`,
  helpContent: {
    title: 'Pomoć: radnje dvostrukog klika',
    close: 'Zatvori',
    howHeading: 'Kako radi',
    how: 'Dvostruki klik na datoteku prolazi pravilima odozgo. Prvo pravilo s istim pritisnutim tipkama i odgovarajućim uzorkom pokreće svoju naredbu umjesto da otvori datoteku. Ako nijedno ne odgovara, datoteka se otvara kao i obično – i uz pritisnutu tipku. Mape, arhive, mape na poslužitelju i prikaz duplikata nikad nisu obuhvaćeni, a Enter uvijek otvara datoteku na uobičajen način.',
    fieldsHeading: 'Polja',
    fields: [
      {
        term: 'Okidač',
        text: 'Što pokreće pravilo. Zasad je to dvostruki klik.',
      },
      {
        term: 'Pritisnute tipke',
        text: 'Tipke koje se moraju držati pritisnute tijekom dvostrukog klika – točno te: pravilo za Shift+dvostruki klik ne pokreće se na običan dvostruki klik, a pravilo bez tipki ne pokreće se na Shift+dvostruki klik. ⌘ u sustavu macOS odgovara tipki Ctrl u sustavima Windows i Linux. Ctrl u sustavu macOS otvara kontekstni izbornik i stoga nije ponuđen. Neka Linux okruženja pomiču prozor uz Alt+povlačenje; ondje Alt+dvostruki klik možda neće doći do aplikacije.',
      },
      {
        term: 'Uzorak datoteka',
        text: 'Uspoređuje se s nazivom datoteke: * zamjenjuje bilo koji tekst, ? jedan znak. Više uzoraka: *.js;*.mjs. Velika i mala slova nisu važna.',
      },
      {
        term: 'Pitaj prije pokretanja',
        text: 'Najprije prikazuje naredbu i datoteku. Enter ondje znači Odustani: naredba se pokreće samo crvenim gumbom.',
      },
      {
        term: 'Pokreni u prozoru terminala',
        text: 'Otvara Terminal (macOS), cmd (Windows) ili vaš program terminala (Linux; $TERMINAL ima prednost). Vidite ispis i možete odgovarati na pitanja; prozor nakon toga ostaje otvoren s odzivnikom u mapi datoteke. Bez ove mogućnosti program radi nevidljivo i prijavljuje se samo neuspjelo pokretanje.',
      },
      {
        term: 'Naredba',
        text: 'Najprije program, zatim njegovi argumenti. Program je naziv iz PATH-a ili puna putanja; ~ je vaša osobna mapa. Izvodi se u mapi datoteke.',
      },
    ],
    placeholdersHeading: 'Rezervirana mjesta',
    placeholdersIntro: 'Za datoteku /home/marc/docs/report final.js uz /backup u drugom panelu:',
    placeholders: [
      'Naziv datoteke',
      'Puna putanja',
      'Naziv bez nastavka',
      'Nastavak bez točke',
      'Mapa datoteke',
      'Mapa drugog panela',
      'Znak postotka',
    ],
    placeholdersNote: 'Naziv s razmacima ostaje jedan argument, pa navodnici nisu potrebni.',
    examplesHeading: 'Primjeri',
    examples: [
      'Pokreće skriptu; u prozoru terminala vidite što ispisuje.',
      'Stalni argument nakon datoteke.',
      'Stvara report final.mp3 pokraj datoteke.',
      'Kopira datoteku u drugi panel.',
    ],
    limitsHeading: 'Ograničenja',
    keysHeading: 'Pritisnute tipke',
    keysExample:
      'Primjer: dva pravila za *.js – Shift+dvostruki klik pokreće node %N u prozoru terminala, ⌘/Ctrl+dvostruki klik pokreće code %N. Dvostruki klik bez tipke nema pravilo i otvara datoteku kao i obično.',
    keysNote:
      'Klik uz ⌘/Ctrl ili Shift označava datoteke. Kada pravilo preuzme dvostruki klik, oznake se vraćaju na stanje prije prvog klika – nakratko se mogu vidjeti.',
    limits:
      'Naredbe ne prolaze kroz ljusku, pa se |, && i > prosljeđuju kao običan tekst. Za to napišite malu skriptu i pokrenite nju. Dvostruki navodnici povezuju više riječi u jedan argument. U sustavu Windows dvostruki se navodnik ne može proslijediti u prozor terminala.',
  },
};
