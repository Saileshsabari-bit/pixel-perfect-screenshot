import { createFileRoute } from '@tanstack/react-router';
import { AnalysisView } from '@/components/regula/analysis-view';
export const Route = createFileRoute('/analysis')({
  head: () => ({ meta: [
    { title: 'Feature Analysis — RegulaMind AI' },
    { name: 'description', content: 'Create a transparent six-agent compliance-engineering simulation for a product feature.' },
    { property: 'og:title', content: 'Feature Analysis — RegulaMind AI' },
    { property: 'og:description', content: 'Create a transparent six-agent compliance-engineering simulation for a product feature.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: AnalysisView,
});
