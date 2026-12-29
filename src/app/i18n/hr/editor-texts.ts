import type { EDITOR_EN } from '../../features/editor/editor-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texts of the built-in editor's window (design 090). */
export const editor: PartialTranslation<typeof EDITOR_EN> = {
  text: 'Tekst datoteke',
  opening: 'Otvaranje uređivača …',
  retry: 'Pokušaj ponovno',
  save: 'Spremi',
  saving: 'Spremanje …',
  readOnly: 'Samo za čitanje',
  lossy: (encoding) =>
    `Neki bajtovi ove datoteke nemaju značenje u kodiranju ${encoding}. Spremanjem bi se izgubili, stoga je datoteka samo za čitanje – odaberite kodiranje u kojem je napisana.`,
  changed: 'Drugi je program izmijenio ovu datoteku.',
  gone: 'Ova datoteka više ne postoji.',
  reload: 'Ponovno učitaj',
  keepMine: 'Zadrži moj tekst',
  dismiss: 'Sakrij poruku',
  saveAsUtf8: 'Spremi kao UTF-8',
  position: (line, column) => `Red. ${line}, stup. ${column}`,
  selected: (chars) => `Odabrano: ${chars}`,
  encoding: (name) => `Kodiranje: ${name}`,
  readAs: 'Ponovno pročitaj kao',
  saveAs: 'Spremi kao',
  lineEnding: 'Završeci redaka',
  mixed: (kind) => `${kind} (miješano)`,
  wrap: 'Prelomi retke',
  closeTitle: 'Spremiti promjene?',
  closeMessage: (name) => `„${name}” sadrži promjene koje nisu spremljene.`,
  dontSave: 'Nemoj spremiti',
  keepEditing: 'Nastavi uređivati',
  conflictTitle: 'Datoteka je izmijenjena',
  conflictMessage: (name) =>
    `Drugi je program izmijenio ili izbrisao „${name}” nakon što ste je otvorili. Prebrisivanje njegovu verziju zamjenjuje vašom; ponovno učitavanje odbacuje vaše promjene.`,
  overwrite: 'Prebriši',
  reloadTitle: 'Odbaciti vaše promjene?',
  reloadMessage: (name) =>
    `Ponovno čitanje datoteke „${name}” odbacuje promjene koje niste spremili.`,
};
