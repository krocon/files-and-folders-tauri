import { ActionService } from '../../core/actions/action.service';
import { LocalServerStore } from './local-server.store';

/** Registers the local web server actions (`LOCAL_SERVER_OPEN`, `LOCAL_SERVER_STOP`). */
export function registerLocalServerActions(
  actions: ActionService,
  localServer: LocalServerStore,
): () => void {
  return actions.register({
    LOCAL_SERVER_OPEN: {
      enabled: () => localServer.canStart(),
      run: () => localServer.startActive(),
    },
    LOCAL_SERVER_STOP: {
      enabled: () => localServer.canStop(),
      run: () => localServer.stopActive(),
    },
  });
}
