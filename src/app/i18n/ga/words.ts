import { forms } from '../../core/i18n/forms';

/** Picks the word for a number. */
export const form = forms('ga');

/** The number (or its formatted text `shown`) with its word. */
export type Counted = (n: number, shown?: string | number) => string;

/** Word after 1, lenited (2–6), eclipsed (7–10) and as it is (0, 11 and more). */
export const noun =
  (one: string, lenited: string, eclipsed: string, other: string): Counted =>
  (n, shown = n) =>
    `${shown} ${form(n, { one, two: lenited, few: lenited, many: eclipsed, other })}`;

export const files = noun('chomhad', 'chomhad', 'gcomhad', 'comhad');
export const dirs = noun('fhillteán', 'fhillteán', 'bhfillteán', 'fillteán');
export const entries = noun('iontráil', 'iontráil', 'n-iontráil', 'iontráil');
export const markedDirs = noun(
  'fhillteán marcáilte',
  'fhillteán mharcáilte',
  'bhfillteán mharcáilte',
  'fillteán marcáilte',
);
export const groups = noun('ghrúpa', 'ghrúpa', 'ngrúpa', 'grúpa');
export const errors = noun('earráid', 'earráid', 'n-earráid', 'earráid');
export const problems = noun('fhadhb', 'fhadhb', 'bhfadhb', 'fadhb');
export const conflicts = noun('choimhlint', 'choimhlint', 'gcoimhlint', 'coimhlint');
export const changes = noun('athrú', 'athrú', 'n-athrú', 'athrú');
export const differences = noun('difríocht', 'dhifríocht', 'ndifríocht', 'difríocht');
export const hits = noun('toradh', 'thoradh', 'dtoradh', 'toradh');
export const images = noun('íomhá', 'íomhá', 'n-íomhá', 'íomhá');
export const items = noun('mhír', 'mhír', 'mír', 'mír');
export const links = noun('nasc', 'nasc', 'nasc', 'nasc');
export const urls = noun('URL', 'URL', 'URL', 'URL');
export const templates = noun('teimpléad', 'theimpléad', 'dteimpléad', 'teimpléad');
export const characters = noun('charachtar', 'charachtar', 'gcarachtar', 'carachtar');
export const bytes = noun('bheart', 'bheart', 'mbeart', 'beart');
export const tools = noun('uirlis', 'uirlis', 'n-uirlis', 'uirlis');
export const patterns = noun('phatrún', 'phatrún', 'bpatrún', 'patrún');
export const categories = noun('chatagóir', 'chatagóir', 'gcatagóir', 'catagóir');
export const seconds = noun('soicind', 'shoicind', 'soicind', 'soicind');
