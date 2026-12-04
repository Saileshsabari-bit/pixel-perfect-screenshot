import { createFileRoute } from '@tanstack/react-router';
import { EvidenceView } from '@/components/regula/evidence-view';
export const Route = createFileRoute('/evidence')({
  head: () => ({ meta: [
    { title: 'Legal Evidence — RegulaMind AI' },
    { name: 'description', content: 'Inspect exact GDPR excerpts and editable unverified sample policies with traceable provenance.' },
    { property: 'og:title', content: 'Legal Evidence — RegulaMind AI' },
    { property: 'og:description', content: 'Inspect exact GDPR excerpts and editable unverified sample policies with traceable provenance.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: EvidenceView,
});
