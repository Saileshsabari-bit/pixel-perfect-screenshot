import { createFileRoute } from '@tanstack/react-router';
import { Dashboard } from '@/components/regula/dashboard';
export const Route = createFileRoute('/')({
  head: () => ({ meta: [
    { title: 'Workspace Overview — RegulaMind AI' },
    { name: 'description', content: 'Review product analyses, verified legal excerpts, potential conflicts, and simulated regulatory changes.' },
    { property: 'og:title', content: 'Workspace Overview — RegulaMind AI' },
    { property: 'og:description', content: 'Review product analyses, verified legal excerpts, potential conflicts, and simulated regulatory changes.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: Dashboard,
});
