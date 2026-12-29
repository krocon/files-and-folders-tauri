import type { OS_EN } from '../../features/osintegration/os-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

export const os: PartialTranslation<typeof OS_EN> = {
  drives: 'Diskai',
  readingDrives: 'Skaitomi diskai…',
  noDrives: '(nerasta)',
  notReachable: 'nepasiekiamas',
  nothingSelected:
    'Niekas nepasirinkta – pažymėkite elementų arba pastatykite žymeklį ant elemento.',
  noFolder: 'Šiame skydelyje nerodomas joks aplankas.',
  noEditTool: 'Įrankis „edit“ nesukonfigūruotas (tools.json).',
  copied: (n: number, what: 'names' | 'paths', json: boolean) =>
    (what === 'names'
      ? form(n, {
          one: `Nukopijuotas ${n} pavadinimas`,
          few: `Nukopijuoti ${n} pavadinimai`,
          other: `Nukopijuota ${n} pavadinimų`,
        })
      : form(n, {
          one: `Nukopijuotas ${n} kelias`,
          few: `Nukopijuoti ${n} keliai`,
          other: `Nukopijuota ${n} kelių`,
        })) + (json ? ' kaip JSON.' : '.'),
  pasteNoFiles: 'Iškarpinėje failų nėra – pirma nukopijuokite juos failų tvarkytuvėje.',
  pasteGone: 'Iškarpinėje esančių failų nėra (arba nebėra).',
  pasteSameFolder: 'Iškarpinėje esantys failai jau yra šiame aplanke.',
  pasteMissing: (n: number) =>
    form(n, {
      one: `${n} iškarpinės elemento nėra, todėl jis praleistas.`,
      other: `${n} iškarpinės elementų nėra, todėl jie praleisti.`,
    }),
  toolStarted: (label: string, n: number) =>
    n === 1
      ? `Paleista: ${label}.`
      : `Paleista ${n} ${form(n, { one: 'kartą', few: 'kartus', other: 'kartų' })}: ${label}.`,
  toolsHeading: 'Įrankiai',
  toolsPalette: 'Atidaryti įrankiu',
  configTitle: 'Įrankių konfigūracija',
  configIntro:
    'Įrankiai konfigūruojami JSON faile (programa + argumentų sąrašas, kiekviename argumente galimi vietaženkliai {file}, {files}, {name}, {stem}, {ext}, {dir}, {targetDir}; niekas nevykdoma per apvalkalą). Senojo files-and-folders formato įrašai (cmd, para, $file, $dir) įkeliant konvertuojami.',
  configFile: 'Failas',
  configNoFile: '(programos konfigūracijos aplankas neprieinamas)',
  openFile: 'Atidaryti tools.json',
  reload: 'Įkelti iš naujo',
  close: 'Uždaryti',
  warnings: 'Problemos',
  perFile: (limit: number) => `kiekvienam elementui paleidžiama atskirai, daugiausia ${limit}`,
  allFiles: (limit: number) => `visi elementai vienu paleidimu, daugiausia ${limit}`,
  noFiles: 'elementų nereikia',
  reloaded: (n: number) =>
    form(n, {
      one: `Įkeltas ${n} įrankis.`,
      few: `Įkelti ${n} įrankiai.`,
      other: `Įkelta ${n} įrankių.`,
    }),
  freeOf: (free: string, total: string) => `laisva ${free} iš ${total}`,
};
