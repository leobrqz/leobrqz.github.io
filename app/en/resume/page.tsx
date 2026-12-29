import { ResumePage } from '@/components/Resume/ResumePage';
import { createPageMetadata } from '@/config/seo';
import { en as t } from '@/data/i18n';

const metadataBase = createPageMetadata({
  locale: 'en',
  pathKey: 'resume',
  title: t.pages.resume,
  description: t.meta.description_resume,
});

export const metadata = metadataBase;

export default function ResumeEn() {
  return <ResumePage lang="en" />;
}
