import type {
  FileActionTrigger,
  FileActionModifier,
  FileActionProblemCode,
} from '../../core/fileactions/file-actions.models';
import type { FILE_ACTIONS_EN } from '../../features/fileactions/file-actions-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const fileActions: PartialTranslation<typeof FILE_ACTIONS_EN> = {
  title: 'Dupla kattintás műveletei',
  intro:
    'Mit tegyen a dupla kattintás egy illeszkedő fájlon a megnyitás helyett – lenyomva tartott billentyűkkel (Shift, ⌘/Ctrl, Alt) vagy azok nélkül. Felülről az első olyan szabály érvényes, amelynek azonosak a billentyűi és illeszkedik a mintája. Semmi sem fut shellen keresztül – a parancs minden szava egy argumentum. A háttérben fut, hacsak nem választ terminálablakot. Az illeszkedő szabályok a fájl helyi menüjében is megtalálhatók (jobb kattintás).',
  rules: 'Szabályok',
  noRules: 'Még nincsenek szabályok – az alábbi gombbal adhat hozzá egyet.',
  listHelp: 'Alt+↑/↓: áthelyezés, Delete: eltávolítás.',
  add: 'Hozzáadás',
  remove: 'Eltávolítás',
  moveUp: 'Fel',
  moveDown: 'Le',
  newPattern: '(nincs minta)',
  noSelection: 'Válasszon egy szabályt a bal oldalon, vagy adjon hozzá egyet.',
  trigger: 'Kiváltó',
  triggers: { doubleClick: 'Dupla kattintás' } as Readonly<Record<FileActionTrigger, string>>,
  keysHeld: 'Lenyomva tartott billentyűk (egy sincs bejelölve = billentyű nélkül)',
  modifierNames: {
    macos: { mod: 'Command', alt: 'Option', shift: 'Shift' },
    other: { mod: '', alt: '', shift: '' },
  } as Readonly<Record<'macos' | 'other', Readonly<Record<FileActionModifier, string>>>>,
  ruleHeading: (keys: string, kind: string, pattern: string) =>
    `${keys ? `${keys} ` : ''}${kind}: ${pattern || '(nincs minta)'}`,
  shadowed: 'Soha nem fut le: ugyanez a szabály feljebb is szerepel.',
  shadowedHint:
    'Egy feljebb lévő szabálynak ugyanaz a kiváltója, a billentyűi és a mintája, ezért ez soha nem fut le. Módosítsa a billentyűket vagy a mintát, vagy távolítsa el a szabályt.',
  pattern: 'Fájlminta',
  patternHelp:
    'Például *.js – több minta pontosvesszővel vagy szóközzel elválasztva; a kis- és nagybetűk nem számítanak.',
  confirm: 'Kérdezzen rá futtatás előtt',
  terminal: 'Futtatás terminálablakban',
  command: 'Parancs',
  commandHelp:
    'Például node %N – a fájl mappájában fut. %N vagy %name: a fájl neve · %P%N: teljes útvonal · %O: név kiterjesztés nélkül · %E: kiterjesztés · %T: a másik panel mappája · %%: százalékjel. Az idézőjelek egybefogják a szavakat.',
  problems: {
    trigger:
      'Ez a verzió nem ismeri ezt a kiváltót vagy valamelyik billentyűjét – válassza ki újra a kiváltót és a billentyűket.',
    pattern: 'A fájlminta üres.',
    program:
      'A parancsnak programnévvel vagy abszolút útvonallal kell kezdődnie, helyőrzők nélkül.',
    params_quote: 'A parancsban egy idézőjel nincs lezárva.',
    params_files: 'A %S csak önálló szó lehet.',
    too_long: 'A parancs túl sok szóból áll.',
  } as Readonly<Record<FileActionProblemCode, string>>,
  fixProblems: 'Előbb javítsa a megjelölt szabályokat.',
  help: 'Súgó',
  cancel: 'Mégse',
  save: 'Mentés',
  saveFailed: (reason: string) => `A mentés nem sikerült: ${reason}`,
  loadFailed: (reason: string) => `A dupla kattintás műveleteit nem sikerült betölteni: ${reason}`,
  confirmTitle: 'Futtatja a parancsot?',
  confirmRun: 'Futtatás',
  started: (command: string, name: string) => `${command} elindítva, fájl: ${name}`,
  menuRun: (command: string) => `Futtatás: ${command}`,
  helpContent: {
    title: 'Súgó: dupla kattintás műveletei',
    close: 'Bezárás',
    howHeading: 'Hogyan működik',
    how: 'Egy fájlra duplán kattintva a program felülről lefelé végigmegy a szabályokon. Az első, amelynél ugyanazok a billentyűk vannak lenyomva és illeszkedik a minta, a fájl megnyitása helyett lefuttatja a parancsát. Ha egyik sem illeszkedik, a fájl a szokásos módon nyílik meg – lenyomva tartott billentyűvel is. A mappákra, az archívumokra, a kiszolgálók mappáira és a duplikátumok nézetére mindez soha nem vonatkozik, az Enter pedig mindig a szokásos módon nyitja meg a fájlt.',
    fieldsHeading: 'Mezők',
    fields: [
      {
        term: 'Kiváltó',
        text: 'Ami a szabályt működésbe hozza. Egyelőre ez a dupla kattintás.',
      },
      {
        term: 'Lenyomva tartott billentyűk',
        text: 'Azok a billentyűk, amelyeket a dupla kattintás közben lenyomva kell tartani – pontosan ezeket: a Shift+dupla kattintáshoz tartozó szabály sima dupla kattintásra nem fut le, a billentyű nélküli szabály pedig Shift+dupla kattintásra nem. A macOS ⌘ billentyűje Windowson és Linuxon a Ctrl. A macOS rendszeren a Ctrl a helyi menüt nyitja meg, ezért nem választható. Néhány Linux-asztalon az Alt+húzás az ablakot mozgatja; ott az Alt+dupla kattintás esetleg nem jut el az alkalmazáshoz.',
      },
      {
        term: 'Fájlminta',
        text: 'A fájlnévvel hasonlítja össze: a * tetszőleges szöveget, a ? egyetlen karaktert jelent. Több minta: *.js;*.mjs. A kis- és nagybetűk nem számítanak.',
      },
      {
        term: 'Kérdezzen rá futtatás előtt',
        text: 'Előbb megmutatja a parancsot és a fájlt. Az Enter itt a Mégse gombot jelenti: a parancs csak a piros gombbal indul el.',
      },
      {
        term: 'Futtatás terminálablakban',
        text: 'Megnyitja a Terminált (macOS), a cmd ablakot (Windows) vagy az Ön terminálprogramját (Linux; a $TERMINAL az első). Látja a kimenetet, és válaszolhat a kérdésekre; utána az ablak nyitva marad, a parancssor a fájl mappájában áll. E beállítás nélkül a program láthatatlanul fut, és csak a sikertelen indításról érkezik értesítés.',
      },
      {
        term: 'Parancs',
        text: 'Elöl a program, utána az argumentumai. A program egy a PATH-ban megtalálható név vagy teljes útvonal; a ~ a saját mappát jelenti. A fájl mappájában fut.',
      },
    ],
    placeholdersHeading: 'Helyőrzők',
    placeholdersIntro:
      'A /home/marc/docs/report final.js fájlra, ha a másik panelen a /backup látható:',
    placeholders: [
      'A fájl neve',
      'Teljes útvonal',
      'Név kiterjesztés nélkül',
      'Kiterjesztés pont nélkül',
      'A fájl mappája',
      'A másik panel mappája',
      'Százalékjel',
    ],
    placeholdersNote:
      'A szóközt tartalmazó név egyetlen argumentum marad, nem kell hozzá idézőjel.',
    examplesHeading: 'Példák',
    examples: [
      'Lefuttat egy szkriptet; terminálablakban látható, mit ír ki.',
      'Rögzített argumentum a fájl után.',
      'Létrehozza a report final.mp3 fájlt a fájl mellett.',
      'A fájlt a másik panelre másolja.',
    ],
    limitsHeading: 'Korlátok',
    keysHeading: 'Lenyomva tartott billentyűk',
    keysExample:
      'Példa: két szabály a *.js mintához – a Shift+dupla kattintás a node %N parancsot futtatja terminálablakban, a ⌘/Ctrl+dupla kattintás a code %N parancsot. A billentyű nélküli dupla kattintáshoz nincs szabály, ezért a fájl a szokásos módon nyílik meg.',
    keysNote:
      'A ⌘/Ctrl vagy Shift billentyűvel végzett kattintás fájlokat jelöl ki. Ha egy szabály veszi át a dupla kattintást, a kijelölés visszaáll az első kattintás előtti állapotra – egy pillanatra azért látszódhat.',
    limits:
      'A parancsok nem shellen keresztül futnak, ezért a |, a && és a > egyszerű szövegként adódik át. Ilyenkor írjon egy kis szkriptet, és azt futtassa. A dupla idézőjelek több szót fognak egyetlen argumentumba. Windowson a dupla idézőjel terminálablakban nem adható át.',
  },
};
