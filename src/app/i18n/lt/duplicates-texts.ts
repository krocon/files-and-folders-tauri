import { formatCount } from '../../shared/format';
import { DUP_TEXTS, type DUP_EN } from '../../features/duplicates/duplicates-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { files, filesAcc, folders, form, groups } from './words';

const copiesAcc = (n: number) =>
  `${formatCount(n)} ${form(n, { one: 'kopiją', few: 'kopijas', other: 'kopijų' })}`;

export const duplicates: PartialTranslation<typeof DUP_EN> = {
  title: 'Ieškoti dublikatų',
  searchIn: 'Ieškoti čia',
  markedFolders: (n: number) =>
    `${n} ${form(n, {
      one: 'pažymėtas aplankas',
      few: 'pažymėti aplankai',
      other: 'pažymėtų aplankų',
    })}`,
  folders: (n: number) => folders(n),
  compare: 'Vienodi, kai',
  compareContent: 'vienodas turinys (dydis, po to SHA-256)',
  compareSize: 'vienodas tik dydis (greita, tik užuomina)',
  sameName: 'ir toks pat pavadinimas',
  minSize: 'Nepaisyti failų, mažesnių nei',
  hidden: 'Paslėpti elementai',
  excludes: 'Neįtraukti',
  maxFiles: 'Daugiausia lyginamų failų',
  find: 'Ieškoti',
  cancel: 'Atšaukti',
  invalidNumber: 'Įveskite skaičių.',
  tooLarge: (max: number) => `Ne daugiau kaip ${formatCount(max)}.`,
  noFolder: 'Nėra aplanko, kuriame būtų galima ieškoti.',
  header: 'Dublikatai',
  summary: (g: number, f: number, redundant: string) =>
    `${groups(g, formatCount(g))}, ${files(f, formatCount(f))}, ${redundant} perteklinių duomenų`,
  scanning: (n: number) => `skenuojama… ${files(n, formatCount(n))}`,
  hashing: (done: string, total: string) => `lyginamas turinys… ${done} iš ${total}`,
  keep: 'Palikti:',
  keepNewest: 'naujausią',
  keepOldest: 'seniausią',
  keepFirst: 'pirmą',
  keepTitle:
    'Pažymi visus kiekvienos grupės failus, išskyrus vieną – pažymėtus ištrinkite klavišu F8 (į šiukšlinę)',
  groupColumn: 'Grupė',
  sizeOnlyHeader: 'vienodas tik dydis – turinys nelygintas, palikimo pagalbinių mygtukų nėra',
  sizeOnlyDelete: 'Šių failų vienodas tik dydis – jų turinys nelygintas ir gali skirtis.',
  wholeGroups: (n: number) =>
    n === 1
      ? 'Pažymėti visi vienos dublikatų grupės failai – neliktų nė vienos jų kopijos.'
      : `Pažymėti visi ${n} dublikatų ${form(n, { one: 'grupės', other: 'grupių' })} failai – neliktų nė vienos jų kopijos.`,
  mode: 'Ieškoti',
  modeExact: 'tikslių dublikatų (vienodas turinys)',
  modeImages: 'panašių paveikslėlių',
  modeComics: 'panašių komiksų (.cbz, .cbr, .cb7)',
  names: 'Failų pavadinimų šablonai',
  namesHint: 'pvz., *.jpg;*.png – tuščia = visi',
  paranoid: 'papildomai lyginti baitas po baito (lėčiau)',
  similarity: 'Panašumas',
  strict: 'griežtai',
  loose: 'laisvai',
  thresholdValue: (n: number) =>
    `gali skirtis ${n} ${form(n, { one: 'bitas', few: 'bitai', other: 'bitų' })} iš 64`,
  formats: 'JPEG, PNG, GIF, WebP, BMP, TIFF – HEIC ir AVIF nepalaikomi',
  ruleSet: 'Po to pažymėti pagal',
  ruleSetHint: 'tik pažymi – niekas neištrinama, kol nepatvirtinsite',
  noRules: 'be taisyklių (nieko nežymėti)',
  builtIn: {
    copyNamesThenOldest: 'Šalinti turinčius kopijos pavadinimą, kitaip palikti seniausią',
    oldest: 'Palikti seniausią',
    newest: 'Palikti naujausią',
    shortestPath: 'Palikti trumpiausią kelią',
    resolution: 'Palikti didžiausios raiškos, po to didžiausią failą',
  } as Record<string, string>,
  modeLabel: (mode: string) =>
    mode === 'similarImages'
      ? 'panašūs paveikslėliai'
      : mode === 'comics'
        ? 'panašūs komiksai'
        : 'tikslūs',
  toDelete: (n: number, bytes: string) =>
    n === 0
      ? 'niekas nepažymėta'
      : `ištrinti ${filesAcc(n, formatCount(n))}, atsilaisvins ${bytes}`,
  undecided: (n: number) =>
    `${formatCount(n)} ${form(n, {
      one: 'neišspręsta grupė',
      few: 'neišspręstos grupės',
      other: 'neišspręstų grupių',
    })}`,
  withoutKeep: (n: number) => `${groups(n, formatCount(n))} be paliekamo failo`,
  imaging: (done: number, total: number) =>
    `skaitomi paveikslėliai… ${formatCount(done)} iš ${formatCount(total)}`,
  unsupported: (n: number) => `praleista HEIC/AVIF: ${formatCount(n)}`,
  apply: 'Taikyti',
  applyTitle: 'Pažymėti kopijas pagal pasirinktas taisykles (pakeičia esamą žymėjimą)',
  rulesButton: 'Taisyklės…',
  deleteButton: 'Ištrinti…',
  deleteTitle: 'Ištrinti pažymėtas kopijas – pirma turėsite patvirtinti (F8)',
  ruleSetLabel: 'Taisyklių rinkinys',
  replaceManual: 'Taikyti taisykles ir pakeisti jūsų pačių žymėjimą?',
  decisionColumn: 'Sprendimas',
  decision: {
    keep: 'palikti',
    delete: 'ištrinti',
    same: 'tas pats failas',
    spare: 'standžioji nuoroda',
    undecided: 'neišspręsta',
  } as Record<string, string>,
  decisionTitle: {
    same: 'Kitas šios grupės failo pavadinimas (standžioji nuoroda) – tas pats failas, niekada neištrinamas',
    spare:
      'Šis failas turi kitų pavadinimų (standžiųjų nuorodų) – ištrynus šį, vietos neatsilaisvintų',
    undecided: 'Nė viena taisyklė šių failų neatskyrė – niekas nepažymėta',
  } as Record<string, string>,
  reasonManual: 'pasirinkote jūs',
  reasonLinks: 'turi standžiųjų nuorodų',
  sameFileNoMark:
    'Tas pats failas kaip kitas šios grupės failas (standžioji nuoroda) – jį ištrynus vietos neatsilaisvins.',
  resolutionColumn: 'Pikseliai',
  pages: (n: number) =>
    `${formatCount(n)} ${form(n, { one: 'puslapis', few: 'puslapiai', other: 'puslapių' })}`,
  distance: (n: number) =>
    n === 0
      ? 'atrodo vienodai'
      : `skiriasi ${n} ${form(n, { one: 'bitas', few: 'bitai', other: 'bitų' })}`,
  groupOf: (g: number, n: number) => `Grupė ${formatCount(g)} iš ${formatCount(n)}`,
  groupRegion: 'Dublikatų grupės, kurioje yra žymeklis, failai',
  keepThis: 'Palikti šį (Enter)',
  noGroup: 'Pastatykite žymeklį ant dublikato, kad čia pamatytumėte jo grupę.',
  rule: {
    oldest: 'seniausias failas (pakeitimo laikas)',
    newest: 'naujausias failas (pakeitimo laikas)',
    shortestName: 'trumpiausias pavadinimas',
    longestName: 'ilgiausias pavadinimas',
    shortestPath: 'trumpiausias kelias',
    longestPath: 'ilgiausias kelias',
    pathPattern: 'kelias atitinka šabloną',
    inFolder: 'yra aplanke',
    noCopySuffix: 'pavadinimas be kopijos žymos (Kopie, copy, (1) …)',
    largerResolution: 'didesnė raiška',
    largerFile: 'didesnis failas',
    firstFound: 'rastas pirmas',
  } as Record<string, string>,
  ruleShort: {
    oldest: 'seniausias',
    newest: 'naujausias',
    shortestName: 'trumpiausias pavadinimas',
    longestName: 'ilgiausias pavadinimas',
    shortestPath: 'trumpiausias kelias',
    longestPath: 'ilgiausias kelias',
    pathPattern: 'šablonas',
    inFolder: 'aplankas',
    noCopySuffix: 'ne kopijos pavadinimas',
    largerResolution: 'raiška',
    largerFile: 'didesnis failas',
    firstFound: 'rastas pirmas',
  } as Record<string, string>,
  preferKeep: 'šiuos palikti',
  preferDelete: 'šiuos ištrinti',
  glob: 'Pakaitos simboliai',
  regex: 'Reguliarusis reiškinys',
  caseSensitive: 'Skirti raidžių dydį',
  pattern: 'Šablonas',
  folder: 'Aplankas',
  folderFromOther: 'Kitos pusės aplankas',
  ruleErrors: {
    emptyPattern: 'Taisyklė {n}: įveskite šabloną.',
    badRegex: 'Taisyklė {n}: reguliarusis reiškinys neteisingas.',
    noFolder: 'Taisyklė {n}: pasirinkite aplanką.',
  } as Record<string, string>,
  ruleError: (reason: string, n: number) =>
    (DUP_TEXTS.ruleErrors[reason] ?? 'Taisyklė {n} neteisinga.').replace('{n}', String(n)),
  rulesTitle: 'Kuris failas lieka?',
  rulesIntro:
    'Taisyklės taikomos iš eilės; sprendžia pirmoji, kuri atskiria grupės failus, o tolesnės sprendžia likusias lygiąsias. Jei neatskiria nė viena, grupė lieka nepažymėta.',
  addRule: 'Pridėti taisyklę',
  removeRule: 'Pašalinti',
  moveUp: 'Aukštyn',
  moveDown: 'Žemyn',
  rulesPreview: (decided: number, undecided: number) =>
    `išspręsta grupių: ${formatCount(decided)}, neišspręsta: ${formatCount(undecided)}`,
  presetName: 'Įrašyti kaip',
  save: 'Įrašyti',
  deletePreset: 'Ištrinti rinkinį',
  applyAndClose: 'Taikyti',
  close: 'Uždaryti',
  rulesList: 'Taisyklės',
  dedupeTitle: 'Ištrinti dublikatus',
  dedupeSummary: (n: number, g: number, bytes: string) =>
    `${formatCount(n)} ${form(n, { one: 'kopija', few: 'kopijos', other: 'kopijų' })} iš ${formatCount(g)} ${form(g, { one: 'grupės', other: 'grupių' })} · atsilaisvins ${bytes}`,
  dedupeSkipped: (undecided: number, withoutKeep: number) =>
    [
      undecided > 0 ? DUP_TEXTS.undecided(undecided) : '',
      withoutKeep > 0 ? `${DUP_TEXTS.withoutKeep(withoutKeep)} – iš jų niekas neištrinama` : '',
    ]
      .filter((s) => s !== '')
      .join(' · '),
  action: 'Kas daroma su kopijomis',
  actionTrash: 'Į šiukšlinę',
  actionPermanent: 'Ištrinti visam laikui',
  actionMove: 'Perkelti į aplanką',
  moveTarget: (path: string) => `Į: ${path}`,
  noMoveTarget: 'Kitoje pusėje nerodomas joks aplankas.',
  verifyContent: 'Prieš pat tai kiekviena kopija baitas po baito palyginama su paliekamu failu.',
  verifyUnchanged:
    'Prieš pat tai patikrinama, ar po paieškos nė vienas failas nepasikeitė. Panašūs failai nėra vienodi – pažiūrėkite į paveikslėlius.',
  groupsTitle: 'Grupės',
  groupPage: (from: number, to: number, n: number) => `${from}–${to} iš ${n}`,
  previous: 'Ankstesnės',
  next: 'Kitos',
  stays: 'lieka',
  goes: 'šalinama',
  confirm: (n: number) => `Ištrinti ${copiesAcc(n)}`,
  confirmMove: (n: number) => `Perkelti ${copiesAcc(n)}`,
  confirmPermanent: 'Tikrai ištrinti visam laikui?',
  nothingMarked: 'Nepažymėta jokių kopijų – pirma pritaikykite taisykles arba pažymėkite kopijas.',
  dedupeFinished: (title: string, n: number) =>
    `${title}: ${formatCount(n)} ${form(n, {
      one: 'failas paliktas nepaliestas',
      few: 'failai palikti nepaliesti',
      other: 'failų palikta nepaliesta',
    })} – žr. „Užduotys“.`,
};
