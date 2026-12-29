import type {
  FileActionTrigger,
  FileActionModifier,
  FileActionProblemCode,
} from '../../core/fileactions/file-actions.models';
import type { FILE_ACTIONS_EN } from '../../features/fileactions/file-actions-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const fileActions: PartialTranslation<typeof FILE_ACTIONS_EN> = {
  title: 'Dubbelklikacties',
  intro:
    'Wat een dubbelklik op een passend bestand doet in plaats van het te openen – met of zonder ingedrukte toetsen (Shift, ⌘/Ctrl, Alt). De eerste regel van boven met dezelfde toetsen en een passend patroon wint. Niets loopt via een shell – elk woord van de opdracht is één argument. De opdracht draait op de achtergrond, tenzij je een terminalvenster kiest. Passende regels staan ook in het contextmenu van het bestand (rechtsklik).',
  rules: 'Regels',
  noRules: 'Nog geen regels – voeg er een toe met de knop hieronder.',
  listHelp: 'Alt+↑/↓ verplaatst, Delete verwijdert.',
  add: 'Toevoegen',
  remove: 'Verwijderen',
  moveUp: 'Omhoog',
  moveDown: 'Omlaag',
  newPattern: '(geen patroon)',
  noSelection: 'Kies links een regel of voeg er een toe.',
  trigger: 'Trigger',
  triggers: { doubleClick: 'Dubbelklik' } as Readonly<Record<FileActionTrigger, string>>,
  keysHeld: 'Ingedrukte toetsen (niets aangevinkt = zonder toets)',
  modifierNames: {
    macos: { mod: 'Command', alt: 'Option', shift: 'Shift' },
    other: { mod: '', alt: '', shift: '' },
  } as Readonly<Record<'macos' | 'other', Readonly<Record<FileActionModifier, string>>>>,
  ruleHeading: (keys: string, kind: string, pattern: string) =>
    `${keys ? `${keys} ` : ''}${kind} op ${pattern || '(geen patroon)'}`,
  shadowed: 'Wordt nooit uitgevoerd: dezelfde regel staat erboven.',
  shadowedHint:
    'Een regel hierboven heeft dezelfde trigger, toetsen en hetzelfde patroon, dus deze wordt nooit uitgevoerd. Wijzig de toetsen of het patroon, of verwijder de regel.',
  pattern: 'Bestandspatroon',
  patternHelp:
    'Bijvoorbeeld *.js – meerdere gescheiden door ; of spaties, hoofdletters of kleine letters maken niet uit.',
  confirm: 'Vragen vóór uitvoeren',
  terminal: 'Uitvoeren in een terminalvenster',
  command: 'Opdracht',
  commandHelp:
    'Bijvoorbeeld node %N – draait in de map van het bestand. %N of %name naam van het bestand · %P%N volledig pad · %O naam zonder extensie · %E extensie · %T map van het andere paneel · %% een procentteken. Aanhalingstekens voegen woorden samen.',
  problems: {
    trigger:
      'Deze trigger of een van de toetsen is onbekend in deze versie – kies de trigger en de toetsen opnieuw.',
    pattern: 'Het bestandspatroon is leeg.',
    program:
      'De opdracht moet beginnen met een programmanaam of een absoluut pad, zonder plaatsaanduidingen.',
    params_quote: 'Een aanhalingsteken in de opdracht is niet gesloten.',
    params_files: '%S moet een apart woord zijn.',
    too_long: 'De opdracht heeft te veel woorden.',
  } as Readonly<Record<FileActionProblemCode, string>>,
  fixProblems: 'Corrigeer eerst de gemarkeerde regels.',
  help: 'Help',
  cancel: 'Annuleren',
  save: 'Opslaan',
  saveFailed: (reason: string) => `Opslaan mislukt: ${reason}`,
  loadFailed: (reason: string) => `De dubbelklikacties kunnen niet worden geladen: ${reason}`,
  confirmTitle: 'Opdracht uitvoeren?',
  confirmRun: 'Uitvoeren',
  started: (command: string, name: string) => `${command} gestart voor ${name}`,
  menuRun: (command: string) => `Uitvoeren: ${command}`,
  helpContent: {
    title: 'Help: dubbelklikacties',
    close: 'Sluiten',
    howHeading: 'Hoe het werkt',
    how: 'Een dubbelklik op een bestand doorloopt de regels van boven naar beneden. De eerste met dezelfde ingedrukte toetsen en een passend patroon voert zijn opdracht uit in plaats van het bestand te openen. Past er geen, dan wordt het bestand gewoon geopend – ook met een ingedrukte toets. Mappen, archieven, servermappen en de weergave met duplicaten vallen er nooit onder, en Enter opent het bestand altijd normaal.',
    fieldsHeading: 'Velden',
    fields: [
      {
        term: 'Trigger',
        text: 'Wat de regel in gang zet. Voorlopig is dat de dubbelklik.',
      },
      {
        term: 'Ingedrukte toetsen',
        text: 'De toetsen die tijdens de dubbelklik ingedrukt moeten zijn – precies deze: een regel voor Shift+dubbelklik werkt niet bij een gewone dubbelklik, en een regel zonder toetsen werkt niet bij Shift+dubbelklik. ⌘ op macOS is Ctrl op Windows en Linux. Ctrl opent op macOS het contextmenu en wordt daarom niet aangeboden. Sommige Linux-bureaubladen verplaatsen het venster met Alt+slepen; daar bereikt Alt+dubbelklik de app mogelijk niet.',
      },
      {
        term: 'Bestandspatroon',
        text: 'Wordt vergeleken met de bestandsnaam: * staat voor willekeurige tekst, ? voor één teken. Meerdere patronen: *.js;*.mjs. Hoofdletters en kleine letters maken niet uit.',
      },
      {
        term: 'Vragen vóór uitvoeren',
        text: 'Toont eerst de opdracht en het bestand. Enter betekent daar Annuleren: de opdracht wordt alleen via de rode knop uitgevoerd.',
      },
      {
        term: 'Uitvoeren in een terminalvenster',
        text: 'Opent Terminal (macOS), cmd (Windows) of je terminalprogramma (Linux; $TERMINAL gaat voor). Je ziet de uitvoer en kunt vragen beantwoorden; daarna blijft het venster open met een prompt in de map van het bestand. Zonder deze optie draait het programma onzichtbaar en wordt alleen een mislukte start gemeld.',
      },
      {
        term: 'Opdracht',
        text: 'Eerst het programma, dan de argumenten. Het programma is een naam die in PATH wordt gevonden of een volledig pad; ~ is je thuismap. Het draait in de map van het bestand.',
      },
    ],
    placeholdersHeading: 'Plaatsaanduidingen',
    placeholdersIntro:
      'Voor het bestand /home/marc/docs/report final.js met /backup in het andere paneel:',
    placeholders: [
      'Naam van het bestand',
      'Volledig pad',
      'Naam zonder extensie',
      'Extensie zonder de punt',
      'Map van het bestand',
      'Map van het andere paneel',
      'Een procentteken',
    ],
    placeholdersNote:
      'Een naam met spaties blijft één argument en heeft dus geen aanhalingstekens nodig.',
    examplesHeading: 'Voorbeelden',
    examples: [
      'Voert een script uit; met een terminalvenster zie je wat het afdrukt.',
      'Een vast argument na het bestand.',
      'Maakt report final.mp3 naast het bestand.',
      'Kopieert het bestand naar het andere paneel.',
    ],
    limitsHeading: 'Beperkingen',
    keysHeading: 'Ingedrukte toetsen',
    keysExample:
      'Voorbeeld: twee regels voor *.js – Shift+dubbelklik voert node %N uit in een terminalvenster, ⌘/Ctrl+dubbelklik voert code %N uit. Een dubbelklik zonder toets heeft geen regel en opent het bestand zoals gewoonlijk.',
    keysNote:
      'Een klik met ⌘/Ctrl of Shift markeert bestanden. Neemt een regel de dubbelklik over, dan worden de markeringen hersteld zoals ze vóór de eerste klik waren – ze kunnen even zichtbaar zijn.',
    limits:
      'Opdrachten lopen niet via een shell, dus |, && en > worden als gewone tekst doorgegeven. Schrijf daarvoor een klein script en voer dat uit. Dubbele aanhalingstekens voegen meerdere woorden samen tot één argument. Op Windows kan een dubbel aanhalingsteken in een terminalvenster niet worden doorgegeven.',
  },
};
