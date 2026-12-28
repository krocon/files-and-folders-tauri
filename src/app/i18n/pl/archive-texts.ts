import type { ArchiveFormat } from '../../core/fs/fs.models';
import type { PartialTranslation } from '../../core/i18n/i18n';
import type { ARCHIVE_EN } from '../../features/archive/archive-texts';

function pl(n: number, one: string, few: string, many: string): string {
  if (n === 1) return `1 ${one}`;
  const mod10 = Math.abs(n) % 10;
  const mod100 = Math.abs(n) % 100;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return `${n} ${few}`;
  return `${n} ${many}`;
}

/** Polskie teksty pakowania i rozpakowywania (design 016, 015). */
export const archive: PartialTranslation<typeof ARCHIVE_EN> = {
  packTitle: 'Spakuj',
  unpackTitle: 'Rozpakuj',
  extractTitle: 'Wypakuj z archiwum',
  entries: (n) => pl(n, 'element', 'elementy', 'elementów'),
  archives: (n) => pl(n, 'archiwum', 'archiwa', 'archiwów'),
  name: 'Nazwa archiwum',
  format: 'Format',
  formats: { zip: 'ZIP', tar: 'TAR', tarGz: 'TAR.GZ', sevenZ: '7Z', rar: 'RAR' },
  level: 'Kompresja',
  levelHint: (n) =>
    n === 0
      ? '0 (bez kompresji)'
      : n === 1
        ? '1 (najszybciej)'
        : n === 9
          ? '9 (najmniejszy)'
          : `${n}`,
  to: 'Do folderu',
  suggestions: 'Podpowiedzi',
  intoSubfolder: (name) => `Do podfolderu „${name}”`,
  intoSubfolderMany: 'Każde archiwum do podfolderu o jego nazwie',
  ifExists: 'Jeśli plik już istnieje',
  linksHint: 'Dowiązania nie są pakowane (zostaną zgłoszone).',
  unpackHint:
    'Dowiązania i elementy o niebezpiecznych nazwach (.., ścieżki bezwzględne) nigdy nie są rozpakowywane.',
  pack: 'Spakuj',
  unpack: 'Rozpakuj',
  cancel: 'Anuluj',
  emptyName: 'Wpisz nazwę.',
  emptyTarget: 'Wpisz folder docelowy.',
  targetIsFile: 'Cel jest plikiem – wybierz folder.',
  noArchive: 'Nie wybrano archiwum – ustaw kursor na pliku .zip, .7z, .rar, .tar lub .tar.gz.',
  readOnly: 'Niemożliwe wewnątrz archiwum – najpierw wypakuj elementy (F5).',
  intoArchive:
    'Nie można kopiować do archiwum 7z ani RAR – modyfikować można tylko ZIP, TAR i TAR.GZ.',
  readOnlyFormat:
    'Archiwa 7z i RAR są tylko do odczytu – modyfikować można tylko ZIP, TAR i TAR.GZ.',
  noRenameInto: 'Zmiana nazwy nie jest możliwa podczas kopiowania do archiwum.',
  linkIntoArchive: 'W archiwum nie można tworzyć dowiązań.',
  deleteNoTrash: 'Elementy w archiwum są usuwane trwale – archiwum nie ma kosza.',
  unsafeHidden: (n) =>
    `Ukryto ${pl(n, 'niebezpieczny element', 'niebezpieczne elementy', 'niebezpiecznych elementów')}`,
  archiveBadge: (format: ArchiveFormat) => {
    const name = { zip: 'ZIP', tar: 'TAR', tarGz: 'TAR.GZ', sevenZ: '7Z', rar: 'RAR' }[format];
    return format === 'sevenZ' || format === 'rar' ? `${name} · tylko do odczytu` : name;
  },
  encryptedBadge: 'zaszyfrowane',
  password: 'Hasło',
  passwordOptional: 'Hasło (jeśli zaszyfrowane)',
  packPassword: 'Hasło (opcjonalnie)',
  passwordRepeat: 'Powtórz hasło',
  passwordTitle: 'Zaszyfrowane archiwum',
  passwordIntro: (path) => `Archiwum „${path}” jest zaszyfrowane. Podaj hasło:`,
  passwordWrongBefore: 'Hasło nie pasuje – spróbuj ponownie.',
  passwordKept: 'Przechowywane w pamięci do zamknięcia aplikacji – nigdy nie jest zapisywane.',
  open: 'Otwórz',
  emptyPassword: 'Wpisz hasło.',
  passwordsDiffer: 'Oba hasła różnią się od siebie.',
  passwordTooLongRar: (n) => `Hasła RAR mogą mieć co najwyżej ${pl(n, 'znak', 'znaki', 'znaków')}.`,
  passwordNeeded: (path) =>
    `Archiwum „${path}” jest zaszyfrowane – spróbuj ponownie, aby podać hasło.`,
  zipAesHint:
    'ZIP z hasłem używa AES-256: Eksplorator Windows i Narzędzie archiwizujące macOS nie potrafią go otworzyć (7-Zip, WinZip i Keka tak).',
  sevenZHint: 'Archiwum 7z z hasłem szyfruje również nazwy plików.',
};
