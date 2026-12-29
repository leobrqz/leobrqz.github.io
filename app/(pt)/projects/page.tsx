import { ProjectsPage } from '@/components/Projects/ProjectsPage';
import { createPageMetadata } from '@/config/seo';
import { pt as t } from '@/data/i18n';

const metadataBase = createPageMetadata({
  locale: 'pt',
  pathKey: 'projects',
  title: t.pages.projects,
  description: t.meta.description_projects,
});

export const metadata = metadataBase;

export default function ProjectsPt() {
  return <ProjectsPage lang="pt" />;
}
