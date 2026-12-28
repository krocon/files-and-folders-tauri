import type {
  Who,
  What,
  Special,
  FlagName,
  TimeName,
} from '../../features/attributes/attributes-logic';
import type { AT_EN } from '../../features/attributes/attributes-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

const entries = (n: number) => `${n} öğe`;

export const attributes: PartialTranslation<typeof AT_EN> = {
  title: (n: number, first: string) =>
    n === 1 ? `Öznitelikleri değiştir – ${first}` : `Öznitelikleri değiştir – ${entries(n)}`,
  permissions: 'İzinler',
  who: { owner: 'Sahip', group: 'Grup', others: 'Diğerleri' } satisfies Record<Who, string>,
  what: { read: 'Okuma', write: 'Yazma', exec: 'Çalıştırma' } satisfies Record<What, string>,
  bitLabel: (who: string, what: string) => `${who}: ${what}`,
  special: {
    setuid: 'Kullanıcı kimliğini ayarla (setuid)',
    setgid: 'Grup kimliğini ayarla (setgid)',
    sticky: 'Yapışkan bit',
  } satisfies Record<Special, string>,
  specialWarning:
    'setuid/setgid, bir programın sahibinin veya grubunun haklarıyla çalışmasını sağlar – yalnızca nedenini biliyorsanız ayarlayın.',
  octal: 'Sekizli',
  octalHint: '3 basamak (rwx) veya 4 (setuid/setgid/yapışkan ile); değerler farklıysa boş',
  octalInvalid: '0 ile 7 arasında 3 veya 4 basamak girin',
  attributes: 'Öznitelikler',
  flags: {
    readonly: 'Salt okunur',
    hidden: 'Gizli',
    system: 'Sistem',
    archive: 'Arşiv',
  } satisfies Record<FlagName, string>,
  times: 'Zamanlar',
  time: {
    modified: 'Değiştirilme',
    accessed: 'Erişim',
    created: 'Oluşturulma',
  } satisfies Record<TimeName, string>,
  change: (what: string) => `${what} zamanını değiştir`,
  now: 'Şimdi',
  at: 'Tarih ve saat',
  timeInvalid: 'Geçerli bir tarih ve saat girin',
  recursive: 'Seçili klasörlerin içeriğini de değiştir',
  applyTo: 'Uygulanacak öğeler',
  applyToOptions: {
    all: 'Dosyalar ve klasörler',
    files: 'Yalnızca dosyalar',
    dirs: 'Yalnızca klasörler',
  },
  mixedHint: 'Tire şu anlama gelir: seçili öğeler farklı – bu değer olduğu gibi kalır.',
  loading: 'Geçerli değerler okunuyor…',
  summary: (n: number, changes: number, recursive: boolean) =>
    `${entries(n)}${recursive ? ', klasör içerikleriyle' : ''} · ${changes} değişiklik`,
  links: (n: number) => `${n} bağlantı değişmeden kalır`,
  nothing: 'Henüz bir şey değiştirilmedi',
  cancel: 'İptal',
  run: 'Değiştir',
  failed: (msg: string) => `Öznitelikler değiştirilemedi: ${msg}`,
  withErrors: (n: number) =>
    `Öznitelikler değiştirildi – ${entries(n)} değiştirilemedi (bkz. Görevler)`,
  done: (n: number, skipped: number) =>
    `${entries(n)} için öznitelikler değiştirildi${
      skipped === 0 ? '' : ` (${skipped} bağlantı veya başka sürücü atlandı)`
    }`,
};
