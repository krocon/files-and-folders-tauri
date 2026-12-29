import type { SHELL_EN } from '../../features/shell/shell-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const shell: PartialTranslation<typeof SHELL_EN> = {
  region: 'Kabuk',
  input: 'Kabuk komutu',
  placeholder: 'Kabuk komutu girin',
  placeholderArchive: 'Arşiv içinde kullanılamaz',
  placeholderNoFolder: 'Bu panel bir klasör göstermiyor',
  placeholderDisabled: 'Kabuk çubuğu ayarlarda kapatılmış',
  suggestions: 'Geçmişteki komutlar',
  output: 'Kabuk çıktısı',
  stop: 'Durdur',
  stopTitle: 'Komutu durdur (Esc)',
  copy: 'Kopyala',
  copyTitle: 'Çıktıyı kopyala',
  clear: 'Temizle',
  clearTitle: 'Çıktıyı temizle',
  collapse: 'Çıktıyı gizle',
  expand: 'Çıktıyı göster',
  resize: 'Kabuk çıktısının yüksekliği',
  running: 'çalışıyor…',
  interactiveHint:
    'Etkileşimli programlar (vim, ssh, top) için terminal gerekir: Terminali burada aç.',
  trimmed: '… eski satırlar kaldırıldı',
  dropped: (kb: number) => `… çıktının ${kb} KB kadarı atlandı`,
  exitCode: (code: number) => `Çıkış kodu ${code}`,
  signal: (sig: number) => `Sinyalle sonlandı: ${sig}`,
  cancelled: 'İptal edildi',
  stillRunning: 'Bir komut hâlâ çalışıyor – Esc iptal eder.',
  finished: (code: number | null) =>
    code === 0 || code === null ? 'Komut bitti.' : `Komut bitti, çıkış kodu: ${code}.`,
  copied: 'Çıktı kopyalandı.',
  loginEnvUnavailable: (reason: string) =>
    `Oturum açma kabuğunun PATH değeri okunamadı (${reason}); uygulamanın PATH değeri ve standart konumlar kullanılıyor. Ayarlar → Kabuk.`,
  loginEnvReasons: {
    timeout: '10 sn içinde yanıt gelmedi',
    noEof: 'kabuk sona erdi, ama başlattığı bir program çıktıyı açık tutuyor',
    exitStatus: 'kabuk, ortamını yazdırmadan önce bir hatayla sona erdi',
    incomplete: 'kabuk, ortamını yazdırmadan önce sona erdi',
    noPath: 'ortamında PATH yok',
    spawn: 'kabuk başlatılamadı',
    tooLarge: 'çok fazla çıktı',
    notPosix: 'POSIX kabuğu değil',
    unknown: 'bilinmeyen neden',
  } as Readonly<Record<string, string>>,
  loginModes: {
    login: 'oturum açma kabuğu',
    loginInteractive: '.zshrc/.bashrc içeren oturum açma kabuğu',
  } as Readonly<Record<string, string>>,
  loginStatusOff: 'Oturum açma PATH: kapalı (Ayarlar → Kabuk).',
  loginStatusNotPosix: 'Oturum açma PATH: bu sistemde kullanılmıyor.',
  loginStatusRunning: (shell: string) => `Oturum açma PATH: ${shell} hâlâ sorgulanıyor …`,
  loginStatusOk: (shell: string, mode: string, ms: number, entries: number) =>
    `Oturum açma PATH: okundu, kabuk: ${shell} (${mode}), ${ms} ms, ${entries} öğe.`,
  loginStatusFailed: (shell: string, mode: string, reason: string, ms: number) =>
    `Oturum açma PATH: okunamadı, kabuk: ${shell} (${mode}): ${reason}, ${ms} ms sonra. Komutlar uygulamanın PATH değerini ve standart konumları kullanır.`,
};
