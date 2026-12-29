import type { CS_EN } from '../../features/checksum/checksum-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const checksum: PartialTranslation<typeof CS_EN> = {
  title: (n: number) => `Crear sumas de verificación – ${n === 1 ? '1 entrada' : `${n} entradas`}`,
  algo: 'Algoritmo',
  output: 'Escribir',
  outputList: 'Un único ficheiro de sumas para todos',
  outputPerFile: 'Un ficheiro de suma a carón de cada ficheiro',
  name: 'Nome do ficheiro',
  inFolder: 'En',
  exists: 'O ficheiro xa existe: substituílo',
  perFileHelp: 'Os ficheiros de sumas que xa existen consérvanse.',
  foldersHelp: 'Os cartafoles inclúense con todos os ficheiros que conteñen; as ligazóns omítense.',
  cancel: 'Cancelar',
  create: 'Crear',
  close: 'Pechar',
  noFolder: 'Este lado non mostra ningún cartafol',
  nothingSelected: 'Non hai nada seleccionado',
  noFile: 'O cursor non está nun ficheiro',
  noChecksumFile:
    'O cursor non está nun ficheiro de sumas de verificación (.md5, .sha1, .sha256, .sha512, *SUMS)',
  written: (n: number, file: string) =>
    `Escribíronse en ${file} as sumas de verificación de ${n === 1 ? '1 ficheiro' : `${n} ficheiros`}`,
  writtenPerFile: (n: number, skipped: number) =>
    `${n === 1 ? 'Escribiuse 1 ficheiro de suma' : `Escribíronse ${n} ficheiros de sumas`}` +
    (skipped > 0 ? `, ${skipped === 1 ? 'conservouse 1' : `conserváronse ${skipped}`}` : ''),
  copied: (algo: string, name: string) => `Copiouse o ${algo} de ${name}`,
  failed: (reason: string) => `Fallaron as sumas de verificación: ${reason}`,
  resultTitle: (name: string) => `Sumas de verificación de ${name}`,
  resultOk: (n: number) => (n === 1 ? '1 ficheiro correcto' : `${n} ficheiros correctos`),
  resultAllOk: (n: number) =>
    n === 1 ? 'O único ficheiro (1) é correcto.' : `Os ${n} ficheiros son todos correctos.`,
  resultProblems: (n: number) => (n === 1 ? '1 problema' : `${n} problemas`),
  moreProblems: (n: number) => `… e ${n} máis (non se mostran)`,
  colName: 'Nome',
  colStatus: 'Estado',
  status: {
    mismatch: 'cambiado',
    missing: 'falta',
    unreadable: 'non se pode ler',
    invalid: 'non é unha liña de suma de verificación',
    refused: 'fóra do cartafol – non se leu',
  },
  markChanged: 'Marcar os ficheiros cambiados',
  marked: (n: number) => (n === 1 ? '1 ficheiro marcado' : `${n} ficheiros marcados`),
  cancelled: 'Cancelouse a comprobación das sumas de verificación',
};
