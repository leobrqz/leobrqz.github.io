import { ProjectsPage } from '@/components/Projects/ProjectsPage';
import { createPageMetadata } from '@/config/seo';
import { en as t } from '@/data/i18n';

const metadataBase = createPageMetadata({
  locale: 'en',
  pathKey: 'projects',
  title: t.pages.projects,
  description: t.meta.description_projects,
});

export const metadata = metadataBase;

export default function ProjectsEn() {
  return <ProjectsPage lang="en" />;
}
