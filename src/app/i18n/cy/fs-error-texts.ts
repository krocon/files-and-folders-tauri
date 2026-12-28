import type { FS_ERROR_EN } from '../../core/fs/fs-error-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const fsErrors: PartialTranslation<typeof FS_ERROR_EN> = {
  not_found: 'Nid yw’r ffeil neu’r ffolder yn bodoli (mwyach).',
  permission_denied: 'Gwrthodwyd mynediad – nid oes gennych ganiatâd i ddarllen y ffolder hon.',
  not_a_directory: 'Nid ffolder yw hon.',
  not_a_file: 'Ffolder yw hon, nid ffeil.',
  executable: 'Rhaglen yw’r ffeil hon.',
  target_inside_source: 'Mae’r ffolder darged y tu mewn i’r ffolder ffynhonnell.',
  same_source_target: 'Yr un ffolder yw’r ffynhonnell a’r targed.',
  disk_full: 'Mae’r ddisg yn llawn.',
  already_exists: 'Mae ffeil neu ffolder â’r enw hwn yn bodoli eisoes.',
  invalid_name: 'Ni chaniateir yr enw hwn.',
  dangerous_path: 'Gyriant, eich ffolder gartref neu ffolder system yw hwn.',
  trash_failed: 'Methwyd symud yr eitem i’r sbwriel.',
  no_trash:
    'Nid oes gan y gyriant hwn sbwriel (gyriant rhwydwaith neu symudadwy). Ni ddilëwyd dim – dilëwch yn barhaol yn lle hynny.',
  duplicate_target: 'Mae cofnod arall a ddewiswyd yn cael yr un enw.',
  undo_unavailable: 'Nid oes dim i’w ddadwneud.',
  program_not_found: 'Ni chanfuwyd y rhaglen – a yw wedi’i gosod? (tools.json)',
  unknown_tool: 'Nid yw’r offeryn hwn wedi’i ffurfweddu (mwyach).',
  too_many_files: 'Gormod o gofnodion i’r offeryn hwn.',
  too_many: 'Gormod o eitemau ar unwaith.',
  invalid_pattern: 'Mae’r patrwm chwilio yn annilys.',
  archive_error: 'Mae’r archif wedi torri neu’n defnyddio nodwedd na chefnogir.',
  unsafe_entry:
    'Byddai cofnod yn yr archif yn gadael y ffolder darged, neu mae’n ddolen – heb ei echdynnu.',
  archive_too_large: 'Mae’r archif yn mynd dros y terfynau diogelwch (maint, nifer y cofnodion).',
  archive_password_required: 'Mae’r archif wedi’i hamgryptio – mae angen cyfrinair.',
  archive_password_wrong: 'Cyfrinair anghywir.',
  archive_read_only:
    'Nid oes modd newid yr archif hon (dim ond ZIP, TAR a TAR.GZ y gellir eu newid).',
  archive_busy: 'Mae tasg arall yn newid yr archif hon ar hyn o bryd.',
  invalid_menu: 'Methwyd adeiladu’r ddewislen.',
  invalid_settings: 'Nid allforiad o osodiadau Files and Folders yw’r ffeil hon.',
  shell_disabled: 'Mae’r bar cragen wedi’i ddiffodd yn y gosodiadau.',
  shell_busy: 'Mae gorchymyn yn dal i redeg – mae Esc yn ei ganslo.',
  changed_since_listing: 'Wedi newid ers rhestru’r ffolder – ni chyffyrddwyd ag ef.',
  invalid_command: 'Rhaid i’r gorchymyn fod yn un llinell nad yw’n wag.',
  unquotable_name:
    'Nid oes modd mewnosod enw yn ddiogel ar gyfer y gragen hon (nodau rheoli, neu % ac ! gyda cmd.exe).',
  drag_not_held: 'Rhyddhawyd botwm y llygoden cyn i’r llusgo allu gadael y ffenestr.',
  link_not_permitted:
    'Nid yw’r system yn caniatáu dolenni symbolaidd yma (Windows: trowch y modd datblygwr ymlaen; nid oes dolenni ar yriannau FAT/exFAT).',
  relative_link_impossible:
    'Ni fyddai dolen berthynol yn pwyntio at y ffynhonnell (gyriant arall, neu ffolder gysylltiedig ar y ffordd) – crëwch ddolen absoliwt.',
  symlink_skipped: 'Dolen yw hon – gadewir dolenni heb eu newid.',
  scan_not_found: 'Nid yw’r sgan defnydd disg hwn ar gael bellach – sganiwch eto.',
  scan_busy:
    'Mae’r rhan hon o’r sgan yn cael ei diweddaru – rhowch gynnig arall arni ymhen eiliad.',
  remote_not_connected: 'Nid yw’r gweinydd wedi’i gysylltu.',
  remote_auth_failed:
    'Gwrthododd y gweinydd y mewngofnodi (enw defnyddiwr, cyfrinair neu allwedd).',
  remote_unreachable: 'Nid oes modd cyrraedd y gweinydd (enw, porth neu rwydwaith).',
  remote_timeout: 'Nid atebodd y gweinydd mewn pryd.',
  remote_connection_lost: 'Torrodd y cysylltiad â’r gweinydd.',
  remote_host_key_changed:
    'Newidiodd allwedd gwesteiwr y gweinydd – gwrthodwyd y cysylltiad (gallai fod yn ymosodiad).',
  remote_protocol: 'Adroddodd y gweinydd wall.',
  remote_unsupported: 'Nid yw hyn yn bosibl ar weinydd.',
  keychain_unavailable: 'Nid yw cylch allweddi’r system ar gael.',
  invalid_profile: 'Mae gosodiadau’r cysylltiad yn annilys.',
  invalid_url: 'Nid oes modd darllen cyfeiriad y gweinydd.',
  unknown_profile: 'Nid yw’r cysylltiad hwn yn bodoli (mwyach).',
  unsupported_image: 'Nid oes modd darllen y ddelwedd (y fformat, wedi’i difrodi neu’n rhy fawr).',
  duplicate_changed: 'Wedi newid ers chwilio am ddyblygion – ni chyffyrddwyd ag ef.',
  invalid_path: 'Mae’r llwybr yn annilys.',
  no_home_directory: 'Methwyd pennu eich ffolder gartref.',
  no_backend: 'Nid yw cefn yr ap bwrdd gwaith ar gael. Cychwynnwch yr ap â “pnpm tauri dev”.',
  timed_out:
    'Aeth y gweithrediad y tu hwnt i’r terfyn amser (gyriant rhwydwaith neu weinydd rhy araf).',
  retry_unavailable: 'Nid oes modd ailgynnig y dasg hon (mwyach).',
  server_unreachable: 'Nid yw’r gweinydd yn ateb. Rhoddir cynnig arall ar y cysylltiad.',
  tab_blocked: 'Rhwystrodd y porwr y tab newydd. Caniatewch ffenestri naid ar gyfer y dudalen hon.',
  update_offline: 'Nid oes modd cyrraedd GitHub. Gwiriwch y cysylltiad rhyngrwyd.',
  update_rate_limited:
    'Mae GitHub yn gwrthod ceisiadau pellach am y tro. Rhowch gynnig arall arni ymhen awr.',
  update_no_release: 'Ni chanfuwyd fersiwn a gyhoeddwyd.',
  update_invalid_response: 'Nid oes modd darllen yr ateb gan GitHub.',
  update_http: 'Atebodd GitHub â gwall.',
  download_tool_missing: 'Ni chanfuwyd rhaglen ar gyfer y lawrlwytho (yt-dlp neu ffmpeg).',
  download_target_unsupported:
    'Ni all yt-dlp lawrlwytho i’r ffolder hon: mae “$” neu “%” yn ei llwybr, neu fylchau ar ei ymyl. Dewiswch ffolder arall.',
  download_invalid_url: 'Dim ond cyfeiriadau http(s) plaen y gellir eu lawrlwytho.',
  download_invalid_template: 'Ni chaniateir y templed enw ffeil.',
  download_invalid_options: 'Nid yw’r opsiynau lawrlwytho’n ddilys.',
  download_failed: 'Adroddodd yt-dlp wall.',
  download_sign_in_required:
    'Mae’r wefan yn gofyn am fewngofnodi. Dewiswch y porwr yr ydych wedi mewngofnodi ynddo o dan “Cwcis o’r porwr” yn y deialog lawrlwytho a rhowch gynnig arall arni.',
  fetch_failed: 'Methwyd llwytho’r llun: dim cysylltiad, neu nid yw’r gweinydd yn ateb.',
  fetch_http: 'Gwrthododd y gweinydd roi’r llun.',
  fetch_not_image:
    'Ni ddychwelodd y cyfeiriad lun – efallai fod y wefan am i chi fewngofnodi, neu nad yw’n caniatáu llwytho ei lluniau o’r tu allan.',
  fetch_too_large: 'Mae’r llun yn rhy fawr (mwy na 256 MB).',
  terminal_disabled: 'Mae’r derfynell wedi’i diffodd yn y gosodiadau.',
  terminal_profile: 'Nid yw’r gragen hon wedi’i gosod.',
  terminal_too_many: 'Mae gormod o derfynellau ar agor – caewch un yn gyntaf.',
  terminal_closed: 'Mae’r derfynell hon wedi dod i ben.',
  terminal_spawn_failed: 'Methwyd cychwyn y gragen.',
  terminal_invalid_input: 'Gwrthododd y derfynell y mewnbwn hwn.',
  mole_missing: 'Nid yw Mole wedi’i osod.',
  mole_too_old: 'Mae’r fersiwn hwn o Mole yn rhy hen (mae angen 1.53.0 neu fwy newydd).',
  mole_busy: 'Mae Mole eisoes yn rhedeg.',
  mole_no_preview: 'Rhedwch ragolwg yn gyntaf.',
  mole_admin_session:
    'Efallai fod gan Mole fynediad gweinyddwr ar y Mac hwn (sudo heb gyfrinair). Byddai wedyn yn glanhau celciau’r system hefyd – nid yw Files and Folders yn gwneud hynny. Rhedwch “mo clean” mewn terfynell yn lle hynny.',
  mole_failed: 'Adroddodd Mole wall.',
  mole_not_protectable: 'Ni all Mole ddiogelu’r llwybr hwn fel cofnod unigol.',
  mole_unsupported: 'Dim ond ar macOS y mae Mole ar gael.',
  brew_missing: 'Ni chanfuwyd Homebrew.',
  brew_failed: 'Adroddodd Homebrew wall.',
  brew_busy: 'Mae Homebrew yn brysur: mae gosod neu lanhau gan Mole ar y gweill.',
  metadata_tool_missing: 'Ni chanfuwyd ExifTool.',
  metadata_tool_too_old:
    'Mae’r fersiwn hwn o ExifTool yn rhy hen (mae angen 12.38 neu fwy newydd).',
  metadata_unsupported: 'Nid yw metadata ar gael yma.',
  metadata_failed: 'Methwyd rhedeg ExifTool.',
  changed_elsewhere:
    'Newidiwyd hyn mewn ffenestr porwr arall yn y cyfamser. Ail-lwythwch y dudalen, yna gwnewch y newid eto.',
  path_excluded:
    'Mae’r ffolder hon wedi’i chloi ar y gweinydd, neu’r gweinydd ei hun sy’n ei rheoli.',
  mixed_disk_and_share:
    'Mae disg unigol a’r ffolderi a rennir (user shares) yn dangos yr un ffeiliau. Gall eu cymysgu ddinistrio ffeiliau – agorwch y ddwy ochr drwy /mnt/user.',
  file_too_large:
    'Mae’r ffeil yn rhy fawr i’r golygydd (mwy na 32 MB). Mae F3 yn ei dangos, a gall offeryn allanol ei golygu.',
  not_text: 'Nid ffeil testun yw hon.',
  changed_on_disk: 'Newidiwyd neu dilëwyd y ffeil gan raglen arall. Ni chadwyd dim.',
  unmappable_char: 'Nid oes nod o’r fath yn yr amgodiad hwn: {message}. Cadwch y ffeil fel UTF-8.',
  save_interrupted:
    'Torrwyd ar draws y cadw ac mae’r ffeil yn anghyflawn. Mae’r testun cyfan yn {path}.',
  save_incomplete:
    'Torrwyd ar draws y cadw ac mae’r ffeil yn anghyflawn. Mae eich testun yn dal yn y ffenestr hon – cadwch ef eto cyn i chi ei chau.',
  too_many_editors: 'Mae gormod o ffenestri golygydd ar agor – caewch un yn gyntaf.',
  window_not_allowed: 'Ni chaiff y ffenestr hon wneud hynny.',
  invalid_message:
    'Nid yw dwy ffenestr y golygydd lliwiau’n deall ei gilydd – caewch ef a’i ailagor.',
  io: 'Gwall darllen neu ysgrifennu.',
  unknown: 'Gwall darllen neu ysgrifennu.',
};
