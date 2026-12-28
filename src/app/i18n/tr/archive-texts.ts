import type { ArchiveFormat } from '../../core/fs/fs.models';
import { ARCHIVE_TEXTS, type ARCHIVE_EN } from '../../features/archive/archive-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const archive: PartialTranslation<typeof ARCHIVE_EN> = {
  packTitle: 'Sıkıştır',
  unpackTitle: 'Ayıkla',
  extractTitle: 'Arşivden ayıkla',
  entries: (n: number) => `${n} öğe`,
  archives: (n: number) => `${n} arşiv`,
  name: 'Arşiv adı',
  format: 'Biçim',
  formats: {
    zip: 'ZIP',
    tar: 'TAR',
    tarGz: 'TAR.GZ',
    sevenZ: '7Z',
    rar: 'RAR',
  } as Readonly<Record<ArchiveFormat, string>>,
  level: 'Sıkıştırma',
  levelHint: (n: number) =>
    n === 0 ? '0 (yalnızca depola)' : n === 1 ? '1 (en hızlı)' : n === 9 ? '9 (en küçük)' : `${n}`,
  to: 'Hedef klasör',
  suggestions: 'Öneriler',
  intoSubfolder: (name: string) => `Alt klasöre: “${name}”`,
  intoSubfolderMany: 'Her arşivi kendi adındaki bir alt klasöre',
  ifExists: 'Dosya zaten varsa',
  linksHint: 'Bağlantılar arşive eklenmez (bildirilir).',
  unpackHint:
    'Bağlantılar ve güvenli olmayan adlara sahip öğeler (.., mutlak yollar) hiçbir zaman ayıklanmaz.',
  pack: 'Sıkıştır',
  unpack: 'Ayıkla',
  cancel: 'İptal',
  emptyName: 'Bir ad girin.',
  emptyTarget: 'Bir hedef klasör girin.',
  targetIsFile: 'Hedef bir dosya – bir klasör seçin.',
  noArchive: 'Arşiv seçilmedi – imleci bir .zip, .7z, .rar, .tar veya .tar.gz dosyasına getirin.',
  readOnly: 'Arşiv içinde yapılamaz – önce öğeleri ayıklayın (F5).',
  intoArchive:
    '7z veya RAR arşivinin içine kopyalanamaz – yalnızca ZIP, TAR ve TAR.GZ değiştirilebilir.',
  readOnlyFormat: '7z ve RAR arşivleri yalnızca okunabilir – ZIP, TAR ve TAR.GZ değiştirilebilir.',
  noRenameInto: 'Arşivin içine kopyalarken yeni bir ad verilemez.',
  linkIntoArchive: 'Arşiv içinde bağlantı oluşturulamaz.',
  deleteNoTrash: 'Arşivdeki öğeler kalıcı olarak silinir – arşivin çöp sepeti yoktur.',
  unsafeHidden: (n: number) => `Güvenli olmayan ${n} öğe gizlendi`,
  archiveBadge: (format: ArchiveFormat) =>
    format === 'sevenZ' || format === 'rar'
      ? `${ARCHIVE_TEXTS.formats[format]} · salt okunur`
      : ARCHIVE_TEXTS.formats[format],
  encryptedBadge: 'şifreli',
  password: 'Parola',
  passwordOptional: 'Parola (şifreliyse)',
  packPassword: 'Parola (isteğe bağlı)',
  passwordRepeat: 'Parolayı yineleyin',
  passwordTitle: 'Şifreli arşiv',
  passwordIntro: (path: string) => `“${path}” şifreli. Parolasını girin:`,
  passwordWrongBefore: 'Parola uymadı – yeniden deneyin.',
  passwordKept: 'Uygulama kapanana kadar bellekte tutulur – hiçbir zaman kaydedilmez.',
  open: 'Aç',
  emptyPassword: 'Parolayı girin.',
  passwordsDiffer: 'İki parola birbirinden farklı.',
  passwordTooLongRar: (n: number) => `RAR parolaları en fazla ${n} karakter olabilir.`,
  passwordNeeded: (path: string) => `“${path}” şifreli – parolasını girmek için yeniden deneyin.`,
  zipAesHint:
    'Parolalı ZIP, AES-256 kullanır: Windows Explorer ve macOS Arşiv İzlencesi bunu açamaz (7-Zip, WinZip ve Keka açabilir).',
  sevenZHint: 'Parolalı 7z, dosya adlarını da şifreler.',
};
