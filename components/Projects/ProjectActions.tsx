'use client';

import { useEffect, useState } from 'react';
import { IconArrowUpRight, IconDownload, IconWorld } from '@tabler/icons-react';
import { detectBrowserFamily, type BrowserFamily } from '@/lib/browser';
import { type Lang } from '@/lib/i18n';
import styles from './ProjectActions.module.css';

const LYRICS_REPOSITORY = 'LyricsExtension';
const MALLARD_REPOSITORY = 'Mallard';
const ARGOS_REPOSITORY = 'argos';
const HOMIE_REPOSITORY = 'Homie';
const REMOTE_CONTROL_REPOSITORY = 'OpenRemoteControl';
const WINDFULL_REPOSITORY = 'Windfull';
const JOB_APPLIES_TRACKER_REPOSITORY = 'JobAppliesTracker';
const LYRICS_INSTALL_URL = 'https://addons.mozilla.org/en-US/firefox/addon/lyrics-please/';
const MALLARD_SITE_URL = 'https://mallard.leobrqz.com';
const MALLARD_RELEASES_URL = 'https://github.com/leobrqz/Mallard/releases/latest';
const ARGOS_DOWNLOAD_URL =
  'https://github.com/leobrqz/argos/releases/latest/download/Argos-Setup-x64.exe';
const HOMIE_RELEASES_URL = 'https://github.com/leobrqz/Homie/releases/latest';
const REMOTE_CONTROL_RELEASES_URL = 'https://github.com/leobrqz/OpenRemoteControl/releases';
const WINDFULL_RELEASES_URL = 'https://github.com/leobrqz/Windfull/releases/latest';
const JOB_APPLIES_TRACKER_RELEASES_URL =
  'https://github.com/leobrqz/JobAppliesTracker/releases/latest';
const PROJECT_SITE_URLS: Partial<Record<string, string>> = {
  [MALLARD_REPOSITORY]: MALLARD_SITE_URL,
};
const PROJECT_DOWNLOAD_URLS: Partial<Record<string, string>> = {
  [MALLARD_REPOSITORY]: MALLARD_RELEASES_URL,
  [ARGOS_REPOSITORY]: ARGOS_DOWNLOAD_URL,
  [HOMIE_REPOSITORY]: HOMIE_RELEASES_URL,
  [REMOTE_CONTROL_REPOSITORY]: REMOTE_CONTROL_RELEASES_URL,
  [WINDFULL_REPOSITORY]: WINDFULL_RELEASES_URL,
  [JOB_APPLIES_TRACKER_REPOSITORY]: JOB_APPLIES_TRACKER_RELEASES_URL,
};

export function ProjectActions({
  repoName,
  lang,
  variant = 'default',
}: {
  repoName: string;
  lang: Lang;
  variant?: 'default' | 'side';
}) {
  const [browser, setBrowser] = useState<BrowserFamily | null>(null);
  const actionsClassName = `${styles.actions} ${variant === 'side' ? styles.sideActions : ''}`;

  useEffect(() => {
    setBrowser(detectBrowserFamily(navigator.userAgent, navigator.platform));
  }, []);

  if (repoName === LYRICS_REPOSITORY) {
    const message =
      browser === 'chrome'
        ? lang === 'en'
          ? 'Unfortunately, the extension is not available for Chrome yet.'
          : 'Infelizmente, a extensão ainda não está disponível para o Chrome.'
        : lang === 'en'
          ? 'Available for Firefox.'
          : 'Disponível para Firefox.';

    return (
      <div className={actionsClassName} aria-live="polite">
        {browser === 'firefox' ? (
          <a
            className={styles.actionLink}
            href={LYRICS_INSTALL_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            <IconDownload size={18} aria-hidden="true" />
            {lang === 'en' ? 'Install for Firefox' : 'Instalar no Firefox'}
            <IconArrowUpRight size={18} aria-hidden="true" />
          </a>
        ) : (
          <p className={styles.actionNote}>{message}</p>
        )}
      </div>
    );
  }

  const siteUrl = PROJECT_SITE_URLS[repoName];
  const downloadUrl = PROJECT_DOWNLOAD_URLS[repoName];
  if (siteUrl || downloadUrl) {
    return (
      <div className={actionsClassName}>
        {siteUrl && (
          <a
            className={styles.actionLink}
            href={siteUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <IconWorld size={18} aria-hidden="true" />
            {lang === 'en' ? 'Open site' : 'Abrir site'}
            <IconArrowUpRight size={18} aria-hidden="true" />
          </a>
        )}
        {downloadUrl && (
          <a
            className={styles.actionLink}
            href={downloadUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <IconDownload size={18} aria-hidden="true" />
            {lang === 'en' ? 'Download' : 'Baixar'}
            <IconArrowUpRight size={18} aria-hidden="true" />
          </a>
        )}
      </div>
    );
  }

  return null;
}
