import type {
  FileActionTrigger,
  FileActionModifier,
  FileActionProblemCode,
} from '../../core/fileactions/file-actions.models';
import type { FILE_ACTIONS_EN } from '../../features/fileactions/file-actions-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texts of the double-click actions (design 072). */
export const fileActions: PartialTranslation<typeof FILE_ACTIONS_EN> = {
  title: 'Akcie pri dvojitom kliknutí',
  intro:
    'Čo urobí dvojité kliknutie na zodpovedajúci súbor namiesto jeho otvorenia – s podržanými klávesmi (Shift, ⌘/Ctrl, Alt) alebo bez nich. Platí prvé pravidlo zhora s rovnakými klávesmi a zodpovedajúcim vzorom. Nič sa nespúšťa cez shell – každé slovo príkazu je jeden argument. Príkaz beží na pozadí, ak nevyberiete okno terminálu. Zodpovedajúce pravidlá sú aj v kontextovej ponuke súboru (kliknutie pravým tlačidlom).',
  rules: 'Pravidlá',
  noRules: 'Zatiaľ žiadne pravidlá – pridajte ich tlačidlom nižšie.',
  listHelp: 'Alt+↑/↓ posúva, Delete odoberá.',
  add: 'Pridať',
  remove: 'Odobrať',
  moveUp: 'Nahor',
  moveDown: 'Nadol',
  newPattern: '(bez vzoru)',
  noSelection: 'Vyberte pravidlo vľavo alebo pridajte nové.',
  trigger: 'Spúšťač',
  triggers: { doubleClick: 'Dvojité kliknutie' } as Readonly<Record<FileActionTrigger, string>>,
  keysHeld: 'Podržané klávesy (nič nezaškrtnuté = bez klávesu)',
  modifierNames: {
    macos: { mod: 'Command', alt: 'Option', shift: 'Shift' },
    other: { mod: '', alt: '', shift: '' },
  } as Readonly<Record<'macos' | 'other', Readonly<Record<FileActionModifier, string>>>>,
  ruleHeading: (keys: string, kind: string, pattern: string) =>
    `${keys ? `${keys} ` : ''}${kind} na ${pattern || '(bez vzoru)'}`,
  shadowed: 'Nikdy sa nespustí: rovnaké pravidlo je nad ním.',
  shadowedHint:
    'Pravidlo vyššie má rovnaký spúšťač, klávesy aj vzor, preto sa toto nikdy nespustí. Zmeňte klávesy alebo vzor, prípadne ho odoberte.',
  pattern: 'Vzor súboru',
  patternHelp:
    'Napríklad *.js – viac vzorov oddeľte znakom ; alebo medzerami, na veľkosti písmen nezáleží.',
  confirm: 'Pred spustením sa opýtať',
  terminal: 'Spustiť v okne terminálu',
  command: 'Príkaz',
  commandHelp:
    'Napríklad node %N – beží v priečinku súboru. %N alebo %name názov súboru · %P%N úplná cesta · %O názov bez prípony · %E prípona · %T priečinok druhého panela · %% znak percenta. Úvodzovky spájajú slová.',
  problems: {
    trigger:
      'Tento spúšťač alebo niektorý z jeho klávesov táto verzia nepozná – vyberte spúšťač a klávesy znova.',
    pattern: 'Vzor súboru je prázdny.',
    program:
      'Príkaz sa musí začínať názvom programu alebo absolútnou cestou, bez zástupných znakov.',
    params_quote: 'Úvodzovky v príkaze nie sú ukončené.',
    params_files: '%S musí byť samostatné slovo.',
    too_long: 'Príkaz má príliš veľa slov.',
  } as Readonly<Record<FileActionProblemCode, string>>,
  fixProblems: 'Najprv opravte vyznačené pravidlá.',
  help: 'Pomocník',
  cancel: 'Zrušiť',
  save: 'Uložiť',
  saveFailed: (reason: string) => `Uloženie zlyhalo: ${reason}`,
  loadFailed: (reason: string) => `Akcie pri dvojitom kliknutí sa nepodarilo načítať: ${reason}`,
  confirmTitle: 'Spustiť príkaz?',
  confirmRun: 'Spustiť',
  started: (command: string, name: string) => `Príkaz ${command} spustený pre ${name}`,
  /** Entry of a rule in the context menu of a matching file and in the command palette. */
  menuRun: (command: string) => `Spustiť: ${command}`,
  helpContent: {
    title: 'Pomocník: akcie pri dvojitom kliknutí',
    close: 'Zavrieť',
    howHeading: 'Ako to funguje',
    how: 'Dvojité kliknutie na súbor prechádza pravidlá zhora. Prvé, ktoré má rovnaké podržané klávesy a zodpovedajúci vzor, spustí svoj príkaz namiesto otvorenia súboru. Ak nevyhovuje žiadne, súbor sa otvorí ako obvykle – aj s podržaným klávesom. Priečinkov, archívov, priečinkov na serveri a zobrazenia duplikátov sa to nikdy netýka a Enter otvorí súbor vždy normálne.',
    fieldsHeading: 'Polia',
    fields: [
      {
        term: 'Spúšťač',
        text: 'Čo pravidlo spustí. Zatiaľ je to dvojité kliknutie.',
      },
      {
        term: 'Podržané klávesy',
        text: 'Klávesy, ktoré musia byť pri dvojitom kliknutí podržané – presne tieto: pravidlo pre Shift+dvojité kliknutie sa nespustí pri obyčajnom dvojitom kliknutí a pravidlo bez klávesov sa nespustí pri Shift+dvojitom kliknutí. ⌘ v macOS zodpovedá klávesu Ctrl vo Windows a Linuxe. Ctrl v macOS otvára kontextovú ponuku, preto sa neponúka. Niektoré prostredia Linuxu presúvajú okno pomocou Alt+ťahanie; tam sa Alt+dvojité kliknutie nemusí do aplikácie dostať.',
      },
      {
        term: 'Vzor súboru',
        text: 'Porovnáva sa s názvom súboru: * zastupuje ľubovoľný text, ? jeden znak. Viac vzorov: *.js;*.mjs. Na veľkosti písmen nezáleží.',
      },
      {
        term: 'Pred spustením sa opýtať',
        text: 'Najprv zobrazí príkaz a súbor. Enter tam znamená Zrušiť: príkaz sa spustí iba červeným tlačidlom.',
      },
      {
        term: 'Spustiť v okne terminálu',
        text: 'Otvorí Terminál (macOS), cmd (Windows) alebo váš terminálový program (Linux; prednosť má $TERMINAL). Vidíte výstup a môžete odpovedať na otázky; potom okno zostane otvorené s príkazovým riadkom v priečinku súboru. Bez tejto možnosti program beží neviditeľne a ohlási sa iba neúspešné spustenie.',
      },
      {
        term: 'Príkaz',
        text: 'Najprv program, potom jeho argumenty. Program je názov nájdený v PATH alebo úplná cesta; ~ je váš domovský priečinok. Beží v priečinku súboru.',
      },
    ],
    placeholdersHeading: 'Zástupné znaky',
    placeholdersIntro: 'Pre súbor /home/marc/docs/report final.js a /backup v druhom paneli:',
    placeholders: [
      'Názov súboru',
      'Úplná cesta',
      'Názov bez prípony',
      'Prípona bez bodky',
      'Priečinok súboru',
      'Priečinok druhého panela',
      'Znak percenta',
    ],
    placeholdersNote: 'Názov s medzerami zostáva jedným argumentom, preto nepotrebuje úvodzovky.',
    examplesHeading: 'Príklady',
    examples: [
      'Spustí skript; v okne terminálu vidíte, čo vypisuje.',
      'Pevný argument za súborom.',
      'Vytvorí report final.mp3 vedľa súboru.',
      'Skopíruje súbor do druhého panela.',
    ],
    limitsHeading: 'Obmedzenia',
    keysHeading: 'Podržané klávesy',
    keysExample:
      'Príklad: dve pravidlá pre *.js – Shift+dvojité kliknutie spustí node %N v okne terminálu, ⌘/Ctrl+dvojité kliknutie spustí code %N. Dvojité kliknutie bez klávesu nemá pravidlo a otvorí súbor ako obvykle.',
    keysNote:
      'Kliknutie s ⌘/Ctrl alebo Shift označuje súbory. Keď dvojité kliknutie prevezme pravidlo, označenia sa vrátia do stavu pred prvým kliknutím – na chvíľu sa môžu zobraziť.',
    limits:
      'Príkazy nebežia cez shell, preto sa |, && a > odovzdajú ako obyčajný text. Na také prípady napíšte malý skript a spustite ten. Dvojité úvodzovky spájajú viac slov do jedného argumentu. Vo Windows sa v okne terminálu dvojité úvodzovky odovzdať nedajú.',
  },
};
