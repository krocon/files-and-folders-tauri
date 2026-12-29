// Made from ../sr/index.ts by `pnpm i18n:sr-latn` – change the Cyrillic text instead.
import type { LanguagePack } from '../../core/i18n/languages';
import { about } from './about-texts';
import { actionCategories, actions } from './action-catalog';
import { actionMessages } from './action-texts';
import { actionsUi } from './actions-texts';
import { archive } from './archive-texts';
import { attributes } from './attributes-texts';
import { checksum } from './checksum-texts';
import { cleanfolders } from './clean-texts';
import { columns } from './columns-texts';
import { config } from './config-texts';
import { dialogKeys } from './dialog-key-texts';
import { diff } from './diff-texts';
import { diskAccess } from './disk-access-texts';
import { diskUsage } from './disk-usage-texts';
import { dnd } from './dnd-texts';
import { duplicates } from './duplicates-texts';
import { editor } from './editor-texts';
import { fileActions } from './file-actions-texts';
import { flat } from './flat-texts';
import { fsErrors } from './fs-error-texts';
import { groupfiles } from './groupfiles-texts';
import { imageOverview } from './image-overview-texts';
import { jobs } from './job-format';
import { localServer } from './local-server-texts';
import { mcp } from './mcp-texts';
import { menus } from './menu-texts';
import { metadata } from './metadata-texts';
import { mole } from './mole-texts';
import { mrImport } from './mr-import-texts';
import { multimkdir } from './multimkdir-texts';
import { multirename } from './multirename-texts';
import { ops } from './ops-texts';
import { os } from './os-texts';
import { packageScripts } from './package-scripts-texts';
import { palette } from './palette-texts';
import { preview } from './preview-texts';
import { remote } from './remote-texts';
import { search } from './search-texts';
import { selectIf } from './select-if-texts';
import { seriesgroup } from './series-texts';
import { settings } from './settings-texts';
import { shell } from './shell-texts';
import { starter } from './starter-texts';
import { themeStudio } from './studio-texts';
import { sync } from './sync-texts';
import { terminal } from './terminal-texts';
import { themeLabels } from './theme-labels';
import { themes } from './theme-texts';
import { update } from './update-texts';
import { urlDownload } from './urldownload-texts';
import { web } from './web-texts';
import { workspace } from './workspace-texts';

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
