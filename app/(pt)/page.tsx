import { HomePage } from '@/components/Home/HomePage';
import { createPageMetadata } from '@/config/seo';
import { pt as t } from '@/data/i18n';

const metadataBase = createPageMetadata({
  locale: 'pt',
  pathKey: 'home',
  title: 'Leonardo Briquezi — Desenvolvedor Full Stack',
  absoluteTitle: 'Leonardo Briquezi — Desenvolvedor Full Stack',
  description: t.meta.description_home,
});

export const metadata = metadataBase;

export default function HomePt() {
  return <HomePage lang="pt" />;
}
