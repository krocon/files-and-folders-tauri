/** Words that many texts count (the n-rule: `Fichieren`/`Dossieren` stand before a pause or a vowel). */
export const entries = (n: number) => (n === 1 ? '1 Element' : `${n} Elementer`);
export const files = (n: number) => (n === 1 ? '1 Fichier' : `${n} Fichieren`);
export const dirs = (n: number) => (n === 1 ? '1 Dossier' : `${n} Dossieren`);
