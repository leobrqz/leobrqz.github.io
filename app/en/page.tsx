import { HomePage } from '@/components/Home/HomePage';
import { createPageMetadata } from '@/config/seo';
import { en as t } from '@/data/i18n';

const metadataBase = createPageMetadata({
  locale: 'en',
  pathKey: 'home',
  title: 'Leonardo Briquezi — Full Stack Developer',
  absoluteTitle: 'Leonardo Briquezi — Full Stack Developer',
  description: t.meta.description_home,
});

export const metadata = metadataBase;

export default function HomeEn() {
  return <HomePage lang="en" />;
}
