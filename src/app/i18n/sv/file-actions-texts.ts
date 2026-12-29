import type {
  FileActionTrigger,
  FileActionModifier,
  FileActionProblemCode,
} from '../../core/fileactions/file-actions.models';
import type { FILE_ACTIONS_EN } from '../../features/fileactions/file-actions-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texts of the double-click actions (design 072). */
export const fileActions: PartialTranslation<typeof FILE_ACTIONS_EN> = {
  title: 'Dubbelklicksåtgärder',
  intro:
    'Vad ett dubbelklick på en matchande fil gör i stället för att öppna den – med eller utan nedtryckta tangenter (Shift, ⌘/Ctrl, Alt). Den första regeln uppifrån med samma tangenter och ett matchande mönster gäller. Inget körs genom ett skal – varje ord i kommandot är ett argument. Kommandot körs i bakgrunden om du inte väljer ett terminalfönster. Matchande regler finns också i filens snabbmeny (högerklick).',
  rules: 'Regler',
  noRules: 'Inga regler än – lägg till en med knappen nedan.',
  listHelp: 'Alt+↑/↓ flyttar, Delete tar bort.',
  add: 'Lägg till',
  remove: 'Ta bort',
  moveUp: 'Upp',
  moveDown: 'Ner',
  newPattern: '(inget mönster)',
  noSelection: 'Välj en regel till vänster eller lägg till en.',
  trigger: 'Utlösare',
  triggers: { doubleClick: 'Dubbelklick' } as Readonly<Record<FileActionTrigger, string>>,
  keysHeld: 'Nedtryckta tangenter (ingen ikryssad = utan tangent)',
  modifierNames: {
    macos: { mod: 'Command', alt: 'Option', shift: 'Shift' },
    other: { mod: '', alt: '', shift: '' },
  } as Readonly<Record<'macos' | 'other', Readonly<Record<FileActionModifier, string>>>>,
  ruleHeading: (keys: string, kind: string, pattern: string) =>
    `${keys ? `${keys} ` : ''}${kind} på ${pattern || '(inget mönster)'}`,
  shadowed: 'Körs aldrig: samma regel finns ovanför.',
  shadowedHint:
    'En regel ovanför har samma utlösare, tangenter och mönster, så den här körs aldrig. Ändra tangenterna eller mönstret, eller ta bort regeln.',
  pattern: 'Filmönster',
  patternHelp:
    'Till exempel *.js – flera åtskilda av ; eller mellanslag, versaler/gemener spelar ingen roll.',
  confirm: 'Fråga före körning',
  terminal: 'Kör i ett terminalfönster',
  command: 'Kommando',
  commandHelp:
    'Till exempel node %N – körs i filens mapp. %N eller %name filens namn · %P%N fullständig sökväg · %O namn utan filtillägg · %E filtillägg · %T den andra panelens mapp · %% ett procenttecken. Citattecken håller ihop ord.',
  problems: {
    trigger:
      'Utlösaren eller någon av dess tangenter är okänd för den här versionen – välj utlösare och tangenter på nytt.',
    pattern: 'Filmönstret är tomt.',
    program:
      'Kommandot måste börja med ett programnamn eller en absolut sökväg, utan platshållare.',
    params_quote: 'Ett citattecken i kommandot är inte avslutat.',
    params_files: '%S måste vara ett eget ord.',
    too_long: 'Kommandot har för många ord.',
  } as Readonly<Record<FileActionProblemCode, string>>,
  fixProblems: 'Rätta de markerade reglerna först.',
  help: 'Hjälp',
  cancel: 'Avbryt',
  save: 'Spara',
  saveFailed: (reason: string) => `Det gick inte att spara: ${reason}`,
  loadFailed: (reason: string) => `Det gick inte att läsa in dubbelklicksåtgärderna: ${reason}`,
  confirmTitle: 'Vill du köra kommandot?',
  confirmRun: 'Kör',
  started: (command: string, name: string) => `${command} har startats för ${name}`,
  /** Entry of a rule in the context menu of a matching file and in the command palette. */
  menuRun: (command: string) => `Kör: ${command}`,
  helpContent: {
    title: 'Hjälp: dubbelklicksåtgärder',
    close: 'Stäng',
    howHeading: 'Så fungerar det',
    how: 'Ett dubbelklick på en fil går igenom reglerna uppifrån. Den första med samma nedtryckta tangenter och ett matchande mönster kör sitt kommando i stället för att öppna filen. Om ingen matchar öppnas filen som vanligt – även med en nedtryckt tangent. Mappar, arkiv, servermappar och dubblettvyn påverkas aldrig, och Enter öppnar alltid filen som vanligt.',
    fieldsHeading: 'Fält',
    fields: [
      {
        term: 'Utlösare',
        text: 'Det som sätter igång regeln. Tills vidare är det dubbelklicket.',
      },
      {
        term: 'Nedtryckta tangenter',
        text: 'De tangenter som måste hållas nedtryckta under dubbelklicket – exakt dessa: en regel för Shift+dubbelklick körs inte vid ett vanligt dubbelklick, och en regel utan tangenter körs inte vid Shift+dubbelklick. ⌘ i macOS motsvarar Ctrl i Windows och Linux. Ctrl öppnar snabbmenyn i macOS och kan därför inte väljas. Vissa Linux-skrivbord flyttar fönstret med Alt+dra; där når Alt+dubbelklick kanske inte appen.',
      },
      {
        term: 'Filmönster',
        text: 'Jämförs med filnamnet: * står för valfri text, ? för ett tecken. Flera mönster: *.js;*.mjs. Versaler och gemener spelar ingen roll.',
      },
      {
        term: 'Fråga före körning',
        text: 'Visar kommandot och filen först. Enter betyder Avbryt där: kommandot körs bara med den röda knappen.',
      },
      {
        term: 'Kör i ett terminalfönster',
        text: 'Öppnar Terminal (macOS), cmd (Windows) eller ditt terminalprogram (Linux; $TERMINAL går först). Du ser utdata och kan svara på frågor; efteråt förblir fönstret öppet med en prompt i filens mapp. Utan det här alternativet körs programmet osynligt och bara en misslyckad start rapporteras.',
      },
      {
        term: 'Kommando',
        text: 'Först programmet, sedan dess argument. Programmet är ett namn som finns i PATH eller en fullständig sökväg; ~ är din hemmapp. Det körs i filens mapp.',
      },
    ],
    placeholdersHeading: 'Platshållare',
    placeholdersIntro: 'För filen /home/marc/docs/report final.js med /backup i den andra panelen:',
    placeholders: [
      'Filens namn',
      'Fullständig sökväg',
      'Namn utan filtillägg',
      'Filtillägg utan punkten',
      'Filens mapp',
      'Den andra panelens mapp',
      'Ett procenttecken',
    ],
    placeholdersNote: 'Ett namn med mellanslag förblir ett argument och behöver inga citattecken.',
    examplesHeading: 'Exempel',
    examples: [
      'Kör ett skript; med ett terminalfönster ser du vad det skriver ut.',
      'Ett fast argument efter filen.',
      'Skapar report final.mp3 bredvid filen.',
      'Kopierar filen till den andra panelen.',
    ],
    limitsHeading: 'Begränsningar',
    keysHeading: 'Nedtryckta tangenter',
    keysExample:
      'Exempel: två regler för *.js – Shift+dubbelklick kör node %N i ett terminalfönster, ⌘/Ctrl+dubbelklick kör code %N. Ett dubbelklick utan tangent har ingen regel och öppnar filen som vanligt.',
    keysNote:
      'Ett klick med ⌘/Ctrl eller Shift markerar filer. När en regel tar hand om dubbelklicket återställs markeringarna till hur de var före det första klicket – de kan synas ett ögonblick.',
    limits:
      'Kommandon körs inte genom ett skal, så |, && och > skickas vidare som vanlig text. Skriv ett litet skript för sådant och kör skriptet. Dubbla citattecken samlar flera ord till ett argument. I Windows kan ett dubbelt citattecken inte skickas vidare i ett terminalfönster.',
  },
};
