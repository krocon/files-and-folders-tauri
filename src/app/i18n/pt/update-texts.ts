import type { UPDATE_EN } from '../../features/update/update-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const update: PartialTranslation<typeof UPDATE_EN> = {
  title: 'Procurar atualizações',
  checking: 'A perguntar ao GitHub pela versão mais recente…',
  upToDate: (v: string) => `Tem a versão mais recente (${v}).`,
  available: (v: string) => `Está disponível a versão ${v}.`,
  yours: (v: string) => `Tem a versão ${v}.`,
  published: (date: string) => `Publicada em ${date}.`,
  notes: 'Notas da versão',
  notesCut: '(encurtado – as notas completas estão na página da versão)',
  skipped: 'Optou por ignorar esta versão.',
  failed: 'A verificação falhou.',
  privacy: 'Um pedido ao GitHub, sem dados pessoais.',
  openPage: 'Abrir a página da versão',
  skip: 'Ignorar esta versão',
  unskip: 'Lembrar-me novamente',
  retry: 'Tentar novamente',
  close: 'Fechar',
  hint: (v: string) => `O Files and Folders ${v} está disponível.`,
  details: 'Detalhes…',
  dismiss: 'Dispensar',
  aboutCheck: 'Procurar atualizações',
};
