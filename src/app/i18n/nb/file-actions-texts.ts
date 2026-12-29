import type {
  FileActionTrigger,
  FileActionModifier,
  FileActionProblemCode,
} from '../../core/fileactions/file-actions.models';
import type { FILE_ACTIONS_EN } from '../../features/fileactions/file-actions-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const fileActions: PartialTranslation<typeof FILE_ACTIONS_EN> = {
  title: 'Dobbeltklikkhandlinger',
  intro:
    'Hva et dobbeltklikk på en fil som passer, gjør i stedet for å åpne den – med eller uten taster som holdes nede (Shift, ⌘/Ctrl, Alt). Den første regelen ovenfra med de samme tastene og et mønster som passer, vinner. Ingenting kjøres gjennom et skall – hvert ord i kommandoen er ett argument. Kommandoen kjører i bakgrunnen med mindre du velger et terminalvindu. Regler som passer, står også i kontekstmenyen for filen (høyreklikk).',
  rules: 'Regler',
  noRules: 'Ingen regler ennå – legg til en med knappen nedenfor.',
  listHelp: 'Alt+↑/↓ flytter, Delete fjerner.',
  add: 'Legg til',
  remove: 'Fjern',
  moveUp: 'Opp',
  moveDown: 'Ned',
  newPattern: '(ikke noe mønster)',
  noSelection: 'Velg en regel til venstre eller legg til en.',
  trigger: 'Utløser',
  triggers: { doubleClick: 'Dobbeltklikk' } as Readonly<Record<FileActionTrigger, string>>,
  keysHeld: 'Taster som holdes nede (ingen avkrysset = uten tast)',
  modifierNames: {
    macos: { mod: 'Command', alt: 'Option', shift: 'Shift' },
    other: { mod: '', alt: '', shift: '' },
  } as Readonly<Record<'macos' | 'other', Readonly<Record<FileActionModifier, string>>>>,
  ruleHeading: (keys: string, kind: string, pattern: string) =>
    `${keys ? `${keys} ` : ''}${kind} på ${pattern || '(ikke noe mønster)'}`,
  shadowed: 'Kjører aldri: den samme regelen står over den.',
  shadowedHint:
    'En regel lenger opp har samme utløser, taster og mønster, så denne kjører aldri. Endre tastene eller mønsteret, eller fjern den.',
  pattern: 'Filmønster',
  patternHelp:
    'For eksempel *.js – flere skilles med ; eller mellomrom, store og små bokstaver spiller ingen rolle.',
  confirm: 'Spør før kjøring',
  terminal: 'Kjør i et terminalvindu',
  command: 'Kommando',
  commandHelp:
    'For eksempel node %N – kjører i mappen til filen. %N eller %name navnet på filen · %P%N fullstendig bane · %O navn uten filendelse · %E filendelse · %T mappen i det andre panelet · %% et prosenttegn. Anførselstegn grupperer ord.',
  problems: {
    trigger:
      'Denne utløseren eller en av tastene er ukjent for denne versjonen – velg utløser og taster på nytt.',
    pattern: 'Filmønsteret er tomt.',
    program: 'Kommandoen må begynne med et programnavn eller en absolutt bane, uten plassholdere.',
    params_quote: 'Et anførselstegn i kommandoen er ikke avsluttet.',
    params_files: '%S må være et eget ord.',
    too_long: 'Kommandoen har for mange ord.',
  } as Readonly<Record<FileActionProblemCode, string>>,
  fixProblems: 'Rett opp de markerte reglene først.',
  help: 'Hjelp',
  cancel: 'Avbryt',
  save: 'Lagre',
  saveFailed: (reason: string) => `Lagringen mislyktes: ${reason}`,
  loadFailed: (reason: string) => `Kunne ikke laste inn dobbeltklikkhandlingene: ${reason}`,
  confirmTitle: 'Kjøre kommandoen?',
  confirmRun: 'Kjør',
  started: (command: string, name: string) => `${command} er startet for ${name}`,
  menuRun: (command: string) => `Kjør: ${command}`,
  helpContent: {
    title: 'Hjelp: dobbeltklikkhandlinger',
    close: 'Lukk',
    howHeading: 'Slik virker det',
    how: 'Et dobbeltklikk på en fil går gjennom reglene ovenfra. Den første med de samme tastene holdt nede og et mønster som passer, kjører kommandoen sin i stedet for å åpne filen. Hvis ingen passer, åpnes filen som vanlig – også når en tast holdes nede. Mapper, arkiver, servermapper og duplikatvisningen berøres aldri, og Enter åpner alltid filen på vanlig måte.',
    fieldsHeading: 'Felter',
    fields: [
      {
        term: 'Utløser',
        text: 'Det som setter i gang regelen. Foreløpig er dette dobbeltklikket.',
      },
      {
        term: 'Taster som holdes nede',
        text: 'Tastene som må holdes nede under dobbeltklikket – nøyaktig disse: en regel for Shift+dobbeltklikk kjører ikke ved et vanlig dobbeltklikk, og en regel uten taster kjører ikke ved Shift+dobbeltklikk. ⌘ på macOS er Ctrl på Windows og Linux. Ctrl på macOS åpner kontekstmenyen og tilbys derfor ikke. Noen Linux-skrivebord flytter vinduet med Alt+dra; der når Alt+dobbeltklikk kanskje ikke fram til appen.',
      },
      {
        term: 'Filmønster',
        text: 'Sammenlignes med filnavnet: * står for hvilken som helst tekst, ? for ett tegn. Flere mønstre: *.js;*.mjs. Store og små bokstaver spiller ingen rolle.',
      },
      {
        term: 'Spør før kjøring',
        text: 'Viser kommandoen og filen først. Enter betyr Avbryt der: kommandoen kjører bare med den røde knappen.',
      },
      {
        term: 'Kjør i et terminalvindu',
        text: 'Åpner Terminal (macOS), cmd (Windows) eller terminalprogrammet ditt (Linux; $TERMINAL kommer først). Du ser utdataene og kan svare på spørsmål; etterpå forblir vinduet åpent med en ledetekst i mappen til filen. Uten dette valget kjører programmet usynlig, og bare en mislykket start blir rapportert.',
      },
      {
        term: 'Kommando',
        text: 'Først programmet, deretter argumentene. Programmet er et navn som finnes i PATH, eller en fullstendig bane; ~ er hjemmemappen din. Det kjører i mappen til filen.',
      },
    ],
    placeholdersHeading: 'Plassholdere',
    placeholdersIntro: 'For filen /home/marc/docs/report final.js med /backup i det andre panelet:',
    placeholders: [
      'Navnet på filen',
      'Fullstendig bane',
      'Navn uten filendelse',
      'Filendelse uten punktum',
      'Mappen til filen',
      'Mappen i det andre panelet',
      'Et prosenttegn',
    ],
    placeholdersNote:
      'Et navn med mellomrom forblir ett argument, så det trenger ingen anførselstegn.',
    examplesHeading: 'Eksempler',
    examples: [
      'Kjører et skript; med et terminalvindu ser du hva det skriver ut.',
      'Et fast argument etter filen.',
      'Oppretter report final.mp3 ved siden av filen.',
      'Kopierer filen til det andre panelet.',
    ],
    limitsHeading: 'Begrensninger',
    keysHeading: 'Taster som holdes nede',
    keysExample:
      'Eksempel: to regler for *.js – Shift+dobbeltklikk kjører node %N i et terminalvindu, ⌘/Ctrl+dobbeltklikk kjører code %N. Et dobbeltklikk uten tast har ingen regel og åpner filen som vanlig.',
    keysNote:
      'Et klikk med ⌘/Ctrl eller Shift merker filer. Når en regel tar dobbeltklikket, settes merkingen tilbake slik den var før det første klikket – den kan synes et øyeblikk.',
    limits:
      'Kommandoer kjøres ikke gjennom et skall, så |, && og > sendes videre som vanlig tekst. Skriv et lite skript for slikt, og kjør skriptet. Doble anførselstegn samler flere ord i ett argument. På Windows kan et dobbelt anførselstegn ikke sendes videre i et terminalvindu.',
  },
};
