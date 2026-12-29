import type { LanguagePack } from '../../core/i18n/languages';
import {
  CATEGORY_LABELS_DE as actionCategories,
  ACTION_LABELS_DE as actions,
} from '../../core/actions/action-catalog.de';
import { ACTION_DE as actionMessages } from '../../core/actions/action-texts.de';
import { FS_ERROR_DE as fsErrors } from '../../core/fs/fs-error-texts.de';
import { THEME_LABELS_DE as themeLabels } from '../../core/theme/theme-labels.de';
import { ABOUT_DE as about } from '../../features/about/about-texts.de';
import { ACT_DE as actionsUi } from '../../features/actions/actions-texts.de';
import { ARCHIVE_DE as archive } from '../../features/archive/archive-texts.de';
import { AT_DE as attributes } from '../../features/attributes/attributes-texts.de';
import { CS_DE as checksum } from '../../features/checksum/checksum-texts.de';
import { CL_DE as cleanfolders } from '../../features/cleanfolders/clean-texts.de';
import { COLUMNS_DE as columns } from '../../features/columns/columns-texts.de';
import { CONFIG_DE as config } from '../../features/config/config-texts.de';
import { DIFF_DE as diff } from '../../features/diff/diff-texts.de';
import { DISK_ACCESS_DE as diskAccess } from '../../features/diskaccess/disk-access-texts.de';
import { USAGE_DE as diskUsage } from '../../features/diskusage/disk-usage-texts.de';
import { DND_DE as dnd } from '../../features/dnd/dnd-texts.de';
import { DUP_DE as duplicates } from '../../features/duplicates/duplicates-texts.de';
import { EDITOR_DE as editor } from '../../features/editor/editor-texts.de';
import { FILE_ACTIONS_DE as fileActions } from '../../features/fileactions/file-actions-texts.de';
import { FLAT_DE as flat } from '../../features/flat/flat-texts.de';
import { GF_DE as groupfiles } from '../../features/groupfiles/groupfiles-texts.de';
import { IMAGE_OVERVIEW_DE as imageOverview } from '../../features/imageoverview/image-overview-texts.de';
import { JOB_DE as jobs } from '../../features/jobs/job-format.de';
import { LOCAL_SERVER_DE as localServer } from '../../features/localserver/local-server-texts.de';
import { MCP_DE as mcp } from '../../features/mcp/mcp-texts.de';
import { MENU_DE as menus } from '../../features/menus/menu-texts.de';
import { METADATA_DE as metadata } from '../../features/metadata/metadata-texts.de';
import { MOLE_DE as mole } from '../../features/mole/mole-texts.de';
import { MR_IMPORT_DE as mrImport } from '../../features/mrimport/mr-import-texts.de';
import { MM_DE as multimkdir } from '../../features/multimkdir/multimkdir-texts.de';
import { MR_DE as multirename } from '../../features/multirename/multirename-texts.de';
import { OPS_DE as ops } from '../../features/ops/ops-texts.de';
import { OS_DE as os } from '../../features/osintegration/os-texts.de';
import { PACKAGE_SCRIPTS_DE as packageScripts } from '../../features/packagescripts/package-scripts-texts.de';
import { PALETTE_DE as palette } from '../../features/palette/palette-texts.de';
import { PV_DE as preview } from '../../features/preview/preview-texts.de';
import { REMOTE_DE as remote } from '../../features/remote/remote-texts.de';
import { SEARCH_DE as search } from '../../features/search/search-texts.de';
import { SI_DE as selectIf } from '../../features/selectif/select-if-texts.de';
import { SG_DE as seriesgroup } from '../../features/seriesgroup/series-texts.de';
import { SETTINGS_DE as settings } from '../../features/settings/settings-texts.de';
import { SHELL_DE as shell } from '../../features/shell/shell-texts.de';
import { STARTER_DE as starter } from '../../features/starter/starter-texts.de';
import { SYNC_DE as sync } from '../../features/sync/sync-texts.de';
import { TERMINAL_DE as terminal } from '../../features/terminal/terminal-texts.de';
import { STUDIO_DE as themeStudio } from '../../features/theme-studio/shared/studio-texts.de';
import { THEME_DE as themes } from '../../features/themes/theme-texts.de';
import { UPDATE_DE as update } from '../../features/update/update-texts.de';
import { URL_DOWNLOAD_DE as urlDownload } from '../../features/urldownload/urldownload-texts.de';
import { TEXTS_DE as workspace } from '../../features/workspace/texts.de';
import { DIALOG_KEY_DE as dialogKeys } from '../../shared/dialog/dialog-key-texts.de';
import { WEB_DE as web } from '../../../web/web-texts.de';

export default {
  about,
  actionCategories,
  actionMessages,
  actions,
  actionsUi,
  archive,
  attributes,
  checksum,
  cleanfolders,
  columns,
  config,
  dialogKeys,
  diff,
  diskAccess,
  diskUsage,
  dnd,
  duplicates,
  editor,
  fileActions,
  flat,
  fsErrors,
  groupfiles,
  imageOverview,
  jobs,
  localServer,
  mcp,
  menus,
  metadata,
  mole,
  mrImport,
  multimkdir,
  multirename,
  ops,
  os,
  packageScripts,
  palette,
  preview,
  remote,
  search,
  selectIf,
  seriesgroup,
  settings,
  shell,
  starter,
  sync,
  terminal,
  themeLabels,
  themeStudio,
  themes,
  update,
  urlDownload,
  web,
  workspace,
} satisfies LanguagePack;
