import type { ACTION_EN } from '../../core/actions/action-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const actionMessages: PartialTranslation<typeof ACTION_EN> = {
  defaultKeymap: 'Atalhos predefinidos',
  shortcutFile: 'Ficheiro de atalhos',
  invalidShortcut: (source: string, raw: string, action: string) =>
    `${source}: “${raw}” para “${action}” não é um atalho válido.`,
  reservedShortcut: (source: string, shortcut: string, action: string) =>
    `${source}: o atalho ${shortcut} para “${action}” está reservado e foi ignorado.`,
  unknownDefault: (id: string) => `Atalhos predefinidos: ação desconhecida “${id}”.`,
  unknownOverride: (id: string) => `Ficheiro de atalhos: a ação desconhecida “${id}” foi ignorada.`,
  conflict: (s: string, owner: string, action: string) =>
    `O atalho ${s} é usado por “${owner}” e “${action}”; fica com “${owner}”.`,
  chordWins: (s: string, action: string, chord: string, owner: string) =>
    `O atalho ${s} para “${action}” não tem efeito: é o início de ${chord} (“${owner}”).`,
  extraInvalid: (label: string, shortcut: string) =>
    `${label}: o atalho “${shortcut}” não é válido.`,
  extraTaken: (label: string, shortcut: string, owner: string) =>
    `${label}: o atalho ${shortcut} já é usado por “${owner}”.`,
  comingIn: (label: string, prompt: string) => `${label} – previsto no prompt ${prompt}.`,
  failed: (label: string, message: string) => `${label}: ${message}`,
  loadFailed: (message: string) => `Não foi possível carregar os atalhos de teclado: ${message}`,
  saveFailed: (message: string) => `Não foi possível guardar os atalhos de teclado: ${message}`,
  menuFailed: (message: string) => `Menu: ${message}`,
  jobsUnavailable: (message: string) => `As tarefas não estão disponíveis: ${message}`,
  themesLoadFailed: (message: string) =>
    `Não foi possível carregar os esquemas de cores: ${message}`,
  themesSaveFailed: (message: string) =>
    `Não foi possível guardar os esquemas de cores: ${message}`,
  cancel: 'Cancelar',
};
