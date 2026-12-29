import type { DISK_ACCESS_EN } from '../../features/diskaccess/disk-access-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const diskAccess: PartialTranslation<typeof DISK_ACCESS_EN> = {
  title: 'Rochtain iomlán ar an diosca',
  checking: 'Á sheiceáil…',
  granted:
    'Tá rochtain iomlán ar an diosca casta air. Ní chuireann macOS ceist faoi fhillteáin aonair a thuilleadh.',
  denied:
    'Cuireann macOS ceist ar leith faoi gach áit chosanta – Documents, Desktop, Downloads, tiomántáin sheachtracha agus tiomántáin líonra. Ní féidir na ceisteanna seo a chur le chéile in aon cheist amháin. Le rochtain iomlán ar an diosca, stopann siad.',
  unknown: 'Níorbh fhéidir a fháil amach an bhfuil rochtain iomlán ar an diosca casta air.',
  notNeeded: 'Is ag macOS amháin atá an cead seo. Níl aon rud le déanamh ar an gcóras seo.',
  howTo: 'Conas é a chasadh air',
  step1: 'Oscail System Settings → Privacy & Security → Full Disk Access.',
  step2:
    'Cas air “Files and Folders”. Mura bhfuil sé ar an liosta, cuir leis é le “+” ón bhfillteán Applications (nó ón bhfillteán inar thosaigh tú é).',
  step3: 'Atosaigh Files and Folders – tairgeann macOS “Quit & Reopen”.',
  unsigned:
    'Ceanglaíonn macOS an cead le síniú na haipe. Má athshocraítear an lasc tar éis nuashonraithe (mar shampla ó leagan níos sine gan síniú), bain an tseaniontráil le “−”, cuir an aip reatha leis arís le “+”, agus déan cinnte nach bhfuil aon seanchóip fágtha san fhillteán Applications.',
  openFailed: 'Níor osclaíodh System Settings.',
  openSettings: 'Oscail System Settings',
  recheck: 'Seiceáil arís',
  close: 'Dún',
  hint: 'Cuireann macOS ceist faoi gach fillteán ar leith. Cuireann rochtain iomlán ar an diosca deireadh leis na ceisteanna seo.',
  details: 'Sonraí…',
  dismiss: 'Ná taispeáin arís',
};
