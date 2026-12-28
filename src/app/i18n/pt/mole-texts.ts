import type { MOLE_EN } from '../../features/mole/mole-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { count, entries } from './words';

export const mole: PartialTranslation<typeof MOLE_EN> = {
  title: 'Limpar o Mac (Mole)',
  checking: 'A procurar o Mole…',
  unsupported: 'O Mole só está disponível no macOS.',
  missing: 'O Mole não está instalado.',
  installInfo:
    'O Mole é um programa de limpeza gratuito para o Mac (GPL-3.0, de tw93). O Files and Folders pode instalá-lo com o Homebrew a partir de homebrew-core. Não inclui o Mole nem o atualiza – as atualizações ficam a cargo do Homebrew.',
  noBrew:
    'O Homebrew não foi encontrado, por isso não é possível instalar o Mole a partir daqui. Instale primeiro o Homebrew ou execute isto num terminal:',
  install: 'Instalar com o Homebrew',
  homepage: 'Abrir a página do projeto',
  copyCommand: 'Copiar comando',
  installing: 'A instalar o Mole com o Homebrew…',
  tooOld: (version: string | null) =>
    version
      ? `O Mole ${version} é demasiado antigo – o Files and Folders precisa da versão 1.53.0 ou mais recente. Atualize-o num terminal:`
      : 'Este Mole não indica a sua versão – o Files and Folders precisa da versão 1.53.0 ou mais recente. Atualize-o num terminal:',
  scanning:
    'Passo 1 de 2 – pré-visualização. O Mole está a ver o que poderia ser limpo; ainda nada é eliminado.',
  stepsLabel: 'Áreas que o Mole já percorreu',
  stepDone: 'concluída',
  stepRunning: 'em curso',
  starting: 'A iniciar…',
  idle: 'Ainda não há nenhuma pré-visualização.',
  makePreview: 'Criar pré-visualização',
  refresh: 'Atualizar pré-visualização',
  version: (version: string) => `Mole ${version}`,
  colSection: 'Área',
  colPath: 'Caminho',
  colSize: 'Tamanho',
  tableLabel: 'O que o Mole removeria',
  trashEntries: (n: number) => `(${entries(n)})`,
  notesTitle: 'Também, sem caminho',
  systemSkipped: 'As caches do sistema não são tocadas (precisam de sudo).',
  summary: (space: string, items: number) => `Possível: ${space} · ${entries(items)}`,
  protectedCount: (n: number) => count(n, 'padrão protegido', 'padrões protegidos'),
  showWhitelist: 'Mostrar lista de exceções',
  notRecognised:
    'O Files and Folders não reconheceu o formato desta pré-visualização. Este é o texto original do Mole:',
  adminSession:
    'O Mole pode ter acesso de administrador neste Mac (sudo sem palavra-passe). Nesse caso, também limparia caches do sistema – o Files and Folders não faz isso. Em vez disso, execute isto num terminal:',
  reveal: 'Mostrar no painel',
  protect: 'Proteger',
  protectHint:
    '“Proteger” adiciona o caminho à lista de exceções do Mole. O Mole pode então conservar mais do que este item (as pastas acima dele).',
  clean: 'Limpar…',
  close: 'Fechar',
  cancel: 'Cancelar',
  cleaning: 'Passo 2 de 2 – o Mole está a limpar…',
  done: 'O Mole terminou.',
  cancelledClean: 'Cancelado. O que o Mole eliminou até então continua eliminado.',
  newPreview: 'Nova pré-visualização',
  retry: 'Tentar novamente',
  failed: 'Não funcionou.',
  confirmTitle: 'Limpar agora?',
  confirmPermanent: 'O Mole elimina definitivamente – não move para o Lixo.',
  confirmTrashCount: (n: number) => `O Mole esvazia o Lixo (${entries(n)}).`,
  confirmTrashMaybe: 'O Mole esvazia o Lixo, se nessa altura não estiver vazio.',
  confirmDecides:
    'O Mole volta a decidir quando é executado. Pode ser mais ou menos do que na pré-visualização.',
  confirmTools: 'Para isso, o Mole também executa outros programas (por exemplo, Homebrew, npm).',
  confirmSpace: (space: string) => `A pré-visualização encontrou cerca de ${space}.`,
  confirmClean: 'Limpar',
};
