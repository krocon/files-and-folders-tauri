import type { DISK_ACCESS_EN } from '../../features/diskaccess/disk-access-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const diskAccess: PartialTranslation<typeof DISK_ACCESS_EN> = {
  title: 'Acesso completo ao disco',
  checking: 'A verificar…',
  granted: 'O acesso completo ao disco está ativado. O macOS já não pergunta por cada pasta.',
  denied:
    'O macOS pergunta separadamente por cada local protegido – Documentos, Secretária, Descargas, unidades externas e de rede. Não é possível reunir estas perguntas numa só. Com o acesso completo ao disco, elas deixam de aparecer.',
  unknown: 'Não foi possível determinar se o acesso completo ao disco está ativado.',
  notNeeded: 'Só o macOS tem esta permissão. Neste sistema não há nada a fazer.',
  howTo: 'Como ativar',
  step1: 'Abra Definições do Sistema → Privacidade e segurança → Acesso completo ao disco.',
  step2:
    'Ative “Files and Folders”. Se não estiver na lista, adicione-o com “+” a partir de Aplicações (ou da pasta onde o abriu).',
  step3: 'Reinicie o Files and Folders – o macOS oferece “Sair e voltar a abrir”.',
  unsigned:
    'O macOS associa a permissão à assinatura da aplicação. Se o interruptor voltar atrás depois de uma atualização (por exemplo, a partir de uma versão antiga não assinada), remova a entrada antiga com “−”, adicione novamente a aplicação atual com “+” e confirme que não resta nenhuma cópia desatualizada em Aplicações.',
  openFailed: 'As Definições do Sistema não abriram.',
  openSettings: 'Abrir Definições do Sistema',
  recheck: 'Verificar novamente',
  close: 'Fechar',
  hint: 'O macOS pergunta por cada pasta separadamente. O acesso completo ao disco acaba com estas perguntas.',
  details: 'Detalhes…',
  dismiss: 'Não mostrar novamente',
};
