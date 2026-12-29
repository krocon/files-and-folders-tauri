import type { MOLE_EN } from '../../features/mole/mole-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries, noun } from './words';

const protectedPatterns = noun(
  'phatrún cosanta',
  'phatrún chosanta',
  'bpatrún chosanta',
  'patrún cosanta',
);

export const mole: PartialTranslation<typeof MOLE_EN> = {
  title: 'Glan an Mac (Mole)',
  checking: 'Mole á lorg…',
  unsupported: 'Tá Mole ar fáil ar macOS amháin.',
  missing: 'Níl Mole suiteáilte.',
  installInfo:
    'Is glantóir saor in aisce don Mac é Mole (GPL-3.0, le tw93). Is féidir le Files and Folders é a shuiteáil le Homebrew ó homebrew-core. Ní thagann Mole le Files and Folders agus ní nuashonraíonn Files and Folders é – is faoi Homebrew atá nuashonruithe.',
  noBrew:
    'Níor aimsíodh Homebrew, mar sin ní féidir Mole a shuiteáil as seo. Suiteáil Homebrew ar dtús, nó rith é seo i dteirminéal:',
  install: 'Suiteáil le Homebrew',
  homepage: 'Oscail leathanach an tionscadail',
  copyCommand: 'Cóipeáil an t-ordú',
  installing: 'Mole á shuiteáil le Homebrew…',
  tooOld: (version: string | null) =>
    version
      ? `Tá Mole ${version} róshean – tá 1.53.0 nó níos nuaí de dhíth ar Files and Folders. Nuashonraigh é i dteirminéal:`
      : 'Ní insíonn an Mole seo a leagan – tá 1.53.0 nó níos nuaí de dhíth ar Files and Folders. Nuashonraigh é i dteirminéal:',
  scanning:
    'Céim 1 as 2 – réamhamharc. Tá Mole ag féachaint cad a d’fhéadfaí a ghlanadh; níl aon rud scriosta fós.',
  stepsLabel: 'Réimsí a ndeachaigh Mole tríothu',
  stepDone: 'déanta',
  stepRunning: 'ar siúl',
  starting: 'Ag tosú…',
  idle: 'Níl aon réamhamharc ann fós.',
  makePreview: 'Cruthaigh réamhamharc',
  refresh: 'Athnuaigh an réamhamharc',
  version: (version: string) => `Mole ${version}`,
  colSection: 'Réimse',
  colPath: 'Conair',
  colSize: 'Méid',
  tableLabel: 'Cad a bhainfeadh Mole',
  trashEntries: (n: number) => `(${entries(n)})`,
  notesTitle: 'Freisin, gan chonair',
  systemSkipped: 'Ní bhaintear le taiscí an chórais (tá sudo de dhíth orthu).',
  summary: (space: string, items: number) => `D’fhéadfaí: ${space} · ${entries(items)}`,
  protectedCount: (n: number) => protectedPatterns(n),
  showWhitelist: 'Taispeáin an liosta cosanta',
  notRecognised:
    'Níor aithin Files and Folders formáid an réamhamhairc seo. Is é seo téacs Mole féin:',
  adminSession:
    'Seans go bhfuil rochtain riarthóra ag Mole ar an Mac seo (sudo gan phasfhocal). Ghlanfadh sé taiscí an chórais freisin ansin – ní dhéanann Files and Folders é sin. Rith é seo i dteirminéal ina ionad sin:',
  reveal: 'Taispeáin sa phainéal',
  protect: 'Cosain',
  protectHint:
    'Cuireann “Cosain” an chonair le liosta cosanta Mole. Seans go gcoinneoidh Mole níos mó ná an iontráil amháin seo ansin (na fillteáin os a cionn).',
  clean: 'Glan…',
  close: 'Dún',
  cancel: 'Cealaigh',
  cleaning: 'Céim 2 as 2 – tá Mole ag glanadh…',
  done: 'Tá Mole críochnaithe.',
  cancelledClean: 'Cealaithe. Fanann gach rud a scrios Mole go dtí sin scriosta.',
  newPreview: 'Réamhamharc nua',
  retry: 'Atriail',
  failed: 'Níor oibrigh sé sin.',
  confirmTitle: 'Glanadh anois?',
  confirmPermanent: 'Scriosann Mole go buan – ní go dtí an Bruscar.',
  confirmTrashCount: (n: number) => `Folmhaíonn Mole an Bruscar (${entries(n)}).`,
  confirmTrashMaybe: 'Folmhaíonn Mole an Bruscar, mura bhfuil sé folamh faoin am sin.',
  confirmDecides:
    'Déanann Mole a chinneadh arís nuair a ritheann sé. D’fhéadfadh níos mó nó níos lú a bheith i gceist ná mar atá sa réamhamharc.',
  confirmTools: 'Ritheann Mole cláir eile chuige seo freisin (mar shampla Homebrew, npm).',
  confirmSpace: (space: string) => `D’aimsigh an réamhamharc thart ar ${space}.`,
  confirmClean: 'Glan',
};
