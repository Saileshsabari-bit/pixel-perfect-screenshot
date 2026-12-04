import { createFileRoute } from '@tanstack/react-router';
import { AmendmentsView } from '@/components/regula/amendments-view';
export const Route = createFileRoute('/amendments')({
  head: () => ({ meta: [
    { title: 'Regulatory Update Simulator — RegulaMind AI' },
    { name: 'description', content: 'Simulate amendments and compare affected requirements and architecture while preserving statutory safeguards.' },
    { property: 'og:title', content: 'Regulatory Update Simulator — RegulaMind AI' },
    { property: 'og:description', content: 'Simulate amendments and compare affected requirements and architecture while preserving statutory safeguards.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: AmendmentsView,
});
