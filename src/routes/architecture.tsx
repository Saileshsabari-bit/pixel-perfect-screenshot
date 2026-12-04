import { createFileRoute } from '@tanstack/react-router';
import { ArchitectureView } from '@/components/regula/design-views';
export const Route = createFileRoute('/architecture')({
  head: () => ({ meta: [
    { title: 'Architecture & Policy — RegulaMind AI' },
    { name: 'description', content: 'Review a visual source-linked architecture and download a compliance-engineering policy draft.' },
    { property: 'og:title', content: 'Architecture & Policy — RegulaMind AI' },
    { property: 'og:description', content: 'Review a visual source-linked architecture and download a compliance-engineering policy draft.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: ArchitectureView,
});
