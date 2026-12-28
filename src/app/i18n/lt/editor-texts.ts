import type { EDITOR_EN } from '../../features/editor/editor-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const editor: PartialTranslation<typeof EDITOR_EN> = {
  text: 'Failo tekstas',
  opening: 'Atidaromas redaktorius …',
  retry: 'Bandyti dar kartą',
  save: 'Įrašyti',
  saving: 'Įrašoma …',
  readOnly: 'Tik skaityti',
  lossy: (encoding: string) =>
    `Kai kurie šio failo baitai koduotėje ${encoding} nieko nereiškia. Įrašant jie būtų prarasti, todėl failą galima tik skaityti – pasirinkite koduotę, kuria jis buvo parašytas.`,
  changed: 'Šį failą pakeitė kita programa.',
  gone: 'Šio failo nebėra.',
  reload: 'Įkelti iš naujo',
  keepMine: 'Palikti mano tekstą',
  dismiss: 'Slėpti pranešimą',
  saveAsUtf8: 'Įrašyti kaip UTF-8',
  position: (line: number, column: number) => `Eil. ${line}, stulp. ${column}`,
  selected: (chars: number) => `pažymėta: ${chars}`,
  encoding: (name: string) => `Koduotė: ${name}`,
  readAs: 'Perskaityti iš naujo kaip',
  saveAs: 'Įrašyti kaip',
  lineEnding: 'Eilučių pabaigos',
  mixed: (kind: string) => `${kind} (mišrios)`,
  wrap: 'Laužyti eilutes',
  closeTitle: 'Įrašyti pakeitimus?',
  closeMessage: (name: string) => `Faile „${name}“ yra neįrašytų pakeitimų.`,
  dontSave: 'Neįrašyti',
  keepEditing: 'Redaguoti toliau',
  conflictTitle: 'Failas pasikeitė',
  conflictMessage: (name: string) =>
    `Jums atidarius „${name}“, kita programa jį pakeitė arba ištrynė. Perrašius jos versiją pakeis jūsų versija; įkėlus iš naujo jūsų pakeitimai bus prarasti.`,
  overwrite: 'Perrašyti',
  reloadTitle: 'Atsisakyti jūsų pakeitimų?',
  reloadMessage: (name: string) =>
    `Perskaičius „${name}“ iš naujo, neįrašyti jūsų pakeitimai bus prarasti.`,
};
