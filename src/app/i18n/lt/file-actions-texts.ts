import type {
  FileActionTrigger,
  FileActionModifier,
  FileActionProblemCode,
} from '../../core/fileactions/file-actions.models';
import type { FILE_ACTIONS_EN } from '../../features/fileactions/file-actions-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const fileActions: PartialTranslation<typeof FILE_ACTIONS_EN> = {
  title: 'Dvigubo spustelėjimo veiksmai',
  intro:
    'Ką dvigubas šabloną atitinkančio failo spustelėjimas daro užuot jį atidaręs – laikant klavišus (Shift, ⌘/Ctrl, Alt) arba be jų. Taikoma pirmoji iš viršaus taisyklė su tais pačiais klavišais ir tinkamu šablonu. Niekas nevykdoma per apvalkalą – kiekvienas komandos žodis yra vienas argumentas. Komanda vykdoma fone, nebent pasirenkate terminalo langą. Tinkamos taisyklės pateikiamos ir failo kontekstiniame meniu (spustelėjus dešiniuoju mygtuku).',
  rules: 'Taisyklės',
  noRules: 'Taisyklių dar nėra – pridėkite žemiau esančiu mygtuku.',
  listHelp: 'Alt+↑/↓ perkelia, Delete pašalina.',
  add: 'Pridėti',
  remove: 'Pašalinti',
  moveUp: 'Aukštyn',
  moveDown: 'Žemyn',
  newPattern: '(be šablono)',
  noSelection: 'Kairėje pasirinkite taisyklę arba pridėkite naują.',
  trigger: 'Kada suveikia',
  triggers: { doubleClick: 'Dvigubas spustelėjimas' } as Readonly<
    Record<FileActionTrigger, string>
  >,
  keysHeld: 'Laikomi klavišai (nė vienas nepažymėtas = be klavišo)',
  modifierNames: {
    macos: { mod: 'Command', alt: 'Option', shift: 'Shift' },
    other: { mod: '', alt: '', shift: '' },
  } as Readonly<Record<'macos' | 'other', Readonly<Record<FileActionModifier, string>>>>,
  ruleHeading: (keys: string, kind: string, pattern: string) =>
    `${kind}${keys ? ` (${keys})` : ''}: ${pattern || '(be šablono)'}`,
  shadowed: 'Niekada nevykdoma: aukščiau yra tokia pat taisyklė.',
  shadowedHint:
    'Aukščiau esanti taisyklė suveikia tuo pačiu metu, su tais pačiais klavišais ir šablonu, todėl ši niekada nevykdoma. Pakeiskite klavišus arba šabloną arba pašalinkite ją.',
  pattern: 'Failų šablonas',
  patternHelp:
    'Pavyzdžiui, *.js – keli šablonai skiriami ; arba tarpais, didžiosios ir mažosios raidės neskiriamos.',
  confirm: 'Prieš vykdant klausti',
  terminal: 'Vykdyti terminalo lange',
  command: 'Komanda',
  commandHelp:
    'Pavyzdžiui, node %N – vykdoma failo aplanke. %N arba %name – failo pavadinimas · %P%N – visas kelias · %O – pavadinimas be plėtinio · %E – plėtinys · %T – kito skydelio aplankas · %% – procento ženklas. Kabutės sujungia žodžius.',
  problems: {
    trigger:
      'Šiai versijai nežinoma, kada taisyklė suveikia, arba vienas iš jos klavišų – pasirinkite iš naujo.',
    pattern: 'Failų šablonas tuščias.',
    program:
      'Komanda turi prasidėti programos pavadinimu arba absoliučiuoju keliu, be vietaženklių.',
    params_quote: 'Komandoje neuždarytos kabutės.',
    params_files: '%S turi būti atskiras žodis.',
    too_long: 'Komandoje per daug žodžių.',
  } as Readonly<Record<FileActionProblemCode, string>>,
  fixProblems: 'Pirma pataisykite pažymėtas taisykles.',
  help: 'Pagalba',
  cancel: 'Atšaukti',
  save: 'Įrašyti',
  saveFailed: (reason: string) => `Įrašyti nepavyko: ${reason}`,
  loadFailed: (reason: string) => `Nepavyko įkelti dvigubo spustelėjimo veiksmų: ${reason}`,
  confirmTitle: 'Vykdyti komandą?',
  confirmRun: 'Vykdyti',
  started: (command: string, name: string) => `Paleista: ${command} (${name})`,
  menuRun: (command: string) => `Vykdyti: ${command}`,
  helpContent: {
    title: 'Pagalba: dvigubo spustelėjimo veiksmai',
    close: 'Uždaryti',
    howHeading: 'Kaip tai veikia',
    how: 'Dukart spustelėjus failą, taisyklės tikrinamos iš viršaus. Pirmoji, kurios laikomi klavišai sutampa ir šablonas tinka, įvykdo savo komandą užuot atidariusi failą. Jei netinka nė viena, failas atidaromas kaip įprasta – ir laikant klavišą. Aplankams, archyvams, serverių aplankams ir dublikatų rodiniui taisyklės niekada netaikomos, o Enter failą visada atidaro įprastai.',
    fieldsHeading: 'Laukai',
    fields: [
      {
        term: 'Kada suveikia',
        text: 'Kas paleidžia taisyklę. Kol kas tai dvigubas spustelėjimas.',
      },
      {
        term: 'Laikomi klavišai',
        text: 'Klavišai, kuriuos reikia laikyti dukart spustelint – būtent šie: Shift+dvigubo spustelėjimo taisyklė nevykdoma paprastai dukart spustelėjus, o taisyklė be klavišų nevykdoma spustelėjus dukart su Shift. ⌘ sistemoje macOS atitinka Ctrl sistemose „Windows“ ir „Linux“. Ctrl sistemoje macOS atidaro kontekstinį meniu, todėl nesiūlomas. Kai kurios „Linux“ darbalaukio aplinkos velkant su Alt perkelia langą; ten Alt+dvigubas spustelėjimas gali programos nepasiekti.',
      },
      {
        term: 'Failų šablonas',
        text: 'Lyginamas su failo pavadinimu: * reiškia bet kokį tekstą, ? – vieną simbolį. Keli šablonai: *.js;*.mjs. Didžiosios ir mažosios raidės neskiriamos.',
      },
      {
        term: 'Prieš vykdant klausti',
        text: 'Pirma parodo komandą ir failą. Enter ten reiškia „Atšaukti“: komanda vykdoma tik paspaudus raudoną mygtuką.',
      },
      {
        term: 'Vykdyti terminalo lange',
        text: 'Atidaro „Terminal“ (macOS), cmd (Windows) arba jūsų terminalo programą (Linux; pirmenybė $TERMINAL). Matote išvestį ir galite atsakyti į klausimus; po to langas lieka atidarytas su raginimu failo aplanke. Be šios parinkties programa vykdoma nematomai ir pranešama tik apie nepavykusį paleidimą.',
      },
      {
        term: 'Komanda',
        text: 'Pirma programa, po to jos argumentai. Programa – tai pavadinimas, randamas per PATH, arba visas kelias; ~ yra jūsų namų aplankas. Vykdoma failo aplanke.',
      },
    ],
    placeholdersHeading: 'Vietaženkliai',
    placeholdersIntro: 'Failui /home/marc/docs/report final.js, kai kitame skydelyje yra /backup:',
    placeholders: [
      'Failo pavadinimas',
      'Visas kelias',
      'Pavadinimas be plėtinio',
      'Plėtinys be taško',
      'Failo aplankas',
      'Kito skydelio aplankas',
      'Procento ženklas',
    ],
    placeholdersNote: 'Pavadinimas su tarpais lieka vienu argumentu, todėl kabučių jam nereikia.',
    examplesHeading: 'Pavyzdžiai',
    examples: [
      'Vykdo scenarijų; terminalo lange matote, ką jis išveda.',
      'Pastovus argumentas po failo.',
      'Sukuria report final.mp3 šalia failo.',
      'Kopijuoja failą į kitą skydelį.',
    ],
    limitsHeading: 'Ribojimai',
    keysHeading: 'Laikomi klavišai',
    keysExample:
      'Pavyzdys: dvi *.js taisyklės – Shift+dvigubas spustelėjimas vykdo node %N terminalo lange, ⌘/Ctrl+dvigubas spustelėjimas vykdo code %N. Dvigubas spustelėjimas be klavišo taisyklės neturi ir atidaro failą kaip įprasta.',
    keysNote:
      'Spustelėjimas su ⌘/Ctrl arba Shift pažymi failus. Kai dvigubą spustelėjimą perima taisyklė, atkuriamas žymėjimas, buvęs prieš pirmąjį spustelėjimą – akimirką jis gali būti matomas.',
    limits:
      'Komandos nevykdomos per apvalkalą, todėl |, && ir > perduodami kaip paprastas tekstas. Tokiems atvejams parašykite nedidelį scenarijų ir vykdykite jį. Dvigubos kabutės sujungia kelis žodžius į vieną argumentą. Sistemoje „Windows“ dvigubų kabučių į terminalo langą perduoti negalima.',
  },
};
