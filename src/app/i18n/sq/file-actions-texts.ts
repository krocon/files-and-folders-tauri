import type {
  FileActionTrigger,
  FileActionModifier,
  FileActionProblemCode,
} from '../../core/fileactions/file-actions.models';
import type { FILE_ACTIONS_EN } from '../../features/fileactions/file-actions-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const fileActions: PartialTranslation<typeof FILE_ACTIONS_EN> = {
  title: 'Veprimet e klikimit të dyfishtë',
  intro:
    'Çfarë bën klikimi i dyfishtë mbi një skedar që përputhet, në vend që ta hapë – me ose pa taste të mbajtura shtypur (Shift, ⌘/Ctrl, Alt). Fiton rregulli i parë nga lart me të njëjtat taste dhe me model që përputhet. Asgjë nuk kalon përmes një shell-i – çdo fjalë e komandës është një argument. Komanda ekzekutohet në sfond, përveç nëse zgjidhni një dritare terminali. Rregullat që përputhen gjenden edhe në menynë e kontekstit të skedarit (klikimi i djathtë).',
  rules: 'Rregullat',
  noRules: 'Ende nuk ka rregulla – shtoni një me butonin më poshtë.',
  listHelp: 'Alt+↑/↓ lëviz, Delete heq.',
  add: 'Shto',
  remove: 'Hiq',
  moveUp: 'Lart',
  moveDown: 'Poshtë',
  newPattern: '(pa model)',
  noSelection: 'Zgjidhni një rregull në të majtë ose shtoni një.',
  trigger: 'Nxitësi',
  triggers: { doubleClick: 'Klikim i dyfishtë' } as Readonly<Record<FileActionTrigger, string>>,
  keysHeld: 'Tastet e mbajtura (asnjë e zgjedhur = pa tast)',
  modifierNames: {
    macos: { mod: 'Command', alt: 'Option', shift: 'Shift' },
    other: { mod: '', alt: '', shift: '' },
  } as Readonly<Record<'macos' | 'other', Readonly<Record<FileActionModifier, string>>>>,
  ruleHeading: (keys: string, kind: string, pattern: string) =>
    `${keys ? `${keys} ` : ''}${kind} mbi ${pattern || '(pa model)'}`,
  shadowed: 'Nuk ekzekutohet kurrë: i njëjti rregull është më lart.',
  shadowedHint:
    'Një rregull më lart ka të njëjtin nxitës, të njëjtat taste dhe të njëjtin model, prandaj ky nuk ekzekutohet kurrë. Ndryshoni tastet ose modelin, ose hiqeni.',
  pattern: 'Modeli i skedarit',
  patternHelp:
    'Për shembull *.js – disa të ndarë me ; ose hapësira, shkronjat e mëdha/të vogla nuk kanë rëndësi.',
  confirm: 'Pyet para ekzekutimit',
  terminal: 'Ekzekuto në një dritare terminali',
  command: 'Komanda',
  commandHelp:
    'Për shembull node %N – ekzekutohet në dosjen e skedarit. %N ose %name emri i skedarit · %P%N shtegu i plotë · %O emri pa prapashtesë · %E prapashtesa · %T dosja e panelit tjetër · %% një shenjë përqindjeje. Thonjëzat i bashkojnë fjalët.',
  problems: {
    trigger:
      'Ky nxitës ose një nga tastet e tij është i panjohur për këtë version – zgjidhni përsëri nxitësin dhe tastet.',
    pattern: 'Modeli i skedarit është bosh.',
    program:
      'Komanda duhet të fillojë me emrin e një programi ose me një shteg absolut, pa vendmbajtës.',
    params_quote: 'Një thonjëz në komandë nuk është mbyllur.',
    params_files: '%S duhet të jetë fjalë më vete.',
    too_long: 'Komanda ka tepër shumë fjalë.',
  } as Readonly<Record<FileActionProblemCode, string>>,
  fixProblems: 'Më parë korrigjoni rregullat e shënuara.',
  help: 'Ndihmë',
  cancel: 'Anulo',
  save: 'Ruaj',
  saveFailed: (reason: string) => `Ruajtja dështoi: ${reason}`,
  loadFailed: (reason: string) => `Veprimet e klikimit të dyfishtë nuk u ngarkuan dot: ${reason}`,
  confirmTitle: 'Të ekzekutohet komanda?',
  confirmRun: 'Ekzekuto',
  started: (command: string, name: string) => `${command} u nis për ${name}`,
  menuRun: (command: string) => `Ekzekuto: ${command}`,
  helpContent: {
    title: 'Ndihmë: veprimet e klikimit të dyfishtë',
    close: 'Mbyll',
    howHeading: 'Si funksionon',
    how: 'Klikimi i dyfishtë mbi një skedar i kalon rregullat nga lart poshtë. I pari me të njëjtat taste të mbajtura dhe me model që përputhet e ekzekuton komandën e vet në vend që të hapë skedarin. Nëse asnjë nuk përputhet, skedari hapet si zakonisht – edhe me një tast të mbajtur. Dosjet, arkivat, dosjet e serverit dhe pamja e dublikatave nuk preken kurrë, dhe Enter e hap gjithmonë skedarin normalisht.',
    fieldsHeading: 'Fushat',
    fields: [
      {
        term: 'Nxitësi',
        text: 'Çfarë e vë në punë rregullin. Tani për tani është klikimi i dyfishtë.',
      },
      {
        term: 'Tastet e mbajtura',
        text: 'Tastet që duhen mbajtur gjatë klikimit të dyfishtë – pikërisht këto: një rregull për Shift+klikim të dyfishtë nuk ekzekutohet me klikim të dyfishtë të thjeshtë, dhe një rregull pa taste nuk ekzekutohet me Shift+klikim të dyfishtë. ⌘ në macOS është Ctrl në Windows dhe Linux. Ctrl në macOS hap menynë e kontekstit, prandaj nuk ofrohet. Disa mjedise desktopi në Linux e lëvizin dritaren me Alt+zvarritje; atje Alt+klikimi i dyfishtë mund të mos arrijë te aplikacioni.',
      },
      {
        term: 'Modeli i skedarit',
        text: 'Krahasohet me emrin e skedarit: * zëvendëson çdo tekst, ? një karakter. Disa modele: *.js;*.mjs. Shkronjat e mëdha dhe të vogla nuk kanë rëndësi.',
      },
      {
        term: 'Pyet para ekzekutimit',
        text: 'Më parë shfaq komandën dhe skedarin. Aty Enter do të thotë Anulo: ekzekutohet vetëm me butonin e kuq.',
      },
      {
        term: 'Ekzekuto në një dritare terminali',
        text: 'Hap Terminal (macOS), cmd (Windows) ose programin tuaj të terminalit (Linux; $TERMINAL ka përparësi). E shihni daljen dhe mund t’u përgjigjeni pyetjeve; më pas dritarja mbetet e hapur me një prompt në dosjen e skedarit. Pa këtë opsion programi ekzekutohet pa u dukur dhe raportohet vetëm nisja e dështuar.',
      },
      {
        term: 'Komanda',
        text: 'Së pari programi, pastaj argumentet e tij. Programi është një emër që gjendet në PATH ose një shteg i plotë; ~ është dosja juaj personale. Ekzekutohet në dosjen e skedarit.',
      },
    ],
    placeholdersHeading: 'Vendmbajtësit',
    placeholdersIntro: 'Për skedarin /home/marc/docs/report final.js me /backup në panelin tjetër:',
    placeholders: [
      'Emri i skedarit',
      'Shtegu i plotë',
      'Emri pa prapashtesë',
      'Prapashtesa pa pikën',
      'Dosja e skedarit',
      'Dosja e panelit tjetër',
      'Një shenjë përqindjeje',
    ],
    placeholdersNote:
      'Një emër me hapësira mbetet një argument i vetëm, prandaj nuk ka nevojë për thonjëza.',
    examplesHeading: 'Shembuj',
    examples: [
      'Ekzekuton një skript; me një dritare terminali e shihni çfarë shkruan.',
      'Një argument i pandryshueshëm pas skedarit.',
      'Krijon report final.mp3 pranë skedarit.',
      'E kopjon skedarin në panelin tjetër.',
    ],
    limitsHeading: 'Kufizimet',
    keysHeading: 'Tastet e mbajtura',
    keysExample:
      'Shembull: dy rregulla për *.js – Shift+klikim i dyfishtë ekzekuton node %N në një dritare terminali, ⌘/Ctrl+klikim i dyfishtë ekzekuton code %N. Klikimi i dyfishtë pa tast nuk ka rregull dhe e hap skedarin si zakonisht.',
    keysNote:
      'Klikimi me ⌘/Ctrl ose Shift shënon skedarë. Kur një rregull e merr klikimin e dyfishtë, shënimet kthehen siç ishin para klikimit të parë – mund të shfaqen për një çast.',
    limits:
      'Komandat nuk kalojnë përmes një shell-i, prandaj |, && dhe > përcillen si tekst i thjeshtë. Për to shkruani një skript të vogël dhe ekzekutoni skriptin. Thonjëzat e dyfishta bashkojnë disa fjalë në një argument. Në Windows, një thonjëz e dyfishtë nuk mund të përcillet në një dritare terminali.',
  },
};
