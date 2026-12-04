import { createFileRoute } from '@tanstack/react-router';
import { SolutionsView } from '@/components/regula/design-views';
export const Route = createFileRoute('/solutions')({
  head: () => ({ meta: [
    { title: 'Technical Solutions — RegulaMind AI' },
    { name: 'description', content: 'Review source-linked safeguards for storage, access, encryption, privacy, and incident response.' },
    { property: 'og:title', content: 'Technical Solutions — RegulaMind AI' },
    { property: 'og:description', content: 'Review source-linked safeguards for storage, access, encryption, privacy, and incident response.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: SolutionsView,
});
