import { createFileRoute } from '@tanstack/react-router';
import { ConflictsView } from '@/components/regula/conflicts-view';
export const Route = createFileRoute('/conflicts')({
  head: () => ({ meta: [
    { title: 'Conflict Matrix — RegulaMind AI' },
    { name: 'description', content: 'Compare exact source excerpts and review potential retention and erasure requirement tensions.' },
    { property: 'og:title', content: 'Conflict Matrix — RegulaMind AI' },
    { property: 'og:description', content: 'Compare exact source excerpts and review potential retention and erasure requirement tensions.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: ConflictsView,
});
