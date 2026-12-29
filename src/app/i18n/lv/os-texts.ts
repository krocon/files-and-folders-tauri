import type { OS_EN } from '../../features/osintegration/os-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

export const os: PartialTranslation<typeof OS_EN> = {
  drives: 'Diski',
  readingDrives: 'Nolasa diskus…',
  noDrives: '(nav atrasts neviens)',
  notReachable: 'nav sasniedzams',
  nothingSelected:
    'Nekas nav izvēlēts – atzīmējiet vienumus vai novietojiet kursoru uz kāda no tiem.',
  noFolder: 'Šajā panelī nav parādīta mape.',
  noEditTool: 'Nav konfigurēts rīks „edit” (tools.json).',
  copied: (n: number, what: 'names' | 'paths', json: boolean) =>
    `${
      what === 'names'
        ? form(n, { one: `Nokopēts ${n} nosaukums`, other: `Nokopēti ${n} nosaukumi` })
        : form(n, { one: `Nokopēts ${n} ceļš`, other: `Nokopēti ${n} ceļi` })
    }${json ? ' kā JSON' : ''}.`,
  pasteNoFiles: 'Starpliktuvē nav failu – vispirms nokopējiet tos failu pārvaldniekā.',
  pasteGone: 'Starpliktuvē esošie faili (vairs) nepastāv.',
  pasteSameFolder: 'Starpliktuvē esošie faili jau ir šajā mapē.',
  pasteMissing: (n: number) =>
    form(n, {
      one: `${n} vienums starpliktuvē nepastāv un tika izlaists.`,
      other: `${n} vienumi starpliktuvē nepastāv un tika izlaisti.`,
    }),
  toolStarted: (label: string, n: number) =>
    n === 1
      ? `${label}: palaists.`
      : `${label}: palaists ${n} ${form(n, { zero: 'reižu', one: 'reizi', other: 'reizes' })}.`,
  toolsHeading: 'Rīki',
  toolsPalette: 'Atvērt ar rīku',
  configTitle: 'Rīku konfigurācija',
  configIntro:
    'Rīkus konfigurē JSON failā (programma + argumentu saraksts, vietturi {file}, {files}, {name}, {stem}, {ext}, {dir}, {targetDir} katram argumentam; nekas netiek izpildīts caur čaulu). Ieraksti vecajā files-and-folders formātā (cmd, para, $file, $dir) ielādes laikā tiek pārveidoti.',
  configFile: 'Fails',
  configNoFile: '(lietotnes konfigurācijas mape nav pieejama)',
  openFile: 'Atvērt tools.json',
  reload: 'Pārlādēt',
  close: 'Aizvērt',
  warnings: 'Problēmas',
  perFile: (limit: number) => `viena palaišana katram vienumam, maks. ${limit}`,
  allFiles: (limit: number) => `visi vienumi vienā palaišanā, maks. ${limit}`,
  noFiles: 'vienumi nav vajadzīgi',
  reloaded: (n: number) => form(n, { one: `Ielādēts ${n} rīks.`, other: `Ielādēti ${n} rīki.` }),
  freeOf: (free: string, total: string) => `brīvs ${free} no ${total}`,
};
