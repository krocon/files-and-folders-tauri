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
    `Neki bajtovi ove datoteke nemaju značenje u kodiranju ${encoding}. Čuvanjem bi se izgubili, zato je datoteka samo za čitanje – izaberite kodiranje u kojem je napisana.`,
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
  lineEnding: 'Završeci redova',
  mixed: (kind: string) => `${kind} (miješano)`,
  wrap: 'Prelomi redove',
  closeTitle: 'Sačuvati promjene?',
  closeMessage: (name: string) => `„${name}” ima promjene koje nisu sačuvane.`,
  dontSave: 'Ne čuvaj',
  keepEditing: 'Nastavi uređivanje',
  conflictTitle: 'Datoteka je izmijenjena',
  conflictMessage: (name: string) =>
    `Drugi program je izmijenio ili izbrisao „${name}” nakon što ste datoteku otvorili. Prepisivanje zamjenjuje njegovu verziju vašom; ponovno učitavanje odbacuje vaše promjene.`,
  overwrite: 'Prepiši',
  reloadTitle: 'Odbaciti vaše promjene?',
  reloadMessage: (name: string) =>
    `Ponovno čitanje „${name}” odbacuje promjene koje niste sačuvali.`,
};
