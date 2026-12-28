import type {
  FileActionTrigger,
  FileActionModifier,
  FileActionProblemCode,
} from '../../core/fileactions/file-actions.models';
import type { FILE_ACTIONS_EN } from '../../features/fileactions/file-actions-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const fileActions: PartialTranslation<typeof FILE_ACTIONS_EN> = {
  title: 'Dubultklikšķa darbības',
  intro:
    'Kas notiek, veicot dubultklikšķi uz atbilstoša faila, tā vietā, lai to atvērtu – ar nospiestiem taustiņiem (Shift, ⌘/Ctrl, Alt) vai bez tiem. Tiek lietota pirmā kārtula no augšas ar tiem pašiem taustiņiem un atbilstošu šablonu. Nekas netiek izpildīts caur čaulu – katrs komandas vārds ir viens arguments. Komanda darbojas fonā, ja vien neizvēlaties termināļa logu. Atbilstošās kārtulas ir arī faila kontekstizvēlnē (labais klikšķis).',
  rules: 'Kārtulas',
  noRules: 'Vēl nav nevienas kārtulas – pievienojiet to ar pogu zemāk.',
  listHelp: 'Alt+↑/↓ pārvieto, Delete noņem.',
  add: 'Pievienot',
  remove: 'Noņemt',
  moveUp: 'Augšup',
  moveDown: 'Lejup',
  newPattern: '(bez šablona)',
  noSelection: 'Izvēlieties kārtulu kreisajā pusē vai pievienojiet jaunu.',
  trigger: 'Aktivizētājs',
  triggers: { doubleClick: 'Dubultklikšķis' } as Readonly<Record<FileActionTrigger, string>>,
  keysHeld: 'Nospiestie taustiņi (neviens nav izvēlēts = bez taustiņa)',
  modifierNames: {
    macos: { mod: 'Command', alt: 'Option', shift: 'Shift' },
    other: { mod: '', alt: '', shift: '' },
  } as Readonly<Record<'macos' | 'other', Readonly<Record<FileActionModifier, string>>>>,
  ruleHeading: (keys: string, kind: string, pattern: string) =>
    `${keys ? `${keys} ` : ''}${kind}: ${pattern || '(bez šablona)'}`,
  shadowed: 'Nekad netiek izpildīta: tāda pati kārtula ir augstāk.',
  shadowedHint:
    'Augstāk esošai kārtulai ir tas pats aktivizētājs, taustiņi un šablons, tāpēc šī nekad netiek izpildīta. Mainiet taustiņus vai šablonu vai noņemiet to.',
  pattern: 'Failu šablons',
  patternHelp:
    'Piemēram, *.js – vairākus atdala ar ; vai atstarpēm, lielie un mazie burti netiek atšķirti.',
  confirm: 'Jautāt pirms izpildes',
  terminal: 'Izpildīt termināļa logā',
  command: 'Komanda',
  commandHelp:
    'Piemēram, node %N – tiek izpildīta faila mapē. %N vai %name faila nosaukums · %P%N pilns ceļš · %O nosaukums bez paplašinājuma · %E paplašinājums · %T otra paneļa mape · %% procentu zīme. Pēdiņas apvieno vārdus.',
  problems: {
    trigger:
      'Šis aktivizētājs vai kāds no tā taustiņiem šajā versijā nav zināms – izvēlieties aktivizētāju un taustiņus vēlreiz.',
    pattern: 'Failu šablons ir tukšs.',
    program: 'Komandai jāsākas ar programmas nosaukumu vai absolūtu ceļu bez vietturiem.',
    params_quote: 'Komandā nav aizvērtas pēdiņas.',
    params_files: '%S jābūt atsevišķam vārdam.',
    too_long: 'Komandā ir pārāk daudz vārdu.',
  } as Readonly<Record<FileActionProblemCode, string>>,
  fixProblems: 'Vispirms izlabojiet atzīmētās kārtulas.',
  help: 'Palīdzība',
  cancel: 'Atcelt',
  save: 'Saglabāt',
  saveFailed: (reason: string) => `Neizdevās saglabāt: ${reason}`,
  loadFailed: (reason: string) => `Dubultklikšķa darbības nevarēja ielādēt: ${reason}`,
  confirmTitle: 'Vai izpildīt komandu?',
  confirmRun: 'Izpildīt',
  started: (command: string, name: string) => `${command} palaists failam ${name}`,
  menuRun: (command: string) => `Izpildīt: ${command}`,
  helpContent: {
    title: 'Palīdzība: dubultklikšķa darbības',
    close: 'Aizvērt',
    howHeading: 'Kā tas darbojas',
    how: 'Dubultklikšķis uz faila pārbauda kārtulas no augšas. Pirmā, kurai ir tie paši nospiestie taustiņi un atbilstošs šablons, izpilda savu komandu, nevis atver failu. Ja neviena neatbilst, fails tiek atvērts kā parasti – arī ar nospiestu taustiņu. Uz mapēm, arhīviem, serveru mapēm un dublikātu skatu tas nekad neattiecas, un Enter vienmēr atver failu parastajā veidā.',
    fieldsHeading: 'Lauki',
    fields: [
      {
        term: 'Aktivizētājs',
        text: 'Kas iedarbina kārtulu. Pagaidām tas ir dubultklikšķis.',
      },
      {
        term: 'Nospiestie taustiņi',
        text: 'Taustiņi, kuriem jābūt nospiestiem dubultklikšķa laikā – tieši šiem: kārtula Shift+dubultklikšķim netiek izpildīta pēc parasta dubultklikšķa, un kārtula bez taustiņiem netiek izpildīta pēc Shift+dubultklikšķa. ⌘ sistēmā macOS atbilst Ctrl sistēmās Windows un Linux. Ctrl sistēmā macOS atver kontekstizvēlni, tāpēc netiek piedāvāts. Dažās Linux darbvirsmās Alt+vilkšana pārvieto logu; tur Alt+dubultklikšķis var nesasniegt lietotni.',
      },
      {
        term: 'Failu šablons',
        text: 'Tiek salīdzināts ar faila nosaukumu: * nozīmē jebkādu tekstu, ? – vienu rakstzīmi. Vairāki šabloni: *.js;*.mjs. Lielie un mazie burti netiek atšķirti.',
      },
      {
        term: 'Jautāt pirms izpildes',
        text: 'Vispirms parāda komandu un failu. Enter tur nozīmē „Atcelt”: komanda tiek izpildīta tikai ar sarkano pogu.',
      },
      {
        term: 'Izpildīt termināļa logā',
        text: 'Atver Terminal (macOS), cmd (Windows) vai jūsu termināļa programmu (Linux; vispirms $TERMINAL). Jūs redzat izvadi un varat atbildēt uz jautājumiem; pēc tam logs paliek atvērts ar uzvedni faila mapē. Bez šīs opcijas programma darbojas neredzami un tiek ziņots tikai par neizdevušos palaišanu.',
      },
      {
        term: 'Komanda',
        text: 'Vispirms programma, pēc tam tās argumenti. Programma ir nosaukums, kas atrodams PATH, vai pilns ceļš; ~ ir jūsu mājas mape. Tā tiek izpildīta faila mapē.',
      },
    ],
    placeholdersHeading: 'Vietturi',
    placeholdersIntro: 'Failam /home/marc/docs/report final.js, ja otrā panelī ir /backup:',
    placeholders: [
      'Faila nosaukums',
      'Pilns ceļš',
      'Nosaukums bez paplašinājuma',
      'Paplašinājums bez punkta',
      'Faila mape',
      'Otra paneļa mape',
      'Procentu zīme',
    ],
    placeholdersNote:
      'Nosaukums ar atstarpēm paliek viens arguments, tāpēc pēdiņas nav vajadzīgas.',
    examplesHeading: 'Piemēri',
    examples: [
      'Izpilda skriptu; termināļa logā redzat, ko tas izvada.',
      'Fiksēts arguments pēc faila.',
      'Izveido report final.mp3 blakus failam.',
      'Kopē failu uz otru paneli.',
    ],
    limitsHeading: 'Ierobežojumi',
    keysHeading: 'Nospiestie taustiņi',
    keysExample:
      'Piemērs: divas kārtulas failiem *.js – Shift+dubultklikšķis izpilda node %N termināļa logā, ⌘/Ctrl+dubultklikšķis izpilda code %N. Dubultklikšķim bez taustiņa nav kārtulas, un tas atver failu kā parasti.',
    keysNote:
      '⌘/Ctrl vai Shift klikšķis atzīmē failus. Ja dubultklikšķi pārņem kārtula, tiek atjaunotas tās atzīmes, kādas bija pirms pirmā klikšķa – uz brīdi tās var būt redzamas.',
    limits:
      'Komandas netiek izpildītas caur čaulu, tāpēc |, && un > tiek nodoti kā parasts teksts. Šādām vajadzībām uzrakstiet nelielu skriptu un palaidiet to. Dubultpēdiņas apvieno vairākus vārdus vienā argumentā. Sistēmā Windows dubultpēdiņu nevar nodot termināļa logā.',
  },
};
