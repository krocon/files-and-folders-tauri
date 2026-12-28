import type { FS_ERROR_EN } from '../../core/fs/fs-error-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const fsErrors: PartialTranslation<typeof FS_ERROR_EN> = {
  not_found: 'O ficheiro ou a pasta não existe (ou já não existe).',
  permission_denied: 'Acesso negado – não tem permissão para ler esta pasta.',
  not_a_directory: 'Isto não é uma pasta.',
  not_a_file: 'Isto é uma pasta, não um ficheiro.',
  executable: 'Este ficheiro é um programa.',
  target_inside_source: 'A pasta de destino está dentro da pasta de origem.',
  same_source_target: 'A pasta de origem e a de destino são a mesma.',
  disk_full: 'O disco está cheio.',
  already_exists: 'Já existe um ficheiro ou uma pasta com este nome.',
  invalid_name: 'Este nome não é permitido.',
  dangerous_path: 'Isto é uma unidade, a sua pasta pessoal ou uma pasta do sistema.',
  trash_failed: 'Não foi possível mover o item para o Lixo.',
  no_trash:
    'Esta unidade não tem Lixo (unidade de rede ou amovível). Nada foi eliminado – em alternativa, elimine permanentemente.',
  duplicate_target: 'Outro item selecionado recebe o mesmo nome.',
  undo_unavailable: 'Não há nada para desfazer.',
  program_not_found: 'O programa não foi encontrado – está instalado? (tools.json)',
  unknown_tool: 'Esta ferramenta não está configurada (ou já não está).',
  too_many_files: 'Demasiados itens para esta ferramenta.',
  too_many: 'Demasiados itens de uma só vez.',
  invalid_pattern: 'O padrão de pesquisa é inválido.',
  archive_error: 'O arquivo compactado está danificado ou usa uma funcionalidade não suportada.',
  unsafe_entry:
    'Um item do arquivo compactado sairia da pasta de destino ou é um link – não foi extraído.',
  archive_too_large:
    'O arquivo compactado excede os limites de segurança (tamanho, número de itens).',
  archive_password_required:
    'O arquivo compactado está encriptado – é necessária uma palavra-passe.',
  archive_password_wrong: 'Palavra-passe errada.',
  archive_read_only: 'Este arquivo compactado não pode ser alterado (só ZIP, TAR e TAR.GZ podem).',
  archive_busy: 'Outra tarefa está a alterar este arquivo compactado neste momento.',
  invalid_menu: 'Não foi possível criar o menu.',
  invalid_settings: 'Este ficheiro não é uma exportação de definições do Files and Folders.',
  shell_disabled: 'A barra da shell está desativada nas definições.',
  shell_busy: 'Um comando ainda está em execução – Esc cancela-o.',
  changed_since_listing: 'Alterado desde que a pasta foi listada – não foi tocado.',
  invalid_command: 'O comando tem de ser uma só linha não vazia.',
  unquotable_name:
    'Um nome não pode ser inserido em segurança nesta shell (caracteres de controlo, ou % e ! com cmd.exe).',
  drag_not_held: 'O botão do rato foi largado antes de o item arrastado poder sair da janela.',
  link_not_permitted:
    'O sistema não permite links simbólicos aqui (Windows: ative o modo de programador; as unidades FAT/exFAT não têm links).',
  relative_link_impossible:
    'Um link relativo não apontaria para a origem (outra unidade, ou uma pasta ligada por link no caminho) – crie um link absoluto.',
  symlink_skipped: 'Isto é um link – os links ficam inalterados.',
  scan_not_found: 'Esta análise do uso do disco já não está disponível – analise novamente.',
  scan_busy: 'Esta parte da análise está a ser atualizada – tente novamente dentro de momentos.',
  remote_not_connected: 'O servidor não está ligado.',
  remote_auth_failed:
    'O servidor recusou o início de sessão (nome de utilizador, palavra-passe ou chave).',
  remote_unreachable: 'Não é possível aceder ao servidor (nome, porta ou rede).',
  remote_timeout: 'O servidor não respondeu a tempo.',
  remote_connection_lost: 'A ligação ao servidor foi interrompida.',
  remote_host_key_changed:
    'A chave do servidor (host key) mudou – a ligação foi recusada (pode ser um ataque).',
  remote_protocol: 'O servidor comunicou um erro.',
  remote_unsupported: 'Isto não é possível num servidor.',
  keychain_unavailable: 'O porta-chaves do sistema não está disponível.',
  invalid_profile: 'As definições da ligação são inválidas.',
  invalid_url: 'Não é possível interpretar o endereço do servidor.',
  unknown_profile: 'Esta ligação não existe (ou já não existe).',
  unsupported_image: 'Não é possível ler a imagem (formato, danificada ou demasiado grande).',
  duplicate_changed: 'Alterado desde a pesquisa de duplicados – não foi tocado.',
  invalid_path: 'O caminho é inválido.',
  no_home_directory: 'Não foi possível determinar a sua pasta pessoal.',
  no_backend:
    'O backend para computador não está disponível. Inicie a aplicação com “pnpm tauri dev”.',
  timed_out: 'A operação excedeu o tempo limite (unidade de rede ou servidor demasiado lento).',
  retry_unavailable: 'Não é possível (ou já não é possível) repetir esta tarefa.',
  server_unreachable: 'O servidor não responde. A ligação está a ser tentada novamente.',
  tab_blocked: 'O navegador bloqueou o novo separador. Permita janelas pop-up para esta página.',
  update_offline: 'Não é possível aceder ao GitHub. Verifique a ligação à Internet.',
  update_rate_limited:
    'O GitHub recusa mais pedidos por agora. Tente novamente dentro de uma hora.',
  update_no_release: 'Não foi encontrada nenhuma versão publicada.',
  update_invalid_response: 'Não é possível interpretar a resposta do GitHub.',
  update_http: 'O GitHub respondeu com um erro.',
  download_tool_missing:
    'Não foi encontrado um programa necessário para o download (yt-dlp ou ffmpeg).',
  download_target_unsupported:
    'O yt-dlp não consegue descarregar para esta pasta: o seu caminho tem “$”, “%” ou espaços nas extremidades. Escolha outra pasta.',
  download_invalid_url: 'Só é possível descarregar endereços http(s) simples.',
  download_invalid_template: 'O modelo do nome do ficheiro não é permitido.',
  download_invalid_options: 'As opções do download não são válidas.',
  download_failed: 'O yt-dlp comunicou um erro.',
  download_sign_in_required:
    'O site pede que inicie sessão. Na caixa de diálogo do download, escolha em “Cookies do navegador” o navegador em que tem a sessão iniciada e tente novamente.',
  fetch_failed: 'Não foi possível carregar a imagem: não há ligação ou o servidor não responde.',
  fetch_http: 'O servidor recusou-se a entregar a imagem.',
  fetch_not_image:
    'O endereço não devolveu uma imagem – o site pode exigir início de sessão ou não permitir carregar as suas imagens a partir de fora.',
  fetch_too_large: 'A imagem é demasiado grande (mais de 256 MB).',
  terminal_disabled: 'O terminal está desativado nas definições.',
  terminal_profile: 'Esta shell não está instalada.',
  terminal_too_many: 'Há demasiados terminais abertos – feche um primeiro.',
  terminal_closed: 'Este terminal já terminou.',
  terminal_spawn_failed: 'Não foi possível iniciar a shell.',
  terminal_invalid_input: 'O terminal recusou esta entrada.',
  mole_missing: 'O Mole não está instalado.',
  mole_too_old: 'Esta versão do Mole é demasiado antiga (é necessária a 1.53.0 ou mais recente).',
  mole_busy: 'O Mole já está em execução.',
  mole_no_preview: 'Execute primeiro uma pré-visualização.',
  mole_admin_session:
    'O Mole pode ter acesso de administrador neste Mac (sudo sem palavra-passe). Nesse caso, também limparia caches do sistema – o Files and Folders não faz isso. Em vez disso, execute “mo clean” num terminal.',
  mole_failed: 'O Mole comunicou um erro.',
  mole_not_protectable: 'O Mole não consegue proteger este caminho como item individual.',
  mole_unsupported: 'O Mole só está disponível no macOS.',
  brew_missing: 'O Homebrew não foi encontrado.',
  brew_failed: 'O Homebrew comunicou um erro.',
  brew_busy: 'O Homebrew está ocupado: está em curso uma instalação ou uma limpeza com o Mole.',
  metadata_tool_missing: 'O ExifTool não foi encontrado.',
  metadata_tool_too_old:
    'Esta versão do ExifTool é demasiado antiga (é necessária a 12.38 ou mais recente).',
  metadata_unsupported: 'Os metadados não estão disponíveis aqui.',
  metadata_failed: 'Não foi possível executar o ExifTool.',
  changed_elsewhere:
    'Entretanto, isto foi alterado noutra janela do navegador. Recarregue a página e faça a alteração novamente.',
  path_excluded: 'Esta pasta está bloqueada no servidor ou é gerida pelo próprio servidor.',
  mixed_disk_and_share:
    'Um disco individual e as partilhas de utilizador (user shares) mostram os mesmos ficheiros. Misturá-los pode destruir ficheiros – abra ambos os lados através de /mnt/user.',
  file_too_large:
    'O ficheiro é demasiado grande para o editor (mais de 32 MB). F3 mostra-o, uma ferramenta externa pode editá-lo.',
  not_text: 'Isto não é um ficheiro de texto.',
  changed_on_disk: 'O ficheiro foi alterado ou eliminado por outro programa. Nada foi guardado.',
  unmappable_char:
    'Esta codificação não tem este carácter: {message}. Guarde o ficheiro como UTF-8.',
  save_interrupted:
    'A gravação foi interrompida e o ficheiro está incompleto. O texto completo está em {path}.',
  save_incomplete:
    'A gravação foi interrompida e o ficheiro está incompleto. O seu texto ainda está nesta janela – guarde-o novamente antes de a fechar.',
  too_many_editors: 'Há demasiadas janelas do editor abertas – feche uma primeiro.',
  window_not_allowed: 'Esta janela não pode fazer isso.',
  invalid_message:
    'As duas janelas do editor de cores não se entendem – feche-o e abra-o novamente.',
  io: 'Erro de leitura ou de escrita.',
  unknown: 'Erro de leitura ou de escrita.',
};
