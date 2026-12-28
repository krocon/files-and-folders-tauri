import type {
  FileActionTrigger,
  FileActionModifier,
  FileActionProblemCode,
} from '../../core/fileactions/file-actions.models';
import type { FILE_ACTIONS_EN } from '../../features/fileactions/file-actions-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const fileActions: PartialTranslation<typeof FILE_ACTIONS_EN> = {
  title: 'Acțiuni la dublu clic',
  intro:
    'Ce face un dublu clic pe un fișier potrivit în loc să-l deschidă – cu sau fără taste ținute apăsate (Shift, ⌘/Ctrl, Alt). Contează prima regulă de sus cu aceleași taste și un model potrivit. Nimic nu trece printr-un shell – fiecare cuvânt al comenzii este un argument. Comanda rulează în fundal, dacă nu alegeți o fereastră de terminal. Regulile potrivite apar și în meniul contextual al fișierului (clic dreapta).',
  rules: 'Reguli',
  noRules: 'Nicio regulă încă – adăugați una cu butonul de mai jos.',
  listHelp: 'Alt+↑/↓ mută, Delete elimină.',
  add: 'Adaugă',
  remove: 'Elimină',
  moveUp: 'Sus',
  moveDown: 'Jos',
  newPattern: '(fără model)',
  noSelection: 'Alegeți o regulă din stânga sau adăugați una.',
  trigger: 'Declanșator',
  triggers: { doubleClick: 'Dublu clic' } as Readonly<Record<FileActionTrigger, string>>,
  keysHeld: 'Taste ținute apăsate (niciuna bifată = fără tastă)',
  modifierNames: {
    macos: { mod: 'Command', alt: 'Option', shift: 'Shift' },
    other: { mod: '', alt: '', shift: '' },
  } as Readonly<Record<'macos' | 'other', Readonly<Record<FileActionModifier, string>>>>,
  ruleHeading: (keys: string, kind: string, pattern: string) =>
    `${keys ? `${keys} ` : ''}${kind} pe ${pattern || '(fără model)'}`,
  shadowed: 'Nu rulează niciodată: aceeași regulă se află mai sus.',
  shadowedHint:
    'O regulă de mai sus are același declanșator, aceleași taste și același model, așa că aceasta nu rulează niciodată. Schimbați tastele sau modelul ori eliminați regula.',
  pattern: 'Model de fișier',
  patternHelp:
    'De exemplu *.js – mai multe se separă prin ; sau spații, majusculele/minusculele nu contează.',
  confirm: 'Întreabă înainte de rulare',
  terminal: 'Rulează într-o fereastră de terminal',
  command: 'Comandă',
  commandHelp:
    'De exemplu node %N – rulează în dosarul fișierului. %N sau %name numele fișierului · %P%N calea completă · %O numele fără extensie · %E extensia · %T dosarul din celălalt panou · %% semnul procent. Ghilimelele grupează cuvinte.',
  problems: {
    trigger:
      'Acest declanșator sau una dintre tastele lui nu este cunoscută în această versiune – alegeți din nou declanșatorul și tastele.',
    pattern: 'Modelul de fișier este gol.',
    program:
      'Comanda trebuie să înceapă cu numele unui program sau cu o cale absolută, fără substituenți.',
    params_quote: 'O pereche de ghilimele din comandă nu este închisă.',
    params_files: '%S trebuie să fie un cuvânt separat.',
    too_long: 'Comanda are prea multe cuvinte.',
  } as Readonly<Record<FileActionProblemCode, string>>,
  fixProblems: 'Corectați mai întâi regulile evidențiate.',
  help: 'Ajutor',
  cancel: 'Anulează',
  save: 'Salvează',
  saveFailed: (reason: string) => `Salvarea a eșuat: ${reason}`,
  loadFailed: (reason: string) => `Acțiunile la dublu clic nu au putut fi încărcate: ${reason}`,
  confirmTitle: 'Rulați comanda?',
  confirmRun: 'Rulează',
  started: (command: string, name: string) => `${command} a pornit pentru ${name}`,
  menuRun: (command: string) => `Rulează: ${command}`,
  helpContent: {
    title: 'Ajutor: acțiuni la dublu clic',
    close: 'Închide',
    howHeading: 'Cum funcționează',
    how: 'Un dublu clic pe un fișier parcurge regulile de sus în jos. Prima regulă cu aceleași taste ținute apăsate și cu un model potrivit își rulează comanda în loc să deschidă fișierul. Dacă nu se potrivește niciuna, fișierul se deschide ca de obicei – chiar și cu o tastă apăsată. Dosarele, arhivele, dosarele de pe servere și vizualizarea duplicatelor nu sunt afectate niciodată, iar Enter deschide întotdeauna fișierul în mod normal.',
    fieldsHeading: 'Câmpuri',
    fields: [
      {
        term: 'Declanșator',
        text: 'Ce pornește regula. Deocamdată este dublul clic.',
      },
      {
        term: 'Taste ținute apăsate',
        text: 'Tastele care trebuie ținute apăsate în timpul dublului clic – exact acestea: o regulă pentru Shift+dublu clic nu rulează la un dublu clic simplu, iar o regulă fără taste nu rulează la Shift+dublu clic. ⌘ pe macOS este Ctrl pe Windows și Linux. Ctrl pe macOS deschide meniul contextual și de aceea nu este oferit. Unele medii desktop Linux mută fereastra la Alt+tragere; acolo este posibil ca Alt+dublu clic să nu ajungă la aplicație.',
      },
      {
        term: 'Model de fișier',
        text: 'Se compară cu numele fișierului: * ține locul oricărui text, ? al unui singur caracter. Mai multe modele: *.js;*.mjs. Majusculele și minusculele nu contează.',
      },
      {
        term: 'Întreabă înainte de rulare',
        text: 'Afișează mai întâi comanda și fișierul. Acolo, Enter înseamnă Anulează: comanda rulează doar prin butonul roșu.',
      },
      {
        term: 'Rulează într-o fereastră de terminal',
        text: 'Deschide Terminal (macOS), cmd (Windows) sau programul dvs. de terminal (Linux; $TERMINAL are prioritate). Vedeți ieșirea și puteți răspunde la întrebări; apoi fereastra rămâne deschisă, cu un prompt în dosarul fișierului. Fără această opțiune, programul rulează invizibil și se raportează doar o pornire eșuată.',
      },
      {
        term: 'Comandă',
        text: 'Mai întâi programul, apoi argumentele lui. Programul este un nume găsit în PATH sau o cale completă; ~ este dosarul personal. Rulează în dosarul fișierului.',
      },
    ],
    placeholdersHeading: 'Substituenți',
    placeholdersIntro:
      'Pentru fișierul /home/marc/docs/report final.js, cu /backup în celălalt panou:',
    placeholders: [
      'Numele fișierului',
      'Calea completă',
      'Numele fără extensie',
      'Extensia fără punct',
      'Dosarul fișierului',
      'Dosarul din celălalt panou',
      'Semnul procent',
    ],
    placeholdersNote:
      'Un nume cu spații rămâne un singur argument, deci nu are nevoie de ghilimele.',
    examplesHeading: 'Exemple',
    examples: [
      'Rulează un script; cu o fereastră de terminal vedeți ce afișează.',
      'Un argument fix după fișier.',
      'Creează report final.mp3 lângă fișier.',
      'Copiază fișierul în celălalt panou.',
    ],
    limitsHeading: 'Limite',
    keysHeading: 'Taste ținute apăsate',
    keysExample:
      'Exemplu: două reguli pentru *.js – Shift+dublu clic rulează node %N într-o fereastră de terminal, ⌘/Ctrl+dublu clic rulează code %N. Un dublu clic fără tastă nu are nicio regulă și deschide fișierul ca de obicei.',
    keysNote:
      'Un clic cu ⌘/Ctrl sau Shift selectează fișiere. Când o regulă preia dublul clic, selecția revine la starea de dinaintea primului clic – ea poate fi vizibilă pentru o clipă.',
    limits:
      'Comenzile nu trec printr-un shell, așa că |, && și > sunt transmise ca text simplu. Pentru ele, scrieți un mic script și rulați scriptul. Ghilimelele duble grupează mai multe cuvinte într-un singur argument. Pe Windows, ghilimelele duble nu pot fi transmise într-o fereastră de terminal.',
  },
};
