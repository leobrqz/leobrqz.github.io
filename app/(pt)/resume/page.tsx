import { ResumePage } from '@/components/Resume/ResumePage';
import { createPageMetadata } from '@/config/seo';
import { pt as t } from '@/data/i18n';

const metadataBase = createPageMetadata({
  locale: 'pt',
  pathKey: 'resume',
  title: t.pages.resume,
  description: t.meta.description_resume,
});

export const metadata = metadataBase;

export default function ResumePt() {
  return <ResumePage lang="pt" />;
}
