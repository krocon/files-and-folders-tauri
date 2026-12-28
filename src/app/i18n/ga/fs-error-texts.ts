import type { FS_ERROR_EN } from '../../core/fs/fs-error-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const fsErrors: PartialTranslation<typeof FS_ERROR_EN> = {
  not_found: 'Níl an comhad ná an fillteán ann (a thuilleadh).',
  permission_denied: 'Diúltaíodh rochtain – níl cead agat an fillteán seo a léamh.',
  not_a_directory: 'Ní fillteán é seo.',
  not_a_file: 'Is fillteán é seo, ní comhad.',
  executable: 'Is clár é an comhad seo.',
  target_inside_source: 'Tá an sprioc-fhillteán taobh istigh den fhillteán foinseach.',
  same_source_target: 'Is ionann an fillteán foinseach agus an sprioc-fhillteán.',
  disk_full: 'Tá an diosca lán.',
  already_exists: 'Tá comhad nó fillteán leis an ainm seo ann cheana.',
  invalid_name: 'Ní cheadaítear an t-ainm seo.',
  dangerous_path: 'Is tiomántán, d’fhillteán baile nó fillteán córais é seo.',
  trash_failed: 'Níorbh fhéidir an mhír a bhogadh go dtí an bruscar.',
  no_trash:
    'Níl aon bhruscar ag an tiomántán seo (tiomántán líonra nó inbhainte). Níor scriosadh aon rud – scrios go buan ina ionad sin.',
  duplicate_target: 'Tá an t-ainm céanna le tabhairt ar iontráil roghnaithe eile.',
  undo_unavailable: 'Níl aon rud le cur ar ceal.',
  program_not_found: 'Níor aimsíodh an clár – an bhfuil sé suiteáilte? (tools.json)',
  unknown_tool: 'Níl an uirlis seo cumraithe (a thuilleadh).',
  too_many_files: 'An iomarca iontrálacha don uirlis seo.',
  too_many: 'An iomarca míreanna ag an am céanna.',
  invalid_pattern: 'Tá an patrún cuardaigh neamhbhailí.',
  archive_error: 'Tá an chartlann briste nó úsáideann sí gné nach dtacaítear léi.',
  unsafe_entry:
    'D’fhágfadh iontráil sa chartlann an sprioc-fhillteán nó is nasc í – níor baineadh amach í.',
  archive_too_large:
    'Sáraíonn an chartlann na teorainneacha sábháilteachta (méid, líon iontrálacha).',
  archive_password_required: 'Tá an chartlann criptithe – tá pasfhocal de dhíth.',
  archive_password_wrong: 'Pasfhocal mícheart.',
  archive_read_only:
    'Ní féidir an chartlann seo a athrú (ní féidir ach ZIP, TAR agus TAR.GZ a athrú).',
  archive_busy: 'Tá tasc eile ag athrú na cartlainne seo faoi láthair.',
  invalid_menu: 'Níorbh fhéidir an roghchlár a chruthú.',
  invalid_settings: 'Ní easpórtáil socruithe ó Files and Folders é an comhad seo.',
  shell_disabled: 'Tá barra na blaoisce casta as sna socruithe.',
  shell_busy: 'Tá ordú fós ag rith – cealaíonn Esc é.',
  changed_since_listing: 'Athraíodh é ó rinneadh liosta den fhillteán – níor baineadh leis.',
  invalid_command: 'Caithfidh an t-ordú a bheith ina líne amháin nach bhfuil folamh.',
  unquotable_name:
    'Ní féidir ainm a ionsá go sábháilte don bhlaosc seo (carachtair rialúcháin, nó % agus ! le cmd.exe).',
  drag_not_held: 'Scaoileadh cnaipe na luiche sula bhféadfadh an tarraingt an fhuinneog a fhágáil.',
  link_not_permitted:
    'Ní cheadaíonn an córas naisc shiombalacha anseo (Windows: cas air mód an fhorbróra; níl naisc ar thiomántáin FAT/exFAT).',
  relative_link_impossible:
    'Ní dhíreodh nasc coibhneasta ar an bhfoinse (tiomántán eile, nó fillteán nasctha ar an mbealach) – cruthaigh nasc absalóideach.',
  symlink_skipped: 'Is nasc é seo – fágtar naisc gan athrú.',
  scan_not_found: 'Níl an scanadh úsáide diosca seo ar fáil a thuilleadh – scan arís.',
  scan_busy: 'Tá an chuid seo den scanadh á nuashonrú – bain triail eile as ar ball beag.',
  remote_not_connected: 'Níl an freastalaí ceangailte.',
  remote_auth_failed:
    'Dhiúltaigh an freastalaí don logáil isteach (ainm úsáideora, pasfhocal nó eochair).',
  remote_unreachable: 'Ní féidir an freastalaí a bhaint amach (ainm, port nó líonra).',
  remote_timeout: 'Níor fhreagair an freastalaí in am.',
  remote_connection_lost: 'Bhris an ceangal leis an bhfreastalaí.',
  remote_host_key_changed:
    'D’athraigh eochair óstaigh an fhreastalaí – diúltaíodh don cheangal (d’fhéadfadh gur ionsaí é).',
  remote_protocol: 'Thuairiscigh an freastalaí earráid.',
  remote_unsupported: 'Ní féidir é seo a dhéanamh ar fhreastalaí.',
  keychain_unavailable: 'Níl fáinne eochracha an chórais ar fáil.',
  invalid_profile: 'Tá socruithe an cheangail neamhbhailí.',
  invalid_url: 'Ní féidir seoladh an fhreastalaí a léamh.',
  unknown_profile: 'Níl an ceangal seo ann (a thuilleadh).',
  unsupported_image: 'Ní féidir an íomhá a léamh (formáid, damáiste nó rómhór).',
  duplicate_changed: 'Athraíodh é ó rinneadh cuardach na ndúblach – níor baineadh leis.',
  invalid_path: 'Tá an chonair neamhbhailí.',
  no_home_directory: 'Níorbh fhéidir teacht ar d’fhillteán baile.',
  no_backend: 'Níl inneall cúil na deisce ar fáil. Tosaigh an aip le “pnpm tauri dev”.',
  timed_out: 'Chuaigh an oibríocht thar am (tiomántán líonra nó freastalaí rómhall).',
  retry_unavailable: 'Ní féidir an tasc seo a atriail (a thuilleadh).',
  server_unreachable: 'Níl an freastalaí ag freagairt. Déantar iarracht eile ar an gceangal.',
  tab_blocked:
    'Chuir an brabhsálaí bac ar an gcluaisín nua. Ceadaigh preabfhuinneoga don leathanach seo.',
  update_offline: 'Ní féidir GitHub a bhaint amach. Seiceáil an ceangal idirlín.',
  update_rate_limited:
    'Diúltaíonn GitHub d’iarratais bhreise faoi láthair. Bain triail eile as i gceann uair an chloig.',
  update_no_release: 'Níor aimsíodh aon eisiúint fhoilsithe.',
  update_invalid_response: 'Ní féidir an freagra ó GitHub a léamh.',
  update_http: 'D’fhreagair GitHub le hearráid.',
  download_tool_missing: 'Níor aimsíodh clár atá riachtanach don íoslódáil (yt-dlp nó ffmpeg).',
  download_target_unsupported:
    'Ní féidir le yt-dlp íoslódáil isteach san fhillteán seo: tá “$”, “%” nó spásanna ag an imeall ina chonair. Roghnaigh fillteán eile.',
  download_invalid_url: 'Ní féidir ach gnáthsheoltaí http(s) a íoslódáil.',
  download_invalid_template: 'Ní cheadaítear an teimpléad seo d’ainm an chomhaid.',
  download_invalid_options: 'Níl na roghanna íoslódála bailí.',
  download_failed: 'Thuairiscigh yt-dlp earráid.',
  download_sign_in_required:
    'Iarrann an suíomh ort logáil isteach. Roghnaigh an brabhsálaí ina bhfuil tú logáilte isteach faoi “Fianáin ón mbrabhsálaí” sa dialóg íoslódála agus bain triail eile as.',
  fetch_failed:
    'Níorbh fhéidir an pictiúr a lódáil: níl aon cheangal ann, nó níl an freastalaí ag freagairt.',
  fetch_http: 'Dhiúltaigh an freastalaí an pictiúr a thabhairt amach.',
  fetch_not_image:
    'Níor thug an seoladh pictiúr ar ais – seans go bhfuil logáil isteach de dhíth ar an suíomh nó nach gceadaíonn sé a chuid pictiúr a lódáil ón taobh amuigh.',
  fetch_too_large: 'Tá an pictiúr rómhór (níos mó ná 256 MB).',
  terminal_disabled: 'Tá an teirminéal casta as sna socruithe.',
  terminal_profile: 'Níl an bhlaosc seo suiteáilte.',
  terminal_too_many: 'Tá an iomarca teirminéal oscailte – dún ceann ar dtús.',
  terminal_closed: 'Tá deireadh leis an teirminéal seo.',
  terminal_spawn_failed: 'Níorbh fhéidir an bhlaosc a thosú.',
  terminal_invalid_input: 'Dhiúltaigh an teirminéal don ionchur seo.',
  mole_missing: 'Níl Mole suiteáilte.',
  mole_too_old: 'Tá an leagan seo de Mole róshean (1.53.0 nó níos nuaí de dhíth).',
  mole_busy: 'Tá Mole ag rith cheana.',
  mole_no_preview: 'Déan réamhamharc ar dtús.',
  mole_admin_session:
    'Seans go bhfuil rochtain riarthóra ag Mole ar an Mac seo (sudo gan phasfhocal). Ghlanfadh sé taiscí an chórais freisin ansin – ní dhéanann Files and Folders é sin. Rith “mo clean” i dteirminéal ina ionad sin.',
  mole_failed: 'Thuairiscigh Mole earráid.',
  mole_not_protectable: 'Ní féidir le Mole an chonair seo a chosaint mar iontráil aonair.',
  mole_unsupported: 'Tá Mole ar fáil ar macOS amháin.',
  brew_missing: 'Níor aimsíodh Homebrew.',
  brew_failed: 'Thuairiscigh Homebrew earráid.',
  brew_busy: 'Tá Homebrew gnóthach: tá suiteáil nó glanadh Mole ar siúl.',
  metadata_tool_missing: 'Níor aimsíodh ExifTool.',
  metadata_tool_too_old: 'Tá an leagan seo de ExifTool róshean (12.38 nó níos nuaí de dhíth).',
  metadata_unsupported: 'Níl meiteashonraí ar fáil anseo.',
  metadata_failed: 'Níorbh fhéidir ExifTool a rith.',
  changed_elsewhere:
    'Athraíodh é seo i bhfuinneog eile den bhrabhsálaí idir an dá linn. Athlódáil an leathanach, ansin déan an t-athrú arís.',
  path_excluded:
    'Tá an fillteán seo faoi ghlas ar an bhfreastalaí, nó is é an freastalaí féin a bhainistíonn é.',
  mixed_disk_and_share:
    'Taispeánann diosca aonair agus na comhroinnt úsáideora na comhaid chéanna. D’fhéadfaí comhaid a mhilleadh má mheasctar iad – oscail an dá thaobh trí /mnt/user.',
  file_too_large:
    'Tá an comhad rómhór don eagarthóir (níos mó ná 32 MB). Taispeánann F3 é, agus is féidir é a chur in eagar le huirlis sheachtrach.',
  not_text: 'Ní comhad téacs é seo.',
  changed_on_disk: 'D’athraigh nó scrios clár eile an comhad. Níor sábháladh aon rud.',
  unmappable_char:
    'Níl a leithéid de charachtar san ionchódú seo: {message}. Sábháil an comhad mar UTF-8.',
  save_interrupted:
    'Briseadh isteach ar an tsábháil agus tá an comhad neamhiomlán. Tá an téacs iomlán sa chomhad {path}.',
  save_incomplete:
    'Briseadh isteach ar an tsábháil agus tá an comhad neamhiomlán. Tá do théacs fós san fhuinneog seo – sábháil arís é sula ndúnann tú í.',
  too_many_editors: 'Tá an iomarca fuinneog eagarthóra oscailte – dún ceann ar dtús.',
  window_not_allowed: 'Níl cead ag an bhfuinneog seo é sin a dhéanamh.',
  invalid_message:
    'Ní thuigeann dhá fhuinneog an eagarthóra dathanna a chéile – dún agus athoscail é.',
  io: 'Earráid léimh nó scríofa.',
  unknown: 'Earráid léimh nó scríofa.',
};
