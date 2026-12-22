import { ActionService } from '../../core/actions/action.service';
import { MoleStore } from './mole.store';

/**
 * Action of "Clean up Mac (Mole)…" (design 082): macOS only – on Windows and Linux no
 * handler is registered, so the palette shows it as unavailable like every action
 * without one. The category `files` keeps it vetoed right after an MCP client changed
 * the view (design 071); no MCP tool can start a Mole job at all.
 */
export function registerMoleActions(actions: ActionService, store: MoleStore): () => void {
  if (actions.platform() !== 'macos') {
    return () => undefined;
  }
  return actions.register({
    OPEN_MOLE_CLEAN_DLG: { run: () => store.open() },
  });
}
