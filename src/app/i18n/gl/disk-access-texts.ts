import type { DISK_ACCESS_EN } from '../../features/diskaccess/disk-access-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const diskAccess: PartialTranslation<typeof DISK_ACCESS_EN> = {
  title: 'Acceso total ao disco',
  checking: 'Comprobando…',
  granted: 'O acceso total ao disco está activado. macOS xa non pregunta por cartafoles soltos.',
  denied:
    'macOS pregunta por separado por cada lugar protexido: Documentos, Escritorio, Descargas, unidades externas e de rede. Estas preguntas non se poden reunir nunha soa. Co acceso total ao disco desaparecen.',
  unknown: 'Non se puido determinar se o acceso total ao disco está activado.',
  notNeeded: 'Só macOS ten este permiso. Neste sistema non hai que facer nada.',
  howTo: 'Como activalo',
  step1: 'Abra Axustes do Sistema → Privacidade e seguridade → Acceso total ao disco.',
  step2:
    'Active «Files and Folders». Se non está na lista, engádao con «+» desde Aplicacións (ou desde o cartafol onde o iniciou).',
  step3: 'Reinicie Files and Folders: macOS ofrece «Saír e abrir de novo».',
  unsigned:
    'macOS vincula o permiso á sinatura da aplicación. Se o interruptor volve desactivarse despois dunha actualización (por exemplo, desde unha versión antiga sen asinar), retire a entrada antiga con «−», engada de novo a aplicación actual con «+» e asegúrese de que non quede ningunha copia obsoleta en Aplicacións.',
  openFailed: 'Non se abriron os Axustes do Sistema.',
  openSettings: 'Abrir os Axustes do Sistema',
  recheck: 'Comprobar de novo',
  close: 'Pechar',
  hint: 'macOS pregunta por cada cartafol por separado. O acceso total ao disco acaba con estas preguntas.',
  details: 'Detalles…',
  dismiss: 'Non mostrar máis',
};
