import type { METADATA_EN } from '../../features/metadata/metadata-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const metadata: PartialTranslation<typeof METADATA_EN> = {
  searching: 'A procurar o ExifTool…',
  found: 'ExifTool encontrado.',
  missing: 'O ExifTool não está instalado.',
  tooOld: (found: string) =>
    `O ExifTool é demasiado antigo (encontrada a versão ${found}, necessária a 12.38).`,
  failed: 'Não foi possível iniciar o ExifTool.',
  macPackage: 'Ou instale o pacote para macOS de exiftool.org.',
  windowsPackage: 'Instale o pacote para Windows de exiftool.org.',
  windowsRename: 'Renomeie o programa do pacote – caso contrário, não é encontrado:',
  setting:
    'Está instalado noutro local? Indique o caminho completo em Definições → Ferramentas → “Programa ExifTool”.',
  configuredMissing:
    'O caminho configurado não corresponde a nenhum programa. Corrija-o ou apague-o em Definições → Ferramentas → “Programa ExifTool”.',
  rescan: 'Procurar novamente',
  install: 'Instalar com o Homebrew',
  installing: 'A instalar o ExifTool…',
  installInfo:
    'O ExifTool (licença do Perl: Artistic ou GPL) é instalado através do Homebrew a partir de homebrew-core. O Files and Folders não o inclui nem o atualiza.',
  homepage: 'Abrir a página do projeto',
};
