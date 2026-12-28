import type { DISK_ACCESS_EN } from '../../features/diskaccess/disk-access-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const diskAccess: PartialTranslation<typeof DISK_ACCESS_EN> = {
  title: 'Accés total al disc',
  checking: 'S’està comprovant…',
  granted: 'L’accés total al disc està activat. El macOS ja no pregunta per cada carpeta.',
  denied:
    'El macOS pregunta per separat per cada lloc protegit: Documents, Escriptori, Baixades, unitats externes i de xarxa. Aquestes preguntes no es poden combinar en una de sola. Amb l’accés total al disc desapareixen.',
  unknown: 'No s’ha pogut determinar si l’accés total al disc està activat.',
  notNeeded: 'Només el macOS té aquest permís. En aquest sistema no cal fer res.',
  howTo: 'Com s’activa',
  step1: 'Obriu Configuració del Sistema → Privacitat i seguretat → Accés total al disc.',
  step2:
    'Activeu «Files and Folders». Si no és a la llista, afegiu-lo amb «+» des d’Aplicacions (o des de la carpeta on l’heu obert).',
  step3: 'Reinicieu Files and Folders: el macOS ofereix «Surt i torna a obrir».',
  unsigned:
    'El macOS vincula el permís a la signatura de l’aplicació. Si l’interruptor es desactiva després d’una actualització (per exemple, des d’una versió antiga sense signar), elimineu l’entrada antiga amb «−», torneu a afegir l’aplicació actual amb «+» i assegureu-vos que no quedi cap còpia obsoleta a Aplicacions.',
  openFailed: 'No s’ha pogut obrir Configuració del Sistema.',
  openSettings: 'Obre Configuració del Sistema',
  recheck: 'Torna-ho a comprovar',
  close: 'Tanca',
  hint: 'El macOS pregunta per cada carpeta per separat. L’accés total al disc posa fi a aquestes preguntes.',
  details: 'Detalls…',
  dismiss: 'No ho tornis a mostrar',
};
