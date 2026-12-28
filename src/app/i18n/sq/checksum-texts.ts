import type { CS_EN } from '../../features/checksum/checksum-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

const files = (n: number) => (n === 1 ? '1 skedar' : `${n} skedarë`);

export const checksum: PartialTranslation<typeof CS_EN> = {
  title: (n: number) => `Krijo shuma kontrolli – ${n === 1 ? '1 element' : `${n} elemente`}`,
  algo: 'Algoritmi',
  output: 'Shkruaj',
  outputList: 'Një skedar të vetëm shumash kontrolli për të gjithë',
  outputPerFile: 'Një skedar shume kontrolli pranë çdo skedari',
  name: 'Emri i skedarit',
  inFolder: 'Në',
  exists: 'Skedari ekziston – zëvendësoje',
  perFileHelp: 'Skedarët ekzistues të shumave të kontrollit ruhen.',
  foldersHelp: 'Dosjet përfshihen me të gjithë skedarët që kanë brenda; lidhjet kapërcehen.',
  cancel: 'Anulo',
  create: 'Krijo',
  close: 'Mbyll',
  noFolder: 'Kjo anë nuk shfaq asnjë dosje',
  nothingSelected: 'Nuk është zgjedhur asgjë',
  noFile: 'Kursori nuk është te një skedar',
  noChecksumFile:
    'Kursori nuk është te një skedar shumash kontrolli (.md5, .sha1, .sha256, .sha512, *SUMS)',
  written: (n: number, file: string) => `Shumat e kontrollit për ${files(n)} u shkruan në ${file}`,
  writtenPerFile: (n: number, skipped: number) =>
    (n === 1 ? 'U shkrua 1 skedar shume kontrolli' : `U shkruan ${n} skedarë shumash kontrolli`) +
    (skipped > 0
      ? skipped === 1
        ? ', 1 ekzistues mbeti siç ishte'
        : `, ${skipped} ekzistues mbetën siç ishin`
      : ''),
  copied: (algo: string, name: string) => `U kopjua ${algo} për ${name}`,
  failed: (reason: string) => `Llogaritja e shumave të kontrollit dështoi: ${reason}`,
  resultTitle: (name: string) => `Shumat e kontrollit nga ${name}`,
  resultOk: (n: number) => `${files(n)} në rregull`,
  resultAllOk: (n: number) =>
    n === 1 ? 'I vetmi skedar është në rregull (1 skedar).' : `Të ${n} skedarët janë në rregull.`,
  resultProblems: (n: number) => (n === 1 ? '1 problem' : `${n} probleme`),
  moreProblems: (n: number) => `… dhe ${n} të tjera (nuk renditen)`,
  colName: 'Emri',
  colStatus: 'Gjendja',
  status: {
    mismatch: 'i ndryshuar',
    missing: 'mungon',
    unreadable: 'nuk lexohet',
    invalid: 'nuk është rresht shume kontrolli',
    refused: 'jashtë dosjes – nuk u lexua',
  },
  markChanged: 'Shëno skedarët e ndryshuar',
  marked: (n: number) => (n === 1 ? 'U shënua 1 skedar' : `U shënuan ${n} skedarë`),
  cancelled: 'Verifikimi i shumave të kontrollit u anulua',
};
