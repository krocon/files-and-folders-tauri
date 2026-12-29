import type { PartialTranslation } from '../../core/i18n/i18n';
import type { SI_EN } from '../../features/selectif/select-if-texts';

function ru(n: number, one: string, few: string, many: string): string {
  const a = Math.abs(n);
  const m10 = a % 10;
  const m100 = a % 100;
  if (m10 === 1 && m100 !== 11) return one;
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return few;
  return many;
}

/** Русские тексты диалога «Отметить, если…». */
export const selectIf: PartialTranslation<typeof SI_EN> = {
  title: 'Отметить, если…',
  template: 'Шаблон',
  templatePlaceholder: 'Выберите пресет или сохранённый шаблон…',
  builtInPresets: 'Быстрые пресеты',
  ownTemplates: 'Сохранённые шаблоны',
  saveTemplate: 'Сохранить шаблон…',
  templateName: 'Название шаблона',
  saveTemplateConfirm: 'Сохранить',
  deleteTemplate: (name) => `Удалить «${name}»`,
  templateSaved: (name) => `Шаблон «${name}» сохранён.`,
  templatesFull: (max) =>
    `Можно сохранить не более ${max} ${ru(max, 'шаблона', 'шаблонов', 'шаблонов')}.`,
  presets: {
    moviesWithCover: 'Фильмы с обложкой (включая обложку)',
    moviesWithoutCover: 'Фильмы без обложки',
    moviesWithSubtitles: 'Фильмы с субтитрами (включая субтитры)',
    orphanedImages: 'Лишние изображения без фильма',
    rawWithoutJpeg: 'RAW-фото без JPEG',
    missingInOtherPanel: 'Отсутствует в другой панели',
    emptyFiles: 'Пустые файлы (0 Б)',
    photosWithoutDate: 'Фото без даты съёмки',
    photosWithGps: 'Фото с GPS',
  },
  checkSection: 'Проверить',
  entryKind: 'Элементы',
  entryKinds: {
    files: 'Файлы',
    dirs: 'Папки',
    both: 'Файлы и папки',
  },
  matcherKind: 'Фильтр',
  matcherKinds: {
    any: 'Все',
    category: 'Категория',
    glob: 'Шаблон (Glob)',
    regex: 'Регулярное выражение',
  },
  categoryLabel: 'Категория типа файлов',
  patternLabel: 'Шаблон',
  globPlaceholder: '*.mkv *.mp4 -*образец*',
  regexPlaceholder: '\\(20\\d\\d\\)',
  whenSection: 'Когда',
  matchModeLegend: 'Объединение условий',
  matchModes: {
    all: 'Выполняются все (И)',
    any: 'Выполняется хотя бы одно (ИЛИ)',
  },
  addCondition: '+ Условие',
  removeCondition: (nr) => `Удалить условие ${nr}`,
  conditionType: 'Критерий',
  conditionKinds: {
    companion: 'Сопутствующий файл в той же папке',
    otherPanel: 'Другая панель',
    size: 'Размер',
    modified: 'Дата изменения / возраст',
    name: 'Шаблон имени',
    metadata: 'Метаданные',
  },
  existenceOperators: {
    exists: 'существует',
    missing: 'отсутствует',
  },
  partnerKind: 'Тип сопутствующего',
  partnerFilter: 'Фильтр сопутствующего',
  stemMatchLabel: 'Базовое имя',
  stemMatches: {
    exact: 'Точное (Фильм.mkv ↔ Фильм.jpg)',
    prefix: 'Префикс (вкл. .ru.srt, -poster)',
  },
  includeCompanions: 'Также отметить найденные сопутствующие файлы',
  otherPanelCompareLabel: 'Сравнить по',
  otherPanelCompares: {
    sameName: 'То же имя',
    sameStem: 'То же базовое имя',
    sameNameAndSize: 'Те же имя и размер',
    newer: 'То же имя, здесь новее',
    older: 'То же имя, здесь старше',
  },
  noOtherPanelHint: 'В другой панели сейчас нет элементов.',
  sizeOperators: {
    gt: 'больше (>)',
    lt: 'меньше (<)',
    between: 'между',
    empty: 'пустой (0 Б)',
  },
  sizeValue: 'Значение размера',
  sizeMax: 'Верхняя граница',
  sizeUnit: 'Единица размера',
  rangeTo: 'до',
  modifiedOperators: {
    withinLast: 'за последние',
    olderThan: 'старше',
    after: 'не раньше даты',
    before: 'раньше даты',
    between: 'между датами',
  },
  ageAmount: 'Период',
  ageUnits: {
    hours: 'ч.',
    days: 'дн.',
  },
  dateFrom: 'Дата с (ГГГГ-ММ-ДД)',
  dateTo: 'Дата по (ГГГГ-ММ-ДД)',
  datePlaceholder: 'ГГГГ-ММ-ДД',
  nameOperators: {
    matches: 'совпадает с',
    notMatches: 'не совпадает с',
  },
  nameModes: {
    glob: 'Glob',
    regex: 'Regex',
  },
  metaKey: 'Тег',
  metaOperator: 'Оператор',
  metaValue: 'Значение',
  metaOperators: {
    exists: 'существует',
    missing: 'отсутствует',
    equals: 'равно',
    contains: 'содержит',
    regex: 'соответствует (регулярное выражение)',
    gt: 'больше',
    lt: 'меньше',
    before: 'раньше',
    after: 'позже',
  },
  metaExistsHelp:
    '«существует» означает: есть пригодное значение. Двоичное, пустое значение или нулевая дата считаются отсутствующими.',
  metaUnavailable: 'Здесь метаданные недоступны.',
  metaProgress: (done, total) => `Метаданные: прочитано ${done} из ${total}`,
  metaRetry: 'Повторить',
  metaUnreadable: (n) => `Не удалось прочитать файлов: ${n}`,
  effectLegend: 'Действие с текущим выделением',
  combineModes: {
    replace: 'Заменить',
    add: 'Добавить',
    remove: 'Снять отметку',
    intersect: 'Пересечь',
  },
  preview: 'Предпросмотр',
  showExcluded: 'Показать несовпадающих кандидатов',
  colNr: '№',
  colName: 'Имя',
  colFolder: 'Подпапка',
  colRole: 'Роль',
  colSize: 'Размер',
  roles: {
    primary: 'Основное совпадение',
    companion: 'Сопутствующий',
    excluded: 'Исключённый кандидат',
    unmarkPrimary: 'Снять отметку (основной)',
    unmarkCompanion: 'Снять отметку (сопутствующий)',
  },
  summaryReplace: (marked, total, primary, companions, sizeText) =>
    `${ru(marked, 'Будет отмечен', 'Будут отмечены', 'Будет отмечено')} ${marked} из ${total} ${ru(total, 'элемента', 'элементов', 'элементов')}` +
    (companions > 0
      ? ` (${primary} ${ru(primary, 'основной', 'основных', 'основных')} + ${companions} ${ru(companions, 'сопутствующий', 'сопутствующих', 'сопутствующих')} · ${sizeText})`
      : ` (${sizeText})`),
  summaryAdd: (added, resulting, total, sizeText) =>
    `${ru(added, 'Добавлен', 'Добавлены', 'Добавлено')} ${added} → отмечено ${resulting} из ${total} ${ru(total, 'элемента', 'элементов', 'элементов')} (${sizeText})`,
  summaryRemove: (removed, remaining, total) =>
    `С ${removed} ${ru(removed, 'элемента', 'элементов', 'элементов')} будет снята отметка (${remaining} из ${total} ${ru(remaining, 'останется отмеченным', 'останутся отмеченными', 'останется отмечено')})`,
  summaryIntersect: (kept, total, sizeText) =>
    `${ru(kept, 'Останется отмеченным', 'Останутся отмеченными', 'Останется отмечено')} ${kept} из ${total} ${ru(total, 'элемента', 'элементов', 'элементов')} после пересечения (${sizeText})`,
  problems: {
    unknownCategory: (cat) =>
      `Категория типа файлов «${cat}» больше не существует. Выберите доступную категорию или шаблон.`,
    emptyPattern: 'Введите шаблон.',
    invalidRegex: (detail) => `Недопустимое регулярное выражение: ${detail}`,
    invalidNumber: 'Введите корректное положительное число.',
    invalidDate: 'Введите корректную дату в формате ГГГГ-ММ-ДД.',
    invalidRange: 'Минимальное значение не может превышать максимальное.',
    invalidKey: 'Введите тег, например Artist, EXIF:Model или @taken.',
    barredGroup: 'Эту группу нельзя использовать в условии.',
    emptyValue: 'Введите значение.',
    metaNumber: 'Введите число.',
    noConditions: 'Добавьте хотя бы одно условие.',
  },
  cancel: 'Отмена',
  apply: 'Отметить',
};
