import {
  type ConfigFileId,
  CONFIG_TEXTS,
  type CONFIG_EN,
} from '../../features/config/config-texts';
import type { ModifierSet } from '../../features/workspace/button-bar/button-config';
import type { Platform } from '../../core/actions/platform';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

/** Texts of design 022 (button and file type configuration). */
export const config: PartialTranslation<typeof CONFIG_EN> = {
  what: {
    buttons: 'konfiguráciu tlačidiel',
    fileTypes: 'typy súborov',
  } as Readonly<Record<ConfigFileId, string>>,
  loadFailed: (what: ConfigFileId, reason: string) =>
    `Nepodarilo sa načítať ${CONFIG_TEXTS.what[what]}: ${reason}`,
  brokenKept: (file: string, bad: string) =>
    `Súbor ${file} bol neplatný; použijú sa predvolené hodnoty. Starý súbor zostal uložený ako ${bad}.`,
  brokenStayed: (file: string) =>
    `Súbor ${file} bol neplatný; použijú sa predvolené hodnoty a zmeny sa v tejto relácii neuložia.`,
  unreadable: (file: string) =>
    `Súbor ${file} sa nepodarilo prečítať; použijú sa predvolené hodnoty a zmeny sa v tejto relácii neuložia.`,
  unknownIds: (ids: string) => `Súbor buttons.json obsahuje neznáme akcie; boli vynechané: ${ids}`,
  saveFailed: (reason: string) => `Uloženie zlyhalo: ${reason}`,
  fullscreenFailed: (reason: string) =>
    `Zobrazenie na celú obrazovku sa nepodarilo prepnúť: ${reason}`,
  cancel: 'Zrušiť',
  save: 'Uložiť',
  moveUp: 'Posunúť nahor',
  moveDown: 'Posunúť nadol',
  remove: 'Odobrať',
  add: 'Pridať',
  // button configuration
  buttonsTitle: 'Konfigurácia tlačidiel',
  buttonsIntro:
    'Funkčné tlačidlá dolnej lišty, jedna sada pre každý podržaný modifikačný kláves. Vaše zmeny sa ukladajú do súboru buttons.json.',
  setsLabel: 'Sady podľa modifikačného klávesu',
  setName: (set: ModifierSet, platform: Platform) =>
    ({
      default: 'Bez modifikačného klávesu',
      shift: 'S klávesom Shift',
      ctrl: 'S klávesom Ctrl',
      alt: platform === 'macos' ? 'S klávesom ⌥ Option' : 'S klávesom Alt',
      cmd: 'S klávesom ⌘ Command',
    })[set],
  changed: 'zmenené',
  preview: 'Náhľad',
  slots: 'Tlačidlá tejto sady',
  slotsHelp: 'Šípky vyberajú, Alt+šípka nahor/nadol posúva, Delete odoberá.',
  noSlots: 'V tejto sade nie sú žiadne tlačidlá.',
  action: 'Akcia',
  actionPlaceholder: 'Hľadať akciu…',
  noMatch: 'Nenašla sa žiadna akcia',
  replace: 'Nahradiť',
  problemNone: 'Najprv vyberte akciu.',
  problemFull: (max: number) =>
    `Najviac ${max} ${form(max, { one: 'tlačidlo', few: 'tlačidlá', other: 'tlačidiel' })} v sade.`,
  problemPresent: 'Táto akcia už v sade je.',
  resetSet: 'Obnoviť túto sadu',
  resetAll: 'Obnoviť všetky sady',
  unknownNotice: (ids: string) => `Neznáme akcie v súbore buttons.json boli vynechané: ${ids}`,
  // file types
  typesTitle: 'Typy súborov',
  typesIntro:
    'Kategórie prípon súborov: ikona a farba v zozname súborov a predvoľby na označovanie podľa typu. Pri každej prípone platí prvá kategória. Vaše zmeny sa ukladajú do súboru filetypes.json.',
  categories: 'Kategórie',
  categoriesHelp: 'Šípky vyberajú, Alt+šípka nahor/nadol posúva.',
  name: 'Názov',
  extensions: 'Prípony',
  extensionsHelp: 'Oddelené medzerami, čiarkami alebo riadkami, napr. .cbz .cbr',
  icon: 'Ikona',
  color: 'Farba',
  noColor: 'Žiadna (farba textu)',
  newType: 'Nový typ',
  extensionCount: (n: number) =>
    `${n} ${form(n, { one: 'prípona', few: 'prípony', other: 'prípon' })}`,
  labelMissing: 'Chýba názov.',
  labelTooLong: (max: number) =>
    `Názov je príliš dlhý (max. ${max} ${form(max, { one: 'znak', few: 'znaky', other: 'znakov' })}).`,
  labelTaken: 'Tento názov už má iná kategória.',
  tooManyExtensions: (max: number) => `Príliš veľa prípon (max. ${max}).`,
  invalidExtensions: (list: string) => `Nie je prípona: ${list}`,
  fixProblems: 'Najprv opravte vyznačené kategórie.',
  resetDefaults: 'Obnoviť predvolené',
  everything: 'Všetko',
  builtInLabels: {
    movies: 'Filmy',
    audio: 'Zvuk',
    images: 'Obrázky',
    documents: 'Dokumenty',
    archives: 'Archívy',
    code: 'Zdrojový kód',
    executables: 'Programy',
    fonts: 'Písma',
    ebooks: 'E-knihy',
    design: 'Grafické návrhy',
    '3d': '3D modely',
  } as Readonly<Record<string, string>>,
  colorNames: {
    folder: 'Priečinok',
    document: 'Dokument',
    image: 'Obrázok',
    video: 'Video',
    audio: 'Hudba',
    archive: 'Archív',
    code: 'Zdrojový kód',
    executable: 'Program',
  } as Readonly<Record<string, string>>,
  iconNames: {
    'fa-file-o': 'Súbor',
    'fa-file-text-o': 'Textový súbor',
    'fa-file-video-o': 'Videosúbor',
    'fa-file-audio-o': 'Zvukový súbor',
    'fa-file-image-o': 'Súbor s obrázkom',
    'fa-file-archive-o': 'Súbor archívu',
    'fa-file-code-o': 'Súbor s kódom',
    'fa-file-pdf-o': 'Súbor PDF',
    'fa-file-word-o': 'Súbor Word',
    'fa-file-excel-o': 'Tabuľkový hárok',
    'fa-file-powerpoint-o': 'Prezentácia',
    'fa-cogs': 'Ozubené kolesá',
    'fa-font': 'Písmo',
    'fa-book': 'Kniha',
    'fa-paint-brush': 'Štetec',
    'fa-cube': 'Kocka',
    'fa-database': 'Databáza',
    'fa-music': 'Nota',
    'fa-film': 'Filmový pás',
    'fa-picture-o': 'Obraz',
    'fa-terminal': 'Terminál',
    'fa-envelope-o': 'Obálka',
    'fa-globe': 'Glóbus',
    'fa-lock': 'Zámka',
    'fa-gamepad': 'Herný ovládač',
    'fa-camera': 'Fotoaparát',
    'fa-table': 'Tabuľka',
    'fa-key': 'Kľúč',
    'fa-calendar-o': 'Kalendár',
    'fa-certificate': 'Certifikát',
  } as Readonly<Record<string, string>>,
};
