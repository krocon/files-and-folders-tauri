import { ActionHandler, ActionService } from '../../core/actions/action.service';
import { ActionId } from '../../core/actions/action-catalog';
import { TerminalStore } from './terminal.store';

/**
 * The actions of the terminal field (design 080 E12). None of them sends
 * anything to a shell except `TERMINAL_CD_HERE`, which puts a quoted `cd` on the
 * command line without running it.
 */
export function registerTerminalActions(actions: ActionService, t: TerminalStore): () => void {
  const enabled = () => t.enabled();
  const hasPane = () => t.enabled() && t.activePane() !== null;
  const handlers: Partial<Record<ActionId, ActionHandler>> = {
    TOGGLE_TERMINAL: { enabled, run: () => t.toggle() },
    FOCUS_TERMINAL: { enabled, run: () => t.switchFocus() },
    TERMINAL_NEW_TAB: { enabled: () => t.enabled() && t.canAdd(), run: () => t.newTab() },
    TERMINAL_CLOSE_TAB: { enabled: hasPane, run: () => t.closeActive() },
    TERMINAL_SPLIT: { enabled: () => t.enabled() && t.canSplit(), run: () => t.split() },
    TERMINAL_FIND: { enabled: hasPane, run: () => t.openFind() },
    TERMINAL_CLEAR: { enabled: hasPane, run: () => t.clear() },
    TERMINAL_CD_HERE: { enabled: () => t.enabled() && t.canCdHere(), run: () => t.cdHere() },
    TERMINAL_KILL_ALL: {
      enabled: () => t.enabled() && t.tabs().length > 0,
      run: () => t.closeAll(),
    },
  };
  return actions.register(handlers);
}
