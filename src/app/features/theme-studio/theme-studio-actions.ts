import { Injector, Type } from '@angular/core';
import { ActionService } from '../../core/actions/action.service';
import type { ThemeStudioHost } from './host/theme-studio-host';

type HostModule = () => Promise<{ readonly ThemeStudioHost: Type<ThemeStudioHost> }>;

/**
 * Actions of the live colour editor (design 084 E16/E17). Only these few lines are in the
 * main bundle; everything else of it is loaded when the editor is opened.
 */
export function registerThemeStudioActions(
  actions: ActionService,
  injector: Injector,
  load: HostModule = () => import('./host/theme-studio-host'),
): () => void {
  const host = async () => injector.get((await load()).ThemeStudioHost);
  return actions.register({
    OPEN_THEME_STUDIO: { run: async () => (await host()).open() },
    THEME_STUDIO_PICK: { run: async () => (await host()).togglePick() },
  });
}
