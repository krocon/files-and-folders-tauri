import { localeFor, type PartialTranslation } from '../../core/i18n/i18n';
import { formatCount } from '../../shared/format';
import type { TEXTS_EN } from '../../features/workspace/texts';
import { files, folders, form } from './words';

export const workspace: PartialTranslation<typeof TEXTS_EN> = {
  sideName: (side: 'left' | 'right') =>
    side === 'left' ? 'Kairysis skydelis' : 'Dešinysis skydelis',
  pathLabel: (side: 'left' | 'right') =>
    side === 'left' ? 'Kelias, kairysis skydelis' : 'Kelias, dešinysis skydelis',
  tabsLabel: (side: 'left' | 'right') =>
    side === 'left' ? 'Kortelės, kairysis skydelis' : 'Kortelės, dešinysis skydelis',
  homeFolder: 'namų aplankas',
  homeTitle: 'Namai',
  favoriteAdd: 'Įtraukti į parankinius',
  favoriteRemove: 'Pašalinti iš parankinių',
  newTab: 'Dubliuoti kortelę',
  closeTab: 'Uždaryti kortelę',
  tabMenu: {
    reload: 'Įkelti iš naujo',
    close: 'Uždaryti kortelę',
    moveToOther: (side: 'left' | 'right') =>
      side === 'left'
        ? 'Perkelti kortelę į dešinįjį skydelį'
        : 'Perkelti kortelę į kairįjį skydelį',
    cloneToOther: (side: 'left' | 'right') =>
      side === 'left'
        ? 'Dubliuoti kortelę dešiniajame skydelyje'
        : 'Dubliuoti kortelę kairiajame skydelyje',
    moveLeft: 'Perkelti kortelę kairėn',
    moveRight: 'Perkelti kortelę dešinėn',
    history: 'Istorija',
  },
  tabDrag: {
    label: (copy: boolean, title: string, side: 'left' | 'right', position: number) =>
      `${copy ? 'Kopijuoti' : 'Perkelti'} kortelę ${title} → ${side === 'left' ? 'kairė' : 'dešinė'}, vieta ${position}`,
    noTarget: (title: string) => `Kortelė ${title} – čia padėti negalima`,
    lastTab: (isMac: boolean) =>
      `Paskutinė pusės kortelė lieka – ${isMac ? '⌥' : 'Ctrl'}: ją kopijuoti`,
    full: 'Toje pusėje jau yra didžiausias galimas kortelių skaičius',
    hint: (isMac: boolean) => `${isMac ? '⌥' : 'Ctrl'}: kopijuoti · Esc: atšaukti`,
  },
  splitter: 'Skydelių skirtukas (dvigubas spustelėjimas: 50 / 50)',
  dismiss: 'Slėpti',
  missing: {
    volume: (name: string) => `Diskas „${name}“ neprijungtas.`,
    network: 'Aplankas tinklo diske nerastas – galbūt jis nepasiekiamas tik šiuo metu.',
    removeFavorite: 'Pašalinti iš parankinių',
    goTo: (name: string) => `Eiti į „${name}“`,
    retry: 'Kartoti',
  },
  sessionLoadFailed: 'Įrašyto seanso įkelti nepavyko.',
  sessionSaveFailed: 'Seanso įrašyti nepavyko:',
  folderMemoryBroken: (bad: string | null) =>
    bad
      ? `Aplankų atmintis (folder-memory.json) buvo netinkama ir palikta kaip ${bad}; pradedama nuo tuščios.`
      : 'Aplankų atmintis (folder-memory.json) buvo netinkama; pradedama nuo tuščios, o šio seanso metu ji neįrašoma.',
  folderMemoryUnreadable:
    'Aplankų atminties (folder-memory.json) perskaityti nepavyko; šio seanso metu ji neįrašoma.',
  folderMemorySaveFailed: 'Aplankų atminties įrašyti nepavyko:',
  folderReplaced: (from: string, to: string) =>
    `Aplanko nebėra: ${from} – vietoj jo rodomas ${to}.`,
  comingIn: (prompt: string) => `Dar neįgyvendinta (planas ${prompt})`,
  loading: 'Įkeliama…',
  slowFolder: 'Aplankas atsako lėtai…',
  cancelLoading: 'Atšaukti',
  cancelHint: 'Esc',
  openCancelled: 'Aplanko atidarymas atšauktas.',
  retry: 'Bandyti dar kartą',
  refreshing: 'atnaujinama…',
  cachedAt: (at: Date) =>
    `${at.toLocaleTimeString(localeFor('lt'), { hour: '2-digit', minute: '2-digit' })} duomenys · tikrinama…`,
  cachedTitle: (at: Date) =>
    `Rodoma iš atminties (${at.toLocaleString(localeFor('lt'))}) – aplankas skaitomas iš naujo. Ištrinti, perkelti ir pervadinti bus galima tik po to.`,
  cachedAnnounce: 'Rodoma iš atminties, aplankas tikrinamas.',
  unchecked: 'aplankas dar tikrinamas – netrukus bandykite dar kartą',
  unreadable: (n: number) => `neperskaitoma: ${n}`,
  notWatched: (reason: string | null) =>
    reason === 'network'
      ? 'automatiškai neatnaujinama (tinklo diskas)'
      : 'automatiškai neatnaujinama',
  slowWatched: 'atnaujinama periodiškai tikrinant',
  watchHint: 'Atnaujinkite veiksmu „Įkelti iš naujo“ (Ctrl+R / ⌘R)',
  calculating: (n: number) =>
    n === 1
      ? 'Skaičiuojamas aplanko dydis…'
      : `Skaičiuojami ${n} ${form(n, { one: 'aplanko', other: 'aplankų' })} dydžiai…`,
  hiddenMarked: (n: number) => `+${n} pažymėta, bet nerodoma dėl filtro`,
  removing: 'Šalinama…',
  arriving: {
    row: 'Atsisiunčiama – dar ne failas',
    processing: 'Atsisiųsta – apdorojama…',
    of: (done: string, total: string) => `${done} iš ${total}`,
    sofar: (done: string) => `kol kas ${done}`,
  },
  runProgramTitle: 'Paleisti programą?',
  runProgramMessage: 'Šis failas yra programa. Paleiskite tik tada, jei ja pasitikite.',
  runProgramConfirm: 'Paleisti',
  pathInput: 'Eiti į kelią',
  pathPlaceholder: 'Aplankas arba failas – failas atidaromas (Shift+Enter: tik nueiti prie jo)',
  pathFieldHint:
    'Enter: eiti į aplanką; failo kelias failą ir atidaro, kaip dvigubas spustelėjimas.\nShift+Enter: tik nueiti, nieko neatidarant.\nEsc: atšaukti.',
  enterPathHint: (shortcut: string) =>
    (shortcut
      ? `Spustelėkite, kad įvestumėte kelią (${shortcut})`
      : 'Spustelėkite, kad įvestumėte kelią') + ' – failo kelias atidaro failą',
  folderMenu: 'Aplankai: namai, diskai, kito skydelio kortelės, parankiniai, paskutiniai',
  showHidden: 'Rodyti paslėptus failus',
  filter: 'Filtras',
  filterPlaceholder: '*.txt -juodraštis',
  quickSearch: {
    label: 'Greitoji paieška',
    placeholder: 'Greitoji paieška…',
    prevMatch: 'Ankstesnė atitiktis (↑)',
    nextMatch: 'Kita atitiktis (↓)',
    toggleFilter: (isMac: boolean) =>
      isMac ? 'Filtruoti rodinį (Ctrl+S / ⌘S)' : 'Filtruoti rodinį (Ctrl+S)',
    close: 'Uždaryti greitąją paiešką (Esc)',
    noMatch: 'Atitikčių nėra',
    count: (current: number, total: number) => (current > 0 ? `${current} / ${total}` : `${total}`),
  },
  folderMenuFilter: 'Filtruoti aplankus…',
  folderMenuNoMatch: 'Atitikčių nėra',
  menuHome: 'Namai',
  menuOtherTabs: (side: 'left' | 'right') =>
    side === 'left' ? 'Kairiojo skydelio kortelės' : 'Dešiniojo skydelio kortelės',
  menuFavorites: 'Parankiniai',
  menuRecent: 'Paskutiniai',
  menuConnected: 'prisijungta',
  menuUnreachable: 'nepasiekiamas',
  menuEmpty: '(nėra)',
  emptyFolder: 'Šis aplankas tuščias.',
  noHits: 'Rezultatų (dar) nėra.',
  marked: 'pažymėta, ',
  lossyName: 'Pavadinime yra netinkamų simbolių – naršyti dar negalima',
  columns: {
    name: 'Pavadinimas',
    ext: 'Plėt.',
    size: 'Dydis',
    modified: 'Pakeista',
    folder: 'Aplankas',
    path: 'Kelias',
    group: 'Grupė',
    created: 'Sukurta',
    accessed: 'Prieiga',
    attrs: 'Atrib.',
    type: 'Tipas',
  },
  types: { folder: 'Aplankas', link: 'Nuoroda', file: 'Failas' },
  bytesTitle: (marked: number, total: number) => `${formatCount(marked)} / ${formatCount(total)} B`,
  status: {
    in: '·',
    files: (n: number) => files(n),
    folders: (n: number) => folders(n),
  },
};
