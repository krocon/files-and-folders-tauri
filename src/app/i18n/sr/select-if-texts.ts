import type { SI_EN } from '../../features/selectif/select-if-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

/** After "од" (genitive): "од 21 ставке". */
const ofEntries = (n: number) =>
  `${n} ${form(n, { one: 'ставке', few: 'ставке', other: 'ставки' })}`;

export const selectIf: PartialTranslation<typeof SI_EN> = {
  title: 'Означи ако…',
  template: 'Шаблон',
  templatePlaceholder: 'Изаберите претподешавање или сачувани шаблон…',
  builtInPresets: 'Брза претподешавања',
  ownTemplates: 'Сачувани шаблони',
  saveTemplate: 'Сачувај шаблон…',
  templateName: 'Име шаблона',
  saveTemplateConfirm: 'Сачувај',
  deleteTemplate: (name: string) => `Избриши „${name}“`,
  templateSaved: (name: string) => `Шаблон „${name}“ је сачуван.`,
  templatesFull: (max: number) =>
    `Може да се сачува највише ${max} ${form(max, {
      one: 'шаблон',
      few: 'шаблона',
      other: 'шаблона',
    })}.`,
  presets: {
    moviesWithCover: 'Филмови са сликом омота (и омот)',
    moviesWithoutCover: 'Филмови без слике омота',
    moviesWithSubtitles: 'Филмови са титловима (и титлови)',
    orphanedImages: 'Слике које су остале без филма',
    rawWithoutJpeg: 'RAW фотографије без JPEG датотеке',
    missingInOtherPanel: 'Недостаје у другом панелу',
    emptyFiles: 'Празне датотеке (0 B)',
    photosWithoutDate: 'Фотографије без датума снимања',
    photosWithGps: 'Фотографије са GPS подацима',
  },
  checkSection: 'Провери',
  entryKind: 'Ставке',
  entryKinds: {
    files: 'Датотеке',
    dirs: 'Фасцикле',
    both: 'Датотеке и фасцикле',
  },
  matcherKind: 'Филтер',
  matcherKinds: {
    any: 'Све',
    category: 'Категорија',
    glob: 'Образац (Glob)',
    regex: 'Регуларни израз',
  },
  categoryLabel: 'Категорија типа датотеке',
  patternLabel: 'Образац',
  globPlaceholder: '*.mkv *.mp4 -*sample*',
  regexPlaceholder: '\\(19\\d\\d\\)',
  whenSection: 'Када',
  matchModeLegend: 'Комбиновање услова',
  matchModes: {
    all: 'Сви су испуњени (И)',
    any: 'Бар један је испуњен (ИЛИ)',
  },
  addCondition: '+ Услов',
  removeCondition: (nr: number) => `Уклони услов ${nr}`,
  conditionType: 'Критеријум',
  conditionKinds: {
    companion: 'Пратећа датотека у истој фасцикли',
    otherPanel: 'Други панел',
    size: 'Величина',
    modified: 'Датум измене / старост',
    name: 'Образац имена',
    metadata: 'Метаподаци',
  },
  existenceOperators: {
    exists: 'постоји',
    missing: 'недостаје',
  },
  partnerKind: 'Тип пратеће датотеке',
  partnerFilter: 'Филтер пратећих датотека',
  stemMatchLabel: 'Основно име',
  stemMatches: {
    exact: 'Тачно (Film.mkv ↔ Film.jpg)',
    prefix: 'Почетак имена (укљ. .de.srt, -poster)',
  },
  includeCompanions: 'Означи и одговарајуће пратеће датотеке',
  otherPanelCompareLabel: 'Упореди према',
  otherPanelCompares: {
    sameName: 'Исто име',
    sameStem: 'Исто основно име',
    sameNameAndSize: 'Исто име и величина',
    newer: 'Исто име, ова страна новија',
    older: 'Исто име, ова страна старија',
  },
  noOtherPanelHint: 'Други панел тренутно не приказује ниједну ставку.',
  sizeOperators: {
    gt: 'веће од (>)',
    lt: 'мање од (<)',
    between: 'између',
    empty: 'празно (0 B)',
  },
  sizeValue: 'Величина',
  sizeMax: 'Горња граница',
  sizeUnit: 'Јединица величине',
  rangeTo: 'до',
  modifiedOperators: {
    withinLast: 'у последњих',
    olderThan: 'старије од',
    after: 'на дан или после',
    before: 'пре',
    between: 'између датума',
  },
  ageAmount: 'Трајање',
  ageUnits: {
    hours: 'сати',
    days: 'дана',
  },
  dateFrom: 'Од датума (ГГГГ-ММ-ДД)',
  dateTo: 'До датума (ГГГГ-ММ-ДД)',
  datePlaceholder: 'ГГГГ-ММ-ДД',
  nameOperators: {
    matches: 'одговара',
    notMatches: 'не одговара',
  },
  nameModes: {
    glob: 'Glob',
    regex: 'Рег. израз',
  },
  metaKey: 'Таг',
  metaOperator: 'Оператор',
  metaValue: 'Вредност',
  metaOperators: {
    exists: 'постоји',
    missing: 'недостаје',
    equals: 'једнако је',
    contains: 'садржи',
    regex: 'одговара (регуларни израз)',
    gt: 'веће од',
    lt: 'мање од',
    before: 'пре',
    after: 'после',
  },
  metaExistsHelp:
    '„постоји“ значи: има употребљиву вредност. Бинарна вредност, празна вредност или нулти датум рачунају се као да недостају.',
  metaUnavailable: 'Метаподаци овде нису доступни.',
  metaProgress: (done: number, total: number) => `Метаподаци: прочитано ${done} од ${total}`,
  metaRetry: 'Покушај поново',
  metaUnreadable: (n: number) =>
    `${n} ${form(n, {
      one: 'датотеку није било могуће прочитати',
      few: 'датотеке није било могуће прочитати',
      other: 'датотека није било могуће прочитати',
    })}`,
  effectLegend: 'Дејство на постојеће ознаке',
  combineModes: {
    replace: 'Замени',
    add: 'Додај',
    remove: 'Поништи ознаке',
    intersect: 'Пресек',
  },
  preview: 'Преглед',
  showExcluded: 'Прикажи и кандидате који не одговарају',
  colNr: 'Бр.',
  colName: 'Име',
  colFolder: 'Потфасцикла',
  colRole: 'Улога',
  colSize: 'Величина',
  roles: {
    primary: 'Главни погодак',
    companion: 'Пратећа датотека',
    excluded: 'Искључен кандидат',
    unmarkPrimary: 'Поништи ознаку (главни)',
    unmarkCompanion: 'Поништи ознаку (пратећа)',
  },
  summaryReplace: (
    marked: number,
    total: number,
    primary: number,
    companions: number,
    sizeText: string,
  ) =>
    companions > 0
      ? `Биће означено ${marked} од ${ofEntries(total)} (главних: ${primary} + пратећих: ${companions} · ${sizeText})`
      : `Биће означено ${marked} од ${ofEntries(total)} (${sizeText})`,
  summaryAdd: (added: number, resulting: number, total: number, sizeText: string) =>
    `Ново означено: ${added} → означено ${resulting} од ${ofEntries(total)} (${sizeText})`,
  summaryRemove: (removed: number, remaining: number, total: number) =>
    `Ознака се поништава за ${removed} ${form(removed, {
      one: 'ставку',
      few: 'ставке',
      other: 'ставки',
    })} (остаје означено ${remaining} од ${total})`,
  summaryIntersect: (kept: number, total: number, sizeText: string) =>
    `После пресека остаје означено ${kept} од ${ofEntries(total)} (${sizeText})`,
  problems: {
    unknownCategory: (cat: string) =>
      `Категорија типа датотеке „${cat}“ више не постоји. Изаберите доступну категорију или образац.`,
    emptyPattern: 'Унесите образац.',
    invalidRegex: (detail: string) => `Неисправан регуларни израз: ${detail}`,
    invalidNumber: 'Унесите исправан позитиван број.',
    invalidDate: 'Унесите исправан датум у облику ГГГГ-ММ-ДД.',
    invalidRange: 'Најмања вредност не сме да буде већа од највеће.',
    invalidKey: 'Унесите таг, на пример Artist, EXIF:Model или @taken.',
    barredGroup: 'Ова група не може да се користи у услову.',
    emptyValue: 'Унесите вредност.',
    metaNumber: 'Унесите број.',
    noConditions: 'Додајте бар један услов.',
  },
  cancel: 'Откажи',
  apply: 'Означи',
};
