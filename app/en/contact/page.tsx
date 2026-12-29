import { ContactPage } from '@/components/Contact/ContactPage';
import { createPageMetadata } from '@/config/seo';
import { en as t } from '@/data/i18n';

const metadataBase = createPageMetadata({
  locale: 'en',
  pathKey: 'contact',
  title: t.pages.contact,
  description: t.meta.description_contact,
});

export const metadata = metadataBase;

export default function ContactEn() {
  return <ContactPage lang="en" />;
}
