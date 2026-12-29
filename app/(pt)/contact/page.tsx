import { ContactPage } from '@/components/Contact/ContactPage';
import { createPageMetadata } from '@/config/seo';
import { pt as t } from '@/data/i18n';

const metadataBase = createPageMetadata({
  locale: 'pt',
  pathKey: 'contact',
  title: t.pages.contact,
  description: t.meta.description_contact,
});

export const metadata = metadataBase;

export default function ContactPt() {
  return <ContactPage lang="pt" />;
}
