import type { FILE_ACTIONS_EN } from '../../features/fileactions/file-actions-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const fileActions: PartialTranslation<typeof FILE_ACTIONS_EN> = {
  title: 'Dejanja ob dvokliku',
  intro:
    'Kaj naredi dvoklik na ustrezno datoteko, namesto da bi jo odprl – s pritisnjenimi tipkami (Shift, ⌘/Ctrl, Alt) ali brez njih. Velja prvo pravilo z vrha, ki ima iste tipke in ustrezen vzorec. Nič se ne izvede prek lupine – vsaka beseda ukaza je en argument. Ukaz se izvede v ozadju, razen če izberete okno terminala. Ustrezna pravila so tudi v priročnem meniju datoteke (desni klik).',
  rules: 'Pravila',
  noRules: 'Pravil še ni – dodajte ga s spodnjim gumbom.',
  listHelp: 'Alt+↑/↓ premakne, Delete odstrani.',
  add: 'Dodaj',
  remove: 'Odstrani',
  moveUp: 'Gor',
  moveDown: 'Dol',
  newPattern: '(brez vzorca)',
  noSelection: 'Na levi izberite pravilo ali dodajte novo.',
  trigger: 'Sprožilec',
  triggers: { doubleClick: 'Dvoklik' },
  keysHeld: 'Pritisnjene tipke (nič označeno = brez tipke)',
  modifierNames: {
    macos: { mod: 'Command', alt: 'Option', shift: 'Shift' },
    other: { mod: '', alt: '', shift: '' },
  },
  ruleHeading: (keys, kind, pattern) =>
    `${keys ? `${keys} ` : ''}${kind} na ${pattern || '(brez vzorca)'}`,
  shadowed: 'Se nikoli ne izvede: enako pravilo je višje.',
  shadowedHint:
    'Višje pravilo ima isti sprožilec, iste tipke in isti vzorec, zato se to nikoli ne izvede. Spremenite tipke ali vzorec ali pa pravilo odstranite.',
  pattern: 'Vzorec datotek',
  patternHelp: 'Na primer *.js – več vzorcev ločite s ; ali presledki, velikost črk ni pomembna.',
  confirm: 'Vprašaj pred zagonom',
  terminal: 'Zaženi v oknu terminala',
  command: 'Ukaz',
  commandHelp:
    'Na primer node %N – izvede se v mapi datoteke. %N ali %name ime datoteke · %P%N polna pot · %O ime brez končnice · %E končnica · %T mapa drugega podokna · %% znak za odstotek. Narekovaji združijo besede.',
  problems: {
    trigger:
      'Ta različica ne pozna tega sprožilca ali ene od njegovih tipk – znova izberite sprožilec in tipke.',
    pattern: 'Vzorec datotek je prazen.',
    program: 'Ukaz se mora začeti z imenom programa ali absolutno potjo, brez ograd.',
    params_quote: 'Narekovaj v ukazu ni zaključen.',
    params_files: '%S mora biti samostojna beseda.',
    too_long: 'Ukaz ima preveč besed.',
  },
  fixProblems: 'Najprej popravite označena pravila.',
  help: 'Pomoč',
  cancel: 'Prekliči',
  save: 'Shrani',
  saveFailed: (reason) => `Shranjevanje ni uspelo: ${reason}`,
  loadFailed: (reason) => `Dejanj ob dvokliku ni bilo mogoče naložiti: ${reason}`,
  confirmTitle: 'Želite zagnati ukaz?',
  confirmRun: 'Zaženi',
  started: (command, name) => `Ukaz ${command} zagnan za ${name}`,
  menuRun: (command) => `Zaženi: ${command}`,
  helpContent: {
    title: 'Pomoč: dejanja ob dvokliku',
    close: 'Zapri',
    howHeading: 'Kako deluje',
    how: 'Dvoklik na datoteko preveri pravila od vrha navzdol. Prvo pravilo z enakimi pritisnjenimi tipkami in ustreznim vzorcem izvede svoj ukaz, namesto da bi se datoteka odprla. Če ne ustreza nobeno, se datoteka odpre kot običajno – tudi s pritisnjeno tipko. Pravila nikoli ne veljajo za mape, arhive, mape na strežniku in pogled dvojnikov, Enter pa datoteko vedno odpre običajno.',
    fieldsHeading: 'Polja',
    fields: [
      {
        term: 'Sprožilec',
        text: 'Kar sproži pravilo. Za zdaj je to dvoklik.',
      },
      {
        term: 'Pritisnjene tipke',
        text: 'Tipke, ki morajo biti pritisnjene med dvoklikom – natanko te: pravilo za Shift+dvoklik se ne izvede ob navadnem dvokliku in pravilo brez tipk se ne izvede ob Shift+dvokliku. ⌘ v sistemu macOS je Ctrl v sistemih Windows in Linux. Ctrl v sistemu macOS odpre priročni meni, zato ni na voljo. Nekatera namizja v Linuxu ob Alt+vlečenju premaknejo okno; tam Alt+dvoklik morda ne doseže aplikacije.',
      },
      {
        term: 'Vzorec datotek',
        text: 'Primerja se z imenom datoteke: * pomeni poljubno besedilo, ? en znak. Več vzorcev: *.js;*.mjs. Velikost črk ni pomembna.',
      },
      {
        term: 'Vprašaj pred zagonom',
        text: 'Najprej pokaže ukaz in datoteko. Enter tam pomeni preklic: ukaz se zažene samo z rdečim gumbom.',
      },
      {
        term: 'Zaženi v oknu terminala',
        text: 'Odpre Terminal (macOS), cmd (Windows) ali vaš terminalski program (Linux; najprej $TERMINAL). Vidite izpis in lahko odgovarjate na vprašanja; okno nato ostane odprto s pozivnikom v mapi datoteke. Brez te možnosti program teče nevidno in sporoči se samo neuspešen zagon.',
      },
      {
        term: 'Ukaz',
        text: 'Najprej program, nato njegovi argumenti. Program je ime, ki ga je mogoče najti v PATH, ali polna pot; ~ je vaša domača mapa. Izvede se v mapi datoteke.',
      },
    ],
    placeholdersHeading: 'Ograde',
    placeholdersIntro:
      'Za datoteko /home/marc/docs/report final.js in mapo /backup v drugem podoknu:',
    placeholders: [
      'Ime datoteke',
      'Polna pot',
      'Ime brez končnice',
      'Končnica brez pike',
      'Mapa datoteke',
      'Mapa drugega podokna',
      'Znak za odstotek',
    ],
    placeholdersNote: 'Ime s presledki ostane en argument, zato ne potrebuje narekovajev.',
    examplesHeading: 'Primeri',
    examples: [
      'Zažene skript; v oknu terminala vidite, kaj izpiše.',
      'Stalen argument za datoteko.',
      'Ustvari report final.mp3 poleg datoteke.',
      'Kopira datoteko v drugo podokno.',
    ],
    limitsHeading: 'Omejitve',
    keysHeading: 'Pritisnjene tipke',
    keysExample:
      'Primer: dve pravili za *.js – Shift+dvoklik zažene node %N v oknu terminala, ⌘/Ctrl+dvoklik zažene code %N. Dvoklik brez tipke nima pravila in datoteko odpre kot običajno.',
    keysNote:
      'Klik s ⌘/Ctrl ali Shift označi datoteke. Če dvoklik prevzame pravilo, se označitve povrnejo v stanje pred prvim klikom – za trenutek so lahko vidne.',
    limits:
      'Ukazi se ne izvajajo prek lupine, zato se |, && in > posredujejo kot navadno besedilo. Zanje napišite kratek skript in zaženite skript. Dvojni narekovaji združijo več besed v en argument. V sistemu Windows dvojnega narekovaja ni mogoče posredovati v okno terminala.',
  },
};
