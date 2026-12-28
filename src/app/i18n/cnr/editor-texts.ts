import type { EDITOR_EN } from '../../features/editor/editor-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const editor: PartialTranslation<typeof EDITOR_EN> = {
  text: 'Tekst datoteke',
  opening: 'Otvaranje uređivača …',
  retry: 'Pokušaj ponovo',
  save: 'Sačuvaj',
  saving: 'Čuvanje …',
  readOnly: 'Samo za čitanje',
  lossy: (encoding: string) =>
    `Neki bajtovi ove datoteke nemaju značenje u kodiranju ${encoding}. Čuvanjem bi se izgubili, pa je datoteka samo za čitanje – izaberite kodiranje u kojem je napisana.`,
  changed: 'Drugi program je izmijenio ovu datoteku.',
  gone: 'Ova datoteka više ne postoji.',
  reload: 'Učitaj ponovo',
  keepMine: 'Zadrži moj tekst',
  dismiss: 'Sakrij poruku',
  saveAsUtf8: 'Sačuvaj kao UTF-8',
  position: (line: number, column: number) => `Red ${line}, kol. ${column}`,
  selected: (chars: number) => `izabrano: ${chars}`,
  encoding: (name: string) => `Kodiranje: ${name}`,
  readAs: 'Ponovo pročitaj kao',
  saveAs: 'Sačuvaj kao',
  lineEnding: 'Krajevi redova',
  mixed: (kind: string) => `${kind} (mješovito)`,
  wrap: 'Prelamaj redove',
  closeTitle: 'Sačuvati izmjene?',
  closeMessage: (name: string) => `„${name}“ ima izmjene koje nisu sačuvane.`,
  dontSave: 'Ne čuvaj',
  keepEditing: 'Nastavi uređivanje',
  conflictTitle: 'Datoteka je izmijenjena',
  conflictMessage: (name: string) =>
    `Drugi program je izmijenio ili izbrisao datoteku „${name}“ nakon što ste je otvorili. „Zamijeni“ njegovu verziju zamjenjuje vašom; „Učitaj ponovo“ odbacuje vaše izmjene.`,
  overwrite: 'Zamijeni',
  reloadTitle: 'Odbaciti vaše izmjene?',
  reloadMessage: (name: string) =>
    `Ponovno čitanje datoteke „${name}“ odbacuje izmjene koje niste sačuvali.`,
};
