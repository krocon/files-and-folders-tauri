import { GROUP_LABELS, tokenDef } from '../../../core/theme/tokens';
import { PickItem, PickRole } from '../../../core/themestudio/theme-studio.models';
import { STUDIO_TEXTS } from './studio-texts';

/** What a colour of a spot is there for, in the user's language. */
export function roleLabel(role: PickRole): string {
  switch (role) {
    case 'text':
      return STUDIO_TEXTS.roleText;
    case 'icon':
      return STUDIO_TEXTS.roleIcon;
    case 'background':
      return STUDIO_TEXTS.roleBackground;
    case 'border':
      return STUDIO_TEXTS.roleBorder;
    case 'outline':
      return STUDIO_TEXTS.roleOutline;
    case 'fill':
      return STUDIO_TEXTS.roleFill;
    case 'stroke':
      return STUDIO_TEXTS.roleStroke;
    case 'declared':
      return STUDIO_TEXTS.roleDeclared;
  }
}

/** Labels like "Text" or "Background" exist in every group: a name is label and group. */
export function tokenName(token: string): { readonly label: string; readonly group: string } {
  const def = tokenDef(token);
  return { label: def?.label ?? token, group: def ? GROUP_LABELS[def.group] : '' };
}

/** Name and second line of a colour of a spot. */
export function itemName(i: PickItem): { readonly label: string; readonly detail: string } {
  if (i.token === null) {
    return { label: STUDIO_TEXTS.noSchemeColour, detail: roleLabel(i.role) };
  }
  const { label, group } = tokenName(i.token);
  const detail = `${roleLabel(i.role)}, ${group}`;
  return { label, detail: i.mixed ? `${detail} (${STUDIO_TEXTS.mixed})` : detail };
}
