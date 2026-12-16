/** Site and repo constants (single source from Jekyll _config.yml). */

export const GITHUB_USERNAME: string = 'leobrqz';

export const GITHUB_REPO: string = 'leobrqz.github.io';

export const SITE_URL: string = 'https://leonardobriquezi.me';

export const SITE_TITLE: string = 'Leonardo Briquezi';

export const GOOGLE_ANALYTICS_ID: string = 'G-GZ4JSFHDND';

export const CV_PDF_FILENAME = 'Leonardo_Briquezi_CV.pdf';

export const CV_PDF_URL = `/documents/${CV_PDF_FILENAME}`;

export const TECHSTARS_PDF_FILENAME = 'Techstars Startup Weekend.pdf';

export const TECHSTARS_PDF_URL = `https://raw.githubusercontent.com/${GITHUB_USERNAME}/${GITHUB_REPO}/main/assets/cv/${encodeURIComponent(TECHSTARS_PDF_FILENAME)}`;

export const REPOSITORIES: string[] = [
  'Mallard',
  'argos',
  'Homie',
  'Windfull',
  'LyricsExtension',
  'OpenRemoteControl',
  'JobAppliesTracker',
  'TrackLyrics-ytdlp',
  'ShScriptHub',
  'AutoPot-DR',
  'SmokeShopERP-DataAnalytics',
  'MiniSchool',
  'Cheatsheet-LabAI',
  'myContracts-SpeedrunEthereum',
];
