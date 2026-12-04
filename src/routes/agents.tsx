import { createFileRoute } from '@tanstack/react-router';
import { AgentsView } from '@/components/regula/analysis-view';
export const Route = createFileRoute('/agents')({
  head: () => ({ meta: [
    { title: 'Multi-Agent Workspace — RegulaMind AI' },
    { name: 'description', content: 'Review the research, obligation, conflict, solution, architecture, and update agent findings.' },
    { property: 'og:title', content: 'Multi-Agent Workspace — RegulaMind AI' },
    { property: 'og:description', content: 'Review the research, obligation, conflict, solution, architecture, and update agent findings.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: AgentsView,
});
