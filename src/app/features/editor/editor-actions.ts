import { ActionService } from '../../core/actions/action.service';
import { EditorApi } from '../../core/editor/editor-api';
import { isViewableFile } from '../preview/viewer.store';
import { WorkspaceStore } from '../workspace/workspace.store';

/** The built-in editor for the file under the cursor (design 090 E3). */
export function registerEditorActions(
  actions: ActionService,
  ws: WorkspaceStore,
  api: EditorApi,
): () => void {
  const file = () => {
    const e = ws.panel()?.store.cursorEntry();
    return e && isViewableFile(e) ? e.path : null;
  };
  return actions.register({
    OPEN_INTERNAL_EDITOR: {
      enabled: () => file() !== null,
      // nothing before the call: a browser opens a tab only right in the key press
      run: () => {
        const path = file();
        return path === null ? undefined : api.open(path);
      },
    },
  });
}
