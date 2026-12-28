import type { PartialTranslation } from '../../core/i18n/i18n';
import type { SG_EN } from '../../features/seriesgroup/series-texts';

const files = (n: number) => `${n} ${n <= 1 ? 'fichier' : 'fichiers'}`;
const episodes = (n: number) => `${n} ${n <= 1 ? 'épisode' : 'épisodes'}`;
const seasons = (n: number) => `${n} ${n <= 1 ? 'saison' : 'saisons'}`;

/** Textes français du dialogue « Regrouper les séries par saison » (design 045). */
export const seriesgroup: PartialTranslation<typeof SG_EN> = {
  title: (n, s) => `Regrouper les séries par saison – ${episodes(n)} dans ${seasons(s)}`,
  titleScanning: 'Regrouper les séries par saison',
  template: 'Nom du dossier',
  custom: 'Modèle personnalisé…',
  customTemplate: 'Modèle ({n} = 1, {nn} = 01)',
  target: 'Cible',
  targets: {
    other: 'Dossier de l’autre panneau',
    source: 'Le dossier de la série lui-même',
    otherSeries: 'Autre panneau + un dossier au nom de la série',
  },
  blockedMixed:
    'Plusieurs séries seraient mélangées dans les mêmes dossiers de saison – choisissez « Autre panneau + un dossier au nom de la série » ou « Le dossier de la série lui-même ».',
  blockedSeriesName: (name, why) => `« ${name} » ne peut pas être un nom de dossier : ${why}`,
  seriesCount: (n) => `${n} ${n <= 1 ? 'dossier de série' : 'dossiers de série'}`,
  noOtherPanel: '(l’autre panneau n’affiche aucun dossier)',
  subtitles: 'Inclure les sous-titres',
  showIgnored: 'Afficher les fichiers ignorés',
  videos: 'Vidéos',
  junk: 'Bonus (ignorés)',
  junkDirs: 'Dossiers',
  cleanup: 'Après le déplacement, nettoyer les dossiers de release (corbeille, avec aperçu)',
  preview: 'Aperçu',
  scanning: 'Collecte des fichiers …',
  colNr: 'N°',
  colSource: 'Source',
  colSeason: 'Saison',
  colEpisode: 'Épisode',
  colTarget: 'Cible',
  colInfo: 'Info',
  infoOk: 'OK',
  infoSubtitle: 'sous-titre',
  infoInPlace: 'déjà dans son dossier de saison',
  infoCopied: (folder) => `déjà dans ${folder}`,
  infoUnrecognized: 'aucune saison/épisode détecté',
  infoJunkDir: (name) => `dans le dossier ${name}`,
  infoJunk: 'bonus',
  infoNotVideo: 'pas une vidéo',
  infoDuplicate: 'épisode en double',
  infoInvalid: (why) => `nom de dossier invalide : ${why}`,
  templateInvalid: 'Le modèle doit contenir {n} ou {nn}.',
  summary: (perSeason, ok, ignored, other) =>
    `${perSeason}${perSeason ? ' — ' : ''}${ok} à regrouper, ${ignored} ignorés, ${other} autres`,
  hintGaps: (list) => `Épisodes manquants : ${list}`,
  hintSeries: (names) => `Plusieurs séries dans ce dossier : ${names}`,
  hintDuplicates: (n) =>
    `${episodes(n)} ${n <= 1 ? 'trouvé' : 'trouvés'} en double (tous sont inclus)`,
  hintTruncated: 'Tout n’a pas été lu (trop de fichiers ou de dossiers).',
  hintUnreadable: (n) =>
    n <= 1 ? `${n} dossier n’a pas pu être lu.` : `${n} dossiers n’ont pas pu être lus.`,
  cancel: 'Annuler',
  copy: 'Copier',
  move: 'Déplacer',
  noFolder: 'Ce panneau n’affiche aucun dossier local',
  failed: (msg) => `Échec du regroupement des séries : ${msg}`,
  withErrors: (n) => `Séries regroupées – ${files(n)} en échec`,
  done: (n) => `Séries regroupées : ${files(n)}`,
};
