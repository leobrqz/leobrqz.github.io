import Image from 'next/image';
import styles from './ProjectLogo.module.css';

export const PROJECT_LOGOS: Record<string, string> = {
  Mallard: '/imgs/projects/mallard.svg',
  argos: '/imgs/projects/argos-mark.svg',
  Homie: '/imgs/projects/homie-ic_launcher.png',
  Windfull: '/imgs/projects/windfull.svg',
  LyricsExtension: '/imgs/projects/lyrics-please.svg',
  OpenRemoteControl: '/imgs/projects/open-remote-control.svg',
  JobAppliesTracker: '/imgs/projects/job-applies-tracker.svg',
};

export function ProjectLogo({ repoName }: { repoName: string }) {
  const src = PROJECT_LOGOS[repoName];

  if (!src) {
    return null;
  }

  return (
    <Image
      className={styles.logo}
      src={src}
      width={36}
      height={36}
      alt=""
      aria-hidden="true"
      unoptimized
    />
  );
}
