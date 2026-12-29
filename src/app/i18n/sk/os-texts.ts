import type { OS_EN } from '../../features/osintegration/os-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

/** Texts of design 011 (central for prompt 015). */
export const os: PartialTranslation<typeof OS_EN> = {
  drives: 'Disky',
  readingDrives: 'Načítavajú sa disky…',
  noDrives: '(žiadne sa nenašli)',
  notReachable: 'nedostupný',
  nothingSelected: 'Nič nie je vybrané – označte položky alebo na niektorú umiestnite kurzor.',
  noFolder: 'Tento panel nezobrazuje žiadny priečinok.',
  noEditTool: 'Nie je nakonfigurovaný nástroj „edit“ (tools.json).',
  copied: (n: number, what: 'names' | 'paths', json: boolean) =>
    `${
      what === 'names'
        ? form(n, {
            one: `Skopírovaný ${n} názov`,
            few: `Skopírované ${n} názvy`,
            other: `Skopírovaných ${n} názvov`,
          })
        : form(n, {
            one: `Skopírovaná ${n} cesta`,
            few: `Skopírované ${n} cesty`,
            other: `Skopírovaných ${n} ciest`,
          })
    }${json ? ' ako JSON' : ''}.`,
  pasteNoFiles: 'V schránke nie sú žiadne súbory – najprv ich skopírujte v správcovi súborov.',
  pasteGone: 'Súbory v schránke (už) neexistujú.',
  pasteSameFolder: 'Súbory v schránke sa už v tomto priečinku nachádzajú.',
  pasteMissing: (n: number) =>
    form(n, {
      one: `${n} položka v schránke neexistuje a bola vynechaná.`,
      few: `${n} položky v schránke neexistujú a boli vynechané.`,
      other: `${n} položiek v schránke neexistuje a bolo vynechaných.`,
    }),
  toolStarted: (label: string, n: number) =>
    n === 1 ? `${label}: spustené.` : `${label}: spustené ${n}-krát.`,
  toolsHeading: 'Nástroje',
  toolsPalette: 'Otvoriť nástrojom',
  configTitle: 'Konfigurácia nástrojov',
  configIntro:
    'Nástroje sa konfigurujú v súbore JSON (program + zoznam argumentov, zástupné znaky {file}, {files}, {name}, {stem}, {ext}, {dir}, {targetDir} v každom argumente; nič neprechádza cez shell). Položky v starom formáte files-and-folders (cmd, para, $file, $dir) sa pri načítaní prevedú.',
  configFile: 'Súbor',
  configNoFile: '(konfiguračný priečinok aplikácie nie je dostupný)',
  openFile: 'Otvoriť tools.json',
  reload: 'Načítať znova',
  close: 'Zavrieť',
  warnings: 'Problémy',
  perFile: (limit: number) => `jedno spustenie na položku, max. ${limit}`,
  allFiles: (limit: number) => `všetky položky v jednom spustení, max. ${limit}`,
  noFiles: 'nevyžaduje položky',
  reloaded: (n: number) =>
    form(n, {
      one: `Načítaný ${n} nástroj.`,
      few: `Načítané ${n} nástroje.`,
      other: `Načítaných ${n} nástrojov.`,
    }),
  freeOf: (free: string, total: string) => `${free} voľné z ${total}`,
};
