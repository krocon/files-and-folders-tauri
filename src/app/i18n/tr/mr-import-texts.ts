import type { MrAreaId } from '../../features/mrimport/mr-import-logic';
import type { MrScan, MrSkipReason } from '../../core/mrimport/mr-import.models';
import type { MR_IMPORT_EN } from '../../features/mrimport/mr-import-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const mrImport: PartialTranslation<typeof MR_IMPORT_EN> = {
  title: 'Files and Folders uygulamasından içe aktar (eski sürüm)',
  intro:
    'Eski sürümde (files-and-folders-mr) değiştirdiklerinizi devralır: kısayollar, düğmeler, dosya türleri, arama desenleri, araçlar, renk şemaları ve iki ayar.',
  folder: 'Eski kurulumun klasörü',
  folderHelp: 'Depo klasörü, apps/fnf-api/src/assets veya bunun assets klasörü.',
  search: 'Ara',
  searching: 'Aranıyor…',
  found: (root: string) => `Bulundu: ${root}`,
  notFound: (path: string) => `Eski sürümün yapılandırması şurada bulunamadı: ${path}.`,
  areasLegend: 'İçe aktarılacaklar',
  areaNames: {
    shortcuts: 'Klavye kısayolları',
    buttons: 'Düğmeler',
    fileTypes: 'Dosya türleri',
    search: 'Arama desenleri',
    tools: 'Araçlar',
    colors: 'Renk şemaları',
    setup: 'Ayarlar',
  } as Readonly<Record<MrAreaId, string>>,
  osNames: { osx: 'macOS', windows: 'Windows', linux: 'Linux' } as Readonly<
    Record<MrScan['os'], string>
  >,
  shortcutsOf: (os: string) => `Klavye kısayolları (${os})`,
  toImport: (n: number) => `${n} içe aktarılacak`,
  conflicts: (n: number) => `${n} çakışma`,
  skipped: (n: number) => `${n} aktarılmadı`,
  unchanged: (n: number) => `${n} değişmedi`,
  nothingNew: 'yeni bir şey yok',
  notFoundArea: 'bulunamadı',
  details: 'Ayrıntılar',
  conflictsHeading: 'Çakışmalar',
  skippedHeading: 'Aktarılmayanlar',
  shortcutConflict: (shortcut: string, from: string, to: string) => `${shortcut}: ${from} → ${to}`,
  replaced: (name: string) => `${name} – kendi öğenizin yerine geçer`,
  copied: (name: string) => `${name} – zaten var, kopya olarak eklenir`,
  changedSetting: (name: string) => `${name} – kendi değerinizin yerine geçer`,
  reasons: {
    table_navigation: 'gezinme tuşları artık dosya listesine ait',
    no_equivalent: 'bu işlev artık yok',
    unknown_action: 'bilinmeyen eylem',
    never_fired: 'eski sürümde hiç çalışmıyordu',
    meta_key: 'Windows tuşunu kullanıyor',
    unknown_key: 'bilinmeyen tuş',
    removed: 'eski sürümde kaldırılmış – olduğu gibi kalır',
    too_many: 'çok fazla öğe',
    old_script: 'eski sürümün bir betiğini kullanıyor',
    invalid: 'geçersiz öğe',
    not_applicable: 'gerekmiyor – iletişim kutuları ana pencerede açılır',
    too_big: 'dosya çok büyük',
    broken: 'dosya geçersiz',
    unreadable: 'dosya okunamadı',
    invalid_shortcut: 'geçersiz kısayol',
    reserved: 'ayrılmış kısayol',
  } as Readonly<Record<MrSkipReason, string>>,
  toolsWarning: 'Araçlar program başlatır – içe aktardıktan sonra denetleyin.',
  modeLegend: 'Çakışma olduğunda',
  merge: 'Birleştir – içe aktarılan geçerli olur',
  replace: 'Seçilen alanlardaki kendi öğelerimi değiştir',
  modeHelp: 'Renk şemaları her zaman eklenir. Araçlar: “değiştir” seçeneği terminal ayarını korur.',
  backupsNote: 'Değişen her dosyanın yanında bir yedek (.bak) saklanır.',
  importButton: 'İçe aktar',
  close: 'Kapat',
  confirmTitle: 'Eski yapılandırma içe aktarılsın mı?',
  confirmConflicts: (n: number) =>
    `Var olan ${n} öğe değişecek (bkz. “Ayrıntılar”). Yedekler dosyaların yanında saklanır.`,
  confirmReplace:
    '“Değiştir” seçeneği: seçilen alanlardaki kendi öğeleriniz silinir. Yedekler dosyaların yanında saklanır.',
  importing: 'İçe aktarılıyor…',
  done: (areas: string) => `İçe aktarıldı: ${areas}.`,
  doneNothing: 'Hiçbir şey içe aktarılmadı.',
  backups: (n: number) => `${n} yedek oluşturuldu.`,
  partFailed: (part: string, path: string) => `${part}: yazılamadı (${path}).`,
  partSkipped: (part: string) =>
    `${part}: atlandı, çünkü var olan dosya okunamadı veya daha yeni bir sürüme ait.`,
  sourceChanged:
    'Araçlar içe aktarılmadı: eski sürümün dosyası önizlemeden sonra değişti – yeniden arayın.',
  tooManyTools: 'Araçlar içe aktarılmadı: çok fazla araç olurdu (en fazla 200).',
  valueRefused: (key: string) =>
    `${key} değiştirilmedi: içe aktarılan değer çok büyük veya geçersiz.`,
  toolShortcut: (tool: string, shortcut: string, owner: string) =>
    `${tool}: ${shortcut} kısayolunun sahibi: ${owner} – araca kısayol atanmaz`,
  colorFailed: (name: string, reason: string) => `${name}: ${reason}`,
  failed: (reason: string) => `İçe aktarma başarısız oldu: ${reason}`,
};
