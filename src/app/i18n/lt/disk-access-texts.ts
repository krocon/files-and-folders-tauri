import type { DISK_ACCESS_EN } from '../../features/diskaccess/disk-access-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const diskAccess: PartialTranslation<typeof DISK_ACCESS_EN> = {
  title: 'Visiška prieiga prie disko (Full Disk Access)',
  checking: 'Tikrinama…',
  granted: 'Visiška prieiga prie disko įjungta. macOS nebeklausia dėl atskirų aplankų.',
  denied:
    'macOS atskirai klausia dėl kiekvienos apsaugotos vietos – dokumentų, darbalaukio, atsisiuntimų, išorinių ir tinklo diskų. Šių klausimų sujungti į vieną negalima. Suteikus visišką prieigą prie disko, jie liaujasi.',
  unknown: 'Nepavyko nustatyti, ar visiška prieiga prie disko įjungta.',
  notNeeded: 'Tokia teisė yra tik macOS. Šioje sistemoje nieko daryti nereikia.',
  howTo: 'Kaip ją įjungti',
  step1:
    'Atidarykite sistemos nustatymus (System Settings) → „Privacy & Security“ → „Full Disk Access“.',
  step2:
    'Įjunkite „Files and Folders“. Jei programos sąraše nėra, pridėkite ją mygtuku „+“ iš programų aplanko „Applications“ (arba iš aplanko, iš kurio ją paleidote).',
  step3: 'Paleiskite „Files and Folders“ iš naujo – macOS pasiūlys „Quit & Reopen“.',
  unsigned:
    'macOS sieja šią teisę su programos parašu. Jei po naujinimo jungiklis išsijungia (pavyzdžiui, naujinant iš senesnės nepasirašytos versijos), pašalinkite senąjį įrašą mygtuku „−“, vėl pridėkite dabartinę programą mygtuku „+“ ir įsitikinkite, kad aplanke „Applications“ neliko pasenusios kopijos.',
  openFailed: 'Sistemos nustatymai neatsidarė.',
  openSettings: 'Atidaryti sistemos nustatymus',
  recheck: 'Tikrinti dar kartą',
  close: 'Uždaryti',
  hint: 'macOS klausia dėl kiekvieno aplanko atskirai. Visiška prieiga prie disko užbaigia šiuos klausimus.',
  details: 'Išsamiau…',
  dismiss: 'Daugiau nerodyti',
};
