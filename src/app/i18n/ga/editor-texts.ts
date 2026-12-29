import type { EDITOR_EN } from '../../features/editor/editor-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const editor: PartialTranslation<typeof EDITOR_EN> = {
  text: 'Téacs an chomhaid',
  opening: 'An t-eagarthóir á oscailt …',
  retry: 'Atriail',
  save: 'Sábháil',
  saving: 'Á shábháil …',
  readOnly: 'Inléite amháin',
  lossy: (encoding: string) =>
    `Níl aon chiall le roinnt beart sa chomhad seo san ionchódú ${encoding}. Chaillfí iad dá sábhálfaí é, mar sin tá sé inléite amháin – roghnaigh an t-ionchódú inar scríobhadh é.`,
  changed: 'D’athraigh clár eile an comhad seo.',
  gone: 'Níl an comhad seo ann a thuilleadh.',
  reload: 'Athlódáil',
  keepMine: 'Coinnigh mo théacs',
  dismiss: 'Folaigh an teachtaireacht',
  saveAsUtf8: 'Sábháil mar UTF-8',
  position: (line: number, column: number) => `Líne ${line}, Col ${column}`,
  selected: (chars: number) => `${chars} roghnaithe`,
  encoding: (name: string) => `Ionchódú: ${name}`,
  readAs: 'Léigh arís mar',
  saveAs: 'Sábháil mar',
  lineEnding: 'Deirí línte',
  mixed: (kind: string) => `${kind} (measctha)`,
  wrap: 'Timfhill línte',
  closeTitle: 'Athruithe a shábháil?',
  closeMessage: (name: string) => `Tá athruithe gan sábháil sa chomhad “${name}”.`,
  dontSave: 'Ná sábháil',
  keepEditing: 'Lean den eagarthóireacht',
  conflictTitle: 'Tá an comhad athraithe',
  conflictMessage: (name: string) =>
    `D’athraigh nó scrios clár eile “${name}” tar éis duit é a oscailt. Má fhorscríobhann tú é, cuirtear do leagan féin in ionad an leagain sin; má athlódálann tú é, cailltear d’athruithe.`,
  overwrite: 'Forscríobh',
  reloadTitle: 'D’athruithe a chaitheamh amach?',
  reloadMessage: (name: string) =>
    `Má léitear “${name}” arís, cailltear na hathruithe nár shábháil tú.`,
};
