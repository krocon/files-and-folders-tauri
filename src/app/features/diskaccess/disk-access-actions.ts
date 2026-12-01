import { ActionService } from '../../core/actions/action.service';
import { DialogService } from '../../shared/dialog/dialog.service';
import { DiskAccessStore } from './disk-access.store';

/** Opens the dialog and looks at the current state (it may have changed in System Settings). */
export function openDiskAccess(store: DiskAccessStore, dialogs: DialogService): void {
  void store.refresh();
  dialogs.show('disk-access');
}

/** OPEN_DISK_ACCESS_DLG – macOS app menu, palette, the hint's "Details…". */
export function registerDiskAccessActions(
  actions: ActionService,
  store: DiskAccessStore,
  dialogs: DialogService,
): () => void {
  return actions.register({
    OPEN_DISK_ACCESS_DLG: { run: () => openDiskAccess(store, dialogs) },
  });
}
