import type { UPDATE_EN } from '../../features/update/update-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const update: PartialTranslation<typeof UPDATE_EN> = {
  title: 'Iċċekkja għal aġġornamenti',
  checking: 'Qed jistaqsi lil GitHub għall-aħħar verżjoni…',
  upToDate: (v: string) => `Għandek l-aħħar verżjoni (${v}).`,
  available: (v: string) => `Il-verżjoni ${v} hija disponibbli.`,
  yours: (v: string) => `Għandek il-verżjoni ${v}.`,
  published: (date: string) => `Ippubblikata fi ${date}.`,
  notes: 'Noti tal-verżjoni',
  notesCut: '(imqassra – in-noti sħaħ jinsabu fuq il-paġna tal-verżjoni)',
  skipped: 'Għażilt li taqbeż din il-verżjoni.',
  failed: 'Il-kontroll falla.',
  privacy: 'Talba waħda lil GitHub, mingħajr data personali.',
  openPage: 'Iftaħ il-paġna tal-verżjoni',
  skip: 'Aqbeż din il-verżjoni',
  unskip: 'Erġa’ fakkarni',
  retry: 'Erġa’ pprova',
  close: 'Agħlaq',
  hint: (v: string) => `Files and Folders ${v} huwa disponibbli.`,
  details: 'Dettalji…',
  dismiss: 'Warrab',
  aboutCheck: 'Iċċekkja għal aġġornamenti',
};
