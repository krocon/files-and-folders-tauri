import { formatCount } from '../../shared/format';
import { DUP_TEXTS, type DUP_EN } from '../../features/duplicates/duplicates-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const duplicates: PartialTranslation<typeof DUP_EN> = {
  title: 'Duplicaten zoeken',
  searchIn: 'Zoeken in',
  markedFolders: (n: number) => (n === 1 ? '1 gemarkeerde map' : `${n} gemarkeerde mappen`),
  folders: (n: number) => (n === 1 ? '1 map' : `${n} mappen`),
  compare: 'Gelijk betekent',
  compareContent: 'dezelfde inhoud (grootte, dan SHA-256)',
  compareSize: 'alleen dezelfde grootte (snel, slechts een aanwijzing)',
  sameName: 'en dezelfde naam',
  minSize: 'Bestanden negeren die kleiner zijn dan',
  hidden: 'Verborgen items',
  excludes: 'Uitsluiten',
  maxFiles: 'Max. te vergelijken bestanden',
  find: 'Zoeken',
  cancel: 'Annuleren',
  invalidNumber: 'Voer een getal in.',
  tooLarge: (max: number) => `Hoogstens ${formatCount(max)}.`,
  noFolder: 'Er is geen map om in te zoeken.',
  header: 'Duplicaten',
  summary: (groups: number, files: number, redundant: string) =>
    `${formatCount(groups)} ${groups === 1 ? 'groep' : 'groepen'}, ${formatCount(files)} ${files === 1 ? 'bestand' : 'bestanden'}, ${redundant} overbodig`,
  scanning: (files: number) =>
    `scannen… ${formatCount(files)} ${files === 1 ? 'bestand' : 'bestanden'}`,
  hashing: (done: string, total: string) => `inhoud vergelijken… ${done} van ${total}`,
  keep: 'Behouden:',
  keepNewest: 'nieuwste',
  keepOldest: 'oudste',
  keepFirst: 'eerste',
  keepTitle:
    'Markeert elk bestand van elke groep op één na – verwijder de gemarkeerde met F8 (prullenbak)',
  groupColumn: 'Groep',
  sizeOnlyHeader: 'alleen dezelfde grootte – inhoud niet vergeleken, geen hulp bij behouden',
  sizeOnlyDelete:
    'Deze bestanden hebben alleen dezelfde grootte – hun inhoud is niet vergeleken en kan best verschillen.',
  wholeGroups: (n: number) =>
    n === 1
      ? 'Elk bestand van 1 groep duplicaten is gemarkeerd – er zou geen kopie van overblijven.'
      : `Elk bestand van ${n} groepen duplicaten is gemarkeerd – er zou geen kopie van overblijven.`,
  mode: 'Zoeken naar',
  modeExact: 'exacte duplicaten (dezelfde inhoud)',
  modeImages: 'vergelijkbare afbeeldingen',
  modeComics: 'vergelijkbare strips (.cbz, .cbr, .cb7)',
  names: 'Patronen voor bestandsnamen',
  namesHint: 'bijv. *.jpg;*.png – leeg = alle',
  paranoid: 'ook byte voor byte vergelijken (langzamer)',
  similarity: 'Gelijkenis',
  strict: 'streng',
  loose: 'soepel',
  thresholdValue: (n: number) => `${n} van 64 bits ${n === 1 ? 'mag' : 'mogen'} verschillen`,
  formats: 'JPEG, PNG, GIF, WebP, BMP, TIFF – HEIC en AVIF worden niet ondersteund',
  ruleSet: 'Daarna markeren met',
  ruleSetHint: 'markeert alleen – er wordt niets verwijderd voordat je bevestigt',
  noRules: 'geen regels (niets markeren)',
  builtIn: {
    copyNamesThenOldest: 'Bestanden met een kopienaam weg, anders het oudste behouden',
    oldest: 'Het oudste behouden',
    newest: 'Het nieuwste behouden',
    shortestPath: 'Het kortste pad behouden',
    resolution: 'De hoogste resolutie behouden, daarna het grootste bestand',
  } as Record<string, string>,
  modeLabel: (mode: string) =>
    mode === 'similarImages'
      ? 'vergelijkbare afbeeldingen'
      : mode === 'comics'
        ? 'vergelijkbare strips'
        : 'exact',
  toDelete: (files: number, bytes: string) =>
    files === 0
      ? 'niets gemarkeerd'
      : `${formatCount(files)} ${files === 1 ? 'bestand' : 'bestanden'} verwijderen, ${bytes} vrij`,
  undecided: (n: number) => (n === 1 ? '1 groep onbeslist' : `${formatCount(n)} groepen onbeslist`),
  withoutKeep: (n: number) =>
    n === 1
      ? '1 groep zonder bestand dat blijft'
      : `${formatCount(n)} groepen zonder bestand dat blijft`,
  imaging: (done: number, total: number) =>
    `afbeeldingen lezen… ${formatCount(done)} van ${formatCount(total)}`,
  unsupported: (n: number) => `${formatCount(n)} HEIC/AVIF overgeslagen`,
  apply: 'Toepassen',
  applyTitle: 'De kopieën markeren volgens de gekozen regels (vervangt de markeringen)',
  rulesButton: 'Regels…',
  deleteButton: 'Verwijderen…',
  deleteTitle: 'De gemarkeerde kopieën verwijderen – je bevestigt eerst (F8)',
  ruleSetLabel: 'Regelset',
  replaceManual: 'De regels toepassen en je eigen markeringen vervangen?',
  decisionColumn: 'Beslissing',
  decision: {
    keep: 'behouden',
    delete: 'verwijderen',
    same: 'zelfde bestand',
    spare: 'harde koppeling',
    undecided: 'onbeslist',
  } as Record<string, string>,
  decisionTitle: {
    same: 'Een andere naam (harde koppeling) van een bestand in deze groep – hetzelfde bestand, wordt nooit verwijderd',
    spare:
      'Dit bestand heeft andere namen (harde koppelingen) – dit bestand verwijderen maakt geen ruimte vrij',
    undecided: 'Geen enkele regel onderscheidt deze bestanden – er is niets gemarkeerd',
  } as Record<string, string>,
  reasonManual: 'door jou',
  reasonLinks: 'heeft harde koppelingen',
  sameFileNoMark:
    'Hetzelfde bestand als een ander in de groep (harde koppeling) – het verwijderen maakt geen ruimte vrij.',
  resolutionColumn: 'Pixels',
  pages: (n: number) => (n === 1 ? '1 pagina' : `${formatCount(n)} pagina’s`),
  distance: (n: number) =>
    n === 0 ? 'ziet er hetzelfde uit' : n === 1 ? '1 bit verschilt' : `${n} bits verschillen`,
  groupOf: (g: number, n: number) => `Groep ${formatCount(g)} van ${formatCount(n)}`,
  groupRegion: 'Bestanden van de duplicatengroep onder de cursor',
  keepThis: 'Dit bestand behouden (Enter)',
  noGroup: 'Plaats de cursor op een duplicaat om hier de groep te zien.',
  rule: {
    oldest: 'oudste bestand (gewijzigd)',
    newest: 'nieuwste bestand (gewijzigd)',
    shortestName: 'kortste naam',
    longestName: 'langste naam',
    shortestPath: 'kortste pad',
    longestPath: 'langste pad',
    pathPattern: 'pad past op een patroon',
    inFolder: 'staat in een map',
    noCopySuffix: 'naam zonder “kopie” (Kopie, copy, (1) …)',
    largerResolution: 'hogere resolutie',
    largerFile: 'groter bestand',
    firstFound: 'eerst gevonden',
  } as Record<string, string>,
  ruleShort: {
    oldest: 'oudste',
    newest: 'nieuwste',
    shortestName: 'kortste naam',
    longestName: 'langste naam',
    shortestPath: 'kortste pad',
    longestPath: 'langste pad',
    pathPattern: 'patroon',
    inFolder: 'map',
    noCopySuffix: 'geen kopienaam',
    largerResolution: 'resolutie',
    largerFile: 'groter bestand',
    firstFound: 'eerst gevonden',
  } as Record<string, string>,
  preferKeep: 'deze behouden',
  preferDelete: 'deze verwijderen',
  glob: 'Glob',
  regex: 'Reguliere expressie',
  caseSensitive: 'Hoofdlettergevoelig',
  pattern: 'Patroon',
  folder: 'Map',
  folderFromOther: 'Map van het andere paneel',
  ruleErrors: {
    emptyPattern: 'Regel {n}: voer een patroon in.',
    badRegex: 'Regel {n}: de reguliere expressie is ongeldig.',
    noFolder: 'Regel {n}: kies een map.',
  } as Record<string, string>,
  ruleError: (reason: string, n: number) =>
    (DUP_TEXTS.ruleErrors[reason] ?? 'Regel {n} is ongeldig.').replace('{n}', String(n)),
  rulesTitle: 'Welk bestand blijft?',
  rulesIntro:
    'De regels gelden op volgorde; de eerste die de bestanden van een groep onderscheidt, beslist, de volgende geven bij gelijke stand de doorslag. Doet geen enkele regel dat, dan blijft de groep ongemarkeerd.',
  addRule: 'Regel toevoegen',
  removeRule: 'Verwijderen',
  moveUp: 'Omhoog',
  moveDown: 'Omlaag',
  rulesPreview: (decided: number, undecided: number) =>
    `${formatCount(decided)} ${decided === 1 ? 'groep' : 'groepen'} beslist, ${formatCount(undecided)} onbeslist`,
  presetName: 'Opslaan als',
  save: 'Opslaan',
  deletePreset: 'Set verwijderen',
  applyAndClose: 'Toepassen',
  close: 'Sluiten',
  rulesList: 'Regels',
  dedupeTitle: 'Duplicaten verwijderen',
  dedupeSummary: (files: number, groups: number, bytes: string) =>
    `${formatCount(files)} ${files === 1 ? 'kopie' : 'kopieën'} uit ${formatCount(groups)} ${groups === 1 ? 'groep' : 'groepen'} · ${bytes} komt vrij`,
  dedupeSkipped: (undecided: number, withoutKeep: number) =>
    [
      undecided > 0 ? DUP_TEXTS.undecided(undecided) : '',
      withoutKeep > 0
        ? `${DUP_TEXTS.withoutKeep(withoutKeep)} – daarvan wordt niets verwijderd`
        : '',
    ]
      .filter((s) => s !== '')
      .join(' · '),
  action: 'Wat er met de kopieën gebeurt',
  actionTrash: 'Naar de prullenbak',
  actionPermanent: 'Definitief verwijderen',
  actionMove: 'Naar een map verplaatsen',
  moveTarget: (path: string) => `Naar: ${path}`,
  noMoveTarget: 'Het andere paneel toont geen map.',
  verifyContent:
    'Vlak daarvoor wordt elke kopie byte voor byte vergeleken met het bestand dat blijft.',
  verifyUnchanged:
    'Vlak daarvoor wordt van elk bestand gecontroleerd of het sinds het zoeken ongewijzigd is. Vergelijkbare bestanden zijn niet hetzelfde – bekijk de afbeeldingen.',
  groupsTitle: 'Groepen',
  groupPage: (from: number, to: number, n: number) => `${from}–${to} van ${n}`,
  previous: 'Vorige',
  next: 'Volgende',
  stays: 'blijft',
  goes: 'gaat weg',
  confirm: (n: number) =>
    n === 1 ? '1 kopie verwijderen' : `${formatCount(n)} kopieën verwijderen`,
  confirmMove: (n: number) =>
    n === 1 ? '1 kopie verplaatsen' : `${formatCount(n)} kopieën verplaatsen`,
  confirmPermanent: 'Echt definitief verwijderen?',
  nothingMarked: 'Er zijn geen kopieën gemarkeerd – pas eerst regels toe of markeer kopieën.',
  dedupeFinished: (title: string, n: number) =>
    `${title}: ${formatCount(n)} ${n === 1 ? 'bestand is' : 'bestanden zijn'} ongemoeid gelaten – zie Taken.`,
};
