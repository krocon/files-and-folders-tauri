import { formatCount } from '../../shared/format';

/** “1 ficheiro”, “5 ficheiros” – as contagens que muitos textos usam. */
export const count = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;
/** O mesmo, com separador de milhares. */
export const countF = (n: number, one: string, many: string) =>
  `${formatCount(n)} ${n === 1 ? one : many}`;

export const files = (n: number) => count(n, 'ficheiro', 'ficheiros');
export const dirs = (n: number) => count(n, 'pasta', 'pastas');
export const entries = (n: number) => count(n, 'item', 'itens');
export const filesF = (n: number) => countF(n, 'ficheiro', 'ficheiros');
export const dirsF = (n: number) => countF(n, 'pasta', 'pastas');
export const entriesF = (n: number) => countF(n, 'item', 'itens');
