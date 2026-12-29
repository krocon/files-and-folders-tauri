import { forms } from '../../core/i18n/forms';

/** Picks the word for a number: one (1, 101), two (2, 102), few (3, 4, 103 …), other. */
export const form = forms('sl');

type Words = Parameters<typeof form>[1];

/** "5 datotek" – `shown` is the number as it is written, if not simply `n`. */
export const counted =
  (words: Words) =>
  (n: number, shown: string | number = n): string =>
    `${shown} ${form(n, words)}`;

// who or what (nominative), whom or what (accusative), of (genitive), in (locative)
export const files = counted({
  one: 'datoteka',
  two: 'datoteki',
  few: 'datoteke',
  other: 'datotek',
});
export const filesAcc = counted({
  one: 'datoteko',
  two: 'datoteki',
  few: 'datoteke',
  other: 'datotek',
});
export const filesLoc = counted({ one: 'datoteki', other: 'datotekah' });

export const folders = counted({ one: 'mapa', two: 'mapi', few: 'mape', other: 'map' });
export const foldersGen = counted({ one: 'mape', other: 'map' });
export const foldersLoc = counted({ one: 'mapi', other: 'mapah' });

export const entries = counted({
  one: 'element',
  two: 'elementa',
  few: 'elementi',
  other: 'elementov',
});
export const entriesAcc = counted({
  one: 'element',
  two: 'elementa',
  few: 'elemente',
  other: 'elementov',
});
export const entriesGen = counted({ one: 'elementa', other: 'elementov' });

export const errors = counted({ one: 'napaka', two: 'napaki', few: 'napake', other: 'napak' });
export const hits = counted({
  one: 'zadetek',
  two: 'zadetka',
  few: 'zadetki',
  other: 'zadetkov',
});
export const groups = counted({
  one: 'skupina',
  two: 'skupini',
  few: 'skupine',
  other: 'skupin',
});
export const conflicts = counted({ one: 'spor', two: 'spora', few: 'spori', other: 'sporov' });
export const changes = counted({
  one: 'sprememba',
  two: 'spremembi',
  few: 'spremembe',
  other: 'sprememb',
});
export const markedFolders = counted({
  one: 'označena mapa',
  two: 'označeni mapi',
  few: 'označene mape',
  other: 'označenih map',
});
export const unreadableFolders = counted({
  one: 'mapa ni berljiva',
  two: 'mapi nista berljivi',
  few: 'mape niso berljive',
  other: 'map ni berljivih',
});
export const contrastProblems = counted({
  one: 'težava s kontrastom',
  two: 'težavi s kontrastom',
  few: 'težave s kontrastom',
  other: 'težav s kontrastom',
});
