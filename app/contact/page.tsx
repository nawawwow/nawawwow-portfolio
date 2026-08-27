import { Contact } from '@/components/sections/Contact';
import { getServerLocale } from '@/lib/server-locale';
import { translate } from '@/lib/i18n';

export async function generateMetadata() {
  const locale = await getServerLocale();
  return {
    title: translate('contact.title', locale),
    description: translate('contact.subtitle', locale),
  };
}

export default function ContactPage() {
  return (
    <div className="pt-20">
      <Contact headingLevel="h1" />
    </div>
  );
}
