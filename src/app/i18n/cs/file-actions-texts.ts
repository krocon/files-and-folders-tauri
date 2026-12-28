import type {
  FileActionTrigger,
  FileActionModifier,
  FileActionProblemCode,
} from '../../core/fileactions/file-actions.models';
import type { FILE_ACTIONS_EN } from '../../features/fileactions/file-actions-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texty akcí při dvojkliku. */
export const fileActions: PartialTranslation<typeof FILE_ACTIONS_EN> = {
  title: 'Akce při dvojkliku',
  intro:
    'Co provede dvojklik na odpovídající soubor místo jeho otevření – s drženými klávesami (Shift, ⌘/Ctrl, Alt) i bez nich. Platí první pravidlo shora se stejnými klávesami a odpovídajícím vzorem. Nic neběží přes shell – každé slovo příkazu je jeden argument. Příkaz běží na pozadí, pokud nezvolíte okno terminálu. Odpovídající pravidla jsou i v místní nabídce souboru (pravé tlačítko).',
  rules: 'Pravidla',
  noRules: 'Zatím žádná pravidla – přidejte je tlačítkem níže.',
  listHelp: 'Alt+↑/↓ přesouvá, Delete odebírá.',
  add: 'Přidat',
  remove: 'Odebrat',
  moveUp: 'Nahoru',
  moveDown: 'Dolů',
  newPattern: '(bez vzoru)',
  noSelection: 'Vyberte pravidlo vlevo nebo nějaké přidejte.',
  trigger: 'Spouštěč',
  triggers: { doubleClick: 'Dvojklik' } as Readonly<Record<FileActionTrigger, string>>,
  keysHeld: 'Držené klávesy (nic nezaškrtnuto = bez klávesy)',
  modifierNames: {
    macos: { mod: 'Command', alt: 'Option', shift: 'Shift' },
    other: { mod: '', alt: '', shift: '' },
  } as Readonly<Record<'macos' | 'other', Readonly<Record<FileActionModifier, string>>>>,
  ruleHeading: (keys: string, kind: string, pattern: string) =>
    `${keys ? `${keys} ` : ''}${kind} na ${pattern || '(bez vzoru)'}`,
  shadowed: 'Nikdy se nespustí: stejné pravidlo je nad ním.',
  shadowedHint:
    'Pravidlo výše má stejný spouštěč, klávesy i vzor, takže toto se nikdy nespustí. Změňte klávesy nebo vzor, nebo ho odeberte.',
  pattern: 'Vzor souboru',
  patternHelp: 'Například *.js – více vzorů oddělte ; nebo mezerami, na velikosti písmen nezáleží.',
  confirm: 'Před spuštěním se zeptat',
  terminal: 'Spustit v okně terminálu',
  command: 'Příkaz',
  commandHelp:
    'Například node %N – běží ve složce souboru. %N nebo %name název souboru · %P%N úplná cesta · %O název bez přípony · %E přípona · %T složka druhého panelu · %% znak procenta. Uvozovky spojují slova.',
  problems: {
    trigger:
      'Tento spouštěč nebo některou z jeho kláves tato verze nezná – vyberte spouštěč a klávesy znovu.',
    pattern: 'Vzor souboru je prázdný.',
    program: 'Příkaz musí začínat názvem programu nebo absolutní cestou, bez zástupných symbolů.',
    params_quote: 'Uvozovka v příkazu není uzavřena.',
    params_files: '%S musí být samostatné slovo.',
    too_long: 'Příkaz má příliš mnoho slov.',
  } as Readonly<Record<FileActionProblemCode, string>>,
  fixProblems: 'Nejprve opravte vyznačená pravidla.',
  help: 'Nápověda',
  cancel: 'Zrušit',
  save: 'Uložit',
  saveFailed: (reason: string) => `Uložení se nezdařilo: ${reason}`,
  loadFailed: (reason: string) => `Akce při dvojkliku se nepodařilo načíst: ${reason}`,
  confirmTitle: 'Spustit příkaz?',
  confirmRun: 'Spustit',
  started: (command: string, name: string) => `${command} – spuštěno pro ${name}`,
  menuRun: (command: string) => `Spustit: ${command}`,
  helpContent: {
    title: 'Nápověda: akce při dvojkliku',
    close: 'Zavřít',
    howHeading: 'Jak to funguje',
    how: 'Dvojklik na soubor prochází pravidla shora. První, které má stejné držené klávesy a odpovídající vzor, spustí svůj příkaz místo otevření souboru. Pokud žádné neodpovídá, soubor se otevře jako obvykle – i s drženou klávesou. Složek, archivů, složek na serveru a zobrazení duplikátů se to nikdy netýká a Enter vždy otevře soubor normálně.',
    fieldsHeading: 'Pole',
    fields: [
      {
        term: 'Spouštěč',
        text: 'Co pravidlo spustí. Zatím je to dvojklik.',
      },
      {
        term: 'Držené klávesy',
        text: 'Klávesy, které musí být při dvojkliku stisknuté – přesně tyto: pravidlo pro Shift+dvojklik se nespustí při prostém dvojkliku a pravidlo bez kláves se nespustí při Shift+dvojkliku. ⌘ v macOS odpovídá klávese Ctrl ve Windows a Linuxu. Ctrl v macOS otevírá místní nabídku, a proto se nenabízí. Některá linuxová prostředí přesouvají okno pomocí Alt+tažení; tam se Alt+dvojklik nemusí k aplikaci dostat.',
      },
      {
        term: 'Vzor souboru',
        text: 'Porovnává se s názvem souboru: * zastupuje libovolný text, ? jeden znak. Více vzorů: *.js;*.mjs. Na velikosti písmen nezáleží.',
      },
      {
        term: 'Před spuštěním se zeptat',
        text: 'Nejprve ukáže příkaz a soubor. Enter tam znamená Zrušit: příkaz se spustí jen červeným tlačítkem.',
      },
      {
        term: 'Spustit v okně terminálu',
        text: 'Otevře Terminál (macOS), cmd (Windows) nebo váš terminálový program (Linux; přednost má $TERMINAL). Vidíte výstup a můžete odpovídat na dotazy; okno pak zůstane otevřené s příkazovým řádkem ve složce souboru. Bez této volby běží program neviditelně a hlásí se jen neúspěšné spuštění.',
      },
      {
        term: 'Příkaz',
        text: 'Nejprve program, pak jeho argumenty. Program je název nalezený v PATH nebo úplná cesta; ~ je vaše domovská složka. Běží ve složce souboru.',
      },
    ],
    placeholdersHeading: 'Zástupné symboly',
    placeholdersIntro:
      'Pro soubor /home/marc/docs/report final.js se složkou /backup v druhém panelu:',
    placeholders: [
      'Název souboru',
      'Úplná cesta',
      'Název bez přípony',
      'Přípona bez tečky',
      'Složka souboru',
      'Složka druhého panelu',
      'Znak procenta',
    ],
    placeholdersNote: 'Název s mezerami zůstává jedním argumentem, uvozovky tedy nepotřebuje.',
    examplesHeading: 'Příklady',
    examples: [
      'Spustí skript; v okně terminálu uvidíte, co vypíše.',
      'Pevný argument za souborem.',
      'Vytvoří vedle souboru report final.mp3.',
      'Zkopíruje soubor do druhého panelu.',
    ],
    limitsHeading: 'Omezení',
    keysHeading: 'Držené klávesy',
    keysExample:
      'Příklad: dvě pravidla pro *.js – Shift+dvojklik spustí node %N v okně terminálu, ⌘/Ctrl+dvojklik spustí code %N. Dvojklik bez klávesy nemá pravidlo a otevře soubor jako obvykle.',
    keysNote:
      'Kliknutí s ⌘/Ctrl nebo Shift označuje soubory. Když dvojklik převezme pravidlo, vrátí se označení do stavu před prvním kliknutím – na okamžik se může objevit.',
    limits:
      'Příkazy neběží přes shell, takže |, && a > se předávají jako prostý text. Pokud je potřebujete, napište malý skript a spusťte ho. Dvojité uvozovky spojují několik slov do jednoho argumentu. Ve Windows nelze v okně terminálu dvojitou uvozovku předat.',
  },
};
