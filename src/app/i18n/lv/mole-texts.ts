import type { MOLE_EN } from '../../features/mole/mole-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries, form } from './words';

export const mole: PartialTranslation<typeof MOLE_EN> = {
  title: 'Sakopt Mac datoru (Mole)',
  checking: 'Meklē Mole…',
  unsupported: 'Mole ir pieejams tikai sistēmā macOS.',
  missing: 'Mole nav instalēts.',
  installInfo:
    'Mole ir bezmaksas Mac tīrīšanas programma (GPL-3.0, autors tw93). Files and Folders to var instalēt ar Homebrew no homebrew-core. Lietotnē Mole nav iekļauts, un tā Mole neatjaunina – par atjauninājumiem gādā Homebrew.',
  noBrew:
    'Homebrew nav atrasts, tāpēc Mole no šejienes nevar instalēt. Vispirms instalējiet Homebrew vai izpildiet terminālī šo:',
  install: 'Instalēt ar Homebrew',
  homepage: 'Atvērt projekta lapu',
  copyCommand: 'Kopēt komandu',
  installing: 'Instalē Mole ar Homebrew…',
  tooOld: (version: string | null) =>
    version
      ? `Mole ${version} ir pārāk vecs – Files and Folders vajadzīga versija 1.53.0 vai jaunāka. Atjauniniet to terminālī:`
      : 'Šis Mole nenorāda savu versiju – Files and Folders vajadzīga versija 1.53.0 vai jaunāka. Atjauniniet to terminālī:',
  scanning:
    '1. solis no 2 – priekšskatījums. Mole meklē, ko varētu sakopt; pagaidām nekas netiek dzēsts.',
  stepsLabel: 'Apgabali, ko Mole ir pārbaudījis',
  stepDone: 'pabeigts',
  stepRunning: 'notiek',
  starting: 'Sāk…',
  idle: 'Priekšskatījuma vēl nav.',
  makePreview: 'Izveidot priekšskatījumu',
  refresh: 'Atsvaidzināt priekšskatījumu',
  version: (version: string) => `Mole ${version}`,
  colSection: 'Apgabals',
  colPath: 'Ceļš',
  colSize: 'Lielums',
  tableLabel: 'Ko Mole noņemtu',
  trashEntries: (n: number) => `(${entries(n)})`,
  notesTitle: 'Vēl, bez ceļa',
  systemSkipped: 'Sistēmas kešatmiņas netiek aiztiktas (tām vajadzīgs sudo).',
  summary: (space: string, items: number) => `Iespējams: ${space} · ${entries(items)}`,
  protectedCount: (n: number) =>
    form(n, { one: `Aizsargāts ${n} šablons`, other: `Aizsargāti ${n} šabloni` }),
  showWhitelist: 'Rādīt aizsargāto sarakstu',
  notRecognised:
    'Files and Folders neatpazina šī priekšskatījuma formātu. Šis ir Mole oriģinālais teksts:',
  adminSession:
    'Iespējams, Mole šajā Mac datorā ir administratora piekļuve (sudo bez paroles). Tad tas sakoptu arī sistēmas kešatmiņas – Files and Folders to nedara. Tā vietā izpildiet terminālī šo:',
  reveal: 'Rādīt panelī',
  protect: 'Aizsargāt',
  protectHint:
    '„Aizsargāt” pievieno ceļu Mole aizsargāto sarakstam. Tad Mole var paturēt vairāk nekā tikai šo vienumu (arī mapes virs tā).',
  clean: 'Sakopt…',
  close: 'Aizvērt',
  cancel: 'Atcelt',
  cleaning: '2. solis no 2 – Mole sakopj…',
  done: 'Mole ir pabeidzis.',
  cancelledClean: 'Atcelts. Tas, ko Mole līdz tam izdzēsa, paliek izdzēsts.',
  newPreview: 'Jauns priekšskatījums',
  retry: 'Mēģināt vēlreiz',
  failed: 'Tas neizdevās.',
  confirmTitle: 'Vai sakopt tūlīt?',
  confirmPermanent: 'Mole dzēš neatgriezeniski – nevis pārvieto uz atkritni.',
  confirmTrashCount: (n: number) => `Mole iztukšo atkritni (${entries(n)}).`,
  confirmTrashMaybe: 'Mole iztukšo atkritni, ja tā tobrīd nav tukša.',
  confirmDecides:
    'Darbības laikā Mole lemj no jauna. Var tikt dzēsts vairāk vai mazāk nekā priekšskatījumā.',
  confirmTools: 'Mole šim nolūkam palaiž arī citas programmas (piemēram, Homebrew, npm).',
  confirmSpace: (space: string) => `Priekšskatījumā atrasts aptuveni ${space}.`,
  confirmClean: 'Sakopt',
};
