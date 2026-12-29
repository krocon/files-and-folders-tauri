import type {
  FileActionTrigger,
  FileActionModifier,
  FileActionProblemCode,
} from '../../core/fileactions/file-actions.models';
import type { FILE_ACTIONS_EN } from '../../features/fileactions/file-actions-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const fileActions: PartialTranslation<typeof FILE_ACTIONS_EN> = {
  title: 'Dobbeltklikshandlinger',
  intro:
    'Hvad et dobbeltklik på en passende fil gør i stedet for at åbne den – med eller uden taster holdt nede (Shift, ⌘/Ctrl, Alt). Den første regel fra oven med de samme taster og et passende mønster vinder. Intet køres gennem en shell – hvert ord i kommandoen er ét argument. Den kører i baggrunden, medmindre du vælger et terminalvindue. Passende regler findes også i filens kontekstmenu (højreklik).',
  rules: 'Regler',
  noRules: 'Ingen regler endnu – tilføj en med knappen nedenfor.',
  listHelp: 'Alt+↑/↓ flytter, Delete fjerner.',
  add: 'Tilføj',
  remove: 'Fjern',
  moveUp: 'Op',
  moveDown: 'Ned',
  newPattern: '(intet mønster)',
  noSelection: 'Vælg en regel til venstre, eller tilføj en.',
  trigger: 'Udløser',
  triggers: { doubleClick: 'Dobbeltklik' } as Readonly<Record<FileActionTrigger, string>>,
  keysHeld: 'Taster holdt nede (ingen valgt = uden tast)',
  modifierNames: {
    macos: { mod: 'Command', alt: 'Option', shift: 'Shift' },
    other: { mod: '', alt: '', shift: '' },
  } as Readonly<Record<'macos' | 'other', Readonly<Record<FileActionModifier, string>>>>,
  ruleHeading: (keys: string, kind: string, pattern: string) =>
    `${keys ? `${keys} ` : ''}${kind} på ${pattern || '(intet mønster)'}`,
  shadowed: 'Kører aldrig: Den samme regel står over den.',
  shadowedHint:
    'En regel ovenover har samme udløser, taster og mønster, så denne kører aldrig. Ændr tasterne eller mønstret, eller fjern den.',
  pattern: 'Filmønster',
  patternHelp:
    'For eksempel *.js – flere adskilles af ; eller mellemrum, der skelnes ikke mellem store og små bogstaver.',
  confirm: 'Spørg før kørsel',
  terminal: 'Kør i et terminalvindue',
  command: 'Kommando',
  commandHelp:
    'For eksempel node %N – kører i filens mappe. %N eller %name filens navn · %P%N fuld sti · %O navn uden filtypenavn · %E filtypenavn · %T det andet panels mappe · %% et procenttegn. Anførselstegn samler ord.',
  problems: {
    trigger:
      'Denne udløser eller en af dens taster er ukendt i denne version – vælg udløser og taster igen.',
    pattern: 'Filmønstret er tomt.',
    program: 'Kommandoen skal begynde med et programnavn eller en absolut sti, uden pladsholdere.',
    params_quote: 'Et anførselstegn i kommandoen er ikke lukket.',
    params_files: '%S skal være et selvstændigt ord.',
    too_long: 'Kommandoen har for mange ord.',
  } as Readonly<Record<FileActionProblemCode, string>>,
  fixProblems: 'Ret først de fremhævede regler.',
  help: 'Hjælp',
  cancel: 'Annullér',
  save: 'Gem',
  saveFailed: (reason: string) => `Kunne ikke gemme: ${reason}`,
  loadFailed: (reason: string) => `Dobbeltklikshandlingerne kunne ikke indlæses: ${reason}`,
  confirmTitle: 'Kør kommando?',
  confirmRun: 'Kør',
  started: (command: string, name: string) => `${command} startet for ${name}`,
  menuRun: (command: string) => `Kør: ${command}`,
  helpContent: {
    title: 'Hjælp: dobbeltklikshandlinger',
    close: 'Luk',
    howHeading: 'Sådan virker det',
    how: 'Et dobbeltklik på en fil gennemgår reglerne fra oven. Den første med de samme taster holdt nede og et passende mønster kører sin kommando i stedet for at åbne filen. Hvis ingen passer, åbnes filen som normalt – også med en tast holdt nede. Mapper, arkiver, servermapper og visningen af dubletter berøres aldrig, og Enter åbner altid filen på normal vis.',
    fieldsHeading: 'Felter',
    fields: [
      {
        term: 'Udløser',
        text: 'Det, der sætter reglen i gang. Indtil videre er det dobbeltklikket.',
      },
      {
        term: 'Taster holdt nede',
        text: 'De taster, der skal holdes nede under dobbeltklikket – præcis disse: En regel for Shift+dobbeltklik kører ikke ved et almindeligt dobbeltklik, og en regel uden taster kører ikke ved Shift+dobbeltklik. ⌘ på macOS er Ctrl på Windows og Linux. Ctrl på macOS åbner kontekstmenuen og tilbydes derfor ikke. Nogle Linux-skriveborde flytter vinduet ved Alt+træk; dér når Alt+dobbeltklik måske ikke frem til appen.',
      },
      {
        term: 'Filmønster',
        text: 'Sammenlignes med filnavnet: * står for en vilkårlig tekst, ? for ét tegn. Flere mønstre: *.js;*.mjs. Der skelnes ikke mellem store og små bogstaver.',
      },
      {
        term: 'Spørg før kørsel',
        text: 'Viser først kommandoen og filen. Enter betyder dér Annullér: Kommandoen kører kun via den røde knap.',
      },
      {
        term: 'Kør i et terminalvindue',
        text: 'Åbner Terminal (macOS), cmd (Windows) eller dit terminalprogram (Linux; $TERMINAL kommer først). Du ser outputtet og kan svare på spørgsmål; bagefter forbliver vinduet åbent med en prompt i filens mappe. Uden denne indstilling kører programmet usynligt, og kun en mislykket start rapporteres.',
      },
      {
        term: 'Kommando',
        text: 'Først programmet, derefter dets argumenter. Programmet er et navn, der findes i PATH, eller en fuld sti; ~ er din hjemmemappe. Det kører i filens mappe.',
      },
    ],
    placeholdersHeading: 'Pladsholdere',
    placeholdersIntro: 'For filen /home/marc/docs/report final.js med /backup i det andet panel:',
    placeholders: [
      'Filens navn',
      'Fuld sti',
      'Navn uden filtypenavn',
      'Filtypenavn uden punktum',
      'Filens mappe',
      'Det andet panels mappe',
      'Et procenttegn',
    ],
    placeholdersNote: 'Et navn med mellemrum forbliver ét argument og kræver ingen anførselstegn.',
    examplesHeading: 'Eksempler',
    examples: [
      'Kører et script; med et terminalvindue ser du, hvad det skriver.',
      'Et fast argument efter filen.',
      'Opretter report final.mp3 ved siden af filen.',
      'Kopierer filen til det andet panel.',
    ],
    limitsHeading: 'Begrænsninger',
    keysHeading: 'Taster holdt nede',
    keysExample:
      'Eksempel: to regler for *.js – Shift+dobbeltklik kører node %N i et terminalvindue, ⌘/Ctrl+dobbeltklik kører code %N. Et dobbeltklik uden tast har ingen regel og åbner filen som normalt.',
    keysNote:
      'Et klik med ⌘/Ctrl eller Shift markerer filer. Når en regel overtager dobbeltklikket, sættes markeringerne tilbage til det, de var før det første klik – de kan ses et øjeblik.',
    limits:
      'Kommandoer køres ikke gennem en shell, så |, && og > sendes videre som almindelig tekst. Til den slags skal du skrive et lille script og køre det. Dobbelte anførselstegn samler flere ord til ét argument. På Windows kan et dobbelt anførselstegn ikke sendes videre i et terminalvindue.',
  },
};
